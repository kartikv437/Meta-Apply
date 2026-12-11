"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import Section from "../common/Section";
import { Button } from "@mui/material";
import VerifiedIcon from "@mui/icons-material/Verified";

export interface DatePill {
  label: string;
}

export interface UpcomingDatesSectionProps {
  headingPlain: string;
  headingPink: string;
  pills: DatePill[];
  pillLayout?: "inline" | "stacked";
  pillBg?: string;
  pillWidth?: string;
  subtext: string;
  subtextHighlight?: string;
  subtextSuffix?: string;
  rightImage: string;
  rightImageAlt?: string;
  buttonText?: string;
  buttonUrl?: string;
  bgColor?: string;
  sectionId?: string;
}

export default function UpcomingDatesSection({
  headingPlain,
  headingPink,
  pills,
  pillLayout = "inline",
  pillBg = "linear-gradient(90deg, #A967AA, #662D90)",
  pillWidth = "400px",
  subtext,
  subtextHighlight,
  subtextSuffix,
  rightImage,
  rightImageAlt = "",
  buttonText = "Book a Demo",
  buttonUrl = "#form-direct",
  bgColor = "linear-gradient(113deg, #FEFEFE 5%, #FFF2DF 28%, #FFE7F0)",
  sectionId,
}: UpcomingDatesSectionProps) {
  return (
    <Section
      id={sectionId}
      spacing="none"
      sx={{ background: bgColor, overflow: "hidden" }}
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "1fr", md: "1fr", lg: "700px 1fr" },
          alignItems: "center",
          gap: { xs: 0, sm: 4, md: 4, lg: 0 },
        }}
      >
        {/* ── Left: Content ── */}
<Box
  sx={{
    py: { xs: "1.5em", sm: "2em", md: "2.5em", lg: "3em" },
    display: "flex",
    flexDirection: "column",
    alignItems: {
      xs: "center",
      sm: "center",
      md: "center",
      lg: "flex-start",
    },
    textAlign: {
      xs: "center",
      sm: "center",
      md: "center",
      lg: "left",
    },
  }}
>
          {/* Heading */}
          <Typography
            component="h2"
            variant="heading07"
            sx={{
              lineHeight: "normal",
              mb: 4.5,
            }}
          >
            {headingPlain}{" "}
            <Box component="span" sx={{ color: "#ff3185" }}>
              {headingPink}
            </Box>
          </Typography>

          {/* Pills */}
          <Box
            sx={{
              display: "flex",
              flexDirection: pillLayout === "stacked"
                ? "column"
                : { xs: "column", sm: "row", md: "row" },
              flexWrap: pillLayout === "inline"
                ? { xs: "wrap", sm: "nowrap", md: "nowrap" }
                : "nowrap",
              gap: { xs: "12px", sm: "10px", md: "18px", lg: "18px" },
              mb: 3,
            }}
          >
            {pills.map((pill, i) => (
              <Box
                key={i}
                sx={{
                  background: pillBg,
                  borderRadius: "20px",
                  boxShadow: "1px 3px 5.5px 0 rgb(92 43 0 / 19%)",
                  p: { xs: "0.82em 1.3em", sm: "0.65em 0.9em", md: "0.82em 1.3em", lg: "0.82em 1.3em" },
                  display: "inline-flex",
                  alignItems: "center",
                  gap: { xs: "8px", sm: "6px", md: "8px", lg: "8px" },
                  flexShrink: { xs: 0, sm: 1, md: 0, lg: 0 },
                  minWidth: 0,
                  width: pillLayout === "stacked"
                    ? { xs: "100%", sm: "100%", md: "100%", lg: pillWidth }
                    : "auto",
                }}
              >
                <VerifiedIcon
                  sx={{
                    color: "#fff",
                    fontSize: { xs: "28px", sm: "20px", md: "28px", lg: "28px" },
                    flexShrink: 0,
                  }}
                />
                <Typography
                  component="p"
                  variant="body04"
                  sx={{
                    color: "#fff",
                    fontSize: { sm: "0.8rem", md: "15px", lg: "18px" },
                    whiteSpace: { sm: "nowrap", md: "normal", lg: "normal" },
                  }}
                >
                  {pill.label}
                </Typography>
              </Box>
            ))}
          </Box>

          {/* Subtext */}
          <Typography
            variant="heading11"
            component="h5"
            sx={{
              mb: { xs: 4, sm: 5, md: 6, lg: 8 },
              lineHeight: "normal",
              maxWidth: { xs: "100%", sm: "90%", md: "85%", lg: "80%" },
            }}
          >
            {subtext}{" "}
            {subtextHighlight && (
              <Box component="span" sx={{ color: "#ff3185" }}>
                {subtextHighlight}
              </Box>
            )}{" "}
            {subtextSuffix}
          </Typography>

          {/* CTA */}
          <Button
            component="a"
            href={buttonUrl}
            variant="contained"
            size="large"
            sx={{
              fontSize: "16px",
              p: "20px 42px",
              width: { xs: "auto", sm: "auto", md: "auto" },
            }}
          >
            {buttonText}
          </Button>
        </Box>

        {/* ── Right: Image ── */}
        <Box
          sx={{
            position: "relative",
            height: { xs: "300px", sm: "280px", md: "340px", lg: "432px" },
            display: { xs: "block", sm: "block", md: "block", lg: "block" },
            alignSelf: "end",
          }}
        >
          <Image
            src={rightImage}
            alt={rightImageAlt}
            fill
            style={{ objectFit: "contain", objectPosition: "center bottom" }}
            loading="lazy"
          />
        </Box>
      </Box>
    </Section>
  );
}