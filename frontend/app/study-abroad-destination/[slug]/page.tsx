import HeroBanner from "@/components/banner/HeroBanner";
import CalculatorsSection from "@/components/sections/CalculatorsSection";
import CTASectionCommon from "@/components/sections/CTASectionCommon";
import FAQSection from "@/components/sections/FAQSection";
import MetaapplyProcess from "@/components/sections/MetaapplyProcess";
import DestinationBlogs from "@/components/sections/Pages/studyAbroad/DestinationBlogs";
import DestinationPageClient from "@/components/sections/Pages/studyAbroad/DestinationPageClient";
import ScholarshipProgrammes from "@/components/sections/Pages/studyAbroad/ScholarshipProgrammes";
import StudentTrust from "@/components/sections/Pages/studyAbroad/StudentTrust";
import TopUniversities from "@/components/sections/Pages/studyAbroad/TopUniversities";
import DestinationGuideStrip from "@/components/sections/Pages/studyAbroad/Destinationguidestrip";
import {
  fetchDestinations,
  fetchDestinationBySlug,
} from "@/services/destination";
import { notFound } from "next/navigation";
import { generateSEO } from "@/lib/seo";
import { baseForm } from "@/config/forms/base.form";

export async function generateStaticParams() {
  const pages = await fetchDestinations();

  return pages.map((item: any) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}) {

  const { slug } =
    await params;

  const data =
    await fetchDestinationBySlug(
      slug
    );

  return generateSEO(
    data?.seo
  );
}

export default async function DestinationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const data = await fetchDestinationBySlug(slug);

  if (!data) {
    notFound();
  }

  const countryName = data.title.replace("Study in ", "");

  const countrySlug = data.slug;

  const destinationForm = {
    ...baseForm,

    formId: `destination-${countrySlug}`,

    extraPayload: {
      mx_Program_Products: "Study Abroad",
      mx_Marketing_Pages: "study-abroad-destination",
      mx_Marketing_Sub_Pages: data.slug,
    },
  };

  const hideTopUniversitiesFor = ["study-in-poland", "study-in-guyana", "study-in-caribbean-islands"];

  return (
    <>
      <HeroBanner
        heroData={data.hero}
        minHeight={{ xs: 300, sm: 400, lg: 650 }}
        contentBottomMargin={{xs:3,md:7}}
        width="100%"
        hasPopupForm
        popupForm={destinationForm}
        descriptionWidth="40%"
      />

      <DestinationPageClient data={data} countryName={countryName} countrySlug={countrySlug}/>

      <StudentTrust formSchema={destinationForm} />

      {/* Only renders when topUniversities has data */}
      {!!(data?.topUniversities?.length) && !hideTopUniversitiesFor.includes(countrySlug) && (
        <TopUniversities data={data.topUniversities} countryName={countryName} />
      )}

      <ScholarshipProgrammes data={data} sx={["study-in-poland", "study-in-guyana", "study-in-caribbean-islands"].includes(countrySlug)? { mt: { xs: 8, md: 11.25 } }: undefined}/>

      <CalculatorsSection />

      <MetaapplyProcess />

      <DestinationBlogs destinationTitle={data.title} countryName={countryName} />

      <FAQSection page={`${countrySlug}`} disablePadding />

      <CTASectionCommon title="Ready to begin your Journey?" description="Explore top universities, programs, and opportunities in UK aligned with your future goals." buttonText="Talk to Our Experts" image="/study-abroad/Inner-pages/CTA-Girl.webp" ImageWidth="439px"
        sectionSx={{
          minHeight: {
            xs: "auto",
            md: 420,
            lg: 475,
          },
          px: {
            xs: 3,
            sm: 4,
            md: 6,
            lg: 10,
          },
          pt: {
            xs: 5,
            sm: 6,
            md: 7,
            lg: 9,
          },
          pb: {
            xs: 0,
            md: 10,
            lg: 14.5,
          },
          borderRadius: {
            xs: "0 32px 0 32px",
            sm: "0 40px 0 40px",
            lg: "0 80px 0 80px",
          },
        }}
        contentSx={{
          maxWidth: {
            xs: "100%",
            md: "55%",
            lg: "60%",
          },

          position: "relative",
          zIndex: 5,

          pb: {
            xs: 35,
            sm: 45,
            md: 0,
          },

          "& .MuiTypography-root": {
            wordBreak: "break-word",
          },
           "& h2": {
            mb: {
              xs: 1.2,
              md: 1.5,
            },
          },
        }}
        imageSx={{
          width: {
            xs: 220,
            sm: 260,
            md: 300,
            lg: 420,
          },

          height: {
            xs: 260,
            sm: 320,
            md: 400,
            lg: 535,
          },

          right: {
            xs: "50%",
            md: 60,
            lg: 50,
          },

          transform: {
            xs: "translateX(50%)",
            md: "none",
          },

          bottom: 0,
        }}
        popupForm={destinationForm}
      />

      {/* Only renders if this destination has a countryGuideLink in popular-destinations */}
      {data.countryGuideLink && (
        <DestinationGuideStrip
          countryGuideLink={data.countryGuideLink}
          destinationId={data.popularDestinationId}
          countrySlug={countrySlug}
        />
      )}
    </>
  );
}
