import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Image from "next/image";
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";
import { Button } from "@mui/material";

// ── Types ──────────────────────────────────────────────────────
export interface ImageFeatureCard {
  image: string;       // full-width top image
  title: string;
  description?: string;
  descriptionList?: string[]; 
}

export interface ImageFeatureCardsProps {
  headingPlain: string;
  headingPlain2?: string;
  headingPink: string;
  tagline?: string;
  cards: ImageFeatureCard[];
  columns?: 3 | 4;
  sectionId?: string;
  bgColor?: string;
  showButton?: boolean;
  buttonText?: string;
  buttonUrl?: string;
  highlightPosition?: "start";
}

// ── Main component ─────────────────────────────────────────────
export default function ImageFeatureCards({
  headingPlain,
  headingPlain2,
  headingPink,
  tagline,
  cards,
  columns = 3,
  sectionId,
  bgColor = "#fff",
  showButton = false,
  buttonText = "Start Your Application With Us",
  buttonUrl = "#form-direct",
  highlightPosition,
}: ImageFeatureCardsProps) {
  const colSize =
    columns === 3
      ? { xs: 12, sm: 6, md: 4 }
      : { xs: 12, sm: 6, md: 3 };

  return (
    <Section id={sectionId} spacing="lg" sx={{ background: bgColor }}>
      {/* ── Section heading ── */}
      <Box sx={{ mb: { xs: "28px", md: "40px" } }}>
        <SectionHeader
          title={headingPlain}
          highlight={headingPink}
          title2={headingPlain2}
          mb="3"
          highlightPosition={highlightPosition}
        />
        {tagline && (
          <Typography variant="body03" sx={{ lineHeight: "normal" }}>
            {tagline}
          </Typography>
        )}
      </Box>

      {/* ── Cards grid ── */}
      <Grid container spacing={{ xs: 2, md: '32px' }}>
        {cards.map((card, i) => (
          <Grid key={i} size={colSize}>
            <Box
              sx={{
                background: "#fff",
                boxShadow: "2.15px 11.83px 32.27px 0px #00000014",
                borderRadius: "16px",
                overflow: "hidden",
                height: "100%",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* ── Top image ── */}
              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                  height: { xs: "200px", md: "240px" },
                  flexShrink: 0,
                }}
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  style={{ objectFit: "cover" }}
                  loading="lazy"
                />
              </Box>

              {/* ── Text content ── */}
              <Box
                sx={{
                  p: { xs: "20px", md: "24px 28px 28px" },
                  display: "flex",
                  flexDirection: "column",
                  flexGrow: 1,
                }}
              >
                {/* Title */}
                <Typography
                  component="h3"
                  variant="heading12"
                  sx={{
                    mb: "10px",
                    lineHeight: "normal !important",
                  }}
                >
                  {card.title}
                </Typography>

                {/* Description */}
                {card.description && !card.descriptionList && (
                  <Typography
                    variant="body05"
                    component="p"
                    sx={{ lineHeight: "normal", color: "text.secondary" }}
                  >
                    {card.description}
                  </Typography>
                )}

                {card.descriptionList && (
                  <Box
                    component="ul"
                    sx={{
                      m: 0,
                      pl: "20px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "6px",
                      listStyleType: 'disc'
                    }}
                  >
                    {card.descriptionList.map((item, idx) => (
                      <Typography
                        key={idx}
                        component="li"
                        variant="body05"
                        sx={{ lineHeight: "normal", color: "text.secondary" }}
                      >
                        {item}
                      </Typography>
                    ))}
                  </Box>
                )}
              </Box>
            </Box>
          </Grid>
        ))}
      </Grid>

      {/* ── CTA Button ── */}
      {showButton && (
        <Box sx={{ textAlign: "center", mt: { xs: "32px", md: "40px" } }}>
          <Button
            component="a"
            href={buttonUrl}
            variant="contained"
            size="large"
            sx={{ fontSize: "16px", p: "20px 42px" }}
          >
            {buttonText}
          </Button>
        </Box>
      )}
    </Section>
  );
}