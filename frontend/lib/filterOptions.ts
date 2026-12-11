/**
 * This file now holds only the DEGREE MAPPING LOGIC — matching real data
 * against a filter selection. The filter OPTION LISTS themselves (what
 * checkboxes/pills actually appear in the sidebar) moved to
 * constants/filterOptions.ts as fixed lists, since there's no lookup API
 * for "all possible destinations/categories" in your system.
 *
 * mapProgramLevelToDegree is still real logic, not static data: it's a
 * confirmed mapping from the actual `programLevelName` field on each
 * program record to a Degree filter value, used at filter-matching time
 * in hooks/useUniversityFilters.ts.
 */

/**
 * Confirmed mapping from the real `programLevelName` field to the Degree
 * filter's display values. Any programLevelName not in this table (e.g.
 * "Pathway Program", "English Language Program", "Foundation Program" —
 * all present in your sample data) has no defined degree level and maps to
 * null, meaning those programs simply won't match any Degree filter
 * selection. If backend adds more programLevelName values later, add them
 * here rather than falling back to any kind of guessing.
 */
const PROGRAM_LEVEL_TO_DEGREE: Record<string, string> = {
  postgraduate: "Master's",
  undergraduate: "Bachelor's",
  "pg diploma/certificate": "Diploma",
  "ug diploma/certificate/associate degree": "Diploma",
  "mbbs/medicine": "Medical",
  "integrated program (ug+pg)": "Bachelor's",
  doctorate: "PHD",
};

export function mapProgramLevelToDegree(programLevelName: string | null): string | null {
  if (!programLevelName) return null;
  return PROGRAM_LEVEL_TO_DEGREE[programLevelName.trim().toLowerCase()] ?? null;
}