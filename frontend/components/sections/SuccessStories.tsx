"use client";

import { useEffect, useRef, useState } from "react";
import { getServices } from "@/services/httpServices";
import CustomSlider from "@/components/common/CustomSlider";
import { Box, Button, Typography } from "@mui/material";
import Image from "next/image";
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";
import Link from "next/link";
import StarIcon from "@mui/icons-material/Star";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";

type Props = {
  page: string;
  type?: string;
  limit?: number;
  bgColor?: string;

  cta?: {
    label: string;
    link: string;
  };
};


function LazyYouTube({
  videoUrl,
  title,
}: {
  videoUrl: string;
  title: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const [posterVisible, setPosterVisible] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  const getYoutubeId = (url: string) => {
    try {
      const parsedUrl = new URL(url);
      const watchId = parsedUrl.searchParams.get("v");

      if (watchId) {
        return watchId;
      }

      if (parsedUrl.hostname.includes("youtu.be")) {
        return parsedUrl.pathname
          .replace(/^\/+/, "")
          .split("/")[0];
      }

      // youtube.com/embed/VIDEO_ID
      if (parsedUrl.pathname.includes("/embed/")) {
        return parsedUrl.pathname
          .split("/embed/")[1]
          .split("/")[0];
      }

      return "";
    } catch {
      return "";
    }
  };

  const videoId = getYoutubeId(videoUrl);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || posterVisible) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setPosterVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px", threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!videoId) {
    return null;
  }

  return (
    <Box
      ref={wrapperRef}
      sx={{
        width: "100%",
        minHeight: {
          xs: 180,
          sm: 150,
          md: 180,
          lg: 240,
        },

        position: "relative",
        overflow: "hidden",

        // Same radius as your existing iframe
        borderRadius: "16px 16px 0 0",

        backgroundColor: "#000",
      }}
    >
      {!loaded ? (
        <Box
          onClick={() => setLoaded(true)}
          sx={{ position: "absolute", inset: 0, cursor: "pointer" }}
        >
          {posterVisible && (
            <Image
              src={`https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              style={{ objectFit: "cover" }}
              loading="lazy"
            />
          )}

          <Box
            sx={{
              position: "absolute",
              inset: 0,

              background:
                "linear-gradient(to bottom, rgba(0,0,0,0.05), rgba(0,0,0,0.2))",
            }}
          />

          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 64,
              height: 46,
              borderRadius: "10px",
              backgroundColor: "#ff0033",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "transform 0.2s ease",
              "&:hover": {
                transform: "translate(-50%, -50%) scale(1.08)",
              },
            }}
          >
            <PlayArrowIcon sx={{ color: "#fff", fontSize: 34, ml: "2px" }} />
          </Box>
        </Box>
      ) : (
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            border: 0,
            borderRadius: "16px 16px 0 0",
          }}
        />
      )}
    </Box>
  );
}

export default function SuccessStories({
  page,
  type,
  limit,
  bgColor,
  cta,
}: Props) {
  const [stories, setStories] = useState<any[]>([]);
  const [hasFetched, setHasFetched] = useState(false);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasFetched) return;

    const fetchData = async () => {
      const params: any = {
        "populate[content][populate]": "*",
        sort: "order:asc",
        "filters[page][$eq]": page,
      };

      if (type) {
        params["filters[type][$eq]"] = type;
      }

      if (limit) {
        params["pagination[limit]"] = limit;
      }

      const res = await getServices("/success-stories", params);

      if (res.isSuccess) {
        setStories(res.data.data || []);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasFetched) {
          setHasFetched(true);
          fetchData();
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px", threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [page, type, limit]);

  const renderItem = (item: any) => {
    const comp = item.content?.[0];
    if (!comp) return null;

    if (comp.__component === "success-story.video-story") {
      return (
        <Box
          sx={{
            borderRadius: 4,
            display: "flex",
            flexDirection: "column",
            height: "100%",
          }}
        >
          <LazyYouTube
            videoUrl={item.content?.[0]?.videoUrl || ""}
            title={item.title || "Success Story"}
          />

          <Box
            sx={{
              borderRadius: 4,
              boxShadow: `0px 8.19px 18.43px 0px #A1A1A11A, 0px 137.23px 55.3px 0px #A1A1A103`,
              p: { xs: 2.5, lg: 3.5 },
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <Box>
              <Box display="flex" gap={0}>
                {Array.from({ length: 5 }).map((_, index) => (
                  <StarIcon key={index} sx={{ color: "orange.main" }} />
                ))}
              </Box>

              <Typography mt={1} variant="body05" component="p" color="#4B4B4B">
                {item.description}
              </Typography>
            </Box>

            <Box>
              <Typography
                variant="heading12"
                component="p"
                sx={{ color: "primary.main", fontSize: { xs: 18, sm: 20 } }}
                mt={2}
              >
                {item.title}
              </Typography>

              <Typography
                variant="body05"
                sx={{ color: "primary.main", fontSize: { xs: 14, sm: 16 } }}
              >
                {item.role}
              </Typography>
            </Box>
          </Box>
        </Box>
      );
    }

    // TESTIMONIAL CARD
    if (comp.__component === "success-story.testimonial-story") {
      return (
        <Box
          className="testimonial-card"
          borderRadius={3}
          sx={{ display: "flex", flexDirection: "column", height: "100%" }}
        >
          <Box
            p={3}
            py={3.5}
            sx={{
              background: comp.backgroundColor,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              height: "100%",
            }}
          >
            <Box>
              <Box display="flex" gap={0}>
                {Array.from({ length: 5 }).map((_, index) => (
                  <StarIcon key={index} sx={{ color: "orange.main" }} />
                ))}
              </Box>
              <Typography mt={2} variant="body05" component="p">
                {item.description}
              </Typography>
            </Box>

            <Box mt={3}>
              <Typography
                variant="heading13"
                component="p"
                sx={{ color: "#FF3185" }}
              >
                {item.title}
              </Typography>

              <Typography variant="body05" sx={{ color: "#FF3185" }}>
                {item.role}
              </Typography>
            </Box>
          </Box>
        </Box>
      );
    }

    return null;
  };

  return (
    <Section
      ref={sectionRef}
      spacing="lg"
      sx={{ backgroundColor: bgColor, px: { xs: 2, sm: 3, md: 0 } }}
    >
      <SectionHeader title="Our" highlight="Success Stories" />
      <Box
        sx={{
          "& .swiper-slide:nth-of-type(odd) .testimonial-card": {
            background:
              "linear-gradient(149.75deg, #FFF3F8 8.52%, #FFFFFF 104.28%)",
            color: "#202020",
          },
          "& .swiper-slide:nth-of-type(even) .testimonial-card": {
            background:
              "linear-gradient(149.75deg, #FFF3F8 8.52%, #FFFFFF 104.28%)",
            color: "#202020",
          },
        }}
      >
        <CustomSlider
          data={stories}
          renderItem={renderItem}
          showPagination={true}
          slidesPerView={3}
          spaceBetween={0}
          showArrows={true}
          breakpoints={{
            0: { slidesPerView: 1 },
            600: { slidesPerView: 2 },
            900: { slidesPerView: 3 },
          }}
        />

        {cta && (
          <Box textAlign="center" mt={7}>
            <Link href={cta.link}>
              <Button variant="contained" size="large">
                {cta.label}
              </Button>
            </Link>
          </Box>
        )}
      </Box>
    </Section>
  );
}