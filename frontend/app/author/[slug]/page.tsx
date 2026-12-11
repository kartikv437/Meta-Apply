import { notFound } from "next/navigation";

import {
    fetchAuthorBlogs,
    fetchAuthorBySlug,
    fetchAuthors,
} from "@/services/authors";

import AuthorHero from "@/components/sections/Pages/author/AuthorHero";
import Blogs from "@/components/sections/Pages/author/blogs";

type Props = {
    params: Promise<{
        slug: string;
    }>;
};

export default async function AuthorPage({ params }: Props) {
    const { slug } = await params;

    const author = await fetchAuthorBySlug(slug);

    if (!author) {
        notFound();
    }

    const [{ blogs, pageCount, total }, authors] = await Promise.all([
        fetchAuthorBlogs(author.id, 1, 6),
        fetchAuthors(),
    ]);

    return (
        <>
            <AuthorHero
                author={author}
                articlesCount={total}
            />

            <Blogs
                initialBlogs={blogs}
                authors={authors}
                totalPages={pageCount}
                totalCount={total}
                currentAuthorId={author.id}
                endpoint="/api/author-blogs"
                pageSize={6}
                title="Author"
                highlight="Blogs"
                authorId={author.id}
            />
        </>
    );
}