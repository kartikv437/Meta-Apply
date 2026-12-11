import { NextRequest, NextResponse } from "next/server";

const API = process.env.NEXT_PUBLIC_STRAPI_URL;

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;

  const page = searchParams.get("page") || "1";
  const pageSize = searchParams.get("pageSize") || "16";
  const tag = searchParams.get("tag") || "";
  const search = searchParams.get("search") || "";

  const filters: string[] = [
    `filters[category][slug][$eq]=blogs`,
    `filters[publishedAt][$notNull]=true`,
  ];

  if (tag) {
    // "Study Abroad,StudyAbroad" → ["Study Abroad", "StudyAbroad"]
    const tagVariants = tag
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    tagVariants.forEach((variant, index) => {
      filters.push(
        `filters[$and][0][$or][${index}][tags][name][$containsi]=${encodeURIComponent(variant)}`,
      );
    });
  }

  if (search) {
    filters.push(`filters[$and][1][$or][0][title][$containsi]=${encodeURIComponent(search)}`);
    filters.push(`filters[$and][1][$or][1][content][$containsi]=${encodeURIComponent(search)}`);
  }

  const query = [
    ...filters,
    `sort[0]=published_date:desc`,
    `sort[1]=id:asc`,
    `populate[featuredImage]=true`,
    `populate[category]=true`,
    `populate[tags]=true`,
    `populate[author][populate][image]=true`,
    `pagination[page]=${page}`,
    `pagination[pageSize]=${pageSize}`,
  ].join("&");

  const res = await fetch(`${API}/api/posts?${query}`, {
    next: { revalidate: 300 },
  });

  const data = await res.json();

  return NextResponse.json({
    blogs: data?.data || [],
    pageCount: data?.meta?.pagination?.pageCount || 1,
    total: data?.meta?.pagination?.total || 0,
  });
}