// SERVER-ONLY. Do not import this from any "use client" component — it
// reads process.env.EDUAPPLY_CLIENT_SECRET, which must never reach the
// browser bundle. Only call this from Server Components, Route Handlers,
// or Server Actions.

const BASE_URL = process.env.EDUAPPLY_API_BASE_URL;
const CLIENT_ID = process.env.EDUAPPLY_CLIENT_ID;

// Supports either a raw secret (EDUAPPLY_CLIENT_SECRET) or a base64-encoded
// one (EDUAPPLY_CLIENT_SECRET_B64). Prefer the base64 variant if your secret
// contains special characters like $, #, !, @ — dotenv's parser (and
// Next.js's dotenv-expand step specifically) can silently mangle values
// containing those characters, especially `$` which triggers variable
// substitution. Base64 sidesteps the whole problem since the encoded string
// is always plain alphanumerics (+ / =).
const CLIENT_SECRET = process.env.EDUAPPLY_CLIENT_SECRET_B64
  ? Buffer.from(process.env.EDUAPPLY_CLIENT_SECRET_B64, "base64").toString("utf-8")
  : process.env.EDUAPPLY_CLIENT_SECRET;

interface CachedToken {
  value: string;
  expiresAt: number; // epoch ms
}

// Module-level cache. This survives across requests within the same warm
// server instance (fine for a traditional Node server / long-running
// container). On serverless platforms with cold starts per-invocation,
// this cache may not persist — if you deploy to something like Vercel's
// default serverless functions and see frequent re-auth calls, move this
// to a shared store (Redis, etc.) instead.
let cachedToken: CachedToken | null = null;

async function requestNewToken(): Promise<CachedToken> {
  if (!BASE_URL || !CLIENT_ID || !CLIENT_SECRET) {
    throw new Error(
      "Missing EDUAPPLY_API_BASE_URL / EDUAPPLY_CLIENT_ID / EDUAPPLY_CLIENT_SECRET env vars. Copy .env.local.example to .env.local and fill them in."
    );
  }


  const res = await fetch(`${BASE_URL}/Auth/client-token`, {
    method: "POST",
    headers: {
      accept: "*/*",
      "Content-Type": "application/json-patch+json",
    },
    body: JSON.stringify({
      clientId: CLIENT_ID,
      clientSecret: CLIENT_SECRET,
    }),
    // Never cache the auth call itself
    cache: "no-store",
  });

  if (!res.ok) {
    const bodyText = await res.text().catch(() => "<could not read response body>");
    throw new Error(`EduApply auth failed: ${res.status} ${res.statusText} — ${bodyText}`);
  }

  const data = await res.json();

  // TODO: confirm the exact field names once you see a real response body —
  // trying the common shapes a token endpoint tends to use, in order.
  const token: string | undefined = data.accessToken ?? data.access_token ?? data.token;
  const expiresInSeconds: number = data.expiresIn ?? data.expires_in ?? 3600; // fallback: assume 1hr if not returned

  if (!token) {
    throw new Error(
      `EduApply auth response didn't contain a recognizable token field. Raw response: ${JSON.stringify(data)}`
    );
  }

  return {
    value: token,
    // Refresh 30s before actual expiry to avoid edge-of-expiry request failures
    expiresAt: Date.now() + expiresInSeconds * 1000 - 30_000,
  };
}

export async function getAccessToken(forceRefresh = false): Promise<string> {
  if (!forceRefresh && cachedToken && cachedToken.expiresAt > Date.now()) {
    return cachedToken.value;
  }
  cachedToken = await requestNewToken();
  return cachedToken.value;
}

/**
 * Authenticated fetch wrapper for all EduApply API calls. Automatically
 * attaches the Bearer token and retries exactly once with a fresh token
 * if the first attempt comes back 401 (covers the case where the cached
 * token expired slightly early/late relative to our clock).
 */
export async function eduApplyFetch(path: string, init: RequestInit = {}, isRetry = false): Promise<Response> {
  if (!BASE_URL) {
    throw new Error("Missing EDUAPPLY_API_BASE_URL env var.");
  }

  const token = await getAccessToken();

  const res = await fetch(`${BASE_URL}${path}`, {
    ...init,
    headers: {
      accept: "*/*",
      ...init.headers,
      Authorization: `Bearer ${token}`,
    },
  });

  if (res.status === 401 && !isRetry) {
    await getAccessToken(true); // force refresh
    return eduApplyFetch(path, init, true);
  }

  return res;
}