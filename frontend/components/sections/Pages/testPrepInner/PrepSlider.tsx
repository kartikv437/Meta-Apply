"use client";

import { Box, Typography, Button } from "@mui/material";
import Section from "@/components/common/Section";
import SectionHeader from "@/components/common/SectionHeader";
import CustomSlider from "@/components/common/CustomSlider";
import Image from "next/image";

type Slide = {
  id: number;
  title: string;
  pointers: string;
  buttonUrl?: string;
  image?: {
    url: string;
  };
};

type Props = {
  examName?: string;
  slides?: Slide[];
};

export default function PrepSlider({
  examName,
  slides = [],
}: Props) {
  if (!slides.length) return null;

  return (
    <Section spacing="lg">
      <SectionHeader
        title="MetaApply TestPrep"
        highlight={`- Your Trusted Partner for ${examName} Preparation`}
        maxWidth="92%"
      />

      <CustomSlider
        data={slides}
        showPagination={true}
        slidesPerView={1}
        spaceBetween={20}
        showArrows
        loop
        disablePadding
        renderItem={(item: Slide) => {
          const pointers = item.pointers?.split("\n\n") || [];

          return (
            <Box
              sx={{
                overflow: "hidden",
                display: "flex",
                backgroundColor: "common.white",

                flexDirection: {
                  xs: "column-reverse",
                  md: "row",
                },

                height: '100%',

                borderRadius: "20px",
              }}
            >
              {/* LEFT CONTENT */}
              <Box
                sx={{

                  color: "common.white",
                  background:
                    "radial-gradient(circle , #6E1E92 0%, #000039 100%, #511D77 100%)",

                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "start",

                  borderRadius: {
                    xs: "0 0 20px 20px",
                    md: "20px",
                  },

                  width: {
                    xs: "100%",
                    md: "567px",
                  },

                  zIndex: 1,
                  position: "relative",
                  flexShrink: 0,
                }}
              >
                <Box
                  sx={{
                    py: {
                      xs: 3,
                      sm: 4,
                      md: 6,
                    },

                    px: {
                      xs: 2.5,
                      sm: 3,
                      md: 5.2,
                    },
                  }}
                >
                  <Typography
                    variant="heading10"
                    component="h4"
                    mb={{
                      xs: 3,
                      md: 4,
                    }}
                  >
                    {item.title}
                  </Typography>

                  <Box
                    component="ul"
                    sx={{
                      pl: 0,
                      listStyle: "none",

                      // mb: {
                      //   xs: 4,
                      //   md: 6,
                      // },
                    }}
                  >
                    {pointers.map((point, i) => (
                      <Box
                        key={i}
                        component="li"
                        sx={{
                          display: "flex",
                          alignItems: "flex-start",

                          mb: 1.5,

                          gap: {
                            xs: 1,
                            sm: 1.5,
                          },
                        }}
                      >
                        <Box
                          sx={{
                            height: {
                              xs: 18,
                              sm: 20,
                            },

                            width: {
                              xs: 18,
                              sm: 20,
                            },

                            minWidth: {
                              xs: 18,
                              sm: 20,
                            },

                            position: "relative",
                            mt: "2px",
                            flexShrink: 0,
                          }}
                        >
                          <Image
                            src="/green-circle-check.svg"
                            fill
                            alt="Check"
                            style={{ objectFit: "contain" }}
                          />
                        </Box>

                        <Typography
                          component="p"
                          variant="body05"
                          sx={{
                            lineHeight: {
                              xs: "24px",
                              sm: "26px",
                            },
                          }}
                        >
                          {point}
                        </Typography>
                      </Box>
                    ))}
                  </Box>

                  {/* <Button
                    variant="contained"
                    href={item.buttonUrl || "#"}
                    size="large"
                    sx={{
                      width: {
                        xs: "100%",
                        sm: "auto",
                      },
                    }}
                  >
                    Download Brochure
                  </Button> */}
                </Box>
              </Box>

              {/* RIGHT IMAGE */}
              <Box
                sx={{
                  width: {
                    xs: "100%",
                    md: "calc(763px + 26px)",
                  },

                  position: "relative",

                  height: {
                    xs: 240,
                    sm: 320,
                    md: "auto",
                  },

                  minHeight: {
                    xs: 240,
                    sm: 320,
                    md: "auto",
                  },

                  ml: {
                    xs: 0,
                    md: "-26px",
                  },

                  zIndex: 0,
                  right: 0,
                  overflow: "hidden",
                }}
              >
                {item.image?.url && (
                  <Image
                    src={`${process.env.NEXT_PUBLIC_STRAPI_URL}${item.image.url}`}
                    alt={item.title}
                    fill
                    style={{
                      objectFit: "cover",

                      objectPosition: "center",

                      borderRadius:
                        typeof window !== "undefined" &&
                          window.innerWidth < 900
                          ? "20px 20px 0 0"
                          : "0 20px 20px 0",
                    }}
                  />
                )}
              </Box>
            </Box>
          );
        }}
      />
    </Section>
  );
}