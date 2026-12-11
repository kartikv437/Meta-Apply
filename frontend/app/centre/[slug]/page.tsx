import HeroBanner from "@/components/banner/HeroBanner";
import AutoOpenCentrePopup from "@/components/common/AutoOpenCentrePopup";
import FAQSection from "@/components/sections/FAQSection";
import GlobalJourneyCTA from "@/components/sections/GlobalJourneyCTA";
import CentreFactsSection from "@/components/sections/Pages/centreInner/CentreFactsSection";
import CentreGallery from "@/components/sections/Pages/centreInner/CentreGallery";
import EndToEnd from "@/components/sections/Pages/centreInner/EndToEnd";
import SocialPlatformSectionCentre from "@/components/sections/Pages/centreInner/SocialPlatformSectionCentre";
import PopularDestinations from "@/components/sections/PopularDestinations";
import StudyCentreSlider from "@/components/sections/StudyCentreSlider";
import SuccessStories from "@/components/sections/SuccessStories";
import { baseForm } from "@/config/forms/base.form";
import { generateSEO } from "@/lib/seo";
import { getServices } from "@/services/httpServices";

type Props = {
  params: Promise<{
    slug: string;
  }>;
  searchParams: Promise<{
    popup?: string;
  }>;
};

async function getCentreData(slug: string) {
  const response = await getServices("/centres", {
    filters: { slug: { $eq: slug } },
    populate: {
      seo: { populate: "*" },
      hero: { populate: "*" },
      gallerySection: { populate: "*" },
      centreImage: { populate: "*" },
    },
  });
  return response?.data?.data?.[0] || null;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const centreData = await getCentreData(slug);
  return generateSEO(centreData?.seo);
}

const CentreDetailPage = async ({ params, searchParams  }: Props) => {
  const { slug } = await params;

  const { popup } = await searchParams;

  const shouldAutoOpen = popup === "true";

  const centreData = await getCentreData( slug );

  if (!centreData) {
    return <h2>No Centre Found</h2>;
  }

  const CentreInnerForm = {
    ...baseForm,

    formId: `${centreData.slug}`,

    extraPayload: {
      mx_Program_Products: "Study Abroad",
      mx_Marketing_Pages: "centre",
      mx_Marketing_Sub_Pages: centreData.slug,
    },
  };

  return (
    <>
    <AutoOpenCentrePopup
      shouldOpen={shouldAutoOpen}
      form={CentreInnerForm}
    />
    
      <HeroBanner
        slug={centreData.slug}
        heroData={centreData.hero}
        isList={true}
        leftComponentWidth={"60%"}
        rightMaxWidth={480}
        alignSelf="flex-end"
        size="large"
        minHeight={{ xs: 400, sm: 400, lg: 700 }}
        hasPopupForm
        popupForm={CentreInnerForm}
      />

      <EndToEnd />

      <CentreFactsSection data={centreData} popupForm={CentreInnerForm}/>

      <CentreGallery gallery={centreData?.gallerySection} />

      <PopularDestinations />

      <GlobalJourneyCTA
        title="Visit Us for a Free 1:1 Counselling Session"
        buttonText="Book a Visit"
        popupForm={CentreInnerForm}
      />

      <SuccessStories page={centreData.slug} />

      <StudyCentreSlider
        disablePadding
        title="Other"
        highlight="Study Abroad Centres"
      />

      <FAQSection page={centreData.slug} />

      <SocialPlatformSectionCentre
        facebookUrl={centreData.facebookLink}
        instagramUrl={centreData.instaLink}
      />
    </>
  );
};

export default CentreDetailPage;
