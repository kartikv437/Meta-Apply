import Breadcrumb from "@/components/Breadcrumb";
import Section from "@/components/common/Section";
import UniversityListing from "@/components/sections/UniversityListing/UniversityListing";
import { getInitialUniversityCourseListings } from "@/services/universityCourseService";
import { UniversityFiltersInitialState } from "@/hooks/useUniversityFilters";
import { Box, Typography } from "@mui/material";
import Link from "next/link";
export const dynamic = 'force-dynamic';
import { generateSEO, SITE_URL } from "@/lib/seo";

interface UniversitiesPageProps {
  searchParams: Promise<{
    degree?: string;
    courses?: string;
    destinations?: string;
    search?: string;
  }>;
}

function splitParam(value: string | undefined): string[] {
  if (!value) return [];
  return value
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean);
}

export async function
generateMetadata() {

  return generateSEO({
    metaTitle:
      "Our Top Partner Universities to Study Abroad",

    metaDescription:
      "Get access to your dream universities and check out more information about our global reach, why Meta Apply is best option for you, and your University pathway.",

    canonicalURL:
      `${SITE_URL}/university`,

    ogType: "article",

    ogTitle:
      "Our Top Partner Universities to Study Abroad",

    ogDescription:
      "Get access to your dream universities and check out more information about our global reach, why Meta Apply is best option for you, and your University pathway.",

    ogURL:
      `${SITE_URL}/university`,
  });
}

const universityPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/university/`,
      url: `${SITE_URL}/university/`,
      name: "Our Top Partner Universities to Study Abroad",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      datePublished: "2024-06-13T12:21:21+00:00",
      dateModified: "2025-03-19T07:44:45+00:00",
      description:
        "Get access to your dream universities and check out more information about our global reach, why Meta Apply is best option for you, and your University pathway.",
      breadcrumb: { "@id": `${SITE_URL}/university/#breadcrumb` },
      inLanguage: "en-US",
      potentialAction: [
        { "@type": "ReadAction", target: [`${SITE_URL}/university/`] },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/university/#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "University" },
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

export default async function UniversitiesPage({ searchParams }: UniversitiesPageProps) {
  const params = await searchParams;

  const initialFilters: UniversityFiltersInitialState = {
    degrees: splitParam(params.degree),
    categories: splitParam(params.courses),
    destinations: splitParam(params.destinations),
    search: params?.search?.trim() ?? "",
  };

  const schemaScript = (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(universityPageSchema) }}
    />
  );

  try {
    const records = await getInitialUniversityCourseListings();
    return (
      <>
        {schemaScript}
        <UniversityListing records={records} initialFilters={initialFilters} />
      </>
    );
  } catch (error) {
    console.error("[UniversitiesPage] Failed to load listings:", error);
    return (
      <>
      {schemaScript}
      <Section sx={{py: 4}}>
        <ul className="breadcrumb" style={{display: 'flex', gap: '4px', alignItems: 'center'}}>
          <li>
            <Link href="/">
              <Typography color="#8B89A6" component="span" variant="body06">
                Home
              </Typography>
            </Link>
          </li>
          {/* <li style={{color: '#8B89A6'}}>/</li> */}
          <li>
            <Typography color="#8B89A6" component="span" variant="body05" sx={{ cursor: 'context-menu' }}>
              /
            </Typography>
          </li>
          <li>
            <Typography color="#031621" component="span" variant="body06" sx={{ cursor: 'context-menu' }}>
              University
            </Typography>
          </li>
        </ul>

        <Typography
          variant="heading12"
          component="h1"
          sx={{
            color: "text.secondary",
            textAlign: "center",
            minHeight: "50vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          We couldn't load university listings right now. Please try again
          shortly.
        </Typography>
      </Section>
      </>
    );
  }
}