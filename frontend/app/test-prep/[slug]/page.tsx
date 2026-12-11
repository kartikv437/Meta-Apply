import CTASectionCommon from "@/components/sections/CTASectionCommon";
import FAQSection from "@/components/sections/FAQSection";
import OurFaculty from "@/components/sections/Pages/test-prep/OurFaculty";
import AdvantagesSection from "@/components/sections/Pages/testPrepInner/AdvantagesSection";
import CoursesSection from "@/components/sections/Pages/testPrepInner/CoursesSection";
import ExamOverview from "@/components/sections/Pages/testPrepInner/examOverview";
import GlanceSection from "@/components/sections/Pages/testPrepInner/GlanceSection";
import HeroSection from "@/components/sections/Pages/testPrepInner/HeroSection";
import JourneySliderSection from "@/components/sections/Pages/testPrepInner/JourneySliderSection";
import PrepSlider from "@/components/sections/Pages/testPrepInner/PrepSlider";
import SuccessStories from "@/components/sections/SuccessStories";
import { fetchExam, fetchExamBySlug } from "@/services/testPrep";
import { notFound } from "next/navigation";
import { generateSEO } from "@/lib/seo";
import GlobalJourneyCTA from "@/components/sections/GlobalJourneyCTA";
import PricingSection from "@/components/sections/Pages/testPrepInner/PricingSection";
import { baseForm } from "@/config/forms/base.form";
import Breadcrumb from "@/components/Breadcrumb";

/* ---------------------------------------
   Generate all dynamic pages
--------------------------------------- */
export async function generateStaticParams() {
  const exams = await fetchExam();

  return exams
    .map((item: any) => item.slug || item.attributes?.slug)
    .filter(Boolean)
    .map((slug: string) => ({ slug }));
}

export async function generateMetadata({
  params,
}: Props) {

  const { slug } =
    await params;

  const data =
    await fetchExamBySlug(
      slug
    );

  return generateSEO(
    data?.seo
  );
}

/* ---------------------------------------
   Types
--------------------------------------- */
type Props = {
  params: Promise<{
    slug: string;
  }>;
};

/* ---------------------------------------
   Page
--------------------------------------- */
export default async function TestPrepPage({ params }: Props) {
  const { slug } = await params;

  const data = await fetchExamBySlug(slug);

  if (!data) {
    notFound();
  }

  const exam = data.attributes || data;

  const hideSuccessStoriesFor = ["dmat"];

  const TestPrepFormInner = {
    ...baseForm,

    formId: `${exam.slug}`,

    extraPayload: {
      mx_Program_Products: "Test Prep",
      mx_Marketing_Pages: "test-prep",
      mx_Marketing_Sub_Pages: exam.slug,
    },
  };

  return (
    <>
      <HeroSection data={exam.heroSection} 
        hasPopupForm
        popupForm={TestPrepFormInner }
        />
      <Breadcrumb/>


      <ExamOverview overview={exam.examOverview} highlights={exam.highlight} />

      <GlanceSection
        examName={data.title}
        format={exam.Format}
        scoringPattern={exam.scoringPattern}
        examDates={exam.examDates}
      />

      <PrepSlider examName={data.title} slides={data.testprepSlides} />

      <JourneySliderSection
        highlightHeading={data.journeyHeading}
        journey={data.journey}
      />

      <AdvantagesSection show={exam.Advantage} data={exam.advantagesSection} formSchema={TestPrepFormInner}/>

      {exam.showPricingSection &&
        exam.pricingPlans?.length > 0 && (
          <PricingSection
            plans={exam.pricingPlans}
          />
      )}

      <OurFaculty data={exam.faculty} />

      {!hideSuccessStoriesFor.includes(slug) && (
        <SuccessStories page={`${exam.title}`} />
      )}

      <CoursesSection examName={exam.title} courses={exam.courses} />

      <FAQSection page={`${exam.title}`} disableBottomPadding />

      <CTASectionCommon
        title={
          data.ctaText ||
          "Start your study abroad journey with the right exam and expert preparation."
        }
        buttonText="Talk to Our Expert"
        image="/test-prep/Innerpages/Girl_2.webp"
        ImageWidth="423px"
        contentSx={{
          maxWidth: { lg: "58%", xl: "65%" },
          "& .MuiTypography-root": {
            wordBreak: "break-word",
          },
        }}
        imageSx={{
          width: 423,
          height: 535,
          right: 50,
        }}
        buttonSx={{
          width: 319,
          maxWidth: 319,
          height: 64,
          fontSize: 20,
          lineHeight: 1.2,
          whiteSpace: "nowrap",
          textAlign: "center",
        }}
        popupForm={TestPrepFormInner}
      />
    </>
  );
}
