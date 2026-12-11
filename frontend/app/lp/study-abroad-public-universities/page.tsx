import LpHeader from "@/components/lp/LpNavbar";
import LpHeroBanner from "@/components/lp/LpHeroBanner";
import { SApublicUniversities } from "@/config/forms/SAPublicUniversities.form";
import StatsCounter from "@/components/lp/StatsCounter";
import LpCtaBanner from "@/components/lp/LpCtaBanner";
import TestimonialsSlider from "@/components/lp/TestimonialsSlider";
import ImageFeatureCards from "@/components/lp/Imagefeaturecards";
import CounsellingProcessSteps from "@/components/lp/CounsellingProcessSteps";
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

  
];

export async function
generateMetadata() {

  return generateSEO({
    metaTitle:
      "Premium Study Abroad Counselling for Public Universities",

    metaDescription:
      "Get premium study abroad counselling in India for Ivy League and public universities with strategic admissions.",

    canonicalURL:
      `${SITE_URL}/study-abroad-public-universities/`,

    ogType: "article",

    ogTitle:
      "Premium Study Abroad Counselling for Public Universities",

    ogDescription:
      "Get premium study abroad counselling in India for Ivy League and public universities with strategic admissions.",

    ogURL:
      `${SITE_URL}/study-abroad-public-universities/`,
      
  });
}

export default function StudyAbroadPublicUniversities() {
  return (
    <>
    <HeadScripts scripts={headScripts} />
      <LpHeader secondLogo="/lp/Premium-Counselling-Logo-lp.svg" secondLogoHref="#" secondLogoHeight={56} secondLogoWidth={162}/>
      <LpHeroBanner
        headline="Study at Top-ranked Public Universities Abroad"
        headingFont="heading04"
        bgImage="/lp/counselling/Banner.webp"
        girlImage="/lp/study-abroad-generic-lp/Banner-girl.webp"
        backgroundGirlSize="420px"
        cardPadding="2em 2.5em 1.5em 1.5em"
        showCardLabel={false}
        bullets={[
          { label: "Affordable Tuition Fees" },
          { label: "Post-study Work Opportunities" },
          { label: "Rewarding Global Careers Abroad" },
        ]}
        showFlags={true}
        flags={[
          { country: "UK", flag: "/lp/counselling/public-UK-FLAG.svg" },
          { country: "USA", flag: "/lp/counselling/public-USA-Flag.svg" },
          { country: "France", flag: "/lp/counselling/public-France-flag.svg" },
          { country: "Germany", flag: "/lp/counselling/public-Germany-flag.svg" },
          { country: "Italy", flag: "/lp/counselling/public-Italy-flag.svg" },
          { country: "Singapore", flag: "/lp/counselling/public-Singapore-flag.svg" },
        ]}
        formTitle="Apply Now"
        formSchema={SApublicUniversities}
      />

      <StatsCounter bgColor="linear-gradient(275.42deg, #8502C1 26.31%, #9E21D7 69.02%, #CB5AFF 106.84%)" />

      <ImageFeatureCards
        headingPlain="How MetaApply "
        headingPink="Premium Counselling"
        headingPlain2="Helps You?"
        tagline="Admissions to top public universities are competitive and complex. Our counsellors make it simple, easy, and fast."
        columns={3}
        showButton={true}
        buttonText="Book 1:1 Call with Our Expert"
        buttonUrl="#form-direct"
        sectionId="WhyMetaApply"
        cards={[
          {
            image: "/lp/counselling/Preparation-before-Positioning.webp",
            title: "Academic Profile Strengthening:",
            descriptionList: [
              "Profile evaluation to identify gaps and improvement areas",
              "Strategic alignment with top university admission standards",
            ],
          },
          {
            image: "/lp/counselling/Strategic-Scoring-Plan.webp",
            title: "Strategic University Targeting:",
            descriptionList: [
              "Shortlisting top-ranked public universities worldwide",
              "Smart selection based on your budget and long-term plans",
            ],
          },
          {
            image: "/lp/counselling/Admit-Financial-Aid-Strategy.webp",
            title: "Scholarship Opportunity Mapping:",
            descriptionList: [
              "Identification of suitable scholarships such as Erasmus+",
              "Financial aid options to keep your education abroad within budget",
            ],
          },
          {
            image: "/lp/counselling/Selection-ready-Profile.webp",
            title: "Admission Application Support:",
            descriptionList: [
              "Accurate documentation and complete verification",
              "Timely applications aligned with university requirements",
            ],
          },
          {
            image: "/lp/counselling/University-Scholarship-Mapping.webp",
            title: "Dedicated Expert Guidance:",
            descriptionList: [
              "Personal counsellor support at every stage",
              "Full support from shortlisting to visa and departure",
            ],
          },
          {
            image: "/lp/counselling/Personalised-Expert-Guidance.webp",
            title: "SOP & LOR Excellence:",
            descriptionList: [
              "Crafting compelling SOPs strategically",
              "Impactful LORs aligned with university expectations",
            ],
          },
        ]}
      />

      <CounsellingProcessSteps
        headingPlain="MetaApply"
        headingPink="Premium Counselling Process"
        tagline="Expertly crafting every step towards elite education."
        slidesPerView={9}
        steps={[
          {
            id: 1,
            icon: "/lp/counselling/Profile-Assessment.svg",
            title: "Profile \nAssessment",
          },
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
          {
            id: 4,
            icon: "/lp/counselling/Documents-Alignment.svg",
            title: "Documents Alignment",
          },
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
