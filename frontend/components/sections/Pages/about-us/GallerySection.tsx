"use client";

import { Box, Container, Grid, Typography } from "@mui/material";
import Image from "next/image";

import SectionHeader from "@/components/common/SectionHeader";

/* ================= GALLERY IMAGES ================= */

const galleryImages = [
  {
    id: 1,
    image: "/about-us/gallery-1.svg",
  },
  {
    id: 2,
    image: "/about-us/gallery-2.svg",
  },
  {
    id: 3,
    image: "/about-us/gallery-3.svg",
  },
  {
    id: 4,
    image: "/about-us/gallery-4.svg",
  },
  {
    id: 5,
    image: "/about-us/gallery-5.svg",
  },
];

/* ================= NEWS LOGOS ================= */

const newsLogos = [
  "/about-us/news-img-1.svg",
  "/about-us/news-img-2.svg",
  "/about-us/news-img-3.svg",
  "/about-us/news-img-4.svg",
  "/about-us/news-img-5.svg",
  "/about-us/news-img-6.svg",
  "/about-us/news-img-7.svg",
  "/about-us/news-img-8.svg",
  "/about-us/news-img-9.svg",
  "/about-us/news-img-10.svg",
];

export default function GallerySection() {
  return (
    <Box
      component="section"
      sx={{
        width: "100%",
        px: {
          xs: 2,
          sm: 3,
          md: 0,
        },

        py: {
          xs: 8,
          md: 10,
        },
      }}
    >
      <Container>
        {/* ================= HEADING ================= */}

        <SectionHeader title="Our" highlight="Gallery" />

        {/* ================= GALLERY ================= */}

        <Box
          sx={{
            mt: {
              xs: 5,
              md: 7,
            },
          }}
        >
          <Grid container spacing={2}>
            {/* LEFT LARGE IMAGE */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  position: "relative",
                  width: "100%",

                  aspectRatio: "1 / 1",

                  overflow: "hidden",

                  borderRadius: "24px",
                }}
              >
                <Image
                  src={galleryImages[0].image}
                  alt="Gallery"
                  fill
                  style={{
                    objectFit: "cover",
                  }}
                />
              </Box>
            </Grid>

            {/* RIGHT GRID */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Grid container spacing={2}>
                {galleryImages.slice(1).map((item) => (
                  <Grid key={item.id} size={{ xs: 6 }}>
                    <Box
                      sx={{
                        position: "relative",
                        width: "100%",

                        aspectRatio: "1 / 1",

                        overflow: "hidden",

                        borderRadius: "24px",
                      }}
                    >
                      <Image
                        src={item.image}
                        alt="Gallery"
                        fill
                        style={{
                          objectFit: "cover",
                        }}
                      />
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </Box>

        {/* ================= NEWS SECTION ================= */}

        <Box
          sx={{
            mt: {
              xs: 7,
              md: 10,
            },
            display: "flex",

            flexDirection: {
              xs: "column",
              lg: "row",
            },

            alignItems: {
              xs: "flex-start",
              lg: "flex-start",
            },

            gap: {
              xs: 5,
              lg: 8,
            },
          }}
        >
          {/* LEFT TEXT */}
          <Box
            sx={{
              display: "flex",

              alignItems: "center",

              gap: "24px",

              minWidth: {
                lg: "250px",
              },
            }}
          >
            <Typography
              sx={{
                fontFamily: "Plus Jakarta Sans",

                fontWeight: 600,

                fontSize: {
                  xs: "28px",
                  md: "32px",
                },

                lineHeight: {
                  xs: "38px",
                  md: "42px",
                },

                color: "#061C2D",
              }}
            >
              <Box component="span" sx={{ color: "#FF3185" }}>
                MetaApply IE
              </Box>

              <br />

              in the News
            </Typography>

            {/* VERTICAL LINE */}
            <Box
              sx={{
                width: "2px",

                height: "120px",

                background:
                  "linear-gradient(180deg, rgba(255,49,133,0) 0%, #FF3185 50%, rgba(255,49,133,0) 100%)",

                display: {
                  xs: "none",
                  lg: "block",
                },
              }}
            />
          </Box>

          {/* LOGOS */}
          <Box
            sx={{
              flex: 1,
              width: "100%",
            }}
          >
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "repeat(2, minmax(0, 1fr))",
                  sm: "repeat(3, minmax(0, 1fr))",
                  md: "repeat(4, minmax(0, 1fr))",
                  lg: "repeat(5, minmax(0, 1fr))",
                },

                justifyItems: {
                  xs: "center",
                  md: "start",
                },

                alignItems: "center",

                gap: {
                  xs: "28px 20px",
                  sm: "32px 28px",
                  md: "40px 40px",
                },
              }}
            >
              {newsLogos.map((logo, index) => (
                <Box
                  key={index}
                  sx={{
                    width: {
                      xs: "120px",
                      sm: "130px",
                      md: "140px",
                    },

                    height: {
                      xs: "42px",
                      sm: "48px",
                      md: "52px",
                    },

                    position: "relative",

                    display: "flex",

                    alignItems: "center",

                    justifyContent: "center",
                  }}
                >
                  <Image
                    src={logo}
                    alt="News Logo"
                    fill
                    style={{
                      objectFit: "contain",
                    }}
                  />
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}