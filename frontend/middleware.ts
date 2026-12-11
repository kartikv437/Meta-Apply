import { NextRequest, NextResponse } from "next/server";

export async function middleware(request: NextRequest) {
    const pathname = request.nextUrl.pathname;

    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-pathname', pathname);

    try {
        const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;

        if (!strapiUrl) {
            console.error("NEXT_PUBLIC_STRAPI_URL is not set — skipping redirect check");
            return NextResponse.next({ request: { headers: requestHeaders } });
        }

        const response = await fetch(
            `${strapiUrl}/api/redirects?filters[$or][0][old_url][$eq]=${encodeURIComponent(pathname)}&filters[$or][1][new_url][$eq]=${encodeURIComponent(pathname)}&filters[is_active][$eq]=true`,
            { cache: "no-store" }
        );

        const contentType = response.headers.get("content-type") || "";

        if (!response.ok || !contentType.includes("application/json")) {
            const raw = await response.text();
            console.error("Strapi returned non-JSON response:", response.status, raw.slice(0, 300));
            return NextResponse.next({ request: { headers: requestHeaders } });
        }

        const result = await response.json();

        if (result?.data?.length > 0) {
            const entry = result.data[0];

            if (entry.action_type === "rewrite") {
                // Visitor hit OLD url -> redirect to clean new url
                if (pathname === entry.old_url) {
                    const statusCode = entry.redirect_type === "permanent_301" ? 301 : 302;
                    return NextResponse.redirect(new URL(entry.new_url, request.url), statusCode);
                }
                // Visitor hit NEW (clean) url -> silently serve content from old_url
                if (pathname === entry.new_url) {
                    const url = request.nextUrl.clone();
                    url.pathname = entry.old_url;
                    return NextResponse.rewrite(url);
                }
            } else {
                // Plain redirect entries (both old_url and new_url are real pages)
                if (pathname === entry.old_url) {
                    const statusCode = entry.redirect_type === "permanent_301" ? 301 : 302;
                    return NextResponse.redirect(new URL(entry.new_url, request.url), statusCode);
                }
            }
        }
    } catch (error) {
        console.error("Redirect Error:", error);
    }

    return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
    matcher: [
        "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff|woff2|ttf|css|js)$).*)",
    ],
};