import LpHeader from "@/components/lp/LpNavbar";
import { geduOutreachForm } from "@/config/forms/geduOutreach.form";
import HeadScripts from '../HeadScripts'
import { generateSEO, SITE_URL } from "@/lib/seo";
import GeduCopyright from "@/components/lp/geduContact/GeduCopyright";
import EnquireHeroBanner from "@/components/lp/enquireNow/EnquireHeroBanner";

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
      "Scan QR & Enquire Now | Study Abroad Counselling | MetaApply IE",

    metaDescription:
      "Scan the QR code to connect with MetaApply IE. Get expert study abroad counselling, university admissions, scholarships, visas, and personalised guidance.",

    canonicalURL:
      `${SITE_URL}/qr-code-enquire-now/`,

    ogType: "article",

    ogTitle:
      "Scan QR & Enquire Now | Study Abroad Counselling | MetaApply IE",

    ogDescription:
      "Scan the QR code to connect with MetaApply IE. Get expert study abroad counselling, university admissions, scholarships, visas, and personalised guidance.",

    ogURL:
      `${SITE_URL}/qr-code-enquire-now/`,
      
  });
}

export default function QRCodeEnquire() {
  return (
    <>
      <HeadScripts scripts={headScripts} />

      <LpHeader />

      <EnquireHeroBanner  />

      <GeduCopyright/>
    </>
  );
}
