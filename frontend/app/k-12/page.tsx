import HeroSection from "@/components/sections/Pages/k-12/HeroSection";
import AboutSection from "@/components/sections/Pages/k-12/AboutSection";
import K12GuideSection from "@/components/sections/Pages/k-12/K12GuideSection";
import PartnerSchoolSection from "@/components/sections/Pages/k-12/PartnerSchoolSection";
import SkillsSection from "@/components/sections/Pages/k-12/SkillsSection";
import LearningExperiencesSection from "@/components/sections/Pages/k-12/LearningExperiencesSection";
import CTABannerSection from "@/components/sections/Pages/k-12/CTABannerSection";
import FAQSection from "@/components/sections/FAQSection";
import { generateSEO, SITE_URL } from "@/lib/seo";

export async function
generateMetadata() {

  return generateSEO({
    metaTitle:
      "k-12 - MetaApply",

    metaDescription:
      "Find premium K-12 education with MetaApply. Connect with top schools in India and abroad for academic excellence and holistic growth.",

    canonicalURL:
      `${SITE_URL}/k-12`,

    ogType: "article",

    ogTitle:
      "k-12 - MetaApply",

    ogDescription:
      "Find premium K-12 education with MetaApply. Connect with top schools in India and abroad for academic excellence and holistic growth.",

    ogURL:
      `${SITE_URL}/k-12`,
  });
}

// Hardcoded schema for the K-12 page (matches old WordPress/Yoast output — no Strapi entry for this page)
const k12PageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/k-12/`,
      url: `${SITE_URL}/k-12/`,
      name: "k-12 - MetaApply",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      datePublished: "2024-10-28T09:25:32+00:00",
      dateModified: "2025-07-28T09:17:35+00:00",
      description:
        "Find premium K-12 education with MetaApply. Connect with top schools in India and abroad for academic excellence and holistic growth.",
      breadcrumb: { "@id": `${SITE_URL}/k-12/#breadcrumb` },
      inLanguage: "en-US",
      potentialAction: [
        { "@type": "ReadAction", target: [`${SITE_URL}/k-12/`] },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/k-12/#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "k-12" },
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

export default function K12Page() { 
    return (
        <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(k12PageSchema) }}
      />

            {/* 1. Hero / Enquire Now */}
            <HeroSection />
        
            {/* 2. About Us + 3 coloured cards */}
            <AboutSection />
        
            {/* 3. K-12 Guide: Elementary / Middle / High School */}
            <K12GuideSection />
        
            {/* 4. Our Partner School + Explore image panel */}
            <PartnerSchoolSection />
        
            {/* 5. 21st Century Skills (dark bg, 2 rows of 5 icon tiles) */}
            <SkillsSection />
        
            {/* 6. Redefining Learning Experiences (4 photo cards) */}
            <LearningExperiencesSection />
        
            {/* 7. CTA Banner – "Your child's future deserves..." */}
            <CTABannerSection />
        
            {/* <FAQSection /> */}
            <FAQSection page="k-12" />

        </>
    );
}