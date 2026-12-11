import FAQSection from "@/components/sections/FAQSection";
import AboutSection from "@/components/sections/Pages/premium-counselling/About";
import CounsellingProcessSection from "@/components/sections/Pages/premium-counselling/CounsellingProcess";
import PremiumCounsellingHero from "@/components/sections/Pages/premium-counselling/HeroBanner";
import HeroFeature from "@/components/sections/Pages/premium-counselling/HeroFeature";
import PremiumCounsellingCTA from "@/components/sections/Pages/premium-counselling/PremiumCounsellingCTA";
import PricingPlansSection from "@/components/sections/Pages/premium-counselling/PricingPlanSection";
import WhyMetaApplySection from "@/components/sections/Pages/premium-counselling/WhyMetaapplySection";
import TwoColumnFormSection from "@/components/sections/TwoColumnFormSection";
import { premiumCounsellingForm } from "@/config/forms/premiumCounselling.fields";
import { generateSEO, SITE_URL } from "@/lib/seo";

export async function
  generateMetadata() {

  return generateSEO({
    metaTitle:
      "Premium Counselling by MetaApply IE | Study at Top Universities",

    metaDescription:
      "Achieve your dream of studying abroad with MetaApply Premium Counselling, get personalised guidance, top universities, and end-to-end support",

    canonicalURL:
      `${SITE_URL}/premium-counselling`,

    ogType: "article",

    ogTitle:
      "Premium Counselling by MetaApply IE | Study at Top Universities",

    ogDescription:
      "Achieve your dream of studying abroad with MetaApply Premium Counselling, get personalised guidance, top universities, and end-to-end support",

    ogURL:
      `${SITE_URL}/premium-counselling`,
  });
}

const premiumCounsellingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/premium-counselling/`,
      url: `${SITE_URL}/premium-counselling/`,
      name: "Premium Counselling by MetaApply IE | Study at Top Universities",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      datePublished: "2025-09-26T05:41:35+00:00",
      dateModified: "2025-10-17T05:25:24+00:00",
      description:
        "Achieve your dream of studying abroad with MetaApply Premium Counselling, get personalised guidance, top universities, and end-to-end support",
      breadcrumb: { "@id": `${SITE_URL}/premium-counselling/#breadcrumb` },
      inLanguage: "en-US",
      potentialAction: [
        { "@type": "ReadAction", target: [`${SITE_URL}/premium-counselling/`] },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/premium-counselling/#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Premium Counselling" },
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

export default function PremiumCounselling() {

  return (
    <>
    <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(premiumCounsellingSchema) }}
      />
    <PremiumCounsellingHero/>
    <HeroFeature/>
      <TwoColumnFormSection
        formSchema={premiumCounsellingForm}
        formWidth="500px"
        alignEnd
        gap={{ xs: 0, lg: 6, xl: 9 }}
        leftHeight="100%"
      >
        <AboutSection/>
      </TwoColumnFormSection>
      <WhyMetaApplySection />
      <CounsellingProcessSection />
      <PricingPlansSection />
      <FAQSection page="premium-counselling" sectionSpacing="md" />
      <PremiumCounsellingCTA title="Your Journey to Academic Excellence Abroad Starts with Right Guidance" buttonText="Talk to Our Counsellors" image="/premium-counselling/CTA.webp" buttonUrl="#form"/>

    </>
  )
}