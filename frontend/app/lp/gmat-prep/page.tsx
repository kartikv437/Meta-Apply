import LpHeader from "@/components/lp/LpNavbar";
import LpHeroBanner from "@/components/lp/LpHeroBanner";
import { gmatPrepForm } from "@/config/forms/Gmatprep.form";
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
      "GMAT Coaching Online | Best GMAT Prep by Metaapply IE",

    metaDescription:
      "Prepare for GMAT with expert coaching, practice tests &amp; study plans. Start your GMAT prep today and study abroad with confidence.",

    canonicalURL:
      `${SITE_URL}/gmat-prep/`,

    ogType: "article",

    ogTitle:
      "GMAT Coaching Online | Best GMAT Prep by Metaapply IE",

    ogDescription:
      "Prepare for GMAT with expert coaching, practice tests &amp; study plans. Start your GMAT prep today and study abroad with confidence.",

    ogURL:
      `${SITE_URL}/gmat-prep/`,
      
  });
}

export default function GMATPrep() {
  return (
    <>
    <HeadScripts scripts={headScripts} />
      <LpHeader secondLogo="/lp/testprep-lp-logo.svg" secondLogoHref="#" secondLogoHeight={60} secondLogoWidth={150}/>
      <LpHeroBanner
        headline="Your Preparation to 705+ GMAT Score Starts With US!"
        headingFont="heading03"
        bgImage="/lp/counselling/SAT-bg.webp"
        girlImage="/lp/study-in-europe/Study-in-europe-img.svg"
        cardLabel="GMAT 705+ Edge Programme"
        bullets={[
          { label: "Live Online Interactive Sessions" },
          { label: "One-on-one Mentorship" },
          { label: "Designed for Global MBA Aspirants" },
        ]}
        cardlabelSize="20px"
        cardPadding="2.5em 2.5em 2em 1.5em"
        cardLabelFull={true}
        formTitle="Apply Now"
        formSchema={gmatPrepForm}
      />
      <StatsCounter bgColor="linear-gradient(319deg, #8502C1, #9E21D7, #CB5AFF)" />
      <FeatureCards
        headingPlain="The "
        headingPink="GMAT Advantage"
        tagline="A globally recognised test accepted by leading MBA and other business programmes worldwide."
        columns={4}
        sectionId="WhyMetaApply"
        cards={[
          {
            icon: "/lp/study-in-europe/Enrol-to-top2-uni.svg",
            title: "Admissions to Top \nB Schools",
          },
          {
            icon: "/lp/counselling/globe-icon.svg",
            title: "Accepted by \n7000+ Programme Globally",
          },
          {
            icon: "/lp/counselling/careers-icon.svg",
            title: "Recognised by \nEmployers Worldwide",
          },
          {
            icon: "/lp/counselling/coin-icons.svg",
            title: "Higher Scholarship \nOpportunities",
          },
        ]}
      />

      <SplitCardSlider
        headingPlain="Why Students Trust Us for"
        headingPink="GMAT Preparation?"
        bgColor="#F8EEFF"
        cardBg="linear-gradient(154deg, #9D56D2, #511D77 50%, #3C0C60 100%)"
        autoplayDelay={3000}
        buttonText="Take Free Diagnostic Test Today"
        buttonUrl="#form-direct"
        slides={[
          {
            id: 1,
            image: "/lp/counselling/Personalised-Academic-Mentorship.webp",
            title: "Personalised Academic Mentorship",
            bullets: [
              "One-on-one guidance from expert GMAT mentors",
              "Weekly progress tracking & feedback",
              "Tailored roadmap aligned to target score",
              "Mock test insights",
              "Ongoing strategy optimisation",
            ],
          },
          {
            id: 2,
            image: "/lp/counselling/30-Hours-Live-Personalised-Training.webp",
            title: "30-Hours Live Personalised Training",
            bullets: [
              "Live instructor led sessions",
              "Section wise strategy training",
              "Real time doubt clarification",
              "Practice with real GMAT style questions",
              "Effective pacing strategies",
            ],
          },
          {
            id: 3,
            image: "/lp/counselling/Online-Diagnostic-&-Study-Roadmap.webp",
            title: "Online Diagnostic & Study Roadmap",
            bullets: [
              "GMAT diagnostic assessment",
              "Baseline score benchmarking",
              "Strength-weakness mapping",
              "Target score strategy",
              "Personalised study roadmap",
            ],
          },
          {
            id: 4,
            image: "/lp/counselling/Adaptive-Mock-Test-System.webp",
            title: "Adaptive Mock Test System",
            bullets: [
              "Full-length GMAT Focus adaptive mock exams",
              "Sectional adaptive simulations",
              "Detailed performance analytics",
              "Difficulty tracking report",
              "Time management breakdown",
            ],
          },
        ]}
      />
      <CounsellingFiveSteps
        headingPlain="Your Journey to"
        headingPink="Securing 705+ GMAT Score"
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
        headingPink="Upcoming GMAT Opportunities"
        pillLayout="stacked"
        pillWidth="420px"
        pills={[
          { label: "Year-Round GMAT Test Availability" },
          { label: "Flexible Test Centre Scheduling" },
          { label: "Online GMAT Exam Option" },
        ]}
        subtext="Experience a Live GMAT Demo Class & Get Your "
        subtextHighlight="705+"
        subtextSuffix="Study Plan"
        rightImage="/lp/counselling/students-life.webp"
        buttonText="Book a Demo"
        buttonUrl="#form-direct"
      />

      <LpCtaBanner
        heading="Start Your Journey to a 705+ GMAT Score with Expert Guidance Today"
        showbutton={false}
      />
    </>
  );
}
