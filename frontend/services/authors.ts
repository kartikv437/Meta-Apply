const API = process.env.NEXT_PUBLIC_STRAPI_URL;

/* ---------------------------------------
   Fetch All Authors
--------------------------------------- */
export const fetchAuthors = async () => {
  const res = await fetch(
    `${API}/api/authors?sort=name:asc&populate=image`,
    {
      next: { revalidate: 300 },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch authors");
  }

  const data = await res.json();

  return data?.data || [];
};

export const fetchAuthorBySlug = async (slug: string) => {
  const res = await fetch(
    `${API}/api/authors?populate=image`,
    {
      next: {
        revalidate: 300,
      },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch author");
  }

  const data = await res.json();

  return (
    data.data.find(
      (author: any) =>
        author.name.split(" ").join("-").toLowerCase() === slug
    ) || null
  );
};

export const fetchAuthorBlogs = async (
  authorId: number,
  page: number = 1,
  pageSize: number = 6
) => {
  const res = await fetch(
    `${API}/api/posts?filters[author][id][$eq]=${authorId}&filters[category][slug][$eq]=blogs&sort=published_date:desc&populate[featuredImage]=true&populate[category]=true&populate[tags]=true&populate[author][populate][image]=true&pagination[page]=${page}&pagination[pageSize]=${pageSize}`,
    {
      next: {
        revalidate: 300,
      },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch author blogs");
  }

  const data = await res.json();

  return {
    blogs: data?.data || [],
    pageCount: data?.meta?.pagination?.pageCount || 1,
    total: data?.meta?.pagination?.total || 0,
  };
};