import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import Section from "../common/Section";

// ── Types ──────────────────────────────────────────────────────

export interface EventInfoSectionProps {
  headingPlain: string;
  headingHighlight: string;
  headingHighlightBg?: string;
  headingHighlightColor?: string;

  bodyText: string | string[];

  checklistHeading: string;
  checklistItems: string[];
  checkIconColor?: string;
  highlightedItems?: number[];

  rightImage: string;
  rightImageAlt?: string;

  sectionBg?: string;
}

// ── Component ─────────────────────────────────────────────────

export default function EventInfoSection({
  headingPlain,
  headingHighlight,
  headingHighlightBg = "transparent",
  headingHighlightColor = "inherit",
  bodyText,
  checklistHeading,
  checklistItems,
  checkIconColor = "#00A522",
  highlightedItems = [],
  rightImage,
  rightImageAlt = "",
  sectionBg = "#fff",
}: EventInfoSectionProps) {
  const paragraphs = Array.isArray(bodyText) ? bodyText : [bodyText];

  return (
    <>
      <Section
        spacing="none"
        container={false}
        id="event-info"
        sx={{
          background: sectionBg,
          position: "relative",
          pt: {
            xs: "40px",
            sm: "50px",
            md: "60px",
            lg: "80px",
            xl: "80px",
          },
          pb: 0,
          overflow: "hidden",
          px: { xs: 2, sm: 3, md: 0 },
        }}
      >
        <Container maxWidth="lg">
          <Typography
            component="h2"
            variant="heading06"
            sx={{
              mb: { xs: "24px", md: "38px" },
              // FIXED: removed maxWidth md:"60%" that was clipping the heading
              maxWidth: { lg: "100%" },
            }}
          >
            {headingPlain}{" "}
            <Box
              component="span"
              sx={{
                color: headingHighlightColor,
                background: headingHighlightBg,
                borderRadius: headingHighlightBg !== "transparent" ? "6px" : 0,
                px: headingHighlightBg !== "transparent" ? "8px" : 0,
                py: headingHighlightBg !== "transparent" ? "2px" : 0,
                display: "inline",
              }}
            >
              {headingHighlight}
            </Box>
          </Typography>

          {/* ── xs / sm / md: stacked single-column layout ── */}
          <Box sx={{ display: { xs: "block", lg: "none" } }}>
            {/* Text content */}
            <Box sx={{ pb: { xs: "0", sm: "28px", md: "0", lg:"32px" } }}>
              <Box
                sx={{
                  mb: { xs: "16px", sm: "20px", md: "28px" },
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                {paragraphs.map((p, i) => (
                  <Typography
                    variant="body03"
                    component="p"
                    key={i}
                    sx={{ whiteSpace: "pre-line" }}
                    dangerouslySetInnerHTML={{ __html: p }}
                  />
                ))}
              </Box>

              <Typography
                variant="heading11"
                fontWeight={700}
                component="h6"
                sx={{ mb: { xs: "10px", sm: "12px", md: "14px" } }}
              >
                {checklistHeading}
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: { xs: "6px", sm: "8px" },
                }}
              >
                {checklistItems.map((item, i) => (
                  <Box
                    key={i}
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "8px",
                    }}
                  >
                    <CheckBoxIcon
                      sx={{
                        color: checkIconColor,
                        flexShrink: 0,
                        fontSize: { xs: "20px", sm: "22px", md: "24px" },
                        mt: "3px",
                      }}
                    />
                    <Typography
                      variant="body03"
                      sx={{
                        color: highlightedItems.includes(i) ? "#e91e8c" : "#333",
                        fontWeight: highlightedItems.includes(i) ? 500 : 400,
                        lineHeight: { xs: "22px", sm: "24px", md: "26px" },
                      }}
                    >
                      {item}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            {/* Image — in normal flow, sized to show well without taking too much height */}
            <Box
              sx={{
                width: { xs: "85%", sm: "60%", md: "45%" },
                mx: "auto",
                height: { xs: "220px", sm: "280px", md: "340px" },
                position: "relative",
              }}
            >
              <Image
                src={rightImage}
                alt={rightImageAlt}
                fill
                style={{ objectFit: "contain", objectPosition: "bottom center" }}
                loading="lazy"
              />
            </Box>
          </Box>

          {/* ── lg / xl: original 2-col grid with absolute image — UNTOUCHED ── */}
          <Box
            sx={{
              display: { xs: "none", lg: "grid" },
              gridTemplateColumns: {
                lg: "2fr 1fr",
                xl: "2fr 1fr",
              },
              gap: {
                lg: 6,
                xl: 8,
              },
              alignItems: "center",
            }}
          >
            {/* Left: Text */}
            <Box
              sx={{
                position: "relative",
                zIndex: 2,
                pb: { lg: "80px", xl: "80px" },
                maxWidth: { lg: "100%", xl: "100%" },
              }}
            >
              <Box
                sx={{
                  mb: { lg: "28px" },
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                {paragraphs.map((p, i) => (
                  <Typography
                    variant="body03"
                    component="p"
                    key={i}
                    sx={{ whiteSpace: "pre-line" }}
                    dangerouslySetInnerHTML={{ __html: p }}
                  />
                ))}
              </Box>

              <Typography
                variant="heading11"
                fontWeight={700}
                component="h6"
                sx={{ mb: "14px" }}
              >
                {checklistHeading}
              </Typography>

              <Box sx={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                {checklistItems.map((item, i) => (
                  <Box
                    key={i}
                    sx={{ display: "flex", alignItems: "flex-start", gap: "10px" }}
                  >
                    <CheckBoxIcon
                      sx={{
                        color: checkIconColor,
                        flexShrink: 0,
                        fontSize: { lg: "38px" },
                      }}
                    />
                    <Typography
                      variant="body03"
                      sx={{
                        color: highlightedItems.includes(i) ? "#e91e8c" : "#333",
                        fontWeight: highlightedItems.includes(i) ? 500 : 400,
                        lineHeight: { lg: "32px" },
                        mt: "3px",
                      }}
                    >
                      {item}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            {/* Right: Image — absolute, original behaviour — UNTOUCHED */}
            <Box
              sx={{
                position: "absolute",
                width: "100%",
                height: "100%",
                right: 0,
                bottom: 0,
                pointerEvents: "none",
              }}
            >
              <Box
                sx={{
                  position: "relative",
                  height: "100%",
                  width: { lg: "680px", xl: "840px" },
                  ml: "auto",
                }}
              >
                <Image
                  src={rightImage}
                  alt={rightImageAlt}
                  fill
                  style={{ objectFit: "contain", objectPosition: "bottom right" }}
                  loading="lazy"
                />
              </Box>
            </Box>
          </Box>
        </Container>
      </Section>

      {/* T&C */}
      <Box
        sx={{
          background: "#2e318c",
          p: "21.5px 12px",
          textAlign: "center",
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="body03" sx={{ color: "#e2e8f0" }}>
            © 2026 MetaApply. All Rights Reserved.
          </Typography>
        </Container>
      </Box>
    </>
  );
}