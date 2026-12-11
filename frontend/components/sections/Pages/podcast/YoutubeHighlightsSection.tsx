"use client";

import Link from "next/link";
import Image from "next/image";
import { Box, Button, Typography } from "@mui/material";
import Section from "@/components/common/Section";
import CustomSlider from "@/components/common/CustomSlider";
import { YoutubeHighlightType } from "@/types/podcast";
import { getYoutubeThumbnail } from "@/utils/getYoutubeThumbnail";
import SectionHeader from "@/components/common/SectionHeader";

type Props = {
  data: YoutubeHighlightType[];
};

export default function YoutubeHighlightsSection({ data }: Props) {
  if (!data?.length) {
    return null;
  }

  return (
    <Section spacing="lg" sx={{pt: '0 !important'}}>
      <SectionHeader title="YouTube" highlight="Highlights" />

      <CustomSlider
        data={data}
        slidesPerView={5}
        spaceBetween={20}
        disablePadding
        showArrows
        loop
        autoplay
        autoplayDelay={2500}
        breakpoints={{
          0: {
            slidesPerView: 2,
          },
          600: {
            slidesPerView: 3,
          },
          900: {
            slidesPerView: 4,
          },
          1200: {
            slidesPerView: 5,
          },
        }}
        renderItem={(item) => {
          const thumbnail = getYoutubeThumbnail(item.url);

          return (
            <Link
              href={item.url}
              target="_blank"
              style={{
                textDecoration: "none",
              }}
            >
              <Box
                sx={{
                  position: "relative",
                  borderRadius: "12px",
                  overflow: "hidden",
                    height: '450px',
                    width: '100%',
                  border: '1px solid #ededed',
                }}
              >
                <Image
                  src={thumbnail}
                  alt="Youtube Highlight"
                  fill
                  style={{
                    objectFit: "cover",
                  }}
                />
              </Box>
            </Link>
          );
        }}
      />

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: 3.5,
        }}
      >
        <Button variant="outlined" size="large" href="https://www.youtube.com/@metaapply/shorts" target="_blank">
          Know More
        </Button>
      </Box>
    </Section>
  );
}
