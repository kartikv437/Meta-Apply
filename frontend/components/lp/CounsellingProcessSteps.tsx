"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";
import CustomSlider from "../common/CustomSlider"; // adjust path as needed

// ── Types ──────────────────────────────────────────────────────
export interface ProcessStep {
  id: number;
  icon: string; // image path or URL
  title: string;
}

export interface ProcessStepsProps {
  headingPlain: string;
  headingPink: string;
  tagline?: string;
  steps: ProcessStep[];
  bgColor?: string;
  sectionId?: string;
  slidesPerView?: number;
}

// ── Step Card ──────────────────────────────────────────────────
function StepCard({
  icon,
  title,
  isLast,
}: {
  icon: string;
  title: string;
  isLast: boolean;
}) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        position: "relative",
        // Dashed connector line extending from center of circle to right
        "&::after": isLast
          ? {}
          : {
              content: '""',
              position: "absolute",
              top: "42px",
              left: "50%",
              right: "-50%",
              border: "1.5px dashed #6E0092",
              zIndex: 0,
            },
      }}
    >
      {/* Purple circle with icon */}
      <Box
        sx={{
          width: 84,
          height: 84,
          borderRadius: "50%",
          background: "#6E0092",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          position: "relative",
          zIndex: 1,
          boxShadow: "-26px -26px 13px -30.33px #ffffff94 inset",
        }}
      >
        <Box
          sx={{
            position: "relative",
            width: 34,
            height: 34,
          }}
        >
          <Image
            src={icon}
            alt={title}
            fill
            style={{ objectFit: "contain", filter: "brightness(0) invert(1)" }}
            loading="lazy"
          />
        </Box>
      </Box>

      {/* Step title */}
      <Typography
        variant="heading14"
        component="h6"
        sx={{
          mt: "20px",
          color: "#000",
          lineHeight: "20px",
        }}
      >
        {title}
      </Typography>
    </Box>
  );
}

// ── Main component ─────────────────────────────────────────────
export default function CounsellingProcessSteps({
  headingPlain,
  headingPink,
  tagline,
  steps,
  bgColor = "linear-gradient(175.86deg, #FFF6E5 3.18%, #FFE7F8 139.65%)",
  sectionId,
  slidesPerView = 9,
}: ProcessStepsProps) {
  return (
    <Section
      id={sectionId}
      spacing="lg"
      sx={{
        background: bgColor,
        textAlign: "center",
      }}
    >
      {/* ── Heading ── */}
      <Box sx={{ mb: { xs: "32px", md: "56px" } }}>
        <SectionHeader title={headingPlain} highlight={headingPink} mb="2" />
        {tagline && (
          <Typography
            variant="body03"
            sx={{ lineHeight: "normal", color: "text.secondary" }}
          >
            {tagline}
          </Typography>
        )}
      </Box>

      {/* ── Steps slider ── */}
      <Box sx={{ position: "relative" }}>
        <CustomSlider
          data={steps}
          slidesPerView={slidesPerView}
          spaceBetween={20}
          showArrows={false}
          showPagination={false}
          disablePadding
          loop={false}
          breakpoints={{
            0: { slidesPerView: 3, spaceBetween: 0 },
            480: { slidesPerView: 4, spaceBetween: 0 },
            768: { slidesPerView: 6, spaceBetween: 0 },
            1024: { slidesPerView: slidesPerView, spaceBetween: 20 },
          }}
          renderItem={(step) => (
            <StepCard
              icon={step.icon}
              title={step.title}
              isLast={step.id === steps[steps.length - 1].id}
            />
          )}
        />
      </Box>
    </Section>
  );
}
