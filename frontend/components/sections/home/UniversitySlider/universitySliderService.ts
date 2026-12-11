  import { getServices } from "@/services/httpServices";

  const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL!;

  export interface UniversitySlide {
    id: number;
    order: number;
    title: string;
    description: string;
    backgroundType: "color" | "image";
    backgroundColor?: string;
    applyNowUrl?: string;
    openInNewTab: boolean;
    leftImage?: string;
    backgroundImage?: string;
    badgeClass?: string;
    badgeTitle?: string;
    textColor?: string;
  }

  export interface UniversitySliderData {
    sectionTitle: string;
    slides: UniversitySlide[];
  }

  /* ---------- API TYPES ---------- */

  interface ApiMedia {
    url: string;
  }

  interface ApiSlide {
    id: number;
    order: string;
    title: string;
    description: string;
    backgroundType: "color" | "image";
    backgroundColor?: string;
    applyNowUrl?: string;
    openInNewTab?: boolean | null;
    leftImage?: ApiMedia | null;
    backgroundImage?: ApiMedia | null;
    badgeClass?: string;
    badgeTitle?: string;
    textColor?: string;
  }

  interface ApiUniversitySlider {
    sectionTitle: string;
    slides: ApiSlide[];
  }

  export async function getUniversitySlider(): Promise<UniversitySliderData | null> {
    const response = await getServices("/university-slider", {
      "populate[slides][populate]": "*",
    });

    if (!response.isSuccess || !response.data?.data) {
      return null;
    }

    const data = response.data.data as ApiUniversitySlider;

    return {
      sectionTitle: data.sectionTitle,
      slides: data.slides
        .map(
          (slide): UniversitySlide => ({
            id: slide.id,
            order: Number(slide.order),
            title: slide.title,
            description: slide.description,
            backgroundType: slide.backgroundType,
            backgroundColor: slide.backgroundColor,
            applyNowUrl: slide.applyNowUrl,
            badgeTitle: slide.badgeTitle,
            badgeClass: slide.badgeClass,
            openInNewTab: slide.openInNewTab ?? false,
            textColor: slide.textColor,

            leftImage: slide.leftImage
              ? `${STRAPI_URL}${slide.leftImage.url}`
              : undefined,

            backgroundImage: slide.backgroundImage
              ? `${STRAPI_URL}${slide.backgroundImage.url}`
              : undefined,
          })
        )
        .sort((a, b) => a.order - b.order),
    };
  }