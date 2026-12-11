import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import Section from "../common/Section";

// ── Types ──────────────────────────────────────────────────────
export interface RequirementItem {
  label: string;
  description: string;
}

export interface EntryRequirementsProps {
  heading?: string;
  image: string;
  imageAlt?: string;
  requirements: RequirementItem[];
  bgColor?: string;
  cardBgColor?: string;
  sectionId?: string;
}

// ── Main component ─────────────────────────────────────────────
export default function EntryRequirements({
  heading = "Entry Requirements",
  image,
  imageAlt = "Students in classroom",
  requirements,
  bgColor = "#EAF6FF",
  cardBgColor = "#1E217A",
}: EntryRequirementsProps) {
  return (
    <Section
      spacing="lg"
      sx={{
        background: bgColor,
      }}
    >
      <Box
        sx={{
          position: "relative",
          display: "flex",
          flexDirection: {
            xs: "column",
            sm: "column",
            md: "row",
          },
        }}
      >
        {/* Image */}
        <Box
          sx={{
            position: "relative",
            width: {
              xs: "100%",
              sm: "100%",
              md: "820px",
              lg: "1020px",
            },
            aspectRatio: {
  xs: "16 / 9",
  sm: "16 / 9",
  md: "820 / 380",
  lg: "1020 / 457",
},
            flexShrink: 0,
            overflow: "hidden",
            borderRadius: {
              xs: "20px 20px 0 0",
              sm: "20px 20px 0 0",
              md: 0,
              lg: 0,
            },
          }}
        >
          <Image
            src={image}
            alt={imageAlt}
            fill
            loading="lazy"
            style={{
              objectFit: "contain",
              objectPosition: "center",
            }}
          />
        </Box>

        {/* Requirements Card */}
        <Box
          sx={{
            background: cardBgColor,

            borderRadius: {
              xs: "20px",
              sm: "20px",
              md: "20px",
              lg: "20px",
            },

            p: {
              xs: "24px",
              sm: "28px",
              md: "2.2rem",
              lg: "3.5em 2.6em",
            },

            zIndex: 1,

            position: {
              xs: "relative",
              sm: "relative",
              md: "absolute",
              lg: "absolute",
            },

            top: {
              md: "50%",
              lg: "50%",
            },

            right: {
              md: 0,
              lg: 0,
            },

            transform: {
              md: "translateY(-50%)",
              lg: "translateY(-50%)",
            },

            display: "flex",
            flexDirection: "column",
            justifyContent: "center",

            width: {
              xs: "100%",
              sm: "calc(100% - 48px)",
              md: "500px",
              lg: "602px",
            },

            maxWidth: {
              xs: "100%",
              sm: "calc(100% - 48px)",
              md: "500px",
              lg: "602px",
            },

            mx: {
              xs: "auto",
              sm: "auto",
              md: 0,
            },

            mt: {
              xs: 0,
              sm: -14,
              md: 0,
            },
          }}
        >
          {/* Heading */}
          <Typography
            component="h3"
            variant="heading09"
            sx={{
              color: "#fff",
              mb: {
                xs: 2,
                md: 3,
              },
            }}
          >
            {heading}
          </Typography>

          {/* Requirements */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: {
                xs: 2,
                md: "20px",
              },
            }}
          >
            {requirements.map((req, i) => (
              <Box
                key={i}
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                }}
              >
                <Image
                  src="/lp/study-in-europe/light-pink.svg"
                  width={25}
                  height={25}
                  alt="check"
                />

                <Typography
                  variant="body04"
                  sx={{
                    color: "#fff",
                    lineHeight: 1.5,
                  }}
                >
                  <Box
                    component="span"
                    sx={{
                      fontWeight: 700,
                      color: "#fff",
                    }}
                  >
                    {req.label}{" "}
                  </Box>

                  {req.description}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Section>
  );
}