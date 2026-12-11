const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

// Maps URL prefix (first path segment) -> Strapi collection endpoint
// for INNER/DETAIL pages (e.g. /blogs/my-post, /study-abroad-destination/xyz, /centres/delhi).
const COLLECTION_MAP: Record<string, string> = {
  blogs: "posts",
  "study-abroad-destination": "destinations",
  centre: "centres", // URL prefix is singular "/centre/[slug]", Strapi endpoint is plural "centres"
  event: "events", // URL prefix is singular "/event/[slug]", Strapi endpoint is plural "events"
  "test-prep": "test-preps",
};

// Static/listing pages (home, about-us, centres, destinations, blogs, test-prep...)
// all live in the "pages" collection, matched by slug — same as getPageSEO().
const PAGE_ENDPOINT = "pages";
const HOME_SLUG = "home";

// ONLY use this for the specific case where the URL path segment does NOT
// match the actual slug stored in Strapi. This does not affect any other
// page — it's checked with a simple key lookup that falls through unchanged
// for every path not explicitly listed here.
const SLUG_OVERRIDES: Record<string, string> = {
  "study-abroad-destination": "study-abroad", // this page's own generateMetadata() already uses getPageSEO("study-abroad")
};

export async function getSchemaForPath(pathname: string) {
  const cleanPath = pathname.replace(/\/$/, "");
  const segments = cleanPath.split("/").filter(Boolean);

  // Homepage -> pages collection, slug=home
  if (segments.length === 0) {
    return fetchSchemaField(PAGE_ENDPOINT, HOME_SLUG);
  }

  // Single segment: static/listing page (about-us, centres, destinations,
  // blogs, test-prep, study-abroad-destination...) — all resolved via the
  // "pages" collection by slug (with override applied only where needed).
  if (segments.length === 1) {
    const [section] = segments;
    const actualSlug = SLUG_OVERRIDES[section] ?? section;
    return fetchSchemaField(PAGE_ENDPOINT, actualSlug);
  }

  // Two segments: /section/slug -> inner/detail page in the mapped collection
  const [section, slug] = segments;
  const endpoint = COLLECTION_MAP[section];
  if (!endpoint || !slug) return null;

  return fetchSchemaField(endpoint, slug);
}

async function fetchSchemaField(endpoint: string, slug: string) {
  try {
    // Matches getPageSEO's populate shape: populate[seo][populate]=*
    const url =
      `${STRAPI_URL}/api/${endpoint}` +
      `?filters[slug][$eq]=${encodeURIComponent(slug)}` +
      `&populate[seo][populate]=*`;

    const res = await fetch(url, { next: { revalidate: 300 } });
    if (!res.ok) return null;

    const json = await res.json();
    const entry = json?.data?.[0];

    return (
      entry?.seo?.schema ??
      entry?.schema ??
      entry?.attributes?.seo?.schema ??
      entry?.attributes?.schema ??
      null
    );
  } catch (err) {
    console.error("Schema fetch error:", err);
    return null;
  }
}