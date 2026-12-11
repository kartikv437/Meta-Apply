import { getServices } from "./httpServices";

/* ---------------------------------------
   Fetch all destination slugs
--------------------------------------- */
export const fetchDestinations = async () => {
  const response = await getServices("/destinations", {
    "fields[0]": "slug",
  });

  if (response?.isSuccess) {
    return response.data?.data || [];
  }

  return [];
};

/* ---------------------------------------
   Fetch single destination by slug
--------------------------------------- */
export const fetchDestinationBySlug = async (slug: string) => {
  const response = await getServices("/destinations", {
    filters: {
      slug: {
        $eq: slug,
      },
    },

    populate: {
      seo: {
        populate: "*",
      },

      hero: {
        populate: "*",
      },

      benefits: {
        populate: "*",
      },

      topUniversities: {
        populate: "*",
      },

      scholarshipCards: {
        populate: "*",
      },
    },
  });

  if (!response?.isSuccess) return null;

  const destination = response?.data?.data?.[0] || null;

  if (!destination) return null;

  // Fetch countryGuideLink + id from popular-destinations by matching title
  const popRes = await getServices("/popular-destinations", {
    filters: {
      title: {
        $eq: destination.title,
      },
    },
    fields: ["id", "countryGuideLink"],
  });

  if (popRes?.isSuccess && popRes?.data?.data?.length > 0) {
    const popDest = popRes.data.data[0];
    destination.countryGuideLink = popDest.countryGuideLink || null;
    destination.popularDestinationId = popDest.id || null;
  } else {
    destination.countryGuideLink = null;
    destination.popularDestinationId = null;
  }

  return destination;
};