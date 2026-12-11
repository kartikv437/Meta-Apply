import EventHeroBanner from "@/components/lp/Eventherobanner";
import { generateSEO, SITE_URL } from "@/lib/seo";
import EventInfoSection from "@/components/lp/Eventinfosection";
import LpHeader from "@/components/lp/LpNavbar";
import HeadScripts from '../HeadScripts'
import { MbaCounsellingForm } from "@/config/forms/mbaCounsellingDay.form";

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
    fbq('init', '1597216617647219');
    fbq('track', 'PageView');`,
    noscript: `<img height="1" width="1" style="display:none"
    src="https://www.facebook.com/tr?id=1597216617647219&ev=PageView&noscript=1"
    />`,
    noscriptTarget: "head" as const,
  },
];

export async function
generateMetadata() {

  return generateSEO({
    metaTitle:
      "MBA Abroad Made Easy with MetaApply One-Stop Support",

    metaDescription:
      "From applications to accommodation, MetaApply offers expert MBA career counselling, end-to-end support, and a wide university network.",

    canonicalURL:
      `${SITE_URL}/lp/mba-counseling-day-april2026/`,

    ogType: "article",

    ogTitle:
      "MBA Abroad Made Easy with MetaApply One-Stop Support",

    ogDescription:
      "From applications to accommodation, MetaApply offers expert MBA career counselling, end-to-end support, and a wide university network.",

    ogURL:
      `${SITE_URL}/lp/mba-counseling-day-april2026/`,
      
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

export default function MBACounsellingDayPage() {
  return (
    <>
    <HeadScripts scripts={headScripts} />
      <LpHeader />
      {/* ── Hero ── */}
      <EventHeroBanner
        headlineBold="MBA Abroad Counselling Day"
        headlineColor="#fff"
        calendarText="25th April, Saturday, 10:00AM - 7:00PM"
        locationLabel="MetaApply Study Abroad Centre"
        bgImage="/lp/counselling/MBA_Event_LP_Page_Banner.webp"
        pillBg="linear-gradient(to right, #C9FFF1 0%, #DDFEF9 50%, #F0FDFF 100%)"
        showLocationCards={true}
        locations={locations}
        locationCardBg="#8FE3FB"
        locationCardBorder="none"
        formSchema={MbaCounsellingForm}
      />

      {/* ── Info section ── */}
      <EventInfoSection
        headingPlain="Plan Your MBA Abroad with"
        headingHighlight="Clarity & Confidence"
        headingHighlightBg="#C8EEFF"
        bodyText={[
          `Not sure which country or university is right for your MBA? Join our MBA Abroad Counselling Day and get expert guidance to make informed decisions about your future. In this focused 1:1 session, understand your profile fit, explore top MBA options and walk away with a clear, personalised plan.`,
        ]}
        checklistHeading="What you'll get"
        checklistItems={[
          "1:1 Premium Counselling with Experts",
          "Profile Evaluation & University Shortlisting",
          "Insights on Fees, ROI & Career Outcomes",
          "Complimentary Psychometric Assessment",
          "Free English Test Prep (For Eligible Students)",
        ]}
        rightImage="/lp/counselling/StudyAbroad-Img-event.webp"
        sectionBg="#fff"
      />
    </>
  );
}
