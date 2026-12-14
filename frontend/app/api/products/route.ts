// import { NextRequest, NextResponse } from "next/server";

// export async function GET(request: NextRequest) {
//     try {
//         const baseUrl = process.env.EDUAPPLY_API_BASE_URL;
//         const token = process.env.EDUAPPLY_ACCESS_TOKEN?.trim();

//         if (!baseUrl) {
//             return NextResponse.json(
//                 { message: "API configuration is missing" },
//                 { status: 500 }
//             );
//         }

//         const limit =
//             request.nextUrl.searchParams.get("Limit") || "10";

//         const offset =
//             request.nextUrl.searchParams.get("Offset") || "0";

//         const apiUrl = new URL(
//             `${baseUrl.replace(/\/+$/, "")}/products`
//         );

//         apiUrl.searchParams.set("Limit", limit);
//         apiUrl.searchParams.set("Offset", offset);

//         // Check actual external API URL
//         console.log("External API URL:", apiUrl.toString());

//         const headers: HeadersInit = {
//             Accept: "application/json",
//         };

//         // Add access token only if available
//         if (token) {
//             headers.Authorization = `Bearer ${token}`;
//         }

//         const response = await fetch(apiUrl.toString(), {
//             method: "GET",
//             headers,
//             cache: "no-store",
//         });

//         if (!response.ok) {
//             return NextResponse.json(
//                 {
//                     message: "Failed to fetch products",
//                     status: response.status,
//                 },
//                 { status: response.status }
//             );
//         }

//         const result = await response.json();

//         return NextResponse.json(result);

//     } catch (error) {
//         console.error("Products API Error:", error);

//         return NextResponse.json(
//             {
//                 status: 500,
//                 data: [],
//                 message: "Failed to fetch products",
//             },
//             { status: 500 }
//         );
//     }
// }

import { NextRequest, NextResponse } from "next/server";
import { eduApplyFetch } from "@/lib/eduApplyClient";

export async function GET(request: NextRequest) {
  try {
    const limit =
      request.nextUrl.searchParams.get("Limit") || "100";

    const offset =
      request.nextUrl.searchParams.get("Offset") || "0";

    const params = new URLSearchParams({
      Limit: limit,
      Offset: offset,
    });

    const response = await eduApplyFetch(
      `/external/products?${params.toString()}`,
      {
        method: "GET",
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        {
          status: response.status,
          data: [],
          message: "Failed to fetch products",
        },
        { status: response.status }
      );
    }

    const result = await response.json();

    return NextResponse.json(result);

  } catch (error) {
    console.error(
      "Products API Error:",
      error instanceof Error ? error.name : "Unknown error"
    );

    return NextResponse.json(
      {
        status: 500,
        data: [],
        message: "Failed to fetch products",
      },
      { status: 500 }
    );
  }
}


// import { NextRequest, NextResponse } from "next/server";
// import mockProducts from "@/data/products.mock.json";

// export const dynamic = "force-dynamic";

// export async function GET(request: NextRequest) {
//   try {
//     const apiMode = process.env.PRODUCTS_API_MODE || "dynamic";

//     const limit = Number(
//       request.nextUrl.searchParams.get("Limit") || "10"
//     );

//     const offset = Number(
//       request.nextUrl.searchParams.get("Offset") || "0"
//     );

//     // Validate pagination parameters
//     if (
//       !Number.isSafeInteger(limit) ||
//       !Number.isSafeInteger(offset) ||
//       limit < 1 ||
//       limit > 100 ||
//       offset < 0
//     ) {
//       return NextResponse.json(
//         {
//           status: 400,
//           data: [],
//           message: "Invalid pagination parameters",
//         },
//         { status: 400 }
//       );
//     }

//     console.log("Products API Mode:", apiMode);

//     // ==========================================
//     // STATIC API RESPONSE
//     // ==========================================

//     if (apiMode === "static") {
//       console.log("Using static products response");

//       const products = mockProducts.data;

//       const paginatedProducts = products.slice(
//         offset,
//         offset + limit
//       );

//       return NextResponse.json(
//         {
//           ...mockProducts,
//           data: paginatedProducts,
//           pageInfo: {
//             ...mockProducts.pageInfo,
//             totalRecords: products.length,
//           },
//         },
//         {
//           status: 200,
//           headers: {
//             "Cache-Control": "no-store",
//             "X-Data-Source": "static",
//           },
//         }
//       );
//     }

//     // Validate API mode
//     if (apiMode !== "dynamic") {
//       return NextResponse.json(
//         {
//           status: 500,
//           data: [],
//           message: "Invalid PRODUCTS_API_MODE",
//         },
//         { status: 500 }
//       );
//     }

//     // ==========================================
//     // DYNAMIC API RESPONSE
//     // ==========================================

//     const baseUrl = process.env.EDUAPPLY_API_BASE_URL;

//     const token =
//       process.env.EDUAPPLY_ACCESS_TOKEN?.trim();

//     if (!baseUrl) {
//       return NextResponse.json(
//         {
//           status: 500,
//           data: [],
//           message: "EDUAPPLY_API_BASE_URL is missing",
//         },
//         { status: 500 }
//       );
//     }

//     const apiUrl = new URL(
//       `${baseUrl.replace(/\/+$/, "")}/products`
//     );

//     apiUrl.searchParams.set("Limit", String(limit));

//     apiUrl.searchParams.set("Offset", String(offset));

//     const headers = new Headers({
//       Accept: "application/json",
//     });

//     // Access token is optional
//     if (token) {
//       headers.set(
//         "Authorization",
//         `Bearer ${token}`
//       );
//     }

//     console.log("Using dynamic products response");
//     console.log("External API URL:", apiUrl.toString());
//     console.log("Access token available:", Boolean(token));

//     const response = await fetch(apiUrl.toString(), {
//       method: "GET",
//       headers,
//       cache: "no-store",
//     });

//     console.log("External API Status:", response.status);

//     // Preserve original response and HTTP status
//     const responseBody = await response.text();

//     return new NextResponse(responseBody || null, {
//       status: response.status,
//       headers: {
//         "Content-Type":
//           response.headers.get("Content-Type") ||
//           "text/plain",
//         "Cache-Control": "no-store",
//         "X-Data-Source": "dynamic",
//       },
//     });

//   } catch (error) {
//     console.error("Products API Error:", error);

//     return NextResponse.json(
//       {
//         status: 500,
//         data: [],
//         message: "Failed to fetch products",
//       },
//       { status: 500 }
//     );
//   }
// }
