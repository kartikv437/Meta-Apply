import LpHeader from "@/components/lp/LpNavbar";
import { geduOutreachForm } from "@/config/forms/geduOutreach.form";
import HeadScripts from '../HeadScripts'
import { generateSEO, SITE_URL } from "@/lib/seo";
import GeduHeroBanner from "@/components/lp/geduContact/GeduHeroBanner";
import GeduCopyright from "@/components/lp/geduContact/GeduCopyright";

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

];

export async function
generateMetadata() {

  return generateSEO({
    metaTitle:
      "GEDU Services in Collaboration with MetaApply IE",

    metaDescription:
      "Dreaming of studying abroad but feeling overwhelmed? Don’t worry! GEDU Services, in collaboration with MetaApply IE, offer exclusive study abroad assistance.",

    canonicalURL:
      `${SITE_URL}/gedu-contact-us-outreach1/`,

    ogType: "article",

    ogTitle:
      "GEDU Services in Collaboration with MetaApply IE",

    ogDescription:
      "Dreaming of studying abroad but feeling overwhelmed? Don’t worry! GEDU Services, in collaboration with MetaApply IE, offer exclusive study abroad assistance.",

    ogURL:
      `${SITE_URL}/gedu-contact-us-outreach1/`,
      
  });
}

export default function GeduOutreachPage1() {
  return (
    <>
      <HeadScripts scripts={headScripts} />

      <LpHeader />

      <GeduHeroBanner formSchema={geduOutreachForm} />

      <GeduCopyright/>
    </>
  );
}
