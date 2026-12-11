import { useEffect, useMemo, useState } from "react";
import { UniversityCourseRecord } from "@/types/university";
import { mapProgramLevelToDegree } from "@/lib/filterOptions";
import { countryNamesForDestination } from "@/lib/Destinationmapping";

import {
  DESTINATION_OPTIONS,
  DEGREE_OPTIONS,
  INTAKE_OPTIONS,
} from "@/constants/filterOptions";
import {
  coursesByDegree,
  ALL_COURSE_OPTIONS,
  DegreeType,
} from "@/constants/coursesByDegree";

const PAGE_SIZE = 20;
const normalize = (s: string) => s.replace(/\s+/g, " ").trim();

export interface UniversityFiltersInitialState {
  destinations?: string[];
  categories?: string[];
  degrees?: string[];
  intakes?: string[];
  search?: string;
}

export function useUniversityFilters(
  records: UniversityCourseRecord[],
  initial?: UniversityFiltersInitialState,
) {
  const [search, setSearch] = useState(initial?.search ?? "");
  const [destinations, setDestinations] = useState<string[]>(
    initial?.destinations ?? [],
  );
  const [categories, setCategories] = useState<string[]>(
    initial?.categories ?? [],
  );
  const [degrees, setDegrees] = useState<string[]>(initial?.degrees ?? []);
  const [selectedIntakes, setSelectedIntakes] = useState<string[]>(
    initial?.intakes ?? [],
  );
  const [page, setPage] = useState(1);

  const toggle = (
    list: string[],
    setList: (v: string[]) => void,
    value: string,
  ) =>
    setList(
      list.includes(value) ? list.filter((v) => v !== value) : [...list, value],
    );

  useEffect(() => {
    setSearch(initial?.search ?? "");
    setDestinations(initial?.destinations ?? []);
    setCategories(initial?.categories ?? []);
    setDegrees(initial?.degrees ?? []);
    setSelectedIntakes(initial?.intakes ?? []);
    setPage(1);
  }, [initial]);

  const categoryOptions = useMemo(() => {
    if (degrees.length === 0) return ALL_COURSE_OPTIONS;
    const combined = new Set<string>();
    degrees.forEach((d) => {
      const list = coursesByDegree[d as DegreeType];
      if (list) list.forEach((c) => combined.add(c));
    });
    return Array.from(combined);
  }, [degrees]);

  useEffect(() => {
    setCategories((prev) => prev.filter((c) => categoryOptions.includes(c)));
  }, [categoryOptions]);

  const filtered = useMemo(() => {
    return records.filter(({ university: u, program: p }) => {
      const searchTarget =
        `${u.universityName} ${p.name ?? ""} ${p.degreeName ?? ""}`.toLowerCase();
      const matchesSearch =
        !search || searchTarget.includes(search.toLowerCase());

      const countryName = p.countryName;

      const matchesDestination =
        destinations.length === 0 ||
        (countryName != null &&
          destinations.some((d) => {
            const normalizedCountry = normalize(countryName).toLowerCase();
            const mappedNames = countryNamesForDestination(d);
            return (
              mappedNames.some(
                (name) => normalize(name).toLowerCase() === normalizedCountry,
              ) || normalize(d).toLowerCase() === normalizedCountry
            );
          }));
      const degreeName = p.degreeName;
      const matchesCategory =
        categories.length === 0 ||
        (degreeName != null &&
          categories.some((c) => normalize(c) === normalize(degreeName)));

      const derivedLevel = mapProgramLevelToDegree(p.programLevelName);
      const matchesDegree =
        degrees.length === 0 ||
        (derivedLevel != null && degrees.includes(derivedLevel));

      const recordIntakes =
        u.availableIntake?.split(",").map((s) => s.trim()) ?? [];
      const matchesIntake =
        selectedIntakes.length === 0 ||
        selectedIntakes.some((i) => recordIntakes.includes(i));

      return (
        matchesSearch &&
        matchesDestination &&
        matchesCategory &&
        matchesDegree &&
        matchesIntake
      );
    });
  }, [records, search, destinations, categories, degrees, selectedIntakes]);

  // PAGINATION — runs over the FILTERED set (the complete, fully-fetched
  // dataset minus whatever the active filters excluded). Page count and
  // contents always reflect the currently active filters.
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  // Reset to page 1 whenever filters/search change — otherwise a user
  // could be on page 4, apply a filter that leaves 1 page of results, and
  // see a blank page instead of being bounced back to page 1.
  useEffect(() => {
    setPage(1);
  }, [search, destinations, categories, degrees, selectedIntakes]);

  // Defensive clamp — if `records` itself changes (e.g. a fresh server
  // fetch on next page load) and total pages shrinks below the current
  // page, snap back rather than rendering an out-of-range empty slice.
  useEffect(() => {
    setPage((p) => Math.min(p, totalPages));
  }, [totalPages]);

  const paginated = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  const clearAll = () => {
    setDestinations([]);
    setCategories([]);
    setDegrees([]);
    setSelectedIntakes([]);
  };

  return {
    search,
    setSearch,
    destinations,
    categories,
    degrees,
    selectedIntakes,
    destinationOptions: DESTINATION_OPTIONS,
    categoryOptions,
    intakeOptions: INTAKE_OPTIONS,
    degreeOptions: DEGREE_OPTIONS,
    filtered,
    paginated,
    page,
    setPage,
    totalPages,
    pageSize: PAGE_SIZE,
    toggleDestination: (v: string) => toggle(destinations, setDestinations, v),
    toggleCategory: (v: string) => toggle(categories, setCategories, v),
    toggleDegree: (v: string) => toggle(degrees, setDegrees, v),
    toggleIntake: (v: string) => toggle(selectedIntakes, setSelectedIntakes, v),
    clearAll,
  };
}