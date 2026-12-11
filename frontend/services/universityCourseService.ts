import { getAllUniversities } from "./universityService";
import { getAllPrograms, getPrograms } from "./programService";
import type { UniversityRecord } from "./universityService";
import type { ProgramRecord } from "./programService";
import { UniversityCourseRecord } from "@/types/university";

const INITIAL_PROGRAM_PAGE_SIZE = 1000;
let universitiesCache: { data: UniversityRecord[]; fetchedAt: number } | null = null;
const UNIVERSITIES_CACHE_TTL_MS = 10 * 60 * 1000;

async function getCachedUniversities(): Promise<UniversityRecord[]> {
  if (universitiesCache && Date.now() - universitiesCache.fetchedAt < UNIVERSITIES_CACHE_TTL_MS) {
    return universitiesCache.data;
  }
  const data = await getAllUniversities();
  universitiesCache = { data, fetchedAt: Date.now() };
  return data;
}

function mergeRecords(
  universities: UniversityRecord[],
  programs: ProgramRecord[],
): UniversityCourseRecord[] {
  const universityById = new Map(universities.map((u) => [u.id, u]));
  const records: UniversityCourseRecord[] = [];

  for (const program of programs) {
    if (!program.universityId) continue;

    const university = universityById.get(program.universityId);
    if (!university) continue;

    records.push({
      id: program.id,
      university: {
        universityName: university.universityName,
        universityLogo: university.universityLogo,
        city: university.city,
        availableIntake: university.availableIntake,
        entryRequirements: university.entryRequirements,
        avgTuitionMaxFee: university.avgTuitionMaxFee,
        avgTuitionMinFee: university.avgTuitionMinFee,
        currency: university.currency,
      },
      program: {
        name: program.name,
        degreeName: program.degreeName,
        categoryName: program.categoryName,
        countryName: program.countryName,
        duration: program.duration,
        applicationFee: program.applicationFee,
        currency: program.currency,
        programLevelName: program.programLevelName,
        programAttributes: program.programAttributes,
        programType: program.programType,
        applyNowURL: program.applyNowURL,
      },
    });
  }

  return records;
}

export async function getInitialUniversityCourseListings(
  limit = INITIAL_PROGRAM_PAGE_SIZE,
): Promise<UniversityCourseRecord[]> {
  const [universities, { programs }] = await Promise.all([
    getCachedUniversities(),
    getPrograms({ limit, offset: 0 }),
  ]);

  return mergeRecords(universities, programs);
}
export async function getUniversityCourseListings(): Promise<UniversityCourseRecord[]> {
  const [universities, programs] = await Promise.all([
    getCachedUniversities(),
    getAllPrograms(),
  ]);

  return mergeRecords(universities, programs);
}