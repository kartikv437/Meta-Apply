import VisaCalculator from "@/components/sections/Pages/visa-calculator/VisaCalculator";
import { generateSEO, SITE_URL } from "@/lib/seo";

export async function
generateMetadata() {

  return generateSEO({
    metaTitle:
      "Visa Success Calculator - MetaApply",

    metaDescription:
      "Check your Visa Success Score with MetaApply’s Visa Success Calculator. Assess your chances and get insights for a smooth study abroad journey",

    canonicalURL:
      `${SITE_URL}/visa-success-calculator`,

    ogType: "article",

    ogTitle:
      "Visa Success Calculator - MetaApply",

    ogDescription:
      "Check your Visa Success Score with MetaApply’s Visa Success Calculator. Assess your chances and get insights for a smooth study abroad journey",

    ogURL:
      `${SITE_URL}/visa-success-calculator`,
  });
}

const visaCalculatorSchema = {
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/visa-success-calculator/`,
      url: `${SITE_URL}/visa-success-calculator/`,
      name: "Visa Success Calculator - MetaApply",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      datePublished: "2024-11-26T11:48:35+00:00",
      dateModified: "2025-02-25T06:46:29+00:00",
      description:
        "Check your Visa Success Score with MetaApply’s Visa Success Calculator. Assess your chances and get insights for a smooth study abroad journey",
      breadcrumb: { "@id": `${SITE_URL}/visa-success-calculator/#breadcrumb` },
      inLanguage: "en-US",
      potentialAction: [
        { "@type": "ReadAction", target: [`${SITE_URL}/visa-success-calculator/`] },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/visa-success-calculator/#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Visa Success Calculator" },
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
        "https://www.instagram.com/metaapply/",
        "https://www.linkedin.com/company/metaapply/",
        "https://www.youtube.com/@metaapply/",
      ],
    },
  ],
};

export default function VisaSuccessCalculatorPage() {

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(visaCalculatorSchema) }}
      />
      <VisaCalculator />
    </>
  );
}