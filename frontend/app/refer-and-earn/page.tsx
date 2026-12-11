import ReferEarnHeroSection from "@/components/sections/Pages/refer-and-earn/ReferEarnHeroSection";
import ReferEarnStepsSection from "@/components/sections/Pages/refer-and-earn/ReferEarnStepsSection";
import ReferralSection from "@/components/sections/Pages/refer-and-earn/ReferralSection";
import { generateSEO, SITE_URL } from "@/lib/seo";

export async function
generateMetadata() {

  return generateSEO({
    metaTitle:
      "Refer &amp; Earn-Help Friends Study Abroad through MetaApply IE",

    metaDescription:
      "Refer friends to MetaApply IE and earn money for every successful enrolment. Simple, trusted, and rewarding; start referring today!",

    canonicalURL:
      `${SITE_URL}/refer-and-earn`,

    ogType: "article",

    ogTitle:
      "Refer &amp; Earn-Help Friends Study Abroad through MetaApply IE",

    ogDescription:
      "Refer friends to MetaApply IE and earn money for every successful enrolment. Simple, trusted, and rewarding; start referring today!",

    ogURL:
      `${SITE_URL}/refer-and-earn`,
  });
}

const referEarnSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/refer-and-earn/`,
      url: `${SITE_URL}/refer-and-earn/`,
      name: "Refer & Earn-Help Friends Study Abroad through MetaApply IE",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      datePublished: "2024-10-18T05:51:24+00:00",
      dateModified: "2026-01-22T05:52:49+00:00",
      description:
        "Refer friends to MetaApply IE and earn money for every successful enrolment. Simple, trusted, and rewarding; start referring today!",
      breadcrumb: { "@id": `${SITE_URL}/refer-and-earn/#breadcrumb` },
      inLanguage: "en-US",
      potentialAction: [
        { "@type": "ReadAction", target: [`${SITE_URL}/refer-and-earn/`] },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/refer-and-earn/#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Refer and Earn" },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "MetaApply",
      description: "",
      publisher: { "@id": `${SITE_URL}/#organization` },
      potentialAction: [
        {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/?s={search_term_string}`,
          },
          "query-input": {
            "@type": "PropertyValueSpecification",
            valueRequired: true,
            valueName: "search_term_string",
          },
        },
      ],
      inLanguage: "en-US",
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "MetaApply",
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        inLanguage: "en-US",
        "@id": `${SITE_URL}/#/schema/logo/image/`,
        url: "https://metaapply.io/wp-content/uploads/2024/07/MA_Logo-with-cpation_color-1.webp",
        contentUrl:
          "https://metaapply.io/wp-content/uploads/2024/07/MA_Logo-with-cpation_color-1.webp",
        width: 300,
        height: 69,
        caption: "MetaApply",
      },
      image: { "@id": `${SITE_URL}/#/schema/logo/image/` },
      sameAs: [
        "https://www.facebook.com/MetaApply/",
        "https://x.com/MetaApply_Edu",
        "https://www.instagram.com/metaapplyie/",
        "https://www.linkedin.com/company/metaapply/",
        "https://www.youtube.com/@metaapply/",
      ],
    },
  ],
};

export default function ReferEarnPage() {
  
    return (
        <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(referEarnSchema) }}
        />
        <ReferEarnHeroSection/>
        <ReferralSection />
        <ReferEarnStepsSection/>
        </>
    );
}