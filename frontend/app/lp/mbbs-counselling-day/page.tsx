import EventHeroBanner from "@/components/lp/Eventherobanner";
import LocationCardSlider from "@/components/lp/Locationcardslider";
import EventInfoSection from "@/components/lp/Eventinfosection";
import { generateSEO, SITE_URL } from "@/lib/seo";
import LpHeader from "@/components/lp/LpNavbar";
import HeadScripts from '../HeadScripts'
import { MbbsCounsellingForm } from "@/config/forms/mbbsCounsellingDay.form";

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
      "MBBS Abroad Made Easy with MApply One-Stop Support",

    metaDescription:
      "From applications to accommodation, MApply offers expert medical career counselling, end-to-end support, and a wide university network.",

    canonicalURL:
      `${SITE_URL}/lp/mbbs-counselling-day/`,

    ogType: "article",

    ogTitle:
      "MBBS Abroad Made Easy with MApply One-Stop Support",

    ogDescription:
      "From applications to accommodation, MApply offers expert medical career counselling, end-to-end support, and a wide university network.",

    ogURL:
      `${SITE_URL}/lp/mbbs-counselling-day/`,
      
  });
}

const locations = [
  { id: 1, city: "Ahmedabad", address: "Unit No 204, CG Road, Ahmedabad, Gujarat" },
  { id: 2, city: "Kolkata",   address: "Russel St, Park Street, Kolkata, West Bengal" },
  { id: 3, city: "Hyderabad", address: "ANK Towers, Somajiguda, Hyderabad, Telangana" },
  { id: 4, city: "Pune",      address: "Plot No 314, Shivaji Nagar, Pune, Maharashtra" },
  { id: 5, city: "Jaipur",    address: "Main Tonk Road, Jaipur, Rajasthan" },
  { id: 6, city: "Bengaluru", address: "Phoenix Pinnacle Building, Bengaluru, Karnataka" },
  { id: 7, city: "Noida", address: "Plot No.A-67, Sector-64, Gautam Buddh Nagar, Noida" },
];

export default function MBBSCousellingDayPage() {
  return (
    <>
    <HeadScripts scripts={headScripts} />
      <LpHeader />
      {/* ── Hero ── */}
      <EventHeroBanner
        headline="MBBS Abroad"
        headlineBold="Counselling Day"
        headlineColor="#fff"
        calendarText="Every Saturday, 10:00AM - 7:00PM"
        locationLabel="MetaApply Study Abroad Centre"
        bgImage="/lp/counselling/MBBS_Event_LP_Banner.webp"
        pillBg="linear-gradient(to right, #C9FFF1 0%, #DDFEF9 50%, #F0FDFF 100%)"
        showLocationCards={false}
        locationCardBg="#FFD5E6"
        locationCardBorder="none"
        formTitle="Fill your Details"
        borderLeftDiv={true}
        formSchema={MbbsCounsellingForm}
      />

      <LocationCardSlider locations={locations}/>

      {/* ── Info section ── */}
      <EventInfoSection
        headingPlain="Confused about how to start your"
        headingHighlight="MBBS abroad journey?"
        headingHighlightBg="#BAFFDF"
        bodyText={[
          `Attend the MBBS Abroad Counselling Day and get complete clarity on your path to studying medicine overseas. From choosing the right country and university to understanding eligibility, entrance requirements, and timelines, this session is designed to give you a structured and confident start. With personalised expert guidance, you will walk away with a clear roadmap tailored to your medical career ambitions.`,
        ]}
        checklistHeading="What you'll get"
        checklistItems={[
          "Personalised 1:1 expert premium counselling",
          "Guidance on country and university selection",
          "Clarity on eligibility, documentation, and application timelines",
          "Insights into MBBS admission processes abroad",
          "Free English test prep support for eligible students",
        ]}
        rightImage="/lp/counselling/StudyAbroad-Img-event.webp"
        sectionBg="#fff"
      />
    </>
  );
}
