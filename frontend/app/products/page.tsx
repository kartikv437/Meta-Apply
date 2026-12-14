// "use client";

// import { useEffect, useState } from "react";
// import Image from "next/image";
// import Link from "next/link";

// import type {
//   ApiProduct,
//   Product,
//   ProductsResponse,
// } from "@/lib/products";

// const LIMIT = 10;

// // Convert HTML into plain text
// const stripHtml = (html: string | null): string => {
//   if (!html) return "";

//   const doc = new DOMParser().parseFromString(
//     html,
//     "text/html"
//   );

//   return doc.body.textContent?.trim() || "";
// };

// // Map API response to product card
// const mapProduct = (item: ApiProduct): Product => {
//   const originalPrice = item.basePrice;

//   const hasDiscount =
//     item.discountedPrice !== null &&
//     item.discountedPrice >= 0 &&
//     item.discountedPrice < originalPrice;

//   const price = item.basePrice;
//   // hasDiscount
//   //   ? item.discountedPrice!
//   //   : originalPrice;

//   const discount =  item.discountValue;
//     // hasDiscount && originalPrice > 0
//     //   ? Math.round(
//     //     ((originalPrice - price) / originalPrice) * 100
//     //   )
//     //   : 0;

//   return {
//     id: item.id,

//     title: item.productName?.trim() || "Untitled Product",

//     packageName: item.verticalName || "",

//     description: stripHtml(item.overview),

//     image: item.downloadSharedAccessURI || "",

//     category: item.categoryName || "Education Services",

//     price,

//     originalPrice,

//     discount,

//     duration: item.durationValue
//       ? `${item.durationValue} ${item.durationUnitName || ""}`.trim()
//       : "",

//     features: [
//       item.featureName,

//       item.modeOfStudyName
//         ? `Mode: ${item.modeOfStudyName}`
//         : null,

//       item.levelDifficultyName
//         ? `Level: ${item.levelDifficultyName}`
//         : null,

//       // item.onlinePortal
//       //   ? "Online Portal Access"
//       //   : null,

//     ].filter(
//       (feature): feature is string => Boolean(feature)
//     ),
//   };
// };

// export default function ProductsPage() {

//   const [products, setProducts] = useState<Product[]>([]);

//   const [search, setSearch] = useState("");

//   const [expandedProducts, setExpandedProducts] =
//     useState<string[]>([]);

//   const [loading, setLoading] = useState(true);

//   const [error, setError] = useState("");

//   const [offset, setOffset] = useState(0);

//   const [totalRecords, setTotalRecords] = useState(0);

//   // Fetch Products API
//   useEffect(() => {

//     const controller = new AbortController();

//     const fetchProducts = async () => {

//       const headers: HeadersInit = {
//         Accept: "application/json",
//       };

//       const token = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjbGllbnRfaWQiOiJtZXRhYXBwbHktY2xpZW50IiwiY2xpZW50X25hbWUiOiJNZXRhQXBwbHkgQ2xpZW50Iiwic2NvcGUiOiJleHRlcm5hbC5hcGkuYWNjZXNzIiwiSWQiOiIwMDAwMDAwMC0wMDAwLTAwMDAtMDAwMC0wMDAwMDAwMDAwMDAiLCJ1bmlxdWVfbmFtZSI6IjAwMDAwMDAwLTAwMDAtMDAwMC0wMDAwLTAwMDAwMDAwMDAwMCIsIm5iZiI6MTc5NzIxOTc1OSwiZXhwIjoxNzk3ODI0NTU5LCJpYXQiOjE3OTcyMTk3NTl9.11bc1zaY9zHDMWgpSIJIxAqrfaAndlh6vRUboJC3SHA`.trim();
//       // Add access token only if available
//       if (token) {
//         headers.Authorization = `Bearer ${token}`;
//       }

//       try {
//         setLoading(true);
//         setError("");

//         const response = await fetch(
//           // `https://api-dev.eduapply.io/api/v1/external/products?Limit=10&Offset=10`,
//           `/api/products?Limit=${LIMIT}&Offset=${offset}`,
//           {
//             method: "GET",
//             // headers,
//             signal: controller.signal,
//             cache: "no-store",
//           }
//         );

//         const result: ProductsResponse =
//           await response.json();

//         if (!response.ok) {
//           throw new Error(
//             result.message ||
//             `API Error: ${response.status}`
//           );
//         }

//         if (
//           result.status !== 200 ||
//           !Array.isArray(result.data)
//         ) {
//           throw new Error(
//             result.message || "Invalid API response"
//           );
//         }

//         if (controller.signal.aborted) return;

//         const mappedProducts = result.data
//           .filter((item) => item.isActive)
//           .map(mapProduct);

//         setProducts(mappedProducts);

//         setTotalRecords(
//           result.pageInfo?.totalRecords || 0
//         );

//         setExpandedProducts([]);

//       } catch (err) {

//         if (controller.signal.aborted) return;

//         setProducts([]);

//         setError(
//           err instanceof Error
//             ? err.message
//             : "Something went wrong"
//         );

//       } finally {

//         if (!controller.signal.aborted) {
//           setLoading(false);
//         }

//       }
//     };

//     fetchProducts();

//     return () => controller.abort();

//   }, [offset]);

//   // Search products
//   const filteredProducts = products.filter((product) =>
//     `${product.title} ${product.packageName} ${product.category} ${product.description}`
//       .toLowerCase()
//       .includes(search.toLowerCase().trim())
//   );

//   // Show more / show less
//   const toggleFeatures = (id: string) => {
//     setExpandedProducts((previous) =>
//       previous.includes(id)
//         ? previous.filter((item) => item !== id)
//         : [...previous, id]
//     );
//   };

//   // Format price
//   const formatPrice = (price: number) =>
//     new Intl.NumberFormat("en-IN", {
//       style: "currency",
//       currency: "INR",
//       maximumFractionDigits: 2,
//     }).format(price);

//   const totalPages = Math.ceil(totalRecords / LIMIT);

//   const currentPage = Math.floor(offset / LIMIT) + 1;

//   return (
//     <main className="min-h-screen bg-white">

//       <section className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8">

//         {/* Section Header */}
//         <div className="mb-8 flex flex-col gap-5 border-b border-gray-200 pb-6 md:flex-row md:items-center md:justify-between">

//           <div>

//             <h1 className="text-2xl font-semibold text-[#30245d]">
//               Products &amp; Services
//             </h1>

//             <p className="mt-2 text-sm text-gray-600">
//               Browse and apply for our educational services and products
//             </p>

//           </div>

//           {/* Search */}
//           <div className="relative w-full md:w-[350px]">

//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               width="18"
//               height="18"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="1.5"
//               strokeLinecap="round"
//               aria-hidden="true"
//               className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//             >
//               <circle cx="11" cy="11" r="7" />
//               <path d="m20 20-4-4" />
//             </svg>

//             <input
//               type="search"
//               aria-label="Search products and services"
//               placeholder="Search products and services..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="w-full rounded-md border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-[#ed398b]"
//             />

//           </div>

//         </div>

//         {/* Loading */}
//         {loading && (
//           <div className="py-20 text-center">

//             <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-[#ed398b]" />

//             <p className="text-sm text-gray-600">
//               Loading products...
//             </p>

//           </div>
//         )}

//         {/* Error */}
//         {!loading && error && (
//           <div className="rounded-lg border border-red-200 bg-red-50 p-5 text-center">

//             <p className="text-sm text-red-600">
//               {error}
//             </p>

//           </div>
//         )}

//         {/* Products Grid */}
//         {!loading && !error && (

//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

//             {filteredProducts.map((product) => {

//               const isExpanded =
//                 expandedProducts.includes(product.id);

//               const visibleFeatures = isExpanded
//                 ? product.features
//                 : product.features.slice(0, 3);

//               return (

//                 <article
//                   key={product.id}
//                   className="flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md"
//                 >

//                   {/* Product Image */}
//                   <div className="relative aspect-[3.5/1] w-full overflow-hidden">

//                     <Image
//                       src={product.image}
//                       alt={product.title}
//                       fill
//                       sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
//                       className="object-cover"
//                     />

//                     {/* Category */}
//                     <span className="absolute right-3 top-3 rounded-full bg-white px-3 py-1 text-[10px] font-medium text-[#30245d]">
//                       {product.category}
//                     </span>

//                   </div>

//                   {/* Product Content */}
//                   <div className="flex flex-1 flex-col p-4">

//                     {/* Title */}
//                     <h2 className="text-base font-semibold text-gray-800">

//                       {product.title}

//                       {product.packageName && (
//                         <span className="ml-1 text-xs font-normal text-gray-600">
//                           ({product.packageName})
//                         </span>
//                       )}

//                     </h2>

//                     {/* Description */}
//                     <p
//                       title={product.description}
//                       className="mt-1 truncate text-xs text-gray-500"
//                     >
//                       {product.description}
//                     </p>

//                     {/* Price */}
//                     <div className="mt-3 flex flex-wrap items-center gap-2">

//                       <span className="text-xl font-bold text-[#30245d]">
//                         {formatPrice(product.price)}
//                       </span>

//                       {product.duration && (
//                         <span className="text-[11px] text-gray-400">
//                           (Duration: {product.duration})
//                         </span>
//                       )}

//                     </div>

//                     {/* Discount */}
//                     {product.discount > 0 && (

//                       <div className="mt-1 flex items-center gap-2">

//                         <span className="text-xs text-gray-400 line-through">
//                           {formatPrice(product.originalPrice)}
//                         </span>

//                         <span className="text-xs font-medium text-green-600">
//                           ↓ {product.discount}% Off
//                         </span>

//                       </div>

//                     )}

//                     {/* Features */}
//                     {product.features.length > 0 && (

//                       <div className="mt-4">

//                         <h3 className="mb-2 text-xs font-semibold text-gray-800">
//                           Features:
//                         </h3>

//                         <ul className="space-y-1.5">

//                           {visibleFeatures.map((feature, index) => (

//                             <li
//                               key={`${product.id}-${index}`}
//                               className="flex items-start gap-2 text-xs text-gray-600"
//                             >

//                               <span
//                                 aria-hidden="true"
//                                 className="font-medium text-green-600"
//                               >
//                                 ✓
//                               </span>

//                               <span>{feature}</span>

//                             </li>

//                           ))}

//                         </ul>

//                         {/* Show More / Show Less */}
//                         {product.features.length > 3 && (

//                           <button
//                             type="button"
//                             aria-expanded={isExpanded}
//                             onClick={() =>
//                               toggleFeatures(product.id)
//                             }
//                             className="ml-4 mt-2 cursor-pointer text-xs font-medium text-[#30245d] hover:underline"
//                           >

//                             {isExpanded
//                               ? "Show less"
//                               : `+${product.features.length - 3} more`}

//                           </button>

//                         )}

//                       </div>

//                     )}

//                     {/* Buttons */}
//                     <div className="mt-auto flex justify-end gap-2 pt-5">

//                       {/* Details */}
//                       <Link
//                         href={`/products/${product.id}`}
//                         className="inline-flex items-center justify-center gap-2 rounded-md border border-[#ed398b] px-4 py-2 text-xs font-medium text-[#ed398b] transition hover:bg-pink-50"
//                       >

//                         Details

//                         <svg
//                           xmlns="http://www.w3.org/2000/svg"
//                           width="14"
//                           height="14"
//                           viewBox="0 0 24 24"
//                           fill="none"
//                           stroke="currentColor"
//                           strokeWidth="1.5"
//                           aria-hidden="true"
//                         >
//                           <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
//                           <circle cx="12" cy="12" r="3" />
//                         </svg>

//                       </Link>

//                       {/* Apply */}
//                       <Link
//                         href={`/products/${product.id}/apply`}
//                         className="inline-flex items-center justify-center gap-2 rounded-md bg-[#ed398b] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#d92878]"
//                       >

//                         Apply

//                         <svg
//                           xmlns="http://www.w3.org/2000/svg"
//                           width="14"
//                           height="14"
//                           viewBox="0 0 24 24"
//                           fill="none"
//                           stroke="currentColor"
//                           strokeWidth="1.5"
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           aria-hidden="true"
//                         >
//                           <path d="m22 2-7 20-4-9-9-4 20-7Z" />
//                           <path d="M22 2 11 13" />
//                         </svg>

//                       </Link>

//                     </div>

//                   </div>

//                 </article>

//               );

//             })}

//           </div>

//         )}

//         {/* No Products Found */}
//         {!loading &&
//           !error &&
//           filteredProducts.length === 0 && (

//             <div className="py-20 text-center">

//               <h2 className="text-lg font-semibold text-gray-700">
//                 No products found
//               </h2>

//               <p className="mt-2 text-sm text-gray-500">
//                 Try searching with a different keyword.
//               </p>

//               {search && (
//                 <button
//                   type="button"
//                   onClick={() => setSearch("")}
//                   className="mt-4 rounded-md bg-[#ed398b] px-5 py-2 text-sm text-white"
//                 >
//                   Clear Search
//                 </button>
//               )}

//             </div>

//           )}

//         {/* Pagination */}
//         {!loading && !error && totalPages > 1 && (

//           <div className="mt-8 flex flex-wrap items-center justify-center gap-3">

//             {/* Previous */}
//             <button
//               type="button"
//               disabled={offset === 0}
//               onClick={() =>
//                 setOffset((previous) =>
//                   Math.max(0, previous - LIMIT)
//                 )
//               }
//               className="rounded-md border border-[#ed398b] px-4 py-2 text-sm text-[#ed398b] disabled:cursor-not-allowed disabled:opacity-40"
//             >
//               Previous
//             </button>

//             {/* Page Numbers */}
//             {Array.from(
//               { length: totalPages },
//               (_, index) => (

//                 <button
//                   type="button"
//                   key={index}
//                   aria-current={
//                     currentPage === index + 1
//                       ? "page"
//                       : undefined
//                   }
//                   onClick={() => setOffset(index * LIMIT)}
//                   className={`rounded-md border px-4 py-2 text-sm ${currentPage === index + 1
//                       ? "border-[#ed398b] bg-[#ed398b] text-white"
//                       : "border-gray-200 text-gray-700 hover:bg-pink-50"
//                     }`}
//                 >
//                   {index + 1}
//                 </button>

//               )
//             )}

//             {/* Next */}
//             <button
//               type="button"
//               disabled={offset + LIMIT >= totalRecords}
//               onClick={() =>
//                 setOffset((previous) => previous + LIMIT)
//               }
//               className="rounded-md border border-[#ed398b] px-4 py-2 text-sm text-[#ed398b] disabled:cursor-not-allowed disabled:opacity-40"
//             >
//               Next
//             </button>

//           </div>

//         )}

//       </section>

//     </main>
//   );
// }







"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import type {
  ApiProduct,
  Product,
  ProductsResponse,
} from "@/lib/products";

const LIMIT = 100;

async function loadProducts(signal: AbortSignal): Promise<ApiProduct[]> {
  const response = await fetch(
    `/api/products?Limit=${LIMIT}&Offset=0`,
    { signal, cache: "no-store" }
  );
  const result: ProductsResponse = await response.json();

  if (!response.ok || result.status !== 200 || !Array.isArray(result.data)) {
    throw new Error(result.message || `Invalid products response (${response.status})`);
  }

  return result.data.filter((item) => item.isActive);
}

// Convert HTML into plain text
const stripHtml = (html: string | null): string => {
  if (!html) return "";

  const doc = new DOMParser().parseFromString(
    html,
    "text/html"
  );

  return doc.body.textContent?.trim() || "";
};

// Map API response to product card
const mapProduct = (item: ApiProduct): Product => {
  const originalPrice = item.basePrice;

  const hasDiscount =
    item.discountedPrice !== null &&
    item.discountedPrice >= 0 &&
    item.discountedPrice < originalPrice;

  const price = item.discountedPrice || 0;
  // hasDiscount
  //   ? item.discountedPrice!
  //   : originalPrice;

  const discount =  item.discountValue;
    // hasDiscount && originalPrice > 0
    //   ? Math.round(
    //     ((originalPrice - price) / originalPrice) * 100
    //   )
    //   : 0;

  return {
    id: item.id,

    title: item.productName?.trim() || "Untitled Product",

    packageName: item.verticalName || "",

    description: stripHtml(item.overview),

    image: item.downloadSharedAccessURI || "https://portal-dev.eduapply.io/_next/static/media/dummyproduct.90b329cb.png",

    category: item.categoryName || "Education Services",

    price,

    originalPrice,

    discount,

    duration: item.durationValue
      ? `${item.durationValue} ${item.durationUnitName || ""}`.trim()
      : "",

    productLevel: item.levelDifficultyName || "",

features: (item.featureName || "")
  .split(",")
  .map((feature) => feature.trim())
  .filter(Boolean),
  };
};

export default function ProductsPage() {

  const [products, setProducts] = useState<Product[]>([]);

  const [search, setSearch] = useState("");

  const [expandedProducts, setExpandedProducts] =
    useState<string[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  // Fetch Products API
  useEffect(() => {

    const controller = new AbortController();

    const fetchProducts = async () => {

      try {
        setLoading(true);
        setError("");
        const items = await loadProducts(controller.signal);
        if (controller.signal.aborted) return;
        setProducts(items.map(mapProduct));
        setExpandedProducts([]);

      } catch (err) {

        if (controller.signal.aborted) return;

        setProducts([]);

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong"
        );

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }
    };

    // Skip a mount immediately cleaned up by React Strict Mode.
    queueMicrotask(() => {
      if (!controller.signal.aborted) void fetchProducts();
    });

    return () => controller.abort();

  }, []);

  // Search products
  const filteredProducts = products.filter((product) =>
    `${product.title} ${product.productLevel}`
      .toLowerCase()
      .includes(search.toLowerCase().trim())
  );

  // Show more / show less
  const toggleFeatures = (id: string) => {
    setExpandedProducts((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  // Format price
  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(price);

  return (
    <main className="min-h-screen bg-white">

      <section className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mb-8 flex flex-col gap-5 border-b border-gray-200 pb-6 md:flex-row md:items-center md:justify-between">

          <div>

            <h1 className="text-2xl font-semibold text-[#30245d]">
              Products &amp; Services
            </h1>

            <p className="mt-2 text-sm text-gray-600">
              Browse and apply for our educational services and products
            </p>

          </div>

          {/* Search */}
          <div className="relative w-full md:w-[350px]">

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden="true"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>

            <input
              type="search"
              aria-label="Search products and services"
              placeholder="Search products and services..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-md border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-[#ed398b]"
            />

          </div>

        </div>

        {/* Loading */}
        {loading && (
          <div className="py-20 text-center">

            <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-[#ed398b]" />

            <p className="text-sm text-gray-600">
              Loading products...
            </p>

          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-5 text-center">

            <p className="text-sm text-red-600">
              {error}
            </p>

          </div>
        )}

        {/* Products Grid */}
        {!loading && !error && (

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {filteredProducts.map((product) => {

              const isExpanded =
                expandedProducts.includes(product.id);

              const visibleFeatures = isExpanded
                ? product.features
                : product.features.slice(0, 3);

              return (

                <article
                  key={product.id}
                  className="flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md"
                >

                  {/* Product Image */}
                  <div className="relative aspect-[3.5/1] w-full overflow-hidden">

                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />

                    {/* Category */}
                    <span className="absolute right-3 top-3 rounded-full bg-white px-3 py-1 text-[10px] font-medium text-[#30245d]">
                      {/* {product.category} */}
                      NA
                    </span>

                  </div>

                  {/* Product Content */}
                  <div className="flex flex-1 flex-col p-4">

                    {/* Title */}
                    <h2 className="text-base font-semibold text-gray-800">

                      {product.title}

                      {product.productLevel && (
                        <span className="ml-1 text-xs font-normal text-gray-600">
                          ({product.productLevel})
                        </span>
                      )}

                    </h2>

                    {/* Description */}
                    {/* <p
                      title={product.description}
                      className="mt-1 truncate text-xs text-gray-500"
                    >
                      {product.description}
                    </p> */}

                    {/* Price */}
                    <div className="mt-3 flex flex-wrap items-center gap-2">

                      <span className="text-xl font-bold text-[#30245d]">
                        {formatPrice(product.price)}
                      </span>

                      {product.duration && (
                        <span className="text-[11px] text-gray-400">
                          (Duration: {product.duration})
                        </span>
                      )}

                    </div>

                    {/* Discount */}
                    {product.discount > 0 && (

                      <div className="mt-1 flex items-center gap-2">

                        <span className="text-xs text-gray-400 line-through">
                          {formatPrice(product.originalPrice)}
                        </span>

                        <span className="text-xs font-medium text-green-600">
                          ↓ {product.discount}% Off
                        </span>

                      </div>

                    )}

                    {/* Features */}
                    {product.features.length > 0 && (

                      <div className="mt-4">

                        <h3 className="mb-2 text-xs font-semibold text-gray-800">
                          Features:
                        </h3>

                        <ul className="space-y-1.5">

                          {visibleFeatures.map((feature, index) => (

                            <li
                              key={`${product.id}-${index}`}
                              className="flex items-start gap-2 text-xs text-gray-600"
                            >

                              <span
                                aria-hidden="true"
                                className="font-medium text-green-600"
                              >
                                ✓
                              </span>

                              <span>{feature}</span>

                            </li>

                          ))}

                        </ul>

                        {/* Show More / Show Less */}
                        {product.features.length > 3 && (

                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() =>
                              toggleFeatures(product.id)
                            }
                            className="ml-4 mt-2 cursor-pointer text-xs font-medium text-[#30245d] hover:underline"
                          >

                            {isExpanded
                              ? "Show less"
                              : `+${product.features.length - 3} more`}

                          </button>

                        )}

                      </div>

                    )}

                    {/* Buttons */}
                    <div className="mt-auto flex justify-end gap-2 pt-5">

                      {/* Details */}
                      {/* <Link
                        href={`https://portal.metaapply.io/login/`}
                        className="inline-flex items-center justify-center gap-2 rounded-md border border-[#ed398b] px-4 py-2 text-xs font-medium text-[#ed398b] transition hover:bg-pink-50"
                      >

                        Details

                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          aria-hidden="true"
                        >
                          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>

                      </Link> */}

                      {/* Apply */}
                      <Link
                        href={`https://portal.metaapply.io/login/`} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-md bg-[#ed398b] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#d92878]"
                      >

                        Apply

                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="m22 2-7 20-4-9-9-4 20-7Z" />
                          <path d="M22 2 11 13" />
                        </svg>

                      </Link>

                    </div>

                  </div>

                </article>

              );

            })}

          </div>

        )}

        {/* No Products Found */}
        {!loading &&
          !error &&
          filteredProducts.length === 0 && (

            <div className="py-20 text-center">

              <h2 className="text-lg font-semibold text-gray-700">
                No products found
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Try searching with a different keyword.
              </p>

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="mt-4 rounded-md bg-[#ed398b] px-5 py-2 text-sm text-white"
                >
                  Clear Search
                </button>
              )}

            </div>

          )}

      </section>

    </main>
  );
}











                      