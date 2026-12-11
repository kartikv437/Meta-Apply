import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/_next/"],
      disallow: ["/api/", "/thankyou", "/*.json$", "/*/feed/"],
    },

    sitemap: "https://metaapply.io/sitemap.xml",
  };
}