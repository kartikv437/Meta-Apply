import { NextRequest, NextResponse } from "next/server";

const API = process.env.NEXT_PUBLIC_STRAPI_URL;

export async function GET(req: NextRequest) {
    const { searchParams } = req.nextUrl;

    const page = searchParams.get("page") || "1";
    const pageSize = searchParams.get("pageSize") || "6";
    const authorId = searchParams.get("authorId");

    if (!authorId) {
        return NextResponse.json(
            { message: "authorId is required" },
            { status: 400 }
        );
    }

    const query = [
        `filters[author][id][$eq]=${authorId}`,
        `filters[category][slug][$eq]=blogs`,
        `filters[publishedAt][$notNull]=true`,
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
        next: {
            revalidate: 300,
        },
    });

    if (!res.ok) {
        return NextResponse.json(
            { message: "Failed to fetch blogs" },
            { status: res.status }
        );
    }

    const data = await res.json();

    return NextResponse.json({
        blogs: data?.data || [],
        pageCount: data?.meta?.pagination?.pageCount || 1,
        total: data?.meta?.pagination?.total || 0,
    });
}