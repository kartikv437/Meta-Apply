import LatestPodcastSection from "@/components/sections/Pages/podcast/LatestPodcastSection";
import PodcastBanner from "@/components/sections/Pages/podcast/PodcastBanner";
import PodcastCardsSection from "@/components/sections/Pages/podcast/PodcastCardsSection";
import PodcastYoutubeCTA from "@/components/sections/Pages/podcast/PodcastYoutubeCTA";
import YoutubeHighlightsSection from "@/components/sections/Pages/podcast/YoutubeHighlightsSection";
import { getServices } from "@/services/httpServices";
import { generateSEO, SITE_URL } from "@/lib/seo";

export async function
generateMetadata() {

  return generateSEO({
    metaTitle:
      "Listen to ABC Podcast: Abroad &amp; Beyond Campus.",

    metaDescription:
      "Stay curious, explore global education insights, and get inspired for your study abroad journey. Stay Tuned for latest updates.",

    canonicalURL:
      `${SITE_URL}/podcast`,

    ogType: "article",

    ogTitle:
      "Listen to ABC Podcast: Abroad &amp; Beyond Campus.",

    ogDescription:
      "Stay curious, explore global education insights, and get inspired for your study abroad journey. Stay Tuned for latest updates.",

    ogURL:
      `${SITE_URL}/podcast`,
  });
}

const podcastPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/podcast/`,
      url: `${SITE_URL}/podcast/`,
      name: "Listen to ABC Podcast: Abroad & Beyond Campus.",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      datePublished: "2024-10-15T06:12:00+00:00",
      dateModified: "2026-06-24T05:10:26+00:00",
      description:
        "Stay curious, explore global education insights, and get inspired for your study abroad journey. Stay Tuned for latest updates.",
      breadcrumb: { "@id": `${SITE_URL}/podcast/#breadcrumb` },
      inLanguage: "en-US",
      potentialAction: [
        { "@type": "ReadAction", target: [`${SITE_URL}/podcast/`] },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/podcast/#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Podcast" },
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

export default async function PodcastPage() {
    const response = await getServices(
        "/podcast?populate[BannerPodcast][populate]=image&populate[LatestPodcast]=*&populate[youtubeHighlights]=*&populate[podcastCards][populate][tags]=*"
    );

    if (!response?.isSuccess) {
        return null;
    }

    const podcastData = response.data?.data;

    return (
        <>  
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(podcastPageSchema) }}
          />
          
            <PodcastBanner data={podcastData.BannerPodcast}/>

            <LatestPodcastSection data={podcastData.LatestPodcast}/>

            <PodcastCardsSection data={podcastData.podcastCards}/>

            <YoutubeHighlightsSection data={podcastData.youtubeHighlights}/>

            <PodcastYoutubeCTA/>
        </>
    );
}