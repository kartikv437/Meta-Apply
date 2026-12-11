import EventHeroBanner from "@/components/lp/Eventherobanner";
import EventInfoSection from "@/components/lp/Eventinfosection";
import { admissionsDayForm } from "@/config/forms/admissionsDay.form";
import LpHeader from "@/components/lp/LpNavbar";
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
      "MetaApply IE Events | Global Admissions &amp; Expert Counselling",

    metaDescription:
      "Discover your study abroad journey at MetaApply Open House Event. Get personalised guidance, free assessments &amp; expert support all in one place.",

    canonicalURL:
      `${SITE_URL}/admissions-day-2026/`,

    ogType: "article",

    ogTitle:
      "MetaApply IE Events | Global Admissions &amp; Expert Counselling",

    ogDescription:
      "Discover your study abroad journey at MetaApply Open House Event. Get personalised guidance, free assessments &amp; expert support all in one place.",

    ogURL:
      `${SITE_URL}/admissions-day-2026/`,
      
  });
}

const locations = [
  {
    id: 1,
    city: "Ahmedabad",
    address: "Unit No 204, CG Road, Ahmedabad, Gujarat",
  },
  {
    id: 2,
    city: "Kolkata",
    address: "Russel St, Park Street, Kolkata, West Bengal",
  },
  {
    id: 3,
    city: "Hyderabad",
    address: "ANK Towers, Somajiguda, Hyderabad, Telangana",
  },
  {
    id: 4,
    city: "Pune",
    address: "Plot No 314, Shivaji Nagar, Pune, Maharashtra",
  },
  { id: 5, city: "Jaipur", address: "Main Tonk Road, Jaipur, Rajasthan" },
  {
    id: 6,
    city: "Bengaluru",
    address: "Phoenix Pinnacle Building, Bengaluru, Karnataka",
  },
];

export default function AdmissionsDayPage() {
  return (
    <>
    <HeadScripts scripts={headScripts} />
      <LpHeader />
      {/* ── Hero ── */}
      <EventHeroBanner
        headline="Open House"
        headlineBold="Global Admissions Day"
        headlineColor="#ff3185"
        calendarText="Walk-in This Saturday, 10:00 AM - 7:00 PM"
        locationLabel="MetaApply Study Abroad Centre"
        bgImage="/lp/counselling/Banner-background-kolkata-lp.webp"
        pillBg="linear-gradient(84deg, #FFEFE8, #FFECF4)"
        showLocationCards={true}
        locations={locations}
        locationCardBg="#FFD5E6"
        locationCardBorder="none"
        formSchema={admissionsDayForm}
        formTitle="Fill your Details"
        borderLeftDiv={true}
      />

      {/* ── Info section ── */}
      <EventInfoSection
        headingPlain="Planning to study abroad but"
        headingHighlight="unsure where to start?"
        headingHighlightBg="#FFBE40"
        bodyText={[
          `Attend our Open House Global Admissions Day and get a clear, personalised roadmap for your overseas education journey. Our expert counsellors will evaluate your academic profile, interests, and goals to help you choose the right country, course, and university all in a focused 1:1 session. \nThis on-ground experience is designed for students who are serious about studying abroad and want expert guidance before taking the next step.`,
        ]}
        checklistHeading="What you'll get"
        checklistItems={[
          "1:1 premium counselling session for elite universities",
          "Complimentary Psychometric Assessment",
          "Personalised Counselling Session (Destinations, courses, eligibility & timelines)",
          "Eligibility-Based Benefits Selected students receive Free English Language Test Preparation",
          "Next Steps & Application Roadmap",
        ]}
        rightImage="/lp/counselling/StudyAbroad-Img-event.webp"
        sectionBg="#fff"
      />
    </>
  );
}
