import { eduApplyFetch } from "@/lib/eduApplyClient";
import { UniversityInfo } from "@/types/university";

// Raw shape returned by GET /external/universities. Based on the example
// response you shared earlier — confirm against a live call and adjust
// field names below if the real payload differs (e.g. if it's wrapped in
// { status, data, message, pageInfo } like the Program endpoint is).
interface RawUniversity {
  id: string;
  universityName: string;
  city: string | null;
  availableIntake: string | null;
  entryRequirements: string | null;
  avgTuitionMinFee: number | null;
  avgTuitionMaxFee: number | null;
  applicationMaxFee: number | null;
  currency: string | null;
  universityLogo: string | null;
  [key: string]: unknown; // there are more fields on the real object (foundedYear, country, etc.) not needed by the UI yet
}

export interface UniversityRecord extends UniversityInfo {
  id: string;
}

function mapUniversity(raw: RawUniversity): UniversityRecord {
  return {
    id: raw.id,
    universityName: raw.universityName,
    universityLogo: raw.universityLogo,
    city: raw.city,
    availableIntake: raw.availableIntake,
    entryRequirements: raw.entryRequirements,
    avgTuitionMaxFee: raw.avgTuitionMaxFee,
    avgTuitionMinFee: raw.avgTuitionMinFee,
    currency: raw.currency,
    // applicationMaxFee intentionally dropped — Application Fee now sources
    // from the program-level applicationFee field instead (see
    // types/university.ts and services/programService.ts).
  };
}

export async function getUniversities(params: { limit?: number; offset?: number } = {}): Promise<UniversityRecord[]> {
  // Single-page fetch — used internally by getAllUniversities() below,
  // which loops this to fetch the complete list. Call getAllUniversities()
  // from application code, not this function directly, unless you
  // specifically want one page.
  const { limit = 50, offset = 0 } = params;

  const query = new URLSearchParams({
    IsActive: "true",
    Limit: String(limit),
    Offset: String(offset),
    ExportToExcel: "false",
    IsFavourite: "false",
  });

  const res = await eduApplyFetch(`/external/universities?${query.toString()}`, {
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch universities: ${res.status} ${res.statusText}`);
  }

  const json = await res.json();

  // Defensive unwrap — handles both a bare array and a { data: [...] } envelope,
  // since we've seen both shapes across your example responses.
  const rawList: RawUniversity[] = Array.isArray(json) ? json : json.data ?? [];

  return rawList.map(mapUniversity);
}

/**
 * Fetches EVERY active university by looping through pages until the API
 * returns fewer records than requested. This replaces relying on a single
 * fixed `limit` (previously 50) which was silently causing programs on
 * later pages to lose their university match whenever the referenced
 * university happened to sit outside that first batch of 50 — the root
 * cause of pages showing inconsistent result counts (0, 2, 4, 10...) even
 * though each program page reliably returns exactly `limit` raw records.
 *
 * Trade-off: this makes N+1 API calls (N = total universities / batchSize)
 * on every request that isn't served from cache. Fine for a university
 * count in the hundreds; if your system has thousands, ask backend for a
 * way to fetch only the specific universityIds referenced by the current
 * program page instead of fetching everything every time.
 */
export async function getAllUniversities(): Promise<UniversityRecord[]> {
  const BATCH_SIZE = 100;
  const SAFETY_CAP = 5000; // hard stop so a misbehaving API can't loop forever

  let offset = 0;
  let all: UniversityRecord[] = [];

  while (offset < SAFETY_CAP) {
    const batch = await getUniversities({ limit: BATCH_SIZE, offset });
    all = all.concat(batch);
    if (batch.length < BATCH_SIZE) break; // last page reached
    offset += BATCH_SIZE;
  }

  return all;
}