export interface ServiceCard {
  title: string;
  description: string;
}

export interface HeroBanner {
  title?: string;
  highlight?: string;
  description?: string;
  ctaText?: string;
  ctaUrl?: string;
  logo?: { url?: string };
  rightImage?: { url?: string };
  backgroundImage?: { url?: string };
  overlay?: boolean;
  showLogo?: boolean;
}

export interface SeoComponent {
  metaTitle?: string;
  metaDescription?: string;
}

export interface SeoPageAttributes {
  city: string;
  citySlug: string;
  hero: HeroBanner;
  aboutHeading: string;
  aboutDescription: string;
  whyChooseHeadingHighlight: string;
  whyChooseBody: string;
  services: ServiceCard[];
  coursesContent: string;
  scholarshipsContent: string;
  visaContent: string;
  sectorsContent: string;
  seo?: SeoComponent;
}