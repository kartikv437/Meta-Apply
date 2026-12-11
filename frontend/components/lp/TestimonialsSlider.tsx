"use client";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import CustomSlider from "@/components/common/CustomSlider";
import StarIcon from '@mui/icons-material/Star';
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";

// ── Types ──────────────────────────────────────────────────────
export interface Testimonial {
  id: number;
  quote: string;
  name: string;
  designation?: string; // "MSc International Business, France"
  photo?: string; // /public image path
  rating?: number; // default 5
  cardBg?: string; // default cycles navy/pink/navy
}

export interface TestimonialsSliderProps {
  headingPlain?: string; // "Our "
  headingPink?: string; // "Success Stories"
  testimonials: Testimonial[];
  bgColor?: string; // section background, default #fff
  sectionId?: string;
}

// ── Default card bg cycle ──────────────────────────────────────
const DEFAULT_CARD_COLORS = ["#1E217A", "#ff3185", "#1E217A"];

// ── Star rating ────────────────────────────────────────────────
function StarRating({ count = 5 }: { count?: number }) {
  return (
    <Box sx={{ display: "flex", gap: "0px", mb: 3 }}>
      {Array.from({ length: count }).map((_, i) => (
        <Box
          key={i}
        >
          <StarIcon sx={{ fontSize: "21px", lineHeight: 1, color: "#FFD700" }}/>
        </Box>
      ))}
    </Box>
  );
}

// ── Single testimonial card ────────────────────────────────────
function TestimonialCard({
  quote,
  name,
  designation,
  photo,
  rating = 5,
  cardBg = "#1E217A",
}: Testimonial) {
  return (
    <Box
      sx={{
        background: cardBg,
        borderRadius: "16px",
        p: { xs: "24px 20px", md: "2.5em 2em" },
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        minHeight: "280px",
      }}
    >
      {/* Top: stars + quote */}
      <Box sx={{mb: '16px'}}>
        <StarRating count={rating} />
        <Typography
          variant="body05"
          sx={{
            color: "#fff",
            lineHeight: '24px',
            
          }}
          
        >
          {quote}
        </Typography>
      </Box>

      {/* Bottom: avatar + name + designation */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          mt: "24px",
        }}
      >
        {/* Avatar */}
        <Box
          sx={{
            width: "104px",
            height: "104px",
            borderRadius: "50%",
            overflow: "hidden",
            flexShrink: 0,
            position: "relative",
            background: "rgba(255,255,255,0.2)",
          }}
        >
          {photo ? (
            <Image
              src={photo}
              alt={name}
              fill
              sizes="52px"
              style={{ objectFit: "cover" }}
              loading="lazy"
            />
          ) : (
            // Fallback initials
            <Box
              sx={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "18px",
                fontWeight: 700,
                color: "#fff",
              }}
            >
              {name.charAt(0)}
            </Box>
          )}
        </Box>

        {/* Name + designation */}
        <Box>
          <Typography
            variant="body05"
            component='p'
            sx={{
              color: "#fff",
              display: "block",
              fontWeight: '600',
            }}
          >
            {name}
          </Typography>
          <Typography
            variant="body06"
            sx={{
              color: "#fff",
              display: "block",
            }}
          >
            {designation}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

// ── Main component ─────────────────────────────────────────────
export default function TestimonialsSlider({
  headingPlain = "Our ",
  headingPink = "Success Stories",
  testimonials,
  bgColor = "#fff",
  sectionId,
}: TestimonialsSliderProps) {
  // Assign default card bg colors if not provided per testimonial
  const withColors = testimonials.map((t, i) => ({
    ...t,
    cardBg: t.cardBg ?? DEFAULT_CARD_COLORS[i % DEFAULT_CARD_COLORS.length],
  }));

  return (
    <Section spacing="lg" 
    sx={{
        background: bgColor,
        px:{xs:2,sm:3,md:0}
    }}>
        {/* ── Section heading ── */}
        <SectionHeader title="Our" highlight="Success Stories"/>

        {/* ── CustomSlider ── */}
        <CustomSlider
          data={withColors}
          slidesPerView={3}
          spaceBetween={20}
          disablePadding
          loop={true}
          autoplay={true}
          autoplayDelay={4000}
          showArrows={true}
          showPagination={true}
          breakpoints={{
            0: { slidesPerView: 1, spaceBetween: 12 },
            640: { slidesPerView: 2, spaceBetween: 16 },
            900: { slidesPerView: 3, spaceBetween: 20 },
          }}
          renderItem={(t: Testimonial) => <TestimonialCard {...t} />}
        />
    </Section>
  );
}
