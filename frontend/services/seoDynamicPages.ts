import { getServices } from "@/services/httpServices";
import type { SeoPageAttributes } from "@/types/seoDynamicPage";

export async function fetchSeoPageBySlug(
  citySlug: string
): Promise<SeoPageAttributes | null> {
  const query =
  `filters[citySlug][$eq]=${citySlug}` +
  `&populate[hero][fields][0]=title` +
  `&populate[hero][fields][1]=description` +
  `&populate[hero][fields][2]=textColor` +
  `&populate[hero][populate][rightImage][fields][0]=url` +
  `&populate[hero][populate][backgroundImage][fields][0]=url` +
  `&populate[seo][populate]=*` +
  `&populate[services]=*`;

  const res = await getServices(`/seo-pages?${query}`);

  if (!res?.isSuccess) return null;

  const entry = res.data?.data?.[0];
  if (!entry) return null;

  return entry.attributes ?? entry;
}