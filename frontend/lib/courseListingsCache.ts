import { UniversityCourseRecord } from "@/types/university";
import {
  getInitialUniversityCourseListings,
  getUniversityCourseListings,
} from "@/services/universityCourseService";

type CacheState = {
  data: UniversityCourseRecord[] | null;
  fetchedAt: number | null;
  inFlight: Promise<UniversityCourseRecord[]> | null;
};

const state: CacheState = { data: null, fetchedAt: null, inFlight: null };

const FULL_REFRESH_INTERVAL_MS = 5 * 60 * 1000;

export function getCachedFullListings(): UniversityCourseRecord[] | null {
  return state.data;
}

export function isFullCacheStale(): boolean {
  if (state.data === null || state.fetchedAt === null) return true;
  return Date.now() - state.fetchedAt > FULL_REFRESH_INTERVAL_MS;
}

export function triggerFullListingsRefresh(): Promise<UniversityCourseRecord[]> {
  if (state.inFlight) return state.inFlight;
  if (!isFullCacheStale()) return Promise.resolve(state.data as UniversityCourseRecord[]);

  state.inFlight = getUniversityCourseListings()
    .then((records) => {
      state.data = records;
      state.fetchedAt = Date.now();
      return records;
    })
    .catch((err) => {
      console.error("[courseListingsCache] background full refresh failed:", err);
      throw err;
    })
    .finally(() => {
      state.inFlight = null;
    });

  return state.inFlight;
}

export async function getListingsForPage(): Promise<{
  records: UniversityCourseRecord[];
  isFullDataset: boolean;
}> {
  const cached = getCachedFullListings();

  if (cached && !isFullCacheStale()) {
    return { records: cached, isFullDataset: true };
  }

  void triggerFullListingsRefresh().catch(() => {});

  if (cached) {
    return { records: cached, isFullDataset: true };
  }

  const initial = await getInitialUniversityCourseListings();
  return { records: initial, isFullDataset: false };
}

export async function getFullListings(): Promise<UniversityCourseRecord[]> {
  const cached = getCachedFullListings();
  if (cached && !isFullCacheStale()) return cached;
  return triggerFullListingsRefresh();
}