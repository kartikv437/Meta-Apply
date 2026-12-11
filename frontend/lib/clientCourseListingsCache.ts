import { UniversityCourseRecord } from "@/types/university";

let cachedRecords: UniversityCourseRecord[] | null = null;
let fetchedAt: number | null = null;
let inFlight: Promise<UniversityCourseRecord[]> | null = null;
const TTL_MS = 5 * 60 * 1000;
export function getFullCourseListings(): Promise<UniversityCourseRecord[]> {
  if (cachedRecords && fetchedAt !== null && Date.now() - fetchedAt < TTL_MS) {
    return Promise.resolve(cachedRecords);
  }
  if (inFlight) return inFlight;

  inFlight = fetch("/api/university-course-listings")
    .then((res) => {
      if (!res.ok) {
        throw new Error(`Failed to load full listings: ${res.status} ${res.statusText}`);
      }
      const contentType = res.headers.get("content-type") ?? "";
      if (!contentType.includes("application/json")) {
        // Almost always means the route doesn't exist at this path and
        // the server returned its default HTML 404 page instead — a
        // .json() parse attempt on that gives a confusing "Unexpected
        // token '<'" error instead of pointing at the real problem.
        throw new Error(
          `Expected JSON from /api/university-course-listings but got "${contentType}" — the route may be missing or at the wrong path (expected app/api/university-course-listings/route.ts).`,
        );
      }
      return res.json();
    })
    .then((data: { records: UniversityCourseRecord[] }) => {
      cachedRecords = data.records;
      fetchedAt = Date.now();
      return cachedRecords;
    })
    .finally(() => {
      inFlight = null;
    });

  return inFlight;
}