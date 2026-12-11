"use client";

import Image from "next/image";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography, { TypographyProps } from "@mui/material/Typography";
import LsqWidget, { LsqWidgetConfig } from "./Lsqwidget";
import VerifiedIcon from "@mui/icons-material/Verified";
import DynamicLeadForm from "../forms/DynamicLeadForm";

export interface LpBullet {
  label: string;
}

export interface LpFlag {
  country: string;
  flag: string;
}

export interface LpHeroBannerProps {
  headline: string;
  headingFont?: TypographyProps["variant"];
  headline2?: string;
  headingWeight?: string;
  headingHighlight1?: string;
  headingHighlight2?: string;
  subheadline?: string;
  bgImage?: string;
  girlImage?: string;
  cardLabel?: string;
  bullets?: LpBullet[];
  formTitle?: string;
  formSchema?: any;
  textColor?: string;
  showTextShadow?: boolean;
  showCardLabel?: boolean;
  backgroundGirlSize?: string;
  subtextColor?: string;
  verifiedColor?: string;
  verifiedTextColor?: string;
  verfiedBgColor?: string;
  verifiedBorderColor?: string;
  verifiedBorderRadius?: string;
  headingHighlightColor?: string;
  sectionPadding?: string;
  hasLetterSpacing?: string;
  cardPadding?: string;
  cardlabelSize?: string;
  cardLabelFull?: boolean;
  showFlags?: boolean;
  flags?: LpFlag[];
  showPercentage?: boolean;
  backgroundPosition?: string;
  backgroundSize?: string;
  pinkOverlay?: boolean;
  showTnC?: boolean;
  headingFontFamily?: string;
  headingLineHeight?: string;
  cardLabelBG?: string;
  cardLabelColor?: string;
  lsqWidget?: LsqWidgetConfig;
  tncColor?: string;
}

export default function LpHeroBanner({
  headingFontFamily = "var(--font-heading)",
  tncColor = "#031621",
  headingLineHeight = "normal",
  backgroundPosition = "center",
  backgroundSize = "cover",
  showPercentage = false,
  pinkOverlay = false,
  showTnC = false,
  cardPadding = "2em 4.5em 1.5em 1.5em",
  cardlabelSize = "22px !important",
  cardLabelFull = false,
  cardLabelBG = "#fff",
  cardLabelColor = "#031621",
  hasLetterSpacing = "0",
  sectionPadding = "5em 0 7em",
  headline,
  headingFont = "display00",
  headingHighlightColor,
  headline2,
  headingWeight = "600",
  headingHighlight1,
  headingHighlight2,
  subheadline,
  bgImage,
  girlImage,
  cardLabel,
  bullets = [],
  formTitle = "Apply Now",
  formSchema,
  textColor = "#fff",
  showTextShadow = true,
  showCardLabel = true,
  backgroundGirlSize = "360px",
  subtextColor = "#fff",
  verifiedColor,
  verifiedTextColor,
  verfiedBgColor = "linear-gradient(90deg, #FFD939, #FFBC1C)",
  verifiedBorderColor = "1px solid #FF3185",
  verifiedBorderRadius = "8px",
  showFlags = false,
  flags = [],
  lsqWidget,
}: LpHeroBannerProps) {
  const textShadow = showTextShadow
    ? "0px 8px 10px rgb(28 28 28 / 30%), 0px 8px 10px rgb(69 69 69 / 15%)"
    : "none";

  return (
    <Box
      component="section"
      id="lp-hero"
      sx={{
        position: "relative",
        minHeight: { xs: "auto", md: "480px", lg: "520px" },
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        p: {
          xs: "3em 0 4em",
          sm: "3.5em 0 5em",
          md: "3.5em 0 5em",
          lg: sectionPadding,
          xl: sectionPadding,
        },
        backgroundImage: `url(${bgImage})`,
        backgroundSize: backgroundSize,
        backgroundPosition: backgroundPosition,
        backgroundRepeat: "no-repeat",

        "&::before": girlImage
          ? {
              content: '""',
              position: "absolute",
              bottom: 0,
              left: "50%",
              transform: "translateX(-50%)",
              backgroundImage: `url(${girlImage})`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "bottom center",
              backgroundSize: {
                md: "260px",
                lg: "460px",
                xl: backgroundGirlSize,
              },
              height: "100%",
              width: {
                md: "260px",
                lg: "400px",
                xl: backgroundGirlSize,
              },
              zIndex: 2,
              display: { xs: "none", lg: "block" },
            }
          : { display: "none" },

        "&::after": pinkOverlay
          ? {
              content: '""',
              position: "absolute",
              height: "159px",
              width: "181px",
              background: "#FF005C",
              borderRadius: "100%",
              left: "-44px",
              filter: "blur(200px)",
              bottom: "40%",
            }
          : { display: "none" },
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            position: "relative",
            zIndex: 3,
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr",
            },
            alignItems: "start",
            gap: 0,
          }}
        >
          {/* Col 1: Copy */}
          <Box sx={{ pr: { md: 2 }, textAlign: { xs: "center", md: "left" } }}>
            <Typography
              component="h1"
              variant={headingFont}
              fontWeight={headingWeight}
              sx={{
                color: textColor,
                mb: { xs: "10px", md: "12px", lg: "16px", xl: "16px" },
                lineHeight: headingLineHeight,
                textShadow: textShadow,
                letterSpacing: hasLetterSpacing,
                fontFamily: headingFontFamily,
                fontSize: {
                  xs: "28px",
                  sm: "34px",
                  md: "38px",
                  lg: "52px",
                },
              }}
            >
              {headline}
              <Box
                component="span"
                sx={{ fontWeight: 600, color: headingHighlightColor }}
              >
                {" "}
                {headingHighlight1}{" "}
              </Box>
              <br />
              {headline2}
              <Box
                component="span"
                sx={{ fontWeight: 600, color: headingHighlightColor }}
              >
                {" "}
                {headingHighlight2}
              </Box>
            </Typography>

            <Typography
              variant="heading11"
              component="p"
              sx={{
                color: subtextColor,
                maxWidth: "90%",
                fontWeight: 500,
                mb: { xs: 2, md: 2.5, lg: 3.5, xl: 3.5 },
                fontSize: {
                  xs: "15px",
                  sm: "17px",
                  md: "18px",
                  lg: "20px",
                },
              }}
            >
              {subheadline}
            </Typography>

            {/* Percentage offer card */}
            {showPercentage && (
              <Box
                sx={{
                  // FIX: block on xs/sm so bullets stack below; inline-block on md+
                  display: { xs: "inline-block", md: "inline-block" },
                  position: "relative",
                  mt: { xs: "1em", md: "1.2em", lg: "1.8em", xl: "1.8em" },
                  mb: { xs: "0.8em", md: "1em", lg: "1.2em", xl: "1.2em" },
                }}
              >
                <Box
                  sx={{
                    background: "linear-gradient(90deg, #FFD939, #FFBC1C)",
                    borderRadius: "8px",
                    p: {
                      xs: "1.2em 1em 1em",
                      md: "1.5em 1.2em 1.2em",
                      lg: "2em 1.5em 1.5em",
                      xl: "2em 1.5em 1.5em",
                    },
                    display: "flex",
                    alignItems: "center",
                    gap: { xs: "10px", md: "12px", lg: "16px", xl: "16px" },
                    minWidth: {
                      xs: "200px",
                      sm: "230px",
                      md: "240px",
                      lg: "280px",
                      xl: "280px",
                    },
                  }}
                >
                  <Box
                    sx={{
                      position: "relative",
                      height: { xs: 70, sm: 80, md: 85, lg: 106, xl: 106 },
                      width: { xs: 110, sm: 130, md: 140, lg: 167, xl: 167 },
                    }}
                  >
                    <Image
                      src="/lp/counselling/50percent.svg"
                      fill
                      alt="percentage"
                      style={{ objectFit: "contain" }}
                    />
                  </Box>

                  <Typography
                    variant="heading09"
                    sx={{
                      color: "#662F8E",
                      lineHeight: { xs: "28px", md: "32px", lg: "40px", xl: "40px" },
                      fontWeight: 800,
                      fontSize: {
                        xs: "16px",
                        sm: "18px",
                        md: "20px",
                        lg: "24px",
                      },
                    }}
                  >
                    On IELTS <br />
                    Coaching
                  </Typography>
                </Box>

                {/* EXCLUSIVE badge */}
                <Box
                  sx={{
                    position: "absolute",
                    top: { xs: "-18px", md: "-20px", lg: "-21.5px", xl: "-21.5px" },
                    left: { xs: "1em", lg: "1.5em", xl: "1.5em" },
                    background: "#C10505",
                    borderRadius: "8px",
                    p: {
                      xs: "6px 16px",
                      md: "7px 20px",
                      lg: "9px 26.42px",
                      xl: "9px 26.42px",
                    },
                  }}
                >
                  <Typography
                    variant="heading12"
                    sx={{
                      color: "#fff",
                      fontSize: {
                        xs: "11px",
                        sm: "13px",
                        md: "14px",
                        lg: "16px",
                      },
                    }}
                  >
                    EXCLUSIVE
                  </Typography>
                </Box>
              </Box>
            )}

            {/* Flag strip */}
            {showFlags && flags.length > 0 && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 0,
                  justifyContent: { xs: "center", md: "flex-start" },
                  mt: { xs: "1em", md: "1.2em", lg: "1.6em", xl: "1.6em" },
                }}
              >
                {flags.map((f, i) => (
                  <Box
                    key={f.country}
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "8px",
                      px: { xs: "10px", md: "14px", lg: "20px", xl: "20px" },
                      borderRight:
                        i < flags.length - 1 ? "1.5px solid #fff" : "none",
                      pl: i === 0 ? 0 : undefined,
                    }}
                  >
                    <Box
                      sx={{
                        width: { xs: 36, md: 42, lg: 50, xl: 50 },
                        height: { xs: 36, md: 42, lg: 50, xl: 50 },
                        borderRadius: "50%",
                        overflow: "hidden",
                        flexShrink: 0,
                        position: "relative",
                      }}
                    >
                      <Image
                        src={f.flag}
                        alt={f.country}
                        fill
                        style={{ objectFit: "cover" }}
                        loading="lazy"
                      />
                    </Box>

                    <Typography
                      variant="body06"
                      component="p"
                      sx={{
                        color: textColor,
                        textAlign: "center",
                        fontSize: {
                          xs: "11px",
                          md: "12px",
                          lg: "14px",
                          xl: "14px",
                        },
                      }}
                    >
                      {f.country}
                    </Typography>
                  </Box>
                ))}
              </Box>
            )}

            {/* Bullet card */}
            {bullets.length > 0 && (
              <Box
                sx={{
                  background: verfiedBgColor,
                  border: verifiedBorderColor,
                  borderRadius: verifiedBorderRadius,
                  p: {
                    xs: "1.8em 1.5em 1.2em 1em",
                    sm: "1.8em 2.5em 1.2em 1.2em",
                    md: "1.8em 3em 1.2em 1.2em",
                    lg: cardPadding,
                    xl: cardPadding,
                  },
                  // FIX: fit-content on xs/sm so it doesn't stretch full width
                  display: { xs: "block", md: "inline-block" },
                  width: { xs: "fit-content", md: "auto" },
                  mx: { xs: "auto", md: 0 },
                  mt: { xs: "1.8em", md: "1.8em", lg: "2.2em", xl: "2.2em" },
                  position: "relative",
                }}
              >
                {cardLabel && showCardLabel && (
                  <Box
                    component="span"
                    sx={{
                      display: "inline-block",
                      background: cardLabelBG,
                      borderRadius: "8px",
                      p: {
                        xs: "6px 14px",
                        md: "7px 16px",
                        lg: "9px 20px",
                        xl: "9px 20px",
                      },
                      position: "absolute",
                      top: {
                        xs: "-22px",
                        md: "-24px",
                        lg: "-26px",
                        xl: "-26px",
                      },
                      ...(cardLabelFull
                        ? { width: "100%", left: 0 }
                        : { left: "24px" }),
                    }}
                  >
                    <Typography
                      variant="heading12"
                      component="p"
                      sx={{
                        color: cardLabelColor,
                        fontSize: {
                          xs: "13px",
                          md: "15px",
                          lg: "17px",
                        },
                      }}
                    >
                      {cardLabel}
                    </Typography>
                  </Box>
                )}

                <Box
                  component="ul"
                  sx={{
                    listStyle: "none",
                    p: 0,
                    m: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: { xs: "6px", md: "8px", lg: "10px", xl: "10px" },
                    alignItems: { xs: "flex-start", md: "flex-start" },
                  }}
                >
                  {bullets.map((b, i) => (
                    <Box
                      component="li"
                      key={i}
                      sx={{ display: "flex", alignItems: "center", gap: "10px" }}
                    >
                      <VerifiedIcon
                        sx={{
                          color: verifiedColor ? verifiedColor : "primary.main",
                          fontSize: {
                            xs: "20px",
                            md: "22px",
                            lg: "26px",
                            xl: "28px",
                          },
                        }}
                      />
                      <Typography
                        variant="heading12"
                        sx={{
                          color: verifiedTextColor ? verifiedTextColor : "#031621",
                          fontSize: {
                            xs: "14px",
                            sm: "15px",
                            md: "16px",
                            lg: cardlabelSize,
                            xl: cardlabelSize,
                          },
                        }}
                      >
                        {b.label}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            )}
          </Box>

          {/* Col 2: Form card */}
          <Box
            id="form-direct"
            sx={{
              pt: { xs: 4, md: 0 },
              width: {
                xs: "100%",
                sm: "100%",
                md: "100%",
                lg: "400px",
                xl: "466px",
              },
              ml: { xs: 0, md: "auto" },
              boxShadow: {
                xs: "none",
                md: "0 16px 30px 0 rgb(156 156 156 / 40%)",
                lg: "0 16px 32px 0 rgb(156 156 156 / 45%)",
                xl: "0 20px 38px 0 rgb(156 156 156 / 50%)",
              },
            }}
          >
            {lsqWidget ? (
              <LsqWidget {...lsqWidget} />
            ) : formSchema ? (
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

        {showTnC && (
          <Typography
            variant="body05"
            sx={{
              textAlign: "right",
              position: "relative",
              display: "block",
              mt: { xs: 2, md: 2.5, lg: 3, xl: 3 },
              color: tncColor,
              fontSize: {
                xs: "12px",
                md: "13px",
                lg: "14px",
              },
            }}
          >
            *T&C Apply
          </Typography>
        )}
      </Container>
    </Box>
  );
}