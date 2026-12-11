"use client";

import { useState } from "react";
import Section from "@/components/common/Section";
import styles from "./Careers.module.css";
import SectionHeader from "@/components/common/SectionHeader";
import { Box } from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";

const videos = [
  {
    src: "https://www.youtube.com/embed/lF5QU4LY9PU?si=ee_58rnlCS18d17X",
    title: "MetaApply Employee Testimonial - Wasim Khan",
  },
  {
    src: "https://www.youtube.com/embed/ah1L_AKg1Nc?si=zWYuUmKBgh70lWpB",
    title: "MetaApply Employee Testimonial - Deepa",
  },
];

function getYoutubeId(url: string) {
  try {
    const parsedUrl = new URL(url);

    const watchId = parsedUrl.searchParams.get("v");
    if (watchId) return watchId;

    if (parsedUrl.hostname.includes("youtu.be")) {
      return parsedUrl.pathname.replace(/^\/+/, "").split("/")[0];
    }

    if (parsedUrl.pathname.includes("/embed/")) {
      return parsedUrl.pathname.split("/embed/")[1].split("/")[0];
    }

    return "";
  } catch {
    return "";
  }
}

function LazyYouTube({ videoUrl, title }: { videoUrl: string; title: string }) {
  const [loaded, setLoaded] = useState(false);
  const videoId = getYoutubeId(videoUrl);

  if (!videoId) return null;

  return (
    <Box className={styles.vBox}>
      {!loaded ? (
        <Box
          onClick={() => setLoaded(true)}
          sx={{
            position: "relative",
            width: "100%",
            height: "100%",
            cursor: "pointer",
            backgroundImage: `url(https://i.ytimg.com/vi/${videoId}/hqdefault.jpg)`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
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
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          title={title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          style={{ width: "100%", height: "100%", border: 0 }}
        />
      )}
    </Box>
  );
}

export default function Testimonials() {
  return (
    <Section className={styles.successBg} spacing="md">
      <SectionHeader title="Hear What Our Employees Say" color="white" mb="0" />
      <Box className={styles.successVideo} mt={4.5}>
        {videos.map((video) => (
          <LazyYouTube key={video.src} videoUrl={video.src} title={video.title} />
        ))}
      </Box>
    </Section>
  );
}