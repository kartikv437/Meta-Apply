import USGUHeroBanner from "@/components/lp/usgu/Usguherobanner";
import AboutUSGU from "@/components/lp/usgu/Aboutusgu";
import OfferedPrograms from "@/components/lp/usgu/Offeredprograms";
import LearningMode from "@/components/lp/usgu/Learningmode";
import WhyChooseUSGU from "@/components/lp/usgu/Whychooseusgu";
import USGUFooterCTA from "@/components/lp/usgu/Usgufootercta";
import { generateSEO, SITE_URL } from "@/lib/seo";
import LpHeader from "@/components/lp/LpNavbar";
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
      "US Global University: Earn U.S. Certification in 4 Weeks",

    metaDescription:
      "Enhance your skills and become job-ready as per the US-curriculum in just 4 weeks. Join USGU live classroom via MetaApply IE today.",

    canonicalURL:
      `${SITE_URL}/lp-usgu/`,

    ogType: "article",

    ogTitle:
      "US Global University: Earn U.S. Certification in 4 Weeks",

    ogDescription:
      "Enhance your skills and become job-ready as per the US-curriculum in just 4 weeks. Join USGU live classroom via MetaApply IE today.",

    ogURL:
      `${SITE_URL}/lp-usgu/`,
      
  });
}

export default function USGUPage() {
  return (
    <>
    <HeadScripts scripts={headScripts} />
      <LpHeader menuItems={[
    { label: "About USGU", href: "#about-usgu" },
    { label: "Offered Programs", href: "#offered-programs" },
    { label: "Learning Mode", href: "#learning-mode" },
    { label: "Why Choose Us", href: "#why-choose-us" },
  ]}/>
      {/* 1. Hero — dark navy/red bg, girl image, partner logos, headline, enrol CTA */}
      <USGUHeroBanner/>

      {/* 2. About USGU — left text + right registration form */}
      <AboutUSGU 
      lsqWidget={{
          containerId: "lsq-portal-widget-5fbc2be1-b39b-11ef-b491-02eda0793197-38ebb0d6-831a-4f55-b086-537ec98e1d58",
          widgetId: "5fbc2be1-b39b-11ef-b491-02eda0793197",
          versionId: "38ebb0d6-831a-4f55-b086-537ec98e1d58",
        }} 
        />

      {/* 3. Offered Programs — dark bg, 3 white program cards with images + checklists */}
      <OfferedPrograms />

      {/* 4. Learning Mode — white bg, schedule card + classroom image */}
      <LearningMode />

      {/* 5. Why Choose USGU — light pink/purple bg, 5 icon feature cards */}
      <WhyChooseUSGU />

      {/* 6. Footer CTA — dark navy, contact info, register button, copyright */}
      <USGUFooterCTA />
    </>
  );
}