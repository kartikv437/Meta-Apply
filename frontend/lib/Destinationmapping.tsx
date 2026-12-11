// lib/destinationMapping.ts
//
// Maps each DESTINATION_OPTIONS label (short/marketing-friendly) to the
// real `countryName` value(s) returned by the API. Needed because the
// sidebar shows "UK"/"USA"/"Europe" but the actual data holds full
// official names like "United Kingdom of Great Britain and Northern
// Ireland". "Europe" is a region, not a single country, so it maps to a
// list.
//
// ⚠️ This list is built only from countries visible in the current sample
// data (India, USA, UK, Malta). Before shipping, pull the FULL distinct
// list of countryName values from the real database and reconcile it
// against every DESTINATION_OPTIONS label — there are almost certainly
// countries (and possibly options) missing here.

const DESTINATION_TO_COUNTRY_NAMES: Record<string, string[]> = {
  UK: ["United Kingdom of Great Britain and Northern Ireland"],
  USA: ["United States of America"],
  Germany: ["Germany"],
  UAE: ["United Arab Emirates"],
  Greece: ["Greece"],
  Australia: ["Australia"],
  India: ["India"],
  Europe: [
    "Germany",
    "Greece",
    "United Kingdom of Great Britain and Northern Ireland",
    "Malta",
  ],
};

export function countryNamesForDestination(destination: string): string[] {
  return DESTINATION_TO_COUNTRY_NAMES[destination] ?? [];
}