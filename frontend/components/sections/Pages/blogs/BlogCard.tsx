"use client";

import { Box, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";

const getImage = (url?: string) =>
  url?.startsWith("http") ? url : `${process.env.NEXT_PUBLIC_STRAPI_URL}${url}`;

const truncateChars = (text: string = "", limit: number = 80): string => {
  return text.length > limit ? text.slice(0, limit) + "..." : text;
};

const getBlogDescription = (blog: any) => {
  if (blog.excerpt?.trim()) return blog.excerpt;

  if (blog.content) {
    const plainText = blog.content
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    const words = plainText.split(" ").slice(0, 25);

    return words.join(" ") + "...";
  }

  return "Read full blog article now.";
};

const FALLBACK_IMAGE = "/images/blog-placeholder.jpg"; // swap to any placeholder you have

export default function BlogCard({ blog }: any) {
  const author = blog?.author;
  const featuredImageUrl = blog?.featuredImage?.url
    ? getImage(blog.featuredImage.url)
    : FALLBACK_IMAGE;
  const authorImageUrl = author?.image?.url
    ? getImage(author.image.url)
    : null;

  return (
    <Link
      href={`/blogs/${blog.slug}`}
      style={{
        textDecoration: "none",
        display: 'flex',
        flexDirection: 'column',
        height: "100%",
      }}
    >
      <Box
        sx={{
          backgroundColor: "common.white",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "0px 4px 6px -2px #10182808, 0px 12px 16px -4px #10182814",
          p: { xs: 2, sm: 2.5, lg: 3 },
          display: 'flex',
          flexDirection: 'column',
          height: "100%",
          minWidth: 0,
        }}
      >
        <Box
          sx={{
            minHeight: { xs: 220, sm: 240 },
            width: "100%",
            position: "relative",
          }}
        >
          <Image
            src={featuredImageUrl}
            alt={blog.title ?? "Blog image"}
            fill
            style={{ objectFit: "cover", borderRadius: 12 }}
          />
        </Box>

        <Box
          mt={{ xs: 2.5, lg: 4 }}
          sx={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
          }}
        >
          <Typography
            component="h5"
            variant="heading12"
            mb={1.5}
            sx={{ lineHeight: "140%", overflowWrap: "anywhere" }}
          >
            {truncateChars(blog.title, 55)}
          </Typography>

          <Typography
            component="p"
            variant="body05"
            mb={1}
            sx={{ color: "text.secondary", overflowWrap: "anywhere" }}
          >
            {getBlogDescription(blog)}
          </Typography>

          {/* Author row — only rendered if author exists */}
          {author && (
            <Box
              pt={3}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                mt: "auto",
                minWidth: 0,
              }}
            >
              {/* Author avatar — only rendered if image exists */}
              {authorImageUrl && (
                <Box sx={{ height: "40px", width: "40px", position: "relative", flexShrink: 0 }}>
                  <Image
                    src={authorImageUrl}
                    alt={author.name ?? "Author"}
                    fill
                    style={{ objectFit: "contain" }}
                  />
                </Box>
              )}

              <Box sx={{ minWidth: 0 }}>
                {author.name && (
                  <Typography
                    variant="body05"
                    component="p"
                    sx={{ overflowWrap: "anywhere" }}
                  >
                    {author.name}
                  </Typography>
                )}
                <Typography
                  variant="body06"
                  component="p"
                  sx={{
                    color: "gray.700",
                    overflowWrap: "anywhere",
                  }}
                >
                  {blog.published_date
                    ? new Date(blog.published_date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })
                    : ""}
                  {" "}| 5 min read
                </Typography>
              </Box>
            </Box>
          )}
        </Box>
      </Box>
    </Link>
  );
}
