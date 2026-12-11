import LpHeader from '@/components/lp/LpNavbar'
import LpHeroBanner from '@/components/lp/LpHeroBanner'
import { generateSEO, SITE_URL } from "@/lib/seo";
import StatsCounter from '@/components/lp/StatsCounter'
import LpCtaBanner from '@/components/lp/LpCtaBanner'
import WhyChooseUs from '@/components/lp/Whychooseus'
import ChoosePreference from '@/components/lp/Choosepreference'
import StudentTestimonialsVideo from '@/components/lp/StudenttestimonialsVideo'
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
      "IELTS Coaching with Experts | MetaApply TestPrep",

    metaDescription:
      "Boost your IELTS score with expert faculty, personalised study plans, flexible courses, and 24/7 resources. Join MetaApply IE today!",

    canonicalURL:
      `${SITE_URL}/ielts-generic-lp/`,

    ogType: "article",

    ogTitle:
      "IELTS Coaching with Experts | MetaApply TestPrep",

    ogDescription:
      "Boost your IELTS score with expert faculty, personalised study plans, flexible courses, and 24/7 resources. Join MetaApply IE today!",

    ogURL:
      `${SITE_URL}/ielts-generic-lp/`,
      
  });
}

export default function IeltsGenericPage() {
  return (
    <>
    <HeadScripts scripts={headScripts} />
      <LpHeader secondLogo="/lp/prep-logo.svg" secondLogoHref="#" secondLogoHeight={67} secondLogoWidth={199}/>
      <LpHeroBanner
      showPercentage={true}
      tncColor='#fff'
        headline="IELTS Preparation Just Became "
        headingFont='heading04'
        showTextShadow={false}
        textColor='#662F8E'
        headingHighlight1='Affordable!'
        bgImage="/lp/counselling/banner-linear.webp"
        backgroundPosition='bottom center'
        backgroundSize='100% auto'
        girlImage="/lp/counselling/Student_Purple.webp"
        backgroundGirlSize='575px'
        pinkOverlay={true}
        sectionPadding='2.6em 0 14.5em'
        showCardLabel={false}
        cardPadding='0'
        verfiedBgColor='none'
        verifiedBorderColor="none"
        showTnC={true}
        bullets={[
          { label: 'FREE Mock Tests for 6 months' },
          { label: 'Actual-test Style Simulations' },
          { label: 'Score Improvement in 15–30 Days*' },
          { label: 'Flexible Batches' },
        ]}
        formTitle="Apply Now"
        lsqWidget={{
          containerId: "lsq-portal-widget-93f80bad-cc23-11f0-8ecd-02eda0793197-66860ab8-209c-4c24-b055-345174b8758f",
          widgetId: "93f80bad-cc23-11f0-8ecd-02eda0793197",
          versionId: "66860ab8-209c-4c24-b055-345174b8758f",
        }}
      />
      
      <StatsCounter bgColor='#FFFFFF' boxShadow='0 12px 48px 0 rgb(255 49 133 / 25%)' textColor='#662F8E'/>

        <WhyChooseUs/>
        
        <ChoosePreference/>

        <StudentTestimonialsVideo/>

        <LpCtaBanner
          heading="Your Journey to a High Band Score Starts Here!"
          buttonText="Register Now"
          buttonUrl="#form-direct"
          // bgColor="#FF6F00"
          // buttonBgColor="#fff"
          // buttonTextColor="#FF6F00"
        />
    </>
  )
}