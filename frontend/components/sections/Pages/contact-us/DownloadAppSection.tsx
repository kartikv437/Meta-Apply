"use client";

import Image from "next/image";
import { Box, Container, Stack, Typography } from "@mui/material";

export default function DownloadAppSection() {
  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        px: {
          xs: 2,
          sm: 3,
          md: 0,
        },
        pt: {
          xs: 5,
          sm: 6,
          md: 0,
        },
      }}
    >
      {/* CURVE BG */}
      <Box
        sx={{
          position: "absolute",
          left: 0,
          bottom: 0,
          width: "100%",

          height: {
            xs: "120px",
            sm: "160px",
            md: "204px",
          },

          zIndex: 1,
        }}
      >
        <Image
          src="/contact-us/download-bg.svg"
          alt="curve bg"
          fill
          style={{
            objectFit: "cover",
            objectPosition: "center bottom",
          }}
        />
      </Box>

      <Container
        sx={{
          position: "relative",
          zIndex: 2,
        }}
      >
        <Box
          sx={{
            display: "grid",

            gridTemplateColumns: {
              xs: "1fr",
              md: "48% 52%",
              lg: "570px 1fr",
            },

            alignItems: {
              xs: "center",
              md: "end",
            },

            gap: {
              md: 5,
              lg: 10,
            },

            minHeight: {
              md: "500px",
            },
          }}
        >
          {/* LEFT IMAGE */}
          <Box
            sx={{
              display: "flex",

              justifyContent: {
                xs: "center",
                md: "flex-start",
              },

              /*
                              PHONE BOTTOM ATTACHED
                            */
              alignItems: "flex-end",

              height: "100%",

              order: {
                xs: 2,
                md: 1,
              },
            }}
          >
            <Box
              sx={{
                position: "relative",

                width: {
                  xs: "250px",
                  sm: "330px",
                  md: "100%",
                  lg: "570px",
                },

                maxWidth: "570px",
                height: {
                  xs: "280px",
                  sm: "380px",
                  md: "470px",
                  lg: "500px",
                },

                display: "flex",
                alignItems: "flex-end",
              }}
            >
              <Image
                src="/contact-us/appMobile.svg"
                alt="MetaApply App"
                fill
                priority
                style={{
                  objectFit: "contain",
                  objectPosition: "bottom center",
                }}
              />
            </Box>
          </Box>

          {/* RIGHT CONTENT */}
          <Box
            sx={{
              width: "100%",

              maxWidth: {
                xs: "100%",
                lg: "620px",
              },

              order: {
                xs: 1,
                md: 2,
              },
              pl: {
                xs: 0,
                md: 1,
                lg: 2,
              },
              pb: "12px",

              textAlign: "left",
            }}
          >
            {/* HEADING */}
            <Box
              sx={{
                mb: {
                  xs: 2,
                  md: 3,
                },
              }}
            >
              <Typography
                sx={{
                  typography: {
                    xs: "heading08",
                    md: "heading07",
                  },

                  color: "#031621",

                  fontWeight: "700 !important",

                  lineHeight: {
                    xs: "100%",
                    md: "100% !important",
                  },

                  mb: "10px",
                }}
              >
                Download
              </Typography>

              <Typography
                sx={{
                  typography: {
                    xs: "heading10",
                    md: "heading09",
                  },

                  color: "#5E5E5E",

                  fontWeight: "700 !important",

                  lineHeight: {
                    xs: "110%",
                    md: "120%",
                  },
                }}
              >
                Our{" "}
                
                  MetaApply
                <Box
                  component="span"
                  sx={{
                    color: "#FF3185",
                  }}
                >
                  App
                </Box>
              </Typography>
            </Box>

            {/* DESCRIPTION */}
            <Typography
              sx={{
                typography: "body06",

                color: "#000",

                opacity: 0.9,

                maxWidth: "617px",

                lineHeight: {
                  xs: "170%",
                  md: "150%",
                },

                mb: {
                  xs: 3,
                  md: 4,
                },
              }}
            >
              Introducing MetaApply&apos;s app, your ultimate study abroad
              partner! Begin your academic journey with us, where you'll receive
              tailored program suggestions, assistance with international
              university selection, a simplified application process, and much
              more. Experience the power of MetaApply&apos;s AI-driven robust
              engine and enjoy the convenience of technology as you explore
              study abroad opportunities.
            </Typography>

            {/* QR + STORE SECTION */}
            <Stack
              spacing={{
                xs: 2.5,
                md: 2,
              }}
            >
              {/* PLAYSTORE */}
              <Box
                sx={{
                  display: "flex",

                  alignItems: "center",

                  gap: {
                    xs: 2,
                    md: 4,
                  },

                  flexWrap: {
                    xs: "wrap",
                    sm: "nowrap",
                  },
                }}
              >
                {/* QR */}
                <Box
                  sx={{
                    "& img": {
                      width: {
                        xs: "90px",
                        md: "100px",
                      },

                      height: {
                        xs: "90px",
                        md: "100px",
                      },

                      objectFit: "contain",
                      display: "block",
                    },
                  }}
                >
                  <Image
                    src="/contact-us/Playstoreapp.webp"
                    alt="Playstore QR"
                    width={100}
                    height={100}
                  />
                </Box>

                {/* BUTTON */}
                <Box
                  component="a"
                  href="https://play.google.com/store/apps/details?id=io.metaapply.mobile&pli=1"
                  target="_blank"
                  sx={{
                    display: "block",

                    "& img": {
                      width: {
                        xs: "200px",
                        sm: "220px",
                        md: "262px",
                      },

                      height: {
                        xs: "54px",
                        md: "68px",
                      },

                      objectFit: "contain",
                      display: "block",
                    },
                  }}
                >
                  <Image
                    src="/contact-us/G-Play.svg"
                    alt="Google Play"
                    width={262}
                    height={68}
                  />
                </Box>
              </Box>

              {/* APP STORE */}
              <Box
                sx={{
                  display: "flex",

                  alignItems: "center",

                  gap: {
                    xs: 2,
                    md: 4,
                  },

                  flexWrap: {
                    xs: "wrap",
                    sm: "nowrap",
                  },
                }}
              >
                {/* QR */}
                <Box
                  sx={{
                    "& img": {
                      width: {
                        xs: "90px",
                        md: "100px",
                      },

                      height: {
                        xs: "90px",
                        md: "100px",
                      },

                      objectFit: "contain",
                      display: "block",
                    },
                  }}
                >
                  <Image
                    src="/contact-us/AppStore-qr.webp"
                    alt="App Store QR"
                    width={100}
                    height={100}
                  />
                </Box>

                {/* BUTTON */}
                <Box
                  component="a"
                  target="_blank"
                  href="https://apps.apple.com/in/app/metaapply/id6470454722"
                  sx={{
                    display: "block",

                    "& img": {
                      width: {
                        xs: "200px",
                        sm: "220px",
                        md: "262px",
                      },

                      height: {
                        xs: "54px",
                        md: "68px",
                      },

                      objectFit: "contain",
                      display: "block",
                    },
                  }}
                >
                  <Image
                    src="/contact-us/App-Store.svg"
                    alt="App Store"
                    width={262}
                    height={68}
                  />
                </Box>
              </Box>
            </Stack>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
