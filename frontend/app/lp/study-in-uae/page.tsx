import LpHeader from "@/components/lp/LpNavbar";
import LpHeroBanner from "@/components/lp/LpHeroBanner";
import { generateSEO, SITE_URL } from "@/lib/seo";
import StatsCounter from "@/components/lp/StatsCounter";
import LpCtaBanner from "@/components/lp/LpCtaBanner";
import WhyStudyUAE from "@/components/lp/studyInUAE/Whystudyuae";
import PartneredUniversities from "@/components/lp/studyInUAE/Partnereduniversities";
import BreakingMyth from "@/components/lp/studyInUAE/Breakingmyth";
import Testimonials from "@/components/lp/studyInUAE/Testimonials";
import FAQSection from "@/components/lp/studyInUAE/Faqsection";
import { Box } from "@mui/material";
import HeadScripts from '../HeadScripts'

const headScripts = [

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


  // Meta Pixel
  {
    content: `!function(f,b,e,v,n,t,s) 
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod? 
    n.callMethod.apply(n,arguments):n.queue.push(arguments)}; 
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0'; 
    n.queue=[];t=b.createElement(e);t.async=!0; 
    t.src=v;s=b.getElementsByTagName(e)[0]; 
    s.parentNode.insertBefore(t,s)}(window,document,'script', 
    'https://connect.facebook.net/en_US/fbevents.js'); 
    fbq('init', '1597216617647219');`,
    noscript: `<img height="1" width="1" style="display:none"
    src="https://www.facebook.com/tr?id=1145613383126292&ev=PageView&noscript=1"
    />`,
    noscriptTarget: "head" as const,
  },
];

export async function
generateMetadata() {

  return generateSEO({
    metaTitle:
      "Study at top UAE/Dubai universities with MetaApply IE",

    metaDescription:
      "Explore top universities in the UAE. Discover courses, scholarships &amp; a vibrant student life. Start your global education journey today.",

    canonicalURL:
      `${SITE_URL}/study-in-uae/`,

    ogType: "article",

    ogTitle:
      "Study at top UAE/Dubai universities with MetaApply IE",

    ogDescription:
      "Explore top universities in the UAE. Discover courses, scholarships &amp; a vibrant student life. Start your global education journey today.",

    ogURL:
      `${SITE_URL}/study-in-uae/`,
      
  });
}

export default function StudyInUAELP() {
  return (
    <>
    <HeadScripts scripts={headScripts} />
      <LpHeader />
      <LpHeroBanner
        headline="Want to Study in UAE?"
        headingFontFamily="var(--font-poppins)"
        headingWeight="600"
        headingLineHeight="96px"
        showTextShadow={false}
        textColor="#2E318C"
        subheadline="Your one application can open doors to multiple top universities."
        subtextColor="#031621"
        bgImage="/lp/counselling/Study_in_UAE_Banner_BG.webp"
        girlImage="/lp/study-in-france/Study-in-france.webp"
        backgroundGirlSize="420px"
        pinkOverlay={true}
        cardLabel="UG & PG Programmes"
        verfiedBgColor="linear-gradient(90deg, #FFEAF3 0%, #FFFFFF 100%)"
        verifiedBorderColor="1px solid #FF3185"
        cardLabelBG="radial-gradient(129.25% 186.39% at 22.17% 0%, #F887B5 0%, #E62172 50.11%, #CD115E 100%)"
        cardLabelColor="#fff"
        bullets={[
          { label: "Business & Management" },
          { label: "Engineering & Technology" },
          { label: "Computer Science & AI" },
          { label: "Health & Allied Sciences" },
          { label: "Hotel Management" },
        ]}
        formTitle="Apply Now"
        lsqWidget={{
          containerId: "lsq-portal-widget-a4b3c515-b3b3-11ef-b491-02eda0793197-e7b34663-8bcd-4aa4-a166-140882470221",
          widgetId: "a4b3c515-b3b3-11ef-b491-02eda0793197",
          versionId: "e7b34663-8bcd-4aa4-a166-140882470221",
        }}
      />

      <StatsCounter />

      <WhyStudyUAE />

      <PartneredUniversities />

      <BreakingMyth />

      <Box
        sx={{
          background:
            "linear-gradient(150deg, #FEFEFE 19%, #FFF2DF 59%, #FFE7F0 100%)",
        }}
      >
        <Testimonials />

        <FAQSection />
      </Box>

      <LpCtaBanner
        heading="Study in UAE"
        buttonText="Apply Now"
        buttonUrl="#form-direct"
        headingFontFamily="var(--font-poppins)"
        Subheading="Where Luxurious Lifestyle Meets Innovative Learning!"
      />
    </>
  );
}
