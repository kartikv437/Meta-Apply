import HeroBanner from "@/components/banner/HeroBanner";
import CTASectionCommon from "@/components/sections/CTASectionCommon";
import FAQSection from "@/components/sections/FAQSection";
import AchiversSection from "@/components/sections/Pages/test-prep/AchieversSection";
import JourneyToDreamScoreSection from "@/components/sections/Pages/test-prep/JourneyToDreamScoreSection";
import KnowExamsSection from "@/components/sections/Pages/test-prep/KnowExamsSection";
import OurFaculty from "@/components/sections/Pages/test-prep/OurFaculty";
import QuickOverviewSection from "@/components/sections/Pages/test-prep/QuickOverviewSection";
import QuizCTASection from "@/components/sections/Pages/test-prep/QuizCTASection";
import UpcomingBatches from "@/components/sections/Pages/test-prep/UpcomingBatches";
import WhyMetaApply from "@/components/sections/Pages/test-prep/WhyMetaapply";
import SuccessStories from "@/components/sections/SuccessStories";
import { baseForm } from "@/config/forms/base.form";
import { testPrepForm } from "@/config/forms/testPrep.fields";
import { generateSEO } from "@/lib/seo";
import { getPageSEO } from "@/services/pageSeo";
import { fetchPageHeroBySlug } from "@/services/pageHero";

export async function generateMetadata() {
  const seo = await getPageSEO("test-prep");

  return generateSEO(seo);
}

export default async function TestPrep() {
  const heroData = await fetchPageHeroBySlug("test-prep");  

  const facultyData = [
    {
      title: "Results-Focused Mentorship",
      icon: { url: "/test-prep/Result-focused-mentorship.svg" },
    },
    {
      title: "Global Admissions Insight",
      icon: { url: "/test-prep/Global-admissions-insight.svg" },
    },
    {
      title: "Data-driven Coaching",
      icon: { url: "/test-prep/Data-driven-coaching.svg" },
    },
    {
      title: "Certified Test Specialists",
      icon: { url: "/test-prep/Certified-test-specialists.svg" },
    },
    {
      title: "15+ Years Experience",
      icon: { url: "/test-prep/15+-yrs-exp..svg" },
    },
    {
      title: "Personalised Learning Plans",
      icon: { url: "/test-prep/Personalised-learning-plans.svg" },
    },
  ];

  return (
    <>
      <HeroBanner
        heroData={heroData}
        minHeight={{ xs: 400, sm: 400, lg: 720 }}
        disableSectionPadding
        alignSelf="flex-end"
        hasPopupForm
        popupForm={testPrepForm}
      />
      <AchiversSection />
      <QuickOverviewSection />
      <KnowExamsSection />
      <QuizCTASection />
      <UpcomingBatches formSchema={testPrepForm} />
      <OurFaculty data={facultyData} />
      <WhyMetaApply />
      <JourneyToDreamScoreSection />
      <SuccessStories page="test-prep" />
      <FAQSection page="test-prep" disablePadding />
      <CTASectionCommon
  title="Start your study abroad journey with the right exam and expert preparation."
  buttonText="Talk to Our Expert"
  image="/test-prep/CTA-Boy.webp"
  ImageWidth="423px"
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
      xs:0,
      sm: 3,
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
    pr: {
      md: 2,
      lg: 0,
    },
    pb: {
      xs: 3,
      sm: 0,
      md: 0,
    },
    "& .MuiTypography-root": {
      wordBreak: "break-word",
    },
  }}
  imageSx={{
  width: {
    xs: 220,
    sm: 260,
    md: 300,
    lg: 423,
  },
  height: {
    xs: 255,
    sm: 320,
    md: 400,
    lg: 535,
  },
  right: {
    xs:-50,
    md: 120,
    lg: 50,
  },
  transform: {
    md: "none",
  },
  bottom: 0,
  zIndex: 4,
}}
  buttonSx={{
    width: {
      sm: 320,
      md: 220,
      lg: 319,
    },
    maxWidth: 319,
    height: {
      xs: 56,
      md: 64,
    },
    fontSize: {
      xs: 16,
      md: 20,
    },
    lineHeight: 1.2,
    whiteSpace: {
      xs: "normal",
      lg: "nowrap",
    },
    textAlign: "center",
  }}
  popupForm={testPrepForm}
/>
    </>
  );
}
