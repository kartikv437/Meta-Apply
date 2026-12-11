"use client";

import { Box, Typography, Button } from "@mui/material";
import BlogCard from "../blogs/BlogCard";
import { useEffect, useState } from "react";
import { fetchBlogsByTag } from "@/services/blogs";
import CustomSlider from "@/components/common/CustomSlider";
import Section from "@/components/common/Section";
import SectionHeader from "@/components/common/SectionHeader";

type Props = {
  destinationTitle: string;
  countryName?: string;
};

export default function DestinationBlogs({
  destinationTitle,
  countryName,
}: Props) {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getBlogs = async () => {
      try {
        const data = await fetchBlogsByTag(destinationTitle, 15);
        setBlogs(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (destinationTitle) {
      getBlogs();
    }
  }, [destinationTitle]);

  if (loading) return null;
  if (!blogs.length) return null;

  return (
    <Section spacing="lg">
      <Box sx={{ px: { xs: 2, sm: 3, md: 0 }, minWidth: 0 }}>
        <SectionHeader
          title="Know Before you Go to"
          highlight={`${countryName}`}
        />

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              lg: "2fr 1fr",
            },
            gap: "20px",
            width: "100%",
            minWidth: 0,
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <CustomSlider
              data={blogs}
              slidesPerView={2}
              spaceBetween={10}
              autoplay={true}
              showArrows={false}
              loop={true}
              showPagination={false}
              breakpoints={{
                0: { slidesPerView: 1 },
                600: { slidesPerView: 1 },
                900: { slidesPerView: 2 },
              }}
              renderItem={(blog) => <BlogCard blog={blog} />}
            />
          </Box>
          <Box
            sx={{
              background: "url(/study-abroad/blue-cover.svg) no-repeat center",
              backgroundSize: "cover",
              color: "common.white",
              borderRadius: "16px",
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'start',
              justifyContent: 'center',
              minHeight: { xs: 0, lg: "100%" },
              p: { xs: 3, sm: 4, lg: 0 },
              pl: { lg: 4.5 },
              pr: { lg: 3 },
              minWidth: 0,
            }}
          >
            <Typography
              variant="heading09"
              component="h3"
              mb={{ xs: 3, lg: 5 }}
              sx={{
                lineHeight: { xs: "120%", sm: "130%", lg: "41.41px" },
                fontWeight: 500,
                fontSize: { xs: 24, sm: 30, lg: undefined },
                overflowWrap: "anywhere",
              }}
            >
              Gather more information about your preferred destination in our
              latest blogs. Explore tips, insights, and opportunities before
              making the right decision.
            </Typography>
            <Button
              variant="contained"
              size="large"
              href="/blogs"
              sx={{ width: { xs: "100%", sm: "max-content" }, maxWidth: "100%" }}
            >
              Explore Now
            </Button>
          </Box>
        </Box>
      </Box>
    </Section>
  );
}
