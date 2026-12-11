import FAQSection from "@/components/sections/FAQSection";
import HeroSection from "@/components/sections/Pages/student-ambassador/HeroSection";
import HowToApplySection from "@/components/sections/Pages/student-ambassador/HowToApplySection";
import JoinRevolutionCTA from "@/components/sections/Pages/student-ambassador/JoinRevolutionCTA";
import { MakeYourMark } from "@/components/sections/Pages/student-ambassador/MakeYourMark";
import PerksProgramSection from "@/components/sections/Pages/student-ambassador/PerksProgram";
import RolesResponsibilities from "@/components/sections/Pages/student-ambassador/RolesAndResponsibilties";
import SuccessStories from "@/components/sections/SuccessStories";
import { generateSEO, SITE_URL } from "@/lib/seo";

export async function
generateMetadata() {

  return generateSEO({
    metaTitle:
      "MetaApply Global Student Ambassador Program",

    metaDescription:
      "Become a MetaApply Global Student Ambassador, gain leadership experience, and help others achieve their study abroad dreams.",

    canonicalURL:
      `${SITE_URL}/student-ambassador`,

    ogType: "article",

    ogTitle:
      "MetaApply Global Student Ambassador Program",

    ogDescription:
      "Become a MetaApply Global Student Ambassador, gain leadership experience, and help others achieve their study abroad dreams.",

    ogURL:
      `${SITE_URL}/student-ambassador`,
  });
}

const studentAmbassadorSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/student-ambassador/`,
      url: `${SITE_URL}/student-ambassador/`,
      name: "MetaApply Global Student Ambassador Program",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      datePublished: "2024-06-26T05:29:31+00:00",
      dateModified: "2026-05-14T13:00:20+00:00",
      description:
        "Become a MetaApply Global Student Ambassador, gain leadership experience, and help others achieve their study abroad dreams.",
      breadcrumb: { "@id": `${SITE_URL}/student-ambassador/#breadcrumb` },
      inLanguage: "en-US",
      potentialAction: [
        { "@type": "ReadAction", target: [`${SITE_URL}/student-ambassador/`] },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/student-ambassador/#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Student Ambassador" },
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

export default function StudentAmbassador() {

    return (
        <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(studentAmbassadorSchema) }}
        />
            <HeroSection />
            <MakeYourMark />
            <RolesResponsibilities />
            <PerksProgramSection />
            <HowToApplySection />
            <SuccessStories page="student-ambassador" />
            <FAQSection page="student-ambassador" disablePadding />
            <JoinRevolutionCTA />
        </>
    )
}