// src/app/testprep-quiz/page.tsx

import TestPrepQuiz from "@/components/sections/TestPrepQuiz/TestPrepQuiz";
import { Box } from "@mui/material";
import { generateSEO, SITE_URL } from "@/lib/seo";

export async function
generateMetadata() {

  return generateSEO({
    metaTitle:
      "TestPrep Quiz | Find the Right Exam for Study Abroad",

    metaDescription:
      "Take MetaApply TestPrep Quiz to discover study abroad exams for your goals. Get personalised recommendations for IELTS, TOEFL, GRE, GMAT, SAT, PTE",

    canonicalURL:
      `${SITE_URL}/testprep-quiz`,

    ogType: "article",

    ogTitle:
      "TestPrep Quiz | Find the Right Exam for Study Abroad",

    ogDescription:
      "Take MetaApply TestPrep Quiz to discover study abroad exams for your goals. Get personalised recommendations for IELTS, TOEFL, GRE, GMAT, SAT, PTE",

    ogURL:
      `${SITE_URL}/testprep-quiz`,
  });
}

const testPrepQuizSchema = {
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/testprep-quiz/`,
      url: `${SITE_URL}/testprep-quiz/`,
      name: "TestPrep Quiz - MetaApply",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      datePublished: "2025-05-07T09:41:26+00:00",
      dateModified: "2025-05-07T13:01:29+00:00",
      breadcrumb: { "@id": `${SITE_URL}/testprep-quiz/#breadcrumb` },
      inLanguage: "en-US",
      potentialAction: [
        { "@type": "ReadAction", target: [`${SITE_URL}/testprep-quiz/`] },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/testprep-quiz/#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "TestPrep Quiz" },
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
        "https://www.linkedin.com/com/metaapply/",
        "https://www.youtube.com/@metaapply/",
      ],
    },
  ],
};

export default function TestPrepQuizPage() {
  return (
    <>
    <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(testPrepQuizSchema) }}
      />
    <Box id="testprep-quiz-page" pt={{xs: 3, sm: 7, lg: 10}} sx={{minHeight: 'calc(100vh - 50px)', display: "flex", flexDirection: 'column', justifyContent: 'space-between'}}>
      <TestPrepQuiz />

      <Box sx={{ height: "100%", width: "100%", position: "relative" }}>
        <img
          src="/test-prep/BG-clouds.svg"
          alt="test prep"
          style={{ objectFit: "cover" }}
        />
      </Box>
    </Box>
    </>
  );
}
