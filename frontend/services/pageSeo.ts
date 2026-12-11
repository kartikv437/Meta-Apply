import { cache } from "react";
import { getServices } from "@/services/httpServices";

export const getPageSEO = cache(
  async (slug: string) => {
    const response = await getServices("/pages", {
      filters: {
        slug: {
          $eq: slug,
        },
      },

      populate: {
        seo: {
          populate: "*",
        },
      },
    });

    return response?.data?.data?.[0]?.seo || null;
  }
);