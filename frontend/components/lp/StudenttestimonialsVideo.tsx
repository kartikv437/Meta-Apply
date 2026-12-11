"use client";

import Box from "@mui/material/Box";
import Section from "@/components/common/Section";
import SectionHeader from "@/components/common/SectionHeader";
import CustomSlider from "@/components/common/CustomSlider";
import { useState } from "react";

// ── Types ──────────────────────────────────────────────────────

interface Testimonial {
  id: number;
  youtubeId: string; // just the video ID e.g. "dQw4w9WgXcQ"
}

// ── Data ───────────────────────────────────────────────────────

const testimonials: Testimonial[] = [
  { id: 1, youtubeId: "BYefkL6NL10?si=4-kFHyLK235_ywKi" }, // replace with real YouTube video IDs
  { id: 2, youtubeId: "Qa0TBlnb7VY?si=a58DImZTzAlhi-nU" },
  { id: 3, youtubeId: "iMcoAE7O7AE?si=tVRx8z0KYlv5OLTA" },
];

// ── Video Card ─────────────────────────────────────────────────

function VideoCard({ youtubeId }: Testimonial) {
  const [loaded, setLoaded] = useState(false);
  const videoId = youtubeId.split("?")[0];

  return (
    <Box
      sx={{
        borderRadius: "12px",
        overflow: "hidden",
        width: "100%",
        aspectRatio: "16 / 9",
        position: "relative",
        boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
        backgroundColor: "#000",
      }}
    >
      {!loaded ? (
        <Box
          onClick={() => setLoaded(true)}
          sx={{
            position: "absolute",
            inset: 0,
            cursor: "pointer",
            backgroundImage: `url(https://i.ytimg.com/vi/${videoId}/hqdefault.jpg)`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 64,
              height: 46,
              borderRadius: "10px",
              backgroundColor: "rgba(0,0,0,0.8)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: 24,
            }}
          >
            ▶
          </Box>
        </Box>
      ) : (
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          title="Student Testimonial"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            border: "none",
          }}
        />
      )}
    </Box>
  );
}

// ── Main Section ───────────────────────────────────────────────

export default function StudentTestimonialsVideo() {
  return (
    <Section spacing="lg" sx={{ background: "#fff" }}>
      {/* Heading */}
      <Box sx={{ mb: { xs: "24px", md: "36px" } }}>
        <SectionHeader title="Student " highlight="Testimonials" />
      </Box>

      {/* Slider */}
      <Box
      >
        <CustomSlider
          data={testimonials}
          slidesPerView={3}
          spaceBetween={20}
          showArrows={false}
          showPagination={true}
          disablePadding
          loop={true}
          autoplay={true}
          breakpoints={{
            0:    { slidesPerView: 1,   spaceBetween: 16 },
            480:  { slidesPerView: 1.5, spaceBetween: 16 },
            768:  { slidesPerView: 2,   spaceBetween: 18 },
            1024: { slidesPerView: 3,   spaceBetween: 20 },
          }}
          renderItem={(item) => <VideoCard {...item} />}
        />
      </Box>
    </Section>
  );
}