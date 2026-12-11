"use client";

import { Box, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";

const getImage = (url?: string) =>
  url?.startsWith("http") ? url : `${process.env.NEXT_PUBLIC_STRAPI_URL}${url}`;

export default function BlogDetailsHero({ blog }: any) {
  const author = blog?.author;
  const authorImageUrl = author?.image?.url;

  const authorSlug = author.name
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");

  return (
    <Box>
      <Typography variant="heading08" component="h1">
        {blog.title}
      </Typography>

      {/* Only render the author row if author exists */}
      {author && (
        <Link href={`/author/${authorSlug}`}
          style={{ textDecoration: "none", color: "inherit", display: 'block', width: 'max-content' }}>
          <Box
            pt={2}
            sx={{ display: "flex", alignItems: "center", gap: "12px", mt: "auto" }}
          >
            {/* Only render the avatar if the author has an image */}
            {authorImageUrl && (
              <Box sx={{ height: "48px", width: "48px", position: "relative" }}>
                <Image
                  src={getImage(blog.author.image?.url)}
                  alt={blog.author.name}
                  fill
                  style={{ objectFit: "contain" }}
                />
              </Box>
            )}
            <Box>
              {author.name && (
                <Typography variant="body06" component="p" fontWeight={600}>
                  {blog.author.name}
                </Typography>
              )}
              <Typography variant="body07" component="p">
                Published on{" "}
                {new Date(blog.published_date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}{" "}
              </Typography>
            </Box>
          </Box>
        </Link>
      )}
    </Box>
  );
}