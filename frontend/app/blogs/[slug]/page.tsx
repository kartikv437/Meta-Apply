import {
  fetchBlogBySlug,
  fetchBlogs,
} from "@/services/blogs";

import { notFound } from "next/navigation";
import BlogDetailsContent from "@/components/sections/Pages/bloginner/BlogDetailsContainer";
import BlogSidebarForm from "@/components/sections/Pages/bloginner/BlogSidebarForm";
import RelatedBlogs from "@/components/sections/Pages/bloginner/RelatedBlogs";
import BlogFaqs from "@/components/sections/Pages/bloginner/BlogFaqs";
import { generateSEO } from "@/lib/seo";
import Breadcrumb from "@/components/Breadcrumb";
import { baseForm } from "@/config/forms/base.form";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: Props) {

  const { slug } =
    await params;

  const blog =
    await fetchBlogBySlug(
      slug
    );

  return generateSEO(
    blog?.seo
  );
}

export default async function BlogInnerPage({
  params,
}: Props) {
  const { blogs } = await fetchBlogs(1, 10);

  const { slug } = await params;

  const blog = await fetchBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const blogFormInner = {
    ...baseForm,

    formId: `blogInner`,
    

    extraPayload: {
      mx_Program_Products: "Study Abroad",
      mx_Marketing_Pages: "blogs",
      mx_Marketing_Sub_Pages: `${blog.slug}`,
    },
  };

  return (
    <>
      <Breadcrumb/>
      <BlogDetailsContent
        blog={blog}
        sidebar={<BlogSidebarForm schema={blogFormInner} />}
      />
      <BlogFaqs faqs={blog?.faqs} />
      <RelatedBlogs blogs={blogs} />
    </>
  );
}