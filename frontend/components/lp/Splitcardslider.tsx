"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";
import CustomSlider from "../common/CustomSlider";
import { Button } from "@mui/material";

export interface SplitCardSlide {
  id: number;
  title: string;
  bullets: string[];
  image: string;
  imageAlt?: string;
}

export interface SplitCardSliderProps {
  headingPlain: string;
  headingPink: string;
  slides: SplitCardSlide[];
  bgColor?: string;
  cardBg?: string;
  bulletIconColor?: string;
  showButton?: boolean;
  buttonText?: string;
  buttonUrl?: string;
  sectionId?: string;
  autoplayDelay?: number;
}

function SlideCard({
  title,
  bullets,
  image,
  imageAlt = "",
  cardBg,
  bulletIconColor,
}: SplitCardSlide & { cardBg: string; bulletIconColor: string }) {
  return (
    <Box
      sx={{
        borderRadius: "16px",
        overflow: "hidden",
        display: "flex",
        flexDirection: { xs: "column", sm: "column", md: "column", lg: "row" },
        height: {
          xs: 620,
          sm: "auto",
          md: "auto",
          lg: 440,
        },
        minHeight: {
          xs: 620,
          sm: 'auto',
          lg: 440,
        }, position: "relative",
        // FIXED: ensure card never exceeds viewport width
        maxWidth: "100%",
        boxSizing: "border-box",
      }}
    >
      {/* Image */}
      <Box
        sx={{
          position: { xs: "relative", lg: "absolute" },
          height: { xs: "200px", sm: "260px", md: "320px", lg: "100%" },
          width: { xs: "100%", lg: "985px" },
          ml: { xs: 0, lg: "auto" },
          right: { lg: 0 },
          top: { lg: 0 },
          flexShrink: 0,
          // FIXED: contain image within bounds
          overflow: "hidden",
        }}
      >
        <Image
          src={image}
          alt={imageAlt}
          fill
          style={{ objectFit: "cover" }}
          loading="lazy"
        />
      </Box>

      {/* Purple panel */}
      <Box
        sx={{
          background: cardBg,
          position: { xs: "relative", lg: "absolute" },
          left: { lg: 0 },
          top: { lg: 0 },
          // FIXED: 100% width on xs/sm/md with box-sizing so it never overflows
          width: { xs: "100%", lg: "567px" },
          boxSizing: "border-box",
          height: {
            xs: 420,
            sm: "auto",
            md: "auto",
            lg: "100%",
          },          // FIXED: symmetric padding on xs/sm so content doesn't clip on right
          px: { xs: "20px", sm: "28px", md: "32px", lg: "2.94em" },
          py: { xs: "24px", sm: "28px", md: "32px", lg: 0 },
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: { xs: "16px", sm: "18px", lg: "20px" },
          textAlign: "left",
          zIndex: 1,
          borderRadius: { xs: 0, lg: "16px" },
          // FIXED: clip any overflow within the panel itself
          overflow: "hidden",
        }}
      >
        <Typography
          component="h3"
          variant="heading09"
          sx={{
            color: "#fff",
            pr: { xs: 0, lg: "2.5em" },
            lineHeight: "normal",
            // FIXED: allow wrapping, no overflow
            overflowWrap: "break-word",
            wordBreak: "break-word",
          }}
        >
          {title}
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: { xs: "12px", sm: "14px", lg: "16px" },
          }}
        >
          {bullets.map((bullet, i) => (
            <Box
              key={i}
              sx={{
                display: "flex",
                alignItems: "flex-start",
                gap: "10px",
                // FIXED: ensure row wraps and never clips
                minWidth: 0,
                overflow: "hidden",
              }}
            >
              <Image
                src="/lp/study-in-europe/light-pink.svg"
                height={22}
                width={22}
                alt="check"
                style={{ flexShrink: 0, marginTop: "2px" }}
              />
              <Typography
                component="p"
                variant="body04"
                sx={{
                  color: "#fff",
                  lineHeight: "normal",
                  // FIXED: allow text to wrap within the panel
                  overflowWrap: "break-word",
                  wordBreak: "break-word",
                  minWidth: 0,
                  flex: 1,
                }}
              >
                {bullet}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default function SplitCardSlider({
  headingPlain,
  headingPink,
  slides,
  bgColor = "#f5e6ff",
  cardBg = "#6E0092",
  bulletIconColor = "#ff4fa3",
  showButton = true,
  buttonText = "Take Free Diagnostic Test Today",
  buttonUrl = "#form-direct",
  sectionId,
  autoplayDelay = 3000,
}: SplitCardSliderProps) {
  return (
    <Section
      id={sectionId}
      spacing="lg"
      sx={{ background: bgColor, textAlign: "center", px: { xs: 2, sm: 3, md: 0 } }}
    >
      <Box sx={{ mb: { xs: "28px", md: "40px" } }}>
        <SectionHeader title={headingPlain} highlight={headingPink} mb="2" />
      </Box>

      <Box>
        <CustomSlider
          data={slides}
          slidesPerView={1}
          spaceBetween={0}
          showArrows={true}
          showPagination={false}
          disablePadding
          loop={true}
          autoplay={true}
          autoplayDelay={autoplayDelay}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 1 },
            1024: { slidesPerView: 1 },
          }}
          renderItem={(slide) => (
            <SlideCard
              {...slide}
              cardBg={cardBg}
              bulletIconColor={bulletIconColor}
            />
          )}
        />
      </Box>

      {showButton && (
        <Box sx={{ mt: { xs: 0, md: "28px" }, display: "flex", justifyContent: "center" }}>
          <Button
            component="a"
            href={buttonUrl}
            variant="contained"
            size="large"
            sx={{
              fontSize: { xs: "14px", sm: "16px" },
              p: { xs: "14px 24px", sm: "20px 42px" },
              // FIXED: auto width so button sizes to its text, not forced full-width
              width: "auto",
              whiteSpace: "nowrap",
            }}
          >
            {buttonText}
          </Button>
        </Box>
      )}
    </Section>
  );
}