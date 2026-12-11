import { MetadataRoute } from "next";
import { fetchDestinations } from "@/services/destination";
import { fetchExam } from "@/services/testPrep"; // adjust path if different
import { fetchEvents } from "@/services/events"; // adjust path if different
import { fetchBlogsForSitemap } from "@/services/blogs";
import { getServices } from "@/services/httpServices";

const BASE_URL = "https://metaapply.io";

export const revalidate = 60;

async function fetchAllBlogs() {
  const pageSize = 100;
  const first = await fetchBlogsForSitemap(1, pageSize).catch(() => ({
    blogs: [],
    pagination: { pageCount: 0 },
  }));

  const pageCount = first?.pagination?.pageCount || 1;
  let allBlogs = first?.blogs || [];

  if (pageCount > 1) {
    const remainingPages = Array.from({ length: pageCount - 1 }, (_, i) => i + 2);
    const results = await Promise.all(
      remainingPages.map((page) =>
        fetchBlogsForSitemap(page, pageSize).catch(() => ({ blogs: [] }))
      )
    );
    for (const r of results) {
      allBlogs = allBlogs.concat(r?.blogs || []);
    }
  }

  return allBlogs;
}

const staticRoutes = [
  "",
  "/about-us",
  "/centres",
  "/check-your-loan-eligibility",
  "/contact-us",
  "/events",
  "/franchise-partner",
  "/k-12",
  "/lp",
  "/media-coverage",
  "/meet-misa",
  "/metaapply-amplify",
  "/metafinance",
  "/metafly",
  "/metainsure",
  "/metastay",
  "/nextstep",
  "/noic-academy",
  "/payment-refund-policy",
  "/podcast",
  "/premium-counselling",
  "/privacy-policy",
  "/recruitment-partner",
  "/refer-and-earn",
  "/student-ambassador",
  "/study-abroad-destination",
  "/terms-conditions",
  "/test-prep",
  "/thankyou",
  "/university",
  "/university-partner",
  "/visa-success-calculator",
  "/blogs",
];

// Higher priority for the homepage and key conversion/landing pages,
// lower for utility/legal pages
const HIGH_PRIORITY_ROUTES = new Set([
  "",
  "/study-abroad-destination",
  "/test-prep",
  "/university",
  "/blogs",
]);

const MEDIUM_HIGH_PRIORITY_ROUTES = new Set([
  "/premium-counselling",
]);

const MEDIUM_PRIORITY_ROUTES = new Set([
  "/events",
]);

const LOW_PRIORITY_ROUTES = new Set([
  "/thankyou",
  "/privacy-policy",
  "/terms-conditions",
  "/payment-refund-policy",
]);

function getPriority(route: string): number {
  if (HIGH_PRIORITY_ROUTES.has(route)) return 1.0;
  if (MEDIUM_HIGH_PRIORITY_ROUTES.has(route)) return 0.8;
  if (MEDIUM_PRIORITY_ROUTES.has(route)) return 0.7;
  if (LOW_PRIORITY_ROUTES.has(route)) return 0.3;
  return 0.7;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/blogs" ? "daily" : "weekly",
    priority: getPriority(route),
  }));

  const [destinations, exams, events, allBlogs, centresRes] = await Promise.all([
    fetchDestinations().catch(() => []),
    fetchExam().catch(() => []),
    fetchEvents().catch(() => []),
    fetchAllBlogs(),
    getServices("/centres", { "fields[0]": "slug" }).catch(() => null),
  ]);

  const destinationEntries: MetadataRoute.Sitemap = (destinations || []).map(
    (item: any) => ({
      url: `${BASE_URL}/study-abroad-destination/${item.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    })
  );

  const examEntries: MetadataRoute.Sitemap = (exams || []).map((item: any) => ({
    url: `${BASE_URL}/test-prep/${item.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const eventEntries: MetadataRoute.Sitemap = (events || []).map((item: any) => ({
    url: `${BASE_URL}/event/${item.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.3,
  }));

  const blogEntries: MetadataRoute.Sitemap = (allBlogs || []).map(
    (item: any) => ({
      url: `${BASE_URL}/blogs/${item.slug}`,
      lastModified: item.published_date ? new Date(item.published_date) : new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  const centreEntries: MetadataRoute.Sitemap = (
    centresRes?.isSuccess ? centresRes.data?.data || [] : []
  ).map((item: any) => ({
    url: `${BASE_URL}/centre/${item.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    ...staticEntries,
    ...destinationEntries,
    ...examEntries,
    ...eventEntries,
    ...blogEntries,
    ...centreEntries,
  ];
}