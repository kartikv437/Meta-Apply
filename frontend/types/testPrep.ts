export interface PricingFeature {
  id: number;
  text: string;
}

export interface PricingPlan {
  id: number;
  title: string;
  subtitle: string;
  price: string;
  oldPrice: string;
  discountText: string;
  buttonURL: string;
  cardColor: string;
  Features: PricingFeature[];
}