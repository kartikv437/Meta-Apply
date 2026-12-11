import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Image from "next/image";
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";
import { Button } from "@mui/material";

// ── Types ──────────────────────────────────────────────────────
export interface FeatureCard {
  icon: string;
  title: string;
  description?: string;
}

export interface FeatureCardsProps {
  headingPlain: string;
  headingPink: string;
  tagline?: string;
  cards: FeatureCard[];
  columns?: 3 | 4;
  sectionId?: string;
  bgColor?: string;
  showButton?: boolean; // default true
  buttonText?: string; // "Start Your Application With Us"
  buttonUrl?: string; // "#form-direct",
  highlightPosition?: 'start';
}

// ── Main component ─────────────────────────────────────────────
export default function FeatureCards({
  headingPlain,
  headingPink,
  tagline,
  cards,
  columns = 4,
  sectionId,
  bgColor = "#fff",
  showButton = false,
  buttonText = "Start Your Application With Us",
  buttonUrl = "#form-direct",
  highlightPosition
}: FeatureCardsProps) {
  // Map columns to MUI Grid size
  const colSize =
    columns === 3 ? { xs: 12, sm: 6, md: 4 } : { xs: 12, sm: 6, md: 3 };

  return (
    <Section
      spacing="lg"
      sx={{
        background: bgColor,
        px:{xs:2,sm:3,md:0}
      }}
    >
        
      {/* ── Section heading ── */}
      <Box sx={{ mb: { xs: "28px", md: "40px" } }}>
        <SectionHeader title={headingPlain} highlight={headingPink} mb="3" highlightPosition={highlightPosition}/>

        {tagline && (
          <Typography
            variant="body03"
            sx={{
                lineHeight: 'normal'
            }}
          >
            {tagline}
          </Typography>
        )}
      </Box>

      {/* ── Cards grid ── */}
      <Grid container spacing={{ xs: 2, md: 2.5 }}>
        {cards.map((card, i) => (
          <Grid key={i} size={colSize}>
            <Box
              sx={{
                background: "#fff",
                boxShadow: '2.15px 11.83px 32.27px 0 rgb(51 51 51 / 8%)',
                borderRadius: "16px",
                p: { xs: "24px 20px", md: "2em 1.2em 2.8em" },
                textAlign: "center",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              {/* Icon */}
              <Box
                sx={{
                  width: { xs: "72px", md: "100px" },
                  height: { xs: "72px", md: "100px" },
                  mb: { xs: "16px", md: "30px" },
                  position: "relative",
                  flexShrink: 0,
                }}
              >
                <Image
                  src={card.icon}
                  alt=""
                  fill
                  style={{ objectFit: "contain" }}
                  loading="lazy"
                />
              </Box>

              {/* Title */}
              <Typography
                component="h3"
                variant="heading12"
                sx={{
                  mb: "18px",
                  lineHeight: 'normal !important',
                  whiteSpace: 'pre-line'
                }}
              >
                {card.title}
              </Typography>

              {/* Description */}
              <Typography
                variant="body05"
                component='p'
                sx={{
                  lineHeight: 'normal',
                }}
              >
                {card.description}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
      
      {showButton && (
          <Box sx={{ textAlign: "center", mt: { xs: "32px", md: "40px" } }}>
            <Button
              component="a"
              href={buttonUrl}
              variant="contained"
              size="large"
              sx={{
                  fontSize: '16px',
                  p: '20px 42px'
              }}
            >
              {buttonText}
            </Button>
          </Box>
        )}
    </Section>
  );
}
