import LpHeader from "@/components/lp/LpNavbar";
import LpHeroBanner from "@/components/lp/LpHeroBanner";
import { satPrepForm } from "@/config/forms/Satprep.form";
import StatsCounter from "@/components/lp/StatsCounter";
import FeatureCards from "@/components/lp/FeatureCards";
import LpCtaBanner from "@/components/lp/LpCtaBanner";
import CounsellingFiveSteps from "@/components/lp/FiveStepCounselling";
import SplitCardSlider from "@/components/lp/Splitcardslider";
import UpcomingDatesSection from "@/components/lp/Upcomingdatessection";
import { generateSEO, SITE_URL } from "@/lib/seo";
import HeadScripts from '../HeadScripts'

const headScripts = [
  // GTM
  {
    content: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
      new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
      j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
      'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer','GTM-5C5HKHWV');`,
  },

  // Google Ads gtag - external src
  {
    src: "https://www.googletagmanager.com/gtag/js?id=AW-17602085341",
    async: true,
  },

  // Google Ads gtag - inline config
  {
    content: `window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'AW-17602085341');`,
  },

  // GTM iframe noscript → right after <body>
  {
    noscript: `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-5C5HKHWV"
      height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
    noscriptTarget: "bodyStart" as const, // ← goes after <body>
  },

  // Meta Pixel
  {
    content: `!function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '1658943115448644');
    fbq('track', 'PageView');`,
    noscript: `<img height="1" width="1" style="display:none"
    src="https://www.facebook.com/tr?id=1658943115448644&ev=PageView&noscript=1"
    />`,
    noscriptTarget: "head" as const,
  },
];

export async function
generateMetadata() {

  return generateSEO({
    metaTitle:
      "Complete SAT Preparation Guide for Indian Students",

    metaDescription:
      "Prepare for the SAT with expert tips, mock tests, and study materials. Improve your score with MetaApply IE SAT testprep program.",

    canonicalURL:
      `${SITE_URL}/sat-prep/`,

    ogType: "article",

    ogTitle:
      "Complete SAT Preparation Guide for Indian Students",

    ogDescription:
      "Prepare for the SAT with expert tips, mock tests, and study materials. Improve your score with MetaApply IE SAT testprep program.",

    ogURL:
      `${SITE_URL}/sat-prep/`,
      
  });
}

export default function SATPrep() {
  return (
    <>
    <HeadScripts scripts={headScripts} />
      <LpHeader secondLogo="/lp/testprep-lp-logo.svg" secondLogoHref="#" secondLogoHeight={60} secondLogoWidth={150}/>
      <LpHeroBanner
        headline="Your Preparation to 1500+ SAT Score Starts with Us!"
        headingFont="heading03"
        bgImage="/lp/counselling/SAT-bg.webp"
        girlImage="/lp/study-in-europe/Study-in-europe-img.svg"
        cardLabel="1500+ SAT Excellerator Program"
        bullets={[
          { label: "Certified SAT Mentors" },
          { label: "Personalised One-on-one Sessions" },
          { label: "100+ SAT Mock Tests" },
        ]}
        cardlabelSize="20px"
        cardPadding="2.5em 2.5em 2em 1.5em"
        cardLabelFull={true}
        formTitle="Apply Now"
        formSchema={satPrepForm}
      />
      <StatsCounter bgColor="linear-gradient(319deg, #8502C1, #9E21D7, #CB5AFF)" />
      <FeatureCards
        headingPlain="The "
        headingPink="SAT Advantage"
        tagline="A globally trusted assessment that evaluates your college readiness for university success."
        columns={4}
        sectionId="WhyMetaApply"
        cards={[
          {
            icon: "/lp/study-in-europe/Enrol-to-top2-uni.svg",
            title: "Admissions to Elite \nUniversities Abroad",
          },
          {
            icon: "/lp/counselling/globe-icon.svg",
            title: "Accepted in \n60+ Countries",
          },
          {
            icon: "/lp/counselling/coin-icons.svg",
            title: "Increases Scholarship \nOpportunities",
          },
          {
            icon: "/lp/counselling/careers-icon.svg",
            title: "Opens Global \nCareer Options",
          },
        ]}
      />

      <SplitCardSlider
        headingPlain="Why Students Trust Us for"
        headingPink="SAT Preparation?"
        bgColor="#F8EEFF"
        cardBg="linear-gradient(154deg, #9D56D2, #511D77 50%, #3C0C60 100%)"
        autoplayDelay={3000}
        buttonText="Take Free Diagnostic Test Today"
        buttonUrl="#form-direct"
        slides={[
          {
            id: 1,
            image: "/lp/counselling/Entry-requirements.webp",
            title: "Focused 1500+ SAT Tutoring",
            bullets: [
              "30+ hours of one-on-one coaching",
              "No batches, only personalised learning",
              "Tailored to individual goals",
              "Built to boost SAT scores",
              "Smart teaching for tricky questions",
            ],
          },
          {
            id: 2,
            image: "/lp/counselling/Expert-SAT-Faculty.webp",
            title: "Expert SAT Faculty",
            bullets: [
              "Highly experienced certified SAT mentors",
              "Clear understanding of Digital SAT",
              "Up to date with SAT changes",
              "Accuracy-focused exam strategies",
              "Adaptive and personalised teaching",
            ],
          },
          {
            id: 3,
            image: "/lp/counselling/Comprehensive-Practice-Framework.webp",
            title: "Comprehensive Practice Framework",
            bullets: [
              "Diagnostic test to start right",
              "66 topic-wise SAT practice tests",
              "10+ weekly tests to boost speed",
              "Structured practice tests for weak areas",
              "35+ full-length SAT mock tests",
            ],
          },
          {
            id: 4,
            image: "/lp/counselling/Final-phase-Readiness-&-Outcomes.webp",
            title: "Final-phase Readiness & Outcomes",
            bullets: [
              "3-week intensive pre-exam readiness",
              "Training for pressure and fatigue",
              "AI-powered performance insights",
              "Pacing, accuracy, strategy breakdowns",
              "Real test-day experience simulation",
            ],
          },
        ]}
      />
      <CounsellingFiveSteps
        headingPlain="Your Journey to"
        headingPink="Securing a 1500+ SAT Score"
        slidesPerView={5}
        steps={[
          {
            id: 1,
            icon: "/lp/counselling/Diagnostic-SAT-Assessment.svg",
            title: "Diagnostic SAT \nAssessment",
          },
          {
            id: 2,
            icon: "/lp/counselling/Personalised-Coaching-&-Study-Plan.svg",
            title: "Personalised \nCoaching & Study Plan",
          },
          {
            id: 3,
            icon: "/lp/counselling/Section-wise-Practice-&-Review.svg",
            title: "Section-wise Practice \n& Review",
          },
          {
            id: 4,
            icon: "/lp/counselling/Full-length-SAT-Simulations.svg",
            title: "Full-length SAT \nSimulations",
          },
          {
            id: 5,
            icon: "/lp/counselling/Final-Test-day-Strategy.svg",
            title: "Final Test-day \nStrategy",
          },
        ]}
      />

      <UpcomingDatesSection
        headingPlain="Don't Miss the"
        headingPink="Upcoming SAT Dates"
        pillLayout="inline"
        pills={[
          { label: "2nd May, 2026" },
          { label: "6th June, 2026" },
          { label: "23rd August, 2026" },
        ]}
        subtext="Experience a Live SAT Demo & Get Your"
        subtextHighlight="1500+"
        subtextSuffix="Study Plan"
        rightImage="/lp/counselling/students-life.webp"
        buttonText="Book a Demo"
        buttonUrl="#form-direct"
      />

      <LpCtaBanner
        heading="Right strategy, expert mentoring, and focused testing—all aimed at your 1500+ SAT goal."
        showbutton={false}
      />
    </>
  );
}
