import { getServices } from "./httpServices";

/* ---------------------------------------
   Fetch all TestPrep slugs
--------------------------------------- */
export const fetchExam = async () => {
  const response = await getServices("/test-preps", {
    "fields[0]": "slug",
  });

  if (response?.isSuccess) {
    return response.data?.data || [];
  }

  return [];
};

/* ---------------------------------------
   Fetch single TestPrep by slug
--------------------------------------- */
export const fetchExamBySlug = async (slug: string) => {
  const response = await getServices("/test-preps", {
    filters: {
      slug: {
        $eq: slug,
      },
    },

    populate: {
      seo: {
        populate: "*",
      },

      heroSection: {
        populate: {
          rightImage: true,
        },
      },

      highlight: {
        populate: {
          icon: true,
        },
      },

      testprepSlides: {
        populate: {
          image: true,
        },
      },

      journey: true,

      advantagesSection: true,

      courses: true,

      faculty: {
        populate: {
          icon: true,
        },
      },

      pricingPlans: {
        populate: {
          Features: true,
        },
      },
    },
  });

  if (response?.isSuccess) {
    return response.data?.data?.[0] || null;
  }

  return null;
};
