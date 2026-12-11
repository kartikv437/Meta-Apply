// Field mapping reference (confirmed with backend):
// ── University API ──
//   universityName    -> card university name
//   universityLogo    -> card logo
//   city              -> "Campus city"
//   availableIntake   -> Intakes (comma-separated string, e.g. "January,December")
//   entryRequirements -> Entry Requirements (string, e.g. "UG - 55 PG - 65")
//   avgTuitionMaxFee  -> Gross Tuition Fee
//   currency          -> currency for avgTuitionMaxFee only (see program.currency below for Application Fee)
// ── Program API ──
//   name              -> card program/course title (was degreeName — switched
//                         per instruction; degreeName kept only for search
//                         matching, see useUniversityFilters.ts)
//   applicationFee    -> Application Fee (was university.applicationMaxFee —
//                         switched to the program-level fee, which is
//                         per-program rather than a university-wide range)
//   currency          -> currency for applicationFee specifically (program's
//                         own currency field, independent from the
//                         university's tuition currency above)
//   categoryName      -> Courses filter
//   countryName       -> country / destination filter
//   duration          -> Duration (months)
//   universityId      -> confirmed FK joining a program to its university
//   programLevelName  -> Degree filter, via a confirmed mapping table (see
//                         lib/filterOptions.ts: mapProgramLevelToDegree)
//
// The Degree filter is NOT derived by parsing degreeName text anymore —
// programLevelName is a real field with a confirmed mapping to degree
// levels (Postgraduate -> Master's, Undergraduate -> Bachelor's, etc).
// Any programLevelName not in that table (e.g. "Pathway Program") has no
// defined degree level and is simply excluded from the Degree filter.
//
// One thing that still has NO field at all, because no real data backs it:
//   - "100% Placement Assistance" badge — removed entirely. There's no
//     field on either API to derive this from. Re-add only once backend
//     provides a real boolean field.

export interface UniversityInfo {
  universityName: string;
  universityLogo: string | null;
  city: string | null;
  availableIntake: string | null; // comma-separated, e.g. "January,May"
  entryRequirements: string | null;
  avgTuitionMinFee: number | null;
  avgTuitionMaxFee: number | null;
  currency: string | null; // currency for avgTuitionMaxFee
}

export interface ProgramInfo {
  name: string | null; // -> card title (primary)
  degreeName: string | null; // kept for search matching only, not displayed as the title anymore
  categoryName: string;
  countryName: string | null;
  duration: number | null; // months
  applicationFee: number | null; // -> Application Fee
  currency: string | null; // currency for applicationFee, independent from university.currency
  programLevelName: string | null; // -> Degree filter, via mapProgramLevelToDegree
  programAttributes: string | null;
  programType: string | null;
  applyNowURL: string | null;
}

export interface UniversityCourseRecord {
  id: string;
  university: UniversityInfo;
  program: ProgramInfo;
}