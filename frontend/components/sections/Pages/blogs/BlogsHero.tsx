"use client";

import {
    Box,
    Container,
    Grid,
    Typography,
} from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import CustomSlider from "@/components/common/CustomSlider";
import Section from "@/components/common/Section";
import SectionHeader from "@/components/common/SectionHeader";

type Props = {
    blogs: any[];
};

const truncateWords = (text: string = "", limit: number = 10): string => {
  const words = text.split(" ");
  return words.length > limit ? words.slice(0, limit).join(" ") + "..." : text;
};


const getBlogDescription = (blog: any) => {
  if (blog.excerpt?.trim()) return blog.excerpt;

  if (blog.content) {
    const plainText = blog.content
      .replace(/<[^>]*>/g, " ") 
      .replace(/\s+/g, " ")  
      .trim();
    return plainText.split(" ").slice(0, 50).join(" ") + "...";
  }

  return "Read full blog article now.";
};

const getImage = (url?: string) =>
    url?.startsWith("http")
        ? url
        : `${process.env.NEXT_PUBLIC_STRAPI_URL}${url || ""}`;

const FALLBACK_IMAGE = "/images/blog-placeholder.jpg"; // update to your placeholder

export default function BlogsHero({ blogs }: Props) {
    if (!blogs?.length) return null;

    return (
        <Section spacing="lg"
            sx={{
                background: 'url(/blogs/Hero-blog.webp)',
                backgroundRepeat: 'no-repeat',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}>
                {/* Heading */}
                <Typography variant="heading07" component="h1" sx={{lineHeight: "normal"}} mb={6}>
                    MetaApply{" "}
                    <Box component="span" sx={{ color: 'primary.main' }}>
                     Blogs
                    </Box>
                </Typography>


                <CustomSlider
                    data={blogs.slice(0, 5)}
                    slidesPerView={1}
                    spaceBetween={0}
                    showArrows={false}
                    showPagination={true}
                    paginationOnDesktop={true}
                    breakpoints={{
                        0: { slidesPerView: 1 },
                    }}
                    renderItem={(blog) => (
                        <SlideCard blog={blog} />
                    )}
                />
        </Section>
    );
}

/* ================= CARD ================= */

const SlideCard = ({ blog }: { blog: any }) => {
    const author           = blog?.author;
    const featuredImageUrl = blog?.featuredImage?.url
        ? getImage(blog.featuredImage.url)
        : FALLBACK_IMAGE;
    const authorImageUrl   = author?.image?.url
        ? getImage(author.image.url)
        : null;

    return (
    <Link
        href={`/blogs/${blog.slug}`}
        style={{
            textDecoration: "none",
            color: "inherit",
            marginBottom: 32
        }}
    >
        <Grid
            container
            spacing={6.5}
            alignItems="center"
        >
            {/* IMAGE */}
            <Grid size={{ xs: 12, md: 6 }}>
                <Box
                    sx={{
                        height: {
                            xs: 280,
                            md: 320,
                        },
                        borderRadius: '24px',
                        overflow: "hidden",
                        position: "relative",
                    }}
                >
                    <Image
                            src={featuredImageUrl}
                            alt={blog.title ?? "Blog image"}
                        fill
                        style={{
                            objectFit: "cover",
                        }}
                    />
                </Box>
            </Grid>

            {/* CONTENT */}
            <Grid size={{ xs: 12, md: 6 }}>
                <Typography
                    variant="heading09"
                    component='h2'
                    sx={{
                        lineHeight: 'normal'
                    }}
                >
                    {truncateWords(blog.title, 10)}
                </Typography>

                <Typography
                variant="body05"
                component='p'
                mt={2}
                    sx={{
                       color: 'text.secondary',
                    }}
                >
                    {getBlogDescription(blog)}
                </Typography>

                    {/* Author row — only rendered if author exists */}
                    {author && (
                        <Box mt={7} sx={{ display: 'flex', alignItems: 'center', gap: '12px' }}>

                            {/* Avatar — only rendered if image exists */}
                            {authorImageUrl && (
                                <Box sx={{ height: '40px', width: '40px', position: 'relative', flexShrink: 0 }}>
                                    <Image
                                        src={authorImageUrl}
                                        alt={author.name ?? "Author"}
                                        fill
                                        style={{ objectFit: 'contain' }}
                                    />
                    </Box>
                            )}

                    <Box>
                                {author.name && (
                                    <Typography variant="body05" component="p">
                                        {author.name}
                                    </Typography>
                                )}
                        <Typography
                            variant="body06"
                            component='p'
                            sx={{
                                color: 'gray.700',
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
            </Grid>
        </Grid>
    </Link>
);
};