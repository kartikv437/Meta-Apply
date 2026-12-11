export type ApproxField = "living" | "visa" | "tuition" | "total";

export interface CountryData {
  flag: string;
  currency: string;
  currencyCode: string;
  living: string; 
  visa: string;
  approxFields?: ApproxField[];
  courses: Record<string, string>; 
}

export interface CostRange {
  min: number;
  max: number;
}

export interface CalculationResult {
  living: CostRange;
  visa: CostRange;
  tuition: CostRange;
  total: CostRange;
}