export const SITE_URL =
  "https://metaapply.io";

const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL;

const DEFAULT_SEO = {
  metaTitle:
    "MetaApply - One-Stop-Shop for All Your Study Abroad Needs",

  metaDescription:
    "MetaApply is a one-stop shop for all study abroad needs.",

  canonicalURL:
    SITE_URL,

  robotsIndex: true,

  robotsFollow: true,

  ogTitle:
    "MetaApply - One-Stop-Shop for All Your Study Abroad Needs",

  ogDescription:
    "MetaApply is a one-stop shop for all study abroad needs.",

  ogURL:
    SITE_URL,

  ogType:
    "website",

  ogSiteName:
    "MetaApply",

  twitterCard:
    "summary_large_image",

  twitterSite:
    "@MetaApply_Edu",

  ogImage: {
    url:
      "https://strapi-backend.azurewebsites.net/uploads/favicon_large_6bc7a6c514.png",
  },
};

export function generateSEO(
  seo?: any
) {

  const finalSEO = {
    ...DEFAULT_SEO,
    ...seo,
  };

  return {
    title:
      finalSEO.metaTitle,

    description:
      finalSEO.metaDescription,

    alternates: {
      canonical:
        finalSEO.canonicalURL ||
        SITE_URL,
    },

    robots: {
      index:
        finalSEO.robotsIndex,

      follow:
        finalSEO.robotsFollow,
    },
    // robots: {
    //   index: false,
    //   follow: false
    // },

    openGraph: {
      title:
        finalSEO.ogTitle,

      description:
        finalSEO.ogDescription,

      url:
        finalSEO.ogURL,

      type:
        finalSEO.ogType,

      siteName:
        finalSEO.ogSiteName,

      images: [
        {
          url:
            finalSEO?.ogImage?.url?.startsWith("http")
              ? finalSEO.ogImage.url
            : `${STRAPI_URL}${finalSEO?.ogImage?.url}`,
        },
      ],
    },

    twitter: {
      card:
        finalSEO.twitterCard,

      site:
        finalSEO.twitterSite,

      title:
        finalSEO.metaTitle,

      description:
        finalSEO.metaDescription,

      images: [
        finalSEO?.ogImage?.url?.startsWith("http")
          ? finalSEO.ogImage.url
          : `${STRAPI_URL}${finalSEO?.ogImage?.url}`,
      ],
    },

  };
}
