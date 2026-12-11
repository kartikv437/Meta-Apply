import { eduApplyFetch } from "@/lib/eduApplyClient";
import { ProgramInfo } from "@/types/university";
interface RawProgram {
  id: string;
  name: string | null;
  institutionName: string | null;
  universityName: string | null;
  universityId: string | null;
  categoryName: string;
  degreeName: string | null;
  applicationFee: number | null;
  currency: string | null;
  duration: number | null;
  countryName: string | null;
  programLevelName: string | null;
  programAttributes: string | null;
  programType: string | null;
  applyNowURL: string | null;
  [key: string]: unknown;
}

export interface ProgramRecord extends ProgramInfo {
  id: string;
  /** Confirmed FK to a university record's `id` */
  universityId: string | null;
  /** No longer used for matching (see universityCourseService.ts) — kept
   * only in case it's useful for display/debugging later. */
  universityNameFallback: string | null;
}

function mapProgram(raw: RawProgram): ProgramRecord {
  return {
    id: raw.id,
    name: raw.name ?? null,
    degreeName: raw.degreeName,
    categoryName: raw.categoryName,
    countryName: raw.countryName,
    duration: raw.duration,
    applicationFee: raw.applicationFee ?? null,
    currency: raw.currency ?? null,
    programLevelName: raw.programLevelName ?? null,
    programAttributes: raw.programAttributes ?? null,
    programType: raw.programType ?? null,
    universityId: raw.universityId ?? null,
    universityNameFallback: raw.universityName ?? raw.institutionName ?? null,
    applyNowURL: raw.applyNowURL ?? null,
  };
}

export interface ProgramSearchParams {
  limit?: number;
  offset?: number;
}

export interface ProgramSearchResult {
  programs: ProgramRecord[];
  /**
   * Best-effort "is there another page?" flag. Confirm whether this
   * endpoint's pageInfo is populated (unlike /Search/Program, which always
   * returned null) — if it has a real total count, switch to using that
   * instead of this length-based heuristic.
   */
  hasMore: boolean;
}

export async function getPrograms(params: ProgramSearchParams = {}): Promise<ProgramSearchResult> {
  const { limit = 10, offset = 0 } = params;

  // This endpoint only needs offset/limit — none of the extra filter flags
  // /Search/Program required (isFavourite, StemCourse, etc.) apply here.
  const query = new URLSearchParams({
    offset: String(offset),
    limit: String(limit),
  });

  const res = await eduApplyFetch(`/external/programs?${query.toString()}`, {
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch programs: ${res.status} ${res.statusText}`);
  }

  const json = await res.json();

  // Defensive unwrap — handles both a bare array and a { data: [...] }
  // envelope, matching the same pattern used for /external/universities.
  const rawList: RawProgram[] = Array.isArray(json) ? json : Array.isArray(json?.data) ? json.data : [];

  return {
    programs: rawList.map(mapProgram),
    hasMore: rawList.length === limit,
  };
}

export async function getAllPrograms(): Promise<ProgramRecord[]> {
  const BATCH_SIZE = 2000;
  const CONCURRENCY = 5;
  const SAFETY_CAP = 100000; // hard stop so a misbehaving API can't loop forever

  let all: ProgramRecord[] = [];
  let offset = 0;
  let hasMore = true;

  while (hasMore && offset < SAFETY_CAP) {
    const offsets = Array.from({ length: CONCURRENCY }, (_, i) => offset + i * BATCH_SIZE);

    const results = await Promise.all(
      offsets.map((o) => getPrograms({ limit: BATCH_SIZE, offset: o })),
    );
    

    for (const { programs, hasMore: pageHasMore } of results) {
      all = all.concat(programs);
      if (!pageHasMore) {
        hasMore = false;
      }
    }

    offset += BATCH_SIZE * CONCURRENCY;
  }

  return all;
}