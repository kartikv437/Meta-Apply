"use client";

import { Box, Container, Typography } from "@mui/material";
import CustomSlider from "@/components/common/CustomSlider";
import SectionHeader from "@/components/common/SectionHeader";
import Image from "next/image";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

type JourneyItem = {
  id: number;
  title: string;
};

type Props = {
  highlightHeading?: string;
  journey?: JourneyItem[];
};

export default function JourneySliderSection({
  highlightHeading,
  journey = [],
}: Props) {
  if (!journey.length) return null;

  return (
    <Box
      sx={{
        background: "url(/study-abroad/Background-2.webp)",
        borderRadius: "20px",
        overflow: "hidden",
        mx: { xs: "16px", md: "30px" },
        py: { xs: 8, md: 11.25 },
      }}
    >
      <Container maxWidth="xl">
        <Box
          sx={{
            textAlign: "center",
            mb: { xs: 5, md: 7 },
          }}
        >
          <SectionHeader
            title="Your Journey to Securing a"
            highlight={highlightHeading}
          />
        </Box>

        <Box
          sx={{
            position: "relative",

            maxWidth: {
              lg: "1180px",
              xl: "1280px",
            },

            mx: "auto",
          }}
        >
          <CustomSlider
            data={journey}
            slidesPerView={5}
            spaceBetween={10}
            showPagination={true}
            showArrows
            loop={false}
            disablePadding
            breakpoints={{
              0: { slidesPerView: 2, spaceBetween: -20 },
              600: { slidesPerView: 4, spaceBetween: 20 },
              900: { slidesPerView: 5, spaceBetween: 10 },
            }}
            renderItem={(item: JourneyItem) => {
              const index = journey.findIndex((j) => j.id === item.id);

              return (
                <Box
                  sx={{
                    position: "relative",
                    textAlign: "center",

                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",

                    px: {
                      xs: 1,
                      md: 1.5,
                    },

                    "&::before": {
                      content: '""',
                      display:
                        index === journey.length - 1 ? "none" : "block",
                      position: "absolute",
                      borderTop: "1px dashed #6E0092",

                      width: {
                        xs: "100%",
                        md: "90%",
                      },

                      top: {xs:"40px",md:"50px"},
                      left: "50%",
                    },
                  }}
                >
                  {/* ARROW */}
                  {index !== journey.length - 1 && (
                    <ArrowForwardIosIcon
                      sx={{
                        position: "absolute",
                        top: {
                          xs: "32px",
                          md: "38px"
                        },

                        left: {
                          xs: "calc(80% + 20px)",
                          md: "calc(67% + 45px)",
                          lg: "calc(74% + 45px)",
                        },

                        fontSize: {
                          xs: 18,
                          md: 25,
                        },

                        color: "#6E0092",
                      }}
                    />
                  )}

                  {/* ICON */}
                  <Box
                    sx={{
                      width: {
                        xs: "80px",
                        md: "100px",
                      },

                      height: {
                        xs: "80px",
                        md: "100px",
                      },

                      mb: 3,
                      position: "relative",
                      flexShrink: 0,
                    }}
                  >
                    <Image
                      src="/test-prep/Innerpages/Liquid_glass_icon.svg"
                      alt={item.title}
                      fill
                      style={{ objectFit: "contain" }}
                    />
                  </Box>

                  {/* TEXT */}
                  <Typography
                    variant="heading14"
                    component="h6"
                    sx={{
                      maxWidth: {
                        xs: "100%",
                        md: "75%",
                      },
                      mx: "auto",

                      fontSize: {
                        xs: "14px",
                        sm: "15px",
                        md: "16px",
                        lg: "18px",
                      },

                      lineHeight: 1.4,
                    }}
                  >
                    {item.title}
                  </Typography>
                </Box>
              );
            }}
          />
        </Box>
      </Container>
    </Box>
  );
}
