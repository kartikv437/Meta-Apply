import LpHeader from "@/components/lp/LpNavbar";
import LpHeroBanner from "@/components/lp/LpHeroBanner";
import StatsCounter from "@/components/lp/StatsCounter";
import LpCtaBanner from "@/components/lp/LpCtaBanner";
import TestimonialsSlider from "@/components/lp/TestimonialsSlider";
import { generateSEO, SITE_URL } from "@/lib/seo";
import ImageFeatureCards from "@/components/lp/Imagefeaturecards";
import CounsellingProcessSteps from "@/components/lp/CounsellingProcessSteps";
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
    fbq('init', '906878515115937');
    fbq('track', 'PageView');`,
    noscript: `<img height="1" width="1" style="display:none"
    src="https://www.facebook.com/tr?id=906878515115937&ev=PageView&noscript=1"
    />`,
    noscriptTarget: "head" as const,
  },
];

export async function
  generateMetadata() {

  return generateSEO({
    metaTitle:
      "Premium Study Abroad Counselling for World Class Universities",

    metaDescription:
      "Get premium study abroad counselling in India for Ivy League and world-class universities with strategic admissions.",

    canonicalURL:
      `${SITE_URL}/study-abroad-premium-counselling/`,

    ogType: "article",

    ogTitle:
      "Premium Study Abroad Counselling for World Class Universities",

    ogDescription:
      "Get premium study abroad counselling in India for Ivy League and world-class universities with strategic admissions.",

    ogURL:
      `${SITE_URL}/study-abroad-premium-counselling/`,

  });
}

export default function AbroadPremiumCounselling() {
  return (
    <>
    <HeadScripts scripts={headScripts} />
      <LpHeader secondLogo="/lp/Premium-Counselling-Logo-lp.svg" secondLogoHref="#" secondLogoHeight={56} secondLogoWidth={162}/>
      <LpHeroBanner
        headline="Aiming for Ivy League & Elite Universities Abroad?"
        headingFont="heading04"
        subheadline="Our experts help get you there."
        bgImage="/lp/counselling/Banner.webp"
        girlImage="/lp/study-abroad-generic-lp/Banner-girl.webp"
        backgroundGirlSize="420px"
        cardLabel="Why us?"
        bullets={[
          { label: "High Success Rate" },
          { label: "1-on-1 Admission Mentorship" },
          { label: "SOP & LOR Development" },
        ]}
        formTitle="Apply Now"
        lsqWidget={{
          containerId: "lsq-portal-widget-4d5ca9d2-e526-11ef-b491-02eda0793197-f1ddf855-998b-47ce-bca7-afe2e0e4cc17",
          widgetId: "4d5ca9d2-e526-11ef-b491-02eda0793197",
          versionId: "f1ddf855-998b-47ce-bca7-afe2e0e4cc17",
        }}
      />

      <StatsCounter bgColor="linear-gradient(275.42deg, #8502C1 26.31%, #9E21D7 69.02%, #CB5AFF 106.84%)" />

      <ImageFeatureCards
        headingPlain="Why MetaApply "
        headingPink="Premium Counselling"
        columns={3}
        showButton={true}
        buttonText="Book 1:1 Call with Our Expert"
        buttonUrl="#form-direct"
        sectionId="WhyMetaApply"
        cards={[
          {
            image: "/lp/counselling/Preparation-before-Positioning.webp",
            title: "Preparation before Positioning",
            description:
              "Elite outcomes start much earlier than applications. We assess your readiness and strengthen what universities and scholarship committees look for.",
          },
          {
            image: "/lp/counselling/Strategic-Scoring-Plan.webp",
            title: "Strategic Scoring Plan",
            description:
              "Your academics and English proficiency scores are strategically aligned to strengthen credibility, unlock scholarships, and maximise long-term return on investment.",
          },
          {
            image: "/lp/counselling/Admit-Financial-Aid-Strategy.webp",
            title: "Admit & Financial Aid Strategy",
            description:
              "Admissions and scholarships are evaluated together. Our strategy aligns your profile to both selection criteria and funding opportunities.",
          },
          {
            image: "/lp/counselling/Selection-ready-Profile.webp",
            title: "Selection-ready Profile",
            description:
              "Your academics, co-curricular activities, and voice must earn an offer. We build focused, high-impact profiles that highlight depth and real contribution potential.",
          },
          {
            image: "/lp/counselling/University-Scholarship-Mapping.webp",
            title: "University & Scholarship Mapping",
            description:
              "Your university and scholarship strategy is carefully mapped to balance institutional prestige, financial support, and enduring career pathways.",
          },
          {
            image: "/lp/counselling/Personalised-Expert-Guidance.webp",
            title: "Personalised Expert Guidance",
            description:
              "From readiness assessment to final decisions, our counsellors personally guide every step, ensuring strategic clarity, disciplined execution, and confident outcomes.",
          },
        ]}
      />

      <CounsellingProcessSteps
        headingPlain="MetaApply"
        headingPink="Premium Counselling Process"
        tagline="Expertly crafting every step towards elite education."
        slidesPerView={9}
        steps={[
          { id: 1, icon: "/lp/counselling/Profile-Assessment.svg", title: "Profile \nAssessment" },
          {
            id: 2,
            icon: "/lp/counselling/financial-planning.svg",
            title: "Financial Guidance & Planning",
          },
          {
            id: 3,
            icon: "/lp/counselling/Uni-shortlisting.svg",
            title: "University \nShortlisting",
          },
          { id: 4, icon: "/lp/counselling/Documents-Alignment.svg", title: "Documents Alignment" },
          {
            id: 5,
            icon: "/lp/counselling/LOR.svg",
            title: "SOP/LOR Resume Preparation",
          },
          {
            id: 6,
            icon: "/lp/counselling/application-submission.svg",
            title: "Admission Application Support",
          },
          {
            id: 7,
            icon: "/lp/counselling/Offer-Acceptance.svg",
            title: "Offer Acceptance Guidance",
          },
          {
            id: 8,
            icon: "/lp/counselling/Visa-prep.svg",
            title: "Visa Preparation & Mock Interview",
          },
          {
            id: 9,
            icon: "/lp/counselling/Pre-depart.svg",
            title: "Pre-departure Orientation",
          },
        ]}
      />

      {/* <UniversityLogos/> */}

      <TestimonialsSlider
        headingPlain="Our "
        headingPink="Success Stories"
        sectionId="SuccessStories"
        testimonials={[
          {
            id: 1,
            quote:
              "I had strong academics, but needed clarity. MetaApply IE shaped my profile, refined my narrative, and guided my applications with focus on outcomes, not just admits.",
            name: "Vihaan Sehgal",
            photo: "/lp/study-abroad-generic-lp/Aarav_Patel-large.svg",
            cardBg: "linear-gradient(150.2deg, #630090 6.41%, #320B44 90.65%)",
          },
          {
            id: 2,
            quote:
              "The mentorship never felt rushed. Every decision from shortlisting to applications was well reasoned. It felt like working with people who genuinely understood selective global admissions.",
            name: "Ananya Singh",
            photo: "/lp/study-abroad-generic-lp/Simran_Kaur-large.svg",
            cardBg: "linear-gradient(158.51deg, #CB5AFF 5.14%, #8502C1 87.93%)",
          },
          {
            id: 3,
            quote:
              "What I appreciated most was the honesty. MetaApply IE told me what strengthened my profile and what needed work. That transparency made all the difference and helped me apply with confidence.",
            name: "Kabir Malhotra",
            photo: "/lp/study-abroad-generic-lp/Rahul_Menon-large.svg",
            cardBg: "linear-gradient(150.2deg, #630090 6.41%, #320B44 90.65%)",
          },
        ]}
      />

      <LpCtaBanner
        heading="Your Journey to Academic Excellence Abroad Starts with Right Guidance"
        buttonText="Talk to Our Counsellors"
        buttonUrl="#form-direct"
        bgColor="#1F0029"
      // buttonBgColor="#fff"
      // buttonTextColor="#FF6F00"
      />
    </>
  );
}
