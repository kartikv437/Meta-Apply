import Blogs from "@/components/sections/Pages/author/blogs";
import { fetchAuthors } from "@/services/authors";
import { fetchBlogs } from "@/services/blogs";

export default async function AuthorsPage() {
  const { blogs, pagination } = await fetchBlogs(1, 16);
  const authors = await fetchAuthors();

  return (
    <Blogs
      initialBlogs={blogs}
      authors={authors}
      totalPages={pagination.pageCount}
      totalCount={pagination.total}
      endpoint="/api/blogs"
    />
  );
}