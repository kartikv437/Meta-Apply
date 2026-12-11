"use client";

import { useEffect, useState } from "react";
import BaseBanner from "./BaseBanner";
import BannerContent from "./BannerContent";
import BannerImage from "./BannerImage";
import { getServices } from "@/services/httpServices";
import { FormField }
from "@/components/forms/DynamicLeadForm";

type PopupFormConfig = {
  formId: string;
  formHeading?: string;
  programProduct?: string;
  marketingPage?: string;
  fields: FormField[];
  submitLabel?: string;
  extraPayload?: Record<string, string>;
};

type Props = {
  slug?: string;
  heroData?: any;
  minHeight?: any;
  size?: "default" | "medium" | "large";
  leftExtra?: React.ReactNode;
  disableSectionPadding?: boolean;
  rightMaxWidth?: any;
  alignSelf?: string;
  rightComponent?: React.ReactNode;
  width?: string;
  leftComponentWidth?:  string | number;
  isList?: boolean;
  hasPopupForm?: boolean;
  popupForm?: PopupFormConfig;
  descriptionWidth?: string;
  pb?:any;
  pt?:any;
  contentBottomMargin?:any;
  titleFontSize?: {
    xs?: number | string;
    sm?: number | string;
    md?: number | string;
    lg?: number | string;
  };
};

export default function HeroBanner({
  slug,
  heroData,
  minHeight,
  size,
  leftExtra,
  disableSectionPadding,
  rightMaxWidth,
  alignSelf,
  rightComponent,
  width,
  leftComponentWidth,
  isList=false,
  hasPopupForm,
  popupForm,
  descriptionWidth,
  pb,
  pt,
  contentBottomMargin,
  titleFontSize,
}: Props) {
  const [hero, setHero] = useState<any>(heroData || null);

  useEffect(() => {
    if (heroData) {
      setHero(heroData);
      return;
    }

    if (!slug) return;

    const fetchData = async () => {
      const res = await getServices("/pages", {
        filters: { slug: { $eq: slug } },
        populate: {
          hero: {
            populate: ["logo", "rightImage", "backgroundImage"],
          },
        },
      });

      if (res.isSuccess) {
        const page = res.data.data[0];
        setHero(page?.hero);
      }
    };

    fetchData();
  }, [slug, heroData]);

  const BASE_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

  const getImageUrl = (media: any) => {
    if (!media?.url) return "";
    if (media.url.startsWith("http")) return media.url;
    return `${BASE_URL}${media.url}`;
  };

  if (!hero) return null;

  return (
    <BaseBanner
      backgroundImage={getImageUrl(hero.backgroundImage)}
      overlay={hero.overlay}
      minHeight={minHeight}
      disableSectionPadding={disableSectionPadding}
      rightMaxWidth={rightMaxWidth}
      alignSelf={alignSelf}
      width={width}
      pb={pb}
      pt={pt}
      left={
        <>
          <BannerContent
            logo={getImageUrl(hero.logo)}
            showLogo={hero.showLogo}
            title={hero.title}
            highlight={hero.highlight}
            description={hero.description}
            ctaText={hero.ctaText}
            ctaUrl={hero.ctaUrl}
            ctaTarget={hero.ctaTarget}
            textColor={hero.textColor}
            size={size}
            slug={slug}
            leftComponentWidth={leftComponentWidth}
            isList={isList}
            hasPopupForm={hasPopupForm}
            popupForm={popupForm}
            descriptionWidth={descriptionWidth}
            contentBottomMargin={contentBottomMargin}
            titleFontSize={titleFontSize}
          />

          {leftExtra}
        </>
      }
      right={
        rightComponent
          ? rightComponent
          : hero.rightImage && (
              <BannerImage src={getImageUrl(hero.rightImage)} />
            )
      }
    />
  );
}
