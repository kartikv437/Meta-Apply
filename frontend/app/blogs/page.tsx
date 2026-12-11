import { fetchBlogs, fetchPodcastCards } from "@/services/blogs";
import BlogsHero from "@/components/sections/Pages/blogs/BlogsHero";
import BlogsDiscover from "@/components/sections/Pages/blogs/BlogsDiscover";
import BlogsPodcast from "@/components/sections/Pages/blogs/BlogsPodcast";
import CTASection from "@/components/sections/CTASection";
import { generateSEO, SITE_URL } from "@/lib/seo";
import { baseForm } from "@/config/forms/base.form";

export async function
generateMetadata() {

  return generateSEO({
    metaTitle:
      "Unlock Exclusive Insights About Study Abroad",

    metaDescription:
      "The MetaApply Blog section is your go-to stop for all your study abroad queries. Get all the expert advice for any possible query, such as test prep, & documentation.",

    canonicalURL:
      `${SITE_URL}/blogs`,

    ogType: "article",

    ogTitle:
      "Unlock Exclusive Insights About Study Abroad",

    ogDescription:
      "The MetaApply Blog section is your go-to stop for all your study abroad queries. Get all the expert advice for any possible query, such as test prep, & documentation.",

    ogURL:
      `${SITE_URL}/blogs`,
  });
}

// Hardcoded schema for the blogs listing page (matches old WordPress/Yoast output)
const blogsPageSchema = {
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blogs/`,
      url: `${SITE_URL}/blogs/`,
      name: "Unlock Exclusive Insights About Study Abroad",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      datePublished: "2024-05-20T06:37:06+00:00",
      dateModified: "2025-02-17T06:24:00+00:00",
      description:
        "The MetaApply Blog section is your go-to stop for all your study abroad queries. Get all the expert advice for any possible query, such as test prep, & documentation.",
      breadcrumb: { "@id": `${SITE_URL}/blogs/#breadcrumb` },
      inLanguage: "en-US",
      potentialAction: [
        { "@type": "ReadAction", target: [`${SITE_URL}/blogs/`] },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/blogs/#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Blogs" },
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

export default async function BlogsPage() {
  const { blogs, pagination } = await fetchBlogs(1, 16);

  const podcastCards = await fetchPodcastCards();

  const BlogForm = {
    ...baseForm,

    formId: `Blogs`,

    extraPayload: {
      mx_Program_Products: "Study Abroad",
      mx_Marketing_Pages: "Blogs",
    },
  };

  return (
    <>
    <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogsPageSchema) }}
      />
      <BlogsHero blogs={blogs} />
      <BlogsDiscover
        initialBlogs={blogs}
        totalPages={pagination.pageCount}
        totalCount={pagination.total}
      /> 
      <BlogsPodcast card={podcastCards}/>
      <CTASection popupForm={BlogForm}/>
    </>
  );
}