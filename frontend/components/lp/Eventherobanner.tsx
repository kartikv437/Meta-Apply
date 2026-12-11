"use client";

import Image from "next/image";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import DynamicLeadForm from "../forms/DynamicLeadForm";
import Section from "../common/Section";
import LsqWidget, { LsqWidgetConfig } from "@/components/lp/Lsqwidget";

// ── Types ──────────────────────────────────────────────────────

export interface EventLocation {
  city: string;
  address: string;
}

export interface EventHeroBannerProps {
  // Heading
  headline?: string;
  headlineBold?: string;
  headlineColor?: string;

  // Meta info
  calendarText: string;
  locationLabel?: string;

  // Background
  bgImage: string;

  // Calendar + Location pill colors
  pillBg?: string;
  pillBorder?: string;
  pillTextColor?: string;

  showLocationCards?: boolean;
  locations?: EventLocation[];
  locationCardBg?: string;
  locationCardBorder?: string;
  locationCardTextColor?: string;

  // Form
  formSchema?: any;
  formTitle?: string;
  borderLeftDiv?: boolean;
  lsqWidget?: LsqWidgetConfig;
}

// ── Component ─────────────────────────────────────────────────

export default function EventHeroBanner({
  borderLeftDiv = false,
  headline,
  headlineBold,
  headlineColor = "#fff",
  calendarText,
  locationLabel = "MetaApply Study Abroad Centre",
  bgImage,
  pillBg = "rgba(255,255,255,0.15)",
  pillBorder = "1px solid rgba(255,255,255,0.3)",
  pillTextColor = "#031621",
  showLocationCards = true,
  locations = [],
  locationCardBg = "rgba(255,255,255,0.15)",
  locationCardBorder = "1px solid rgba(255,255,255,0.25)",
  locationCardTextColor = "#031621",
  formSchema,
  lsqWidget,
  formTitle = "Fill your Details",
}: EventHeroBannerProps) {
  return (
    <Section
      spacing="lg"
      id="event-hero"
      sx={{
        backgroundImage: `url(${bgImage})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 2,
        }}
      >
        <Box
          sx={{
            display: "grid",
            minWidth: 0,
            width: "100%",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr",
              md: "minmax(0, 1fr) minmax(340px, 400px)",
              lg: "1fr 445px",
            },
            gap: {
              xs: "28px",
              sm: "28px",
              md: "20px",
              lg: "40px",
            },
            alignItems: "start",
          }}
        >
          {/* ── Left: Copy ── */}
          <Box
            sx={{
              minWidth: 0,
              overflow: "hidden",
              my: "auto",
            }}
          >
            {/* Headline */}
            <Typography
              variant="heading04"
              component="h1"
              sx={{
                fontWeight: 500,
                color: headlineColor,
                mb: {
                  xs: "16px",
                  sm: "20px",
                  lg: "28px",
                },
                lineHeight: "normal !important",
              }}
            >
              {headline}
              {headlineBold && (
                <>
                  <Box
                    component="span"
                    sx={{
                      color: headlineColor,
                      fontWeight: 700,
                      display: "block",
                    }}
                  >
                    <Typography variant="display02">{headlineBold}</Typography>
                  </Box>
                </>
              )}
            </Typography>

            {/* Calendar pill */}
            <Box
              sx={{
                borderLeft: borderLeftDiv ? "5px solid #2E3192" : "none",
                display: "flex",
                alignItems: "center",
                gap: {
                  xs: "10px",
                  sm: "14px",
                  lg: "20px",
                },
                background: pillBg,
                borderRadius: "12px",
                p: {
                  xs: "12px",
                  sm: "14px",
                  lg: "1.25em 1.2em 1.25em 1.2em",
                },
                backdropFilter: "blur(6px)",
                mb: {
                  xs: "12px",
                  sm: "14px",
                  lg: "1.5em",
                },
              }}
            >
              <Box sx={{ flexShrink: 0, width: { xs: 28, sm: 34, lg: 40 }, height: { xs: 28, sm: 34, lg: 40 }, position: "relative" }}>
                <Image
                  src="/lp/counselling/Calender-icon.svg"
                  fill
                  style={{ objectFit: "contain" }}
                  alt="calendar"
                />
              </Box>
              <Typography
                variant="heading11"
                component="h5"
                sx={{
                  color: pillTextColor,
                  fontWeight: 500,
                  fontSize: {
                    xs: "13px",
                    sm: "15px",
                    md: "24px",
                  },
                }}
              >
                {calendarText}
              </Typography>
            </Box>

            {/* Location pill */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                background: pillBg,
                borderLeft: borderLeftDiv ? "5px solid #2E3192" : "none",
                borderRadius: "12px",
                p: {
                  xs: "12px",
                  sm: "14px",
                  lg: "1.25em 1.2em 1.25em 1.2em",
                },
                mb: showLocationCards ? "20px" : 0,
                backdropFilter: "blur(6px)",
                gap: {
                  xs: "12px",
                  sm: "14px",
                  lg: "18px",
                },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  gap: {
                    xs: "10px",
                    sm: "14px",
                    lg: "20px",
                  },
                  alignItems: "center",
                }}
              >
                <Box sx={{ flexShrink: 0, width: { xs: 20, sm: 24, lg: 28 }, height: { xs: 28, sm: 34, lg: 40 }, position: "relative" }}>
                  <Image
                    src="/lp/counselling/Locationicon.svg"
                    fill
                    style={{ objectFit: "contain" }}
                    alt="location"
                  />
                </Box>
                <Typography
                  variant="heading11"
                  component="h5"
                  sx={{
                    color: pillTextColor,
                    fontWeight: 500,
                    fontSize: {
                      xs: "13px",
                      sm: "15px",
                      md: "24px",
                    },
                  }}
                >
                  {locationLabel}
                </Typography>
              </Box>

              {/* Location cards grid (optional) */}
              {showLocationCards && locations.length > 0 && (
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "repeat(2, 1fr)",
                      sm: "repeat(3, 1fr)",
                      md: "repeat(2, 1fr)",
                      lg: "repeat(3, 1fr)",
                    },
                    width: "100%",
                    gap: {
                      xs: "8px",
                      sm: "10px",
                    },
                    mt: "4px",
                  }}
                >
                  {locations.map((loc) => (
                    <Box
                      key={loc.city}
                      sx={{
                        background: locationCardBg,
                        border: locationCardBorder,
                        borderRadius: "12.54px",
                        p: {
                          xs: "8px 6px",
                          sm: "0.8em 10px",
                        },
                        backdropFilter: "blur(6px)",
                        textAlign: "center",
                        minWidth: 0,
                        width: "100%",
                        overflow: "hidden",
                      }}
                    >
                      <Typography
                        component="h4"
                        sx={{
                          color: locationCardTextColor,
                          fontWeight: 600,
                          fontSize: {
                            xs: "14px",
                            sm: "17px",
                            md: "18px",
                            lg: "22px",
                          },
                          pb: "6px",
                          mb: "6px",
                          fontFamily: "var(--font-heading)",
                          borderBottom: "1px solid #1AC6F7",
                          overflowWrap: "break-word",
                          wordBreak: "break-word",
                        }}
                      >
                        {loc.city}
                      </Typography>
                      <Typography
                        variant="body07"
                        component="p"
                        sx={{
                          color: locationCardTextColor,
                          fontSize: {
                            xs: "10px",
                            sm: "11px",
                            lg: "13px",
                          },
                          lineHeight: "normal",
                          overflowWrap: "break-word",
                          wordBreak: "break-word",
                        }}
                      >
                        {loc.address}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              )}
            </Box>
          </Box>

          {/* ── Right: Form ── */}
          <Box id="form-direct"
            sx={{
              width: "100%",
              minWidth: 0,
              justifySelf: {
                md: "end",
              },
            }}>
            {lsqWidget ? (
                // ✅ LSQ third-party widget — script injected via useEffect
                <LsqWidget {...lsqWidget} />
              ) : formSchema ? (
                // ✅ Internal DynamicLeadForm — default behaviour
                <DynamicLeadForm
                  key={formSchema.formId}
                  schema={formSchema}
                  Setwidth={{
                    xs: "100%",
                    sm: "100%",
                    md: "100%",
                    lg: "100%",
                    xl: "formWidth",
                  }}
                />
              ) : null}
          </Box>
        </Box>
      </Container>
    </Section>
  );
}