"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";
import CustomSlider from "../common/CustomSlider";

// ── Types ──────────────────────────────────────────────────────
export interface ProcessStep {
  id: number;
  icon: string;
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

// ── Connector: --- > --- ───────────────────────────────────────
function Connector() {
  return (
    <Box
      sx={{
        position: "absolute",
        top: { xs: "30px", sm: "45px", md: "50px", lg: "64px" },
        left: { xs: "calc(50% + 32px)", sm: "calc(50% + 38px)", md: "calc(50% + 44px)", lg: "calc(50% + 44px)" },
        right: { xs: "calc(-50% + 32px)", sm: "calc(-50% + 38px)", md: "calc(-50% + 44px)", lg: "calc(-50% + 44px)" },
        display: "flex",
        alignItems: "center",
        zIndex: 0,
        overflow: "visible",
      }}
    >
      {/* Left dashed segment */}
      <Box
        sx={{
          flex: 1,
          borderTop: "1px dashed #6E0092",
        }}
      />

      {/* Arrow chevron > in the middle */}
      <Box
        component="span"
        sx={{
          color: "#6E0092",
          flexShrink: 0,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          mx: "-4px",
          fontSize: { xs: "10px", sm: "12px", md: "14px", lg: "14px" },
          lineHeight: 1,
          fontWeight: 700,
          // Draw a ">" using borders
          width: { xs: "7px", sm: "8px", md: "10px", lg: "10px" },
          height: { xs: "7px", sm: "8px", md: "10px", lg: "10px" },
          borderTop: "2px solid #6E0092",
          borderRight: "2px solid #6E0092",
          transform: "rotate(45deg)",
        }}
      />

      {/* Right dashed segment */}
      <Box
        sx={{
          flex: 1,
          borderTop: "1px dashed #6E0092",
        }}
      />
    </Box>
  );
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
        px: { xs: "2px", sm: "3px", md: "4px", lg: "4px" },
      }}
    >
      {/* Connector (not on last step) */}
      {!isLast && <Connector />}

      {/* Icon circle */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        <Box
          sx={{
            position: "relative",
            width: { xs: 72, sm: 96, md: 112, lg: 128 },
            height: { xs: 72, sm: 96, md: 112, lg: 128 },
          }}
        >
          <Image
            src={icon}
            alt={title}
            fill
            style={{ objectFit: "contain" }}
            loading="lazy"
          />
        </Box>
      </Box>

      {/* Step title */}
      <Typography
        variant="heading14"
        component="h6"
        sx={{
          mt: { xs: "10px", sm: "14px", md: "18px", lg: "20px" },
          textAlign: "center",
          whiteSpace: "pre-line",
        }}
      >
        {title}
      </Typography>
    </Box>
  );
}

// ── Main component ─────────────────────────────────────────────
export default function FiveStepCounselling({
  headingPlain,
  headingPink,
  tagline,
  steps,
  bgColor = "#fff",
  sectionId,
  slidesPerView = 5,
}: ProcessStepsProps) {
  return (
    <Section
      id={sectionId}
      spacing="lg"
      sx={{ background: bgColor, textAlign: "center" }}
    >
      {/* ── Heading ── */}
      <Box sx={{ mb: { xs: "24px", sm: "32px", md: "40px", lg: "56px" } }}>
        <SectionHeader title={headingPlain} highlight={headingPink} mb="2" />
        {tagline && (
          <Typography
            variant="body03"
            sx={{ lineHeight: "normal", color: "text.secondary", mt: 1 }}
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
          spaceBetween={0}
          showArrows={false}
          showPagination={true}
          disablePadding
          loop={false}
          breakpoints={{
            0:    { slidesPerView: 2, spaceBetween: 0 },
            480:  { slidesPerView: 3,   spaceBetween: 0 },
            768:  { slidesPerView: 4,   spaceBetween: 0 },
            1024: { slidesPerView: slidesPerView, spaceBetween: 0 },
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