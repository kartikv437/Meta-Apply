"use client";

import Section from "@/components/common/Section";
import { Box, Button, Typography } from "@mui/material";
import Image from "next/image";
import { useEffect, useState } from "react";
import { FormSchema } from "@/components/forms/DynamicLeadForm";
import { useFormPopup } from "@/context/FormPopupContext";

type HeroProps = {
  data: any;
  hasPopupForm?: boolean;
  popupForm?: FormSchema;
};

export default function HeroSection({
  data,
  hasPopupForm = false,
  popupForm,
}: HeroProps) {
  if (!data) return null;

  const {
    title,
    tagline,
    pointers,
    enrolURL,
    brochureUrl,
    rightImage,
    offer,
    offerText,
    offerTime,
  } = data;

  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    if (!offerTime) return;

    const endTime = new Date(offerTime).getTime();

    const interval = setInterval(() => {
      const now = Date.now();
      const diff = endTime - now;

      if (diff <= 0) {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
        clearInterval(interval);
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(interval);
  }, [offerTime]);

  const format = (num: number) => String(num).padStart(2, "0");

  const imageUrl = rightImage?.url
    ? `${process.env.NEXT_PUBLIC_STRAPI_URL}${rightImage.url}`
    : null;

  const { openForm } = useFormPopup();

  return (
    <Section
      spacing="none"
      sx={{
        background:
          "url(/test-prep/Innerpages/Hero_section.webp) no-repeat center",
        backgroundSize: "cover",
        pt: {
          xs: 4,
          sm: 5,
          md: 6,
          lg: 0,
        },
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",

          flexWrap: "wrap",

          gap: {
            xs: 5,
            sm: 6,
            md: 4,
            lg: 4,
          },

          minHeight: {
            xs: "auto",
            sm: "auto",
            md: "650px",
            lg: "529px",
          },
        }}
      >
        {/* LEFT CONTENT */}
        <Box
          sx={{
            width: {
              xs: "100%",
              sm: "100%",
              md: "100%",
              lg: "70%",
            },

            textAlign: {
              xs: "left",
              sm: "left",
              md: "left",
              lg: "left",
            },

            position: "relative",
            zIndex: 2,
          }}
        >
          <Typography
            variant="heading05"
            component="h1"
            sx={{
              lineHeight: "120%",

              fontSize: {
                xs: "34px",
                sm: "42px",
                md: "52px",
              },
            }}
            mb={4}
          >
            {title}
          </Typography>

          <Typography
            variant="heading12"
            component="p"
            sx={{
              mb: 2,
              fontWeight: 500,
              color: "text.secondary",
            }}
          >
            {tagline}
          </Typography>

          {/* POINTS */}
          <Box
            sx={{
              mb: 6,

              maxWidth: {
                xs: "100%",
                sm: "90%",
                md: "80%",
                lg: "100%",
              },

              mx: 0
            }}
          >
            {typeof pointers === "string" &&
              pointers
                .split("\n")
                .filter(Boolean)
                .map((point: string, index: number) => (
                  <Box
                    key={index}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.5,
                      mb: 1.5,

                      justifyContent: "flex-start"
                    }}
                  >
                    {/* ICON */}
                    <Box
                      component="img"
                      src="/green-circle-check.svg"
                      alt="check"
                      sx={{ width: 18, height: 18 }}
                    />

                    {/* TEXT */}
                    <Typography
                      variant="body03"
                      component="p"
                      sx={{ color: "text.secondary" }}
                    >
                      {point}
                    </Typography>
                  </Box>
                ))}
          </Box>

          {/* BUTTONS */}
          <Box
            sx={{
              display: "flex",
              gap: 2,
              flexWrap: "wrap",

              justifyContent: "flex-start"
            }}
          >
            {/* Enrol Now */}
            {enrolURL && (
              <Button
                variant="contained"
                href={enrolURL}
                size="large"
                onClick={() => {
                  if (hasPopupForm && popupForm) {
                    openForm(popupForm);
                  }
                }}
                sx={{
                  p: {
                    xs: "14px 22px",
                    sm: "16px 26px",
                    lg: "19px 32px",
                  },

                  width: {
                    xs: "auto",
                  },
                }}
              >
                Enquire Now
              </Button>
            )}

            {/* Download Brochure */}
            {/* {brochureUrl && (
              <Button
                variant="outlined"
                href={brochureUrl}
                size="large"
                sx={{
                  p: {
                    xs: "14px 22px",
                    sm: "16px 26px",
                    lg: "19px 32px",
                  },

                  width: {
                    xs: "auto",
                  },
                }}
              >
                Download Brochure
              </Button>
            )} */}
          </Box>
        </Box>

        {/* RIGHT IMAGE */}
        {imageUrl && (
          <Box
            sx={{
              position: {
                xs: "relative",
                sm: "relative",
                md: "relative",
                lg: "absolute",
              },

              height: {
                xs: "340px",
                sm: "420px",
                md: "500px",
                lg: "530px",
              },

              width: {
                xs: "100%",
                sm: "420px",
                md: "555px",
                lg: "555px",
              },

              right: {
                lg: 0,
              },

              top: {
                lg: 15,
              },

              mx: {
                xs: "auto",
                lg: 0,
              },

              "&:before": {
  content: "url(/test-prep/Innerpages/overlay-effect.svg)",
  position: "absolute",

  left: "50%",
  top: "50%",

  transform: {
    xs: "translate(-50%, -50%) scale(.7)",
    sm: "translate(-50%, -50%) scale(.85)",
    md: "translate(-50%, -50%) scale(.92)",
    lg: "translate(-50%, -50%) scale(1)",
  },

  transformOrigin: "center center",

  pointerEvents: "none",
  zIndex: 0,
},
            }}
          >
            <Box
              sx={{
                position: "relative",

                height: {
                  xs: "340px",
                  sm: "420px",
                  md: "500px",
                  lg: "529px",
                },

                width: {
                  xs: "240px",
                  sm: "300px",
                  md: "360px",
                  lg: "384px",
                },

                margin: "0 auto",
              }}
            >
              <Image
                src={imageUrl}
                alt="hero"
                fill
                style={{ objectFit: "cover" }}
              />
            </Box>
          </Box>
        )}
      </Box>

      {/* EARLY BIRD OFFER */}
      {offer && (
        <Box
          sx={{
            mt: { xs: 0, lg: 1.5 },
            borderRadius: "12px",
            background:
              "url(/test-prep/Innerpages/earlyBird_bg.webp) no-repeat center",
            backgroundSize: "cover",
            position: "relative",

            height: {
              xs: "auto",
              sm: "auto",
              md: "auto",
              lg: "142px",
            },

            py: {
              xs: 3,
              sm: 4,
              md: 4,
              lg: 0,
            },

            px: {
              xs: 3,
              sm: 4,
              md: 5,
              lg: 0,
            },

            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              height: "192px",
              width: "544px",
              bottom: -4,

              display: {
                xs: "none",
                lg: "block",
              },
            }}
          >
            <Image
              fill
              src="/test-prep/Innerpages/early_bird_banner.webp"
              alt="Early Bird"
            />
          </Box>

          <Box
            sx={{
              width: {
                xs: "100%",
                sm: "100%",
                md: "100%",
                lg: "54%",
              },

              ml: {
                lg: "auto",
              },

              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              height: "100%",
              gap: "8px",
            }}
          >
            {/* OFFER TEXT */}
            <Typography
              variant="heading10"
              sx={{
                color: "navyBlue.600",

                textAlign: {
                  xs: "center",
                  lg: "center",
                  xl: "left",
                },
              }}
            >
              {offerText || "Enrol Now & Get Up to 20% off*"}
            </Typography>

            {/* FIXED TIMER */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "4px",

                flexWrap: {xs:"nowrap",md:"wrap"},

                justifyContent: {
                  xs: "center",
                  xl: "flex-start",
                },
              }}
            >
              <Box>
                <Typography
                  variant="heading12"
                  component="p"
                  sx={{
                    color: "navyBlue.600",
                    backgroundColor: "common.white",
                    px: {xs:0.9,md:1.7},
                    py: 0.6,
                    borderRadius: "6.29px",
                    mr: 0.5,
                      fontSize: {xs:"16px",md:"18px"},
                  }}
                >
                  Ends in
                </Typography>
              </Box>

              <Box sx={timerBox}>{format(timeLeft.hours)}</Box>

              <Typography>:</Typography>

              <Box sx={timerBox}>{format(timeLeft.minutes)}</Box>
              <Typography>:</Typography>

              <Box sx={timerBox}>{format(timeLeft.seconds)}</Box>

              <Typography
                variant="heading12"
                component="p"
                sx={{
                  background: "#FF0000",
                  color: "common.white",
                  px: 1.7,
                  py: 0.6,
                  borderRadius: "6.29px",
                    fontSize: {xs:"16px",md:"18px"},

                }}
              >
                Hours
              </Typography>
            </Box>
          </Box>
        </Box>
      )}
    </Section>
  );
}

/* ---------------------------------------
   Timer Box Style
--------------------------------------- */
const timerBox = {
  background: "#FF0000",
  fontFamily: "var(--font-heading)",
  fontWeight: 700,
  color: "common.white",
  px: 1,
  fontSize: {xs:"16px",md:"18px"},
  py: 0.75,
  borderRadius: "6.29px",
};
