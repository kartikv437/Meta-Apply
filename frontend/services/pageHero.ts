import { getServices } from "@/services/httpServices";

export async function fetchPageHeroBySlug(slug: string) {
  const res = await getServices("/pages", {
    filters: { slug: { $eq: slug } },
    populate: {
      hero: {
        populate: ["logo", "rightImage", "backgroundImage"],
      },
    },
  });

  if (!res?.isSuccess) return null;

  const page = res.data?.data?.[0];
  return page?.hero || null;
}