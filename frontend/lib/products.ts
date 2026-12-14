export interface ApiProduct {
  id: string;
  isActive: boolean;
  verticalName: string | null;
  categoryName: string | null;
  productName: string;
  productCode: string;
  sacCode: string | null;
  overview: string | null;
  facultyDetails: string | null;
  featuredOrder: number;
  brochureLink: string | null;
  basePrice: number;
  discountTypeName: string | null;
  discountValue: number;
  discountedPrice: number | null;
  durationValue: number;
  durationUnitName: string | null;
  modeOfStudyName: string | null;
  levelDifficultyName: string | null;
  whatsIncluded: string | null;
  deliverables: string | null;
  onlinePortal: boolean;
  minimumRequirements: string | null;
  featureName: string | null;
  downloadSharedAccessURI: string | null;
}

export interface ProductsResponse {
  status: number;
  data: ApiProduct[];
  message: string;
  pageInfo: {
    totalRecords: number;
  };
}

export interface Product {
  id: string;
  title: string;
  packageName: string;
  description: string;
  image: string;
  category: string;
  price: number;
  originalPrice: number;
  discount: number;
  duration: string;
  features: string[];
  productLevel: string;
}