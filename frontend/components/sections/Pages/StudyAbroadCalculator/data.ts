import type { CountryData, CalculationResult, CostRange } from "./types";

export const COUNTRY_DATA: Record<string, CountryData> = {
  UK: {
    flag: "/study-abroad/United-Kingdom.svg",
    currency: "£",
    currencyCode: "GBP",
    living: "13780-10540",
    visa: "558",
    courses: { "Under Graduate": "13000-35000", "Post Graduate": "13000-35000" },
  },
  USA: {
    flag: "/study-abroad/USA.svg",
    currency: "$",
    currencyCode: "USD",
    living: "12000-15000",
    visa: "185",
    approxFields: ["living", "total"],
    courses: { "Under Graduate": "15000-30000", "Post Graduate": "17000-35000" },
  },
  UAE: {
    flag: "/study-abroad/UAE.svg",
    currency: "د.إ",
    currencyCode: "AED",
    living: "12000-15000",
    visa: "5000-11000",
    approxFields: ["living", "visa", "total"],
    courses: { "Under Graduate": "25000-60000", "Post Graduate": "30000-70000" },
  },
  Greece: {
    flag: "/study-abroad/Greece.svg",
    currency: "€",
    currencyCode: "EUR",
    living: "12000",
    visa: "90",
    courses: { "Under Graduate": "10000-15000", "Post Graduate": "10000-15000" },
  },
  Canada: {
    flag: "/study-abroad/Canada.svg",
    currency: "$",
    currencyCode: "CAD",
    living: "22895",
    visa: "85-150",
    courses: {
      Diploma: "14000-21000",
      "Under Graduate": "28000-58000",
      "Post Graduate": "30000-70000",
      "PG Diploma/Certificate": "15000-22000",
    },
  },
  Germany: {
    flag: "/study-abroad/Germany.svg",
    currency: "€",
    currencyCode: "EUR",
    living: "11904",
    visa: "75",
    courses: { "Under Graduate": "5025-13000", "Post Graduate": "7476-15000" },
  },
  Australia: {
    flag: "/study-abroad/Austallia.svg",
    currency: "$",
    currencyCode: "AUD",
    living: "29710",
    visa: "2500",
    courses: { "Under Graduate": "28000-32000", "Post Graduate": "32000-44000" },
  },
  Russia: {
    flag: "/study-abroad/Russia.svg",
    currency: "₽",
    currencyCode: "RUB",
    living: "35000",
    visa: "12600",
    courses: { "Under Graduate": "180000-600000" },
  },
  Uzbekistan: {
    flag: "/study-abroad/Uzbekistan.svg",
    currency: "$",
    currencyCode: "USD",
    living: "1500",
    visa: "300",
    courses: { "Under Graduate": "2800-4000", "Post Graduate": "5500" },
  },
  France: {
    flag: "/study-abroad/France.svg",
    currency: "€",
    currencyCode: "EUR",
    living: "14000",
    visa: "99",
    courses: { "Under Graduate": "7900-15000", "Post Graduate": "12500-30000" },
  },
  Malta: {
    flag: "/study-abroad/Malta.svg",
    currency: "€",
    currencyCode: "EUR",
    living: "12000",
    visa: "150",
    courses: { "Under Graduate": "6000-7000", "Post Graduate": "7000-10000" },
  },
  Hungary: {
    flag: "🇭🇺",
    currency: "€",
    currencyCode: "EUR",
    living: "10000-12000",
    visa: "110",
    courses: { "Under Graduate": "4600-8400", "Post Graduate": "4400-15879" },
  },
  Netherlands: {
    flag: "🇳🇱",
    currency: "€",
    currencyCode: "EUR",
    living: "15000",
    visa: "228",
    courses: { "Under Graduate": "9800-13500", "Post Graduate": "12200-16500" },
  },
  "New Zealand": {
    flag: "🇳🇿",
    currency: "$",
    currencyCode: "NZD",
    living: "20000",
    visa: "850",
    courses: { "Under Graduate": "18000-32000", "Post Graduate": "32000-44000" },
  },
  Ireland: {
    flag: "🇮🇪",
    currency: "€",
    currencyCode: "EUR",
    living: "12000",
    visa: "100",
    courses: { "Under Graduate": "10000-30000", "Post Graduate": "12000-32000" },
  },
  Georgia: {
    flag: "🇬🇪",
    currency: "$",
    currencyCode: "USD",
    living: "6000",
    visa: "20",
    courses: { "Under Graduate": "3000-6000", "Post Graduate": "4500-7000" },
  },
  Singapore: {
    flag: "🇸🇬",
    currency: "$",
    currencyCode: "SGD",
    living: "30000",
    visa: "45",
    courses: { "Under Graduate": "20000-30000", "Post Graduate": "40000-55000" },
  },
  Türkiye: {
    flag: "🇹🇷",
    currency: "$",
    currencyCode: "USD",
    living: "2000",
    visa: "55",
    courses: { "Under Graduate": "4500-22000", "Post Graduate": "5500-12000" },
  },
  Spain: {
    flag: "/study-abroad/Spain.svg",
    currency: "€",
    currencyCode: "EUR",
    living: "15000",
    visa: "85",
    courses: { "Under Graduate": "7650-15550", "Post Graduate": "5800-24450" },
  },
  Switzerland: {
    flag: "🇨🇭",
    currency: "€",
    currencyCode: "EUR",
    living: "22500",
    visa: "80",
    courses: { "Under Graduate": "18000-32000", "Post Graduate": "20000-31000" },
  },
  Malaysia: {
    flag: "/study-abroad/Kyrgyzstan.svg",
    currency: "RM ",
    currencyCode: "RM",
    living: "25000",
    visa: "NA",
    courses: { "Under Graduate": "37000-40000" },
  },
  Albania: {
    flag: "/study-abroad/Kyrgyzstan.svg",
    currency: "€",
    currencyCode: "EUR",
    living: "3000",
    visa: "NA",
    courses: { "Under Graduate": "2000-4000", "Post Graduate": "3000-4500" },
  },
  Austria: {
    flag: "/study-abroad/Kyrgyzstan.svg",
    currency: "€",
    currencyCode: "EUR",
    living: "9465-14065",
    visa: "212",
    courses: { "Under Graduate": "15400-23478", "Post Graduate": "12000-20400" },
  },
  Monaco: {
    flag: "/study-abroad/Kyrgyzstan.svg",
    currency: "€",
    currencyCode: "EUR",
    living: "15000-20000",
    visa: "76",
    courses: { "Under Graduate": "8000-12000"},
  },
  Scotland: {
    flag: "/study-abroad/Kyrgyzstan.svg",
    currency: "£",
    currencyCode: "GBP",
    living: "10539",
    visa: "558",
    courses: { "Under Graduate": "16000-35000", "Post Graduate": "16000-35000" },
  },
  Guyana: {
    flag: "/study-abroad/Kyrgyzstan.svg",
    currency: "$",
    currencyCode: "USD",
    living: " 5000-10000",
    visa: "100",
    courses: { "Under Graduate": "5000-11000", "Post Graduate": "5000-11000" },
  },
  Kyrgyzstan: {
    flag: "/study-abroad/Kyrgyzstan.svg",
    currency: "$",
    currencyCode: "USD",
    living: "1500",
    visa: "300",
    courses: { "Under Graduate": "2800-4000", "Post Graduate": "5500" },
  },
  "West Indies": {
    flag: "/study-abroad/Kyrgyzstan.svg",
    currency: "$",
    currencyCode: "USD",
    living: "15000",
    visa: "150",
    courses: { "Under Graduate": "4000-10000", "Post Graduate": "8000-15000" },
  },
  "South Korea": {
    flag: "/study-abroad/Kyrgyzstan.svg",
    currency: "$",
    currencyCode: "USD",
    living: "20000",
    visa: "60-80",
    courses: { "Under Graduate": "7500-12500", "Post Graduate": "9500-27500" },
  },
  "Caribbean Islands": {
    flag: "/study-abroad/Kyrgyzstan.svg",
    currency: "$",
    currencyCode: "USD",
    living: "10000",
    visa: "76-323",
    courses: { "Under Graduate": "4000-10000", "Post Graduate": "8000-15000" },
  },
  
  
};

/** Quick-pick tiles shown under "Popular Countries" (rest reachable via the dropdown). */
export const POPULAR_COUNTRIES: string[] = [
  "UK",
  "USA",
  "UAE",
  "Greece",
  "Canada",
  "Germany",
  "Australia",
  "Russia",
  "Uzbekistan",
  "France",
];

/** All program labels that appear anywhere in the dataset, in display order. */
export const ALL_PROGRAMS: string[] = ["Diploma", "Under Graduate", "Post Graduate", "PG Diploma/Certificate"];

/** "13000-35000" -> {min:13000, max:35000}. Single values -> {min:n, max:n}. */
export function parseRange(value: string): CostRange {
  if (value === "NA") return { min: 0, max: 0 };

  if (value.includes("-")) {
    const [min, max] = value.split("-").map(Number);
    return { min, max };
  }
  const n = parseFloat(value);
  return { min: n, max: n };
}

export function formatRange(range: CostRange, currency: string): string {
  const format = (amount: number) => `${currency}${amount.toLocaleString()}`;
  return range.min === range.max ? format(range.min) : `${format(range.min)}-${format(range.max)}`;
}

/** Returns null if the program doesn't exist for this country (shouldn't happen via the UI). */
export function calculateCosts(countryData: CountryData, program: string): CalculationResult | null {
  const tuitionValue = countryData.courses[program];
  if (!tuitionValue) return null;

  const living = parseRange(countryData.living);
  const visa = parseRange(countryData.visa);
  const tuition = parseRange(tuitionValue);
  const total = {
    min: living.min + visa.min + tuition.min,
    max: living.max + visa.max + tuition.max,
  };

  return { living, visa, tuition, total };
}