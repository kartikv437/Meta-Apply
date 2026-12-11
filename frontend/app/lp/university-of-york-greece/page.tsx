import YorkHeroBanner from "@/components/lp/york-greece/Yorkherobanner";
import YorkProgrammes from "@/components/lp/york-greece/Yorkprogrammes";
import YorkWhyChoose from "@/components/lp/york-greece/Yorkwhychoose";
import YorkMetaApplySupport from "@/components/lp/york-greece/Yorkmetaapplysupport";
import { yorkUniversityForm } from "@/config/forms/yorkUniversity.form";
import LpHeader from "@/components/lp/LpNavbar";
import { Lato } from "next/font/google";
import { DM_Sans } from "next/font/google";
import LpCtaBanner from "@/components/lp/LpCtaBanner";
import { generateSEO, SITE_URL } from "@/lib/seo";
import HeadScripts from '../HeadScripts'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import YorkEligibility from "@/components/lp/york-greece/YorkEligibility";

const headScripts = [
  // GTM
  {
    content: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
      new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
      j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
      'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer','GTM-5C5HKHWV');`,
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
    fbq('init', '1300124764368350');
    fbq('track', 'PageView');`,
    noscript: `<img height="1" width="1" style="display:none"
    src="https://www.facebook.com/tr?id=1300124764368350&ev=PageView&noscript=1"
    />`,
    noscriptTarget: "head" as const,
  },
];

export async function
generateMetadata() {

  return generateSEO({
    metaTitle:
      "Study in Greece | University of York UK Degree | MetaApply",

    metaDescription:
      "Study Business, Computer Science, Law &amp; more at University of York Europe Campus in Greece. UGC recognised. Free counselling by MetaApply IE.",

    canonicalURL:
      `${SITE_URL}/lp/university-of-york-greece/`,

    ogType: "article",

    ogTitle:
      "Study in Greece | University of York UK Degree | MetaApply",

    ogDescription:
      "Study Business, Computer Science, Law &amp; more at University of York Europe Campus in Greece. UGC recognised. Free counselling by MetaApply IE.",

    ogURL:
      `${SITE_URL}/lp/university-of-york-greece/`,
      
  });
}

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-lato",
  display: "swap",
});

const DMSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-DM_Sans",
  display: "swap",
});

export default function YorkEuropePage() {
  return (
    <div className={`${lato.variable} ${DMSans.variable}`}>
      <HeadScripts scripts={headScripts} />
      <LpHeader secondLogo="/lp/york-university-logo.svg" secondLogoHref="#" secondLogoHeight={111} secondLogoWidth={154}/>
      <YorkHeroBanner formSchema={yorkUniversityForm} />
      <YorkProgrammes />
      <YorkEligibility/>
      <YorkWhyChoose />
      <YorkMetaApplySupport />
      <LpCtaBanner
        heading="Study at the University of York Europe Campus"
        bgColor="linear-gradient(180deg, #2E318C, #112963)"
        buttonText="Apply Now"
        buttonUrl="#form-direct"
        buttonBgColor="#E85D26"
        buttonIcon={<ArrowForwardIcon/>}
        buttonIconPosition="end"
      />
    </div>
  );
}
