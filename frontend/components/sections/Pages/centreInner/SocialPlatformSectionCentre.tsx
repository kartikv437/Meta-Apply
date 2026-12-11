"use client";

import { Box, Typography } from "@mui/material";
import Section from "@/components/common/Section";
import Image from "next/image";
import Link from "next/link";

type Props = {
  facebookUrl?: string;
  instagramUrl?: string;
};

export default function SocialPlatformSectionCentre({
  facebookUrl,
  instagramUrl,
}: Props) {
  return (
    <Section
      spacing="lg"
      sx={{
        pt: "0 !important",
        px: { xs: 2, sm: 3, md: 0 }
      }}
    >
      <Box
        sx={{
          maxWidth: "1200px",

          mx: "auto",

          border: "1px solid #FF3185",

          borderRadius: {
            xs: "18px",
            md: "24px",
          },

          px: {
            xs: 2.5,
            sm: 3,
            md: 8,
          },

          py: {
            xs: 3,
            sm: 3.5,
            md: 7,
          },

          display: "flex",

          flexDirection: {
            xs: "column",
            sm: "column",
            md: "row",
          },

          alignItems: {
            xs: "center",
            md: "center",
          },

          justifyContent: "space-between",

          gap: {
            xs: 2.5,
            sm: 3,
            md: 2,
          },

          textAlign: {
            xs: "center",
            md: "left",
          },

          backgroundColor: "common.white",

          boxShadow: "0px 8px 40px #FFD2E4",

          overflow: "hidden",
        }}
      >
        {/* Left Content */}
        <Typography
          variant="heading08"
          component="h2"
          sx={{
            maxWidth: {
              xs: "100%",
              md: "unset",
            },

            lineHeight: {
              xs: 1.3,
              md: "normal",
            },
          }}
        >
          Explore more on our{" "}
          <Box
            component="span"
            sx={{
              color: "primary.main",

              display: {
                xs: "block",
                sm: "inline",
              },
            }}
          >
            Social Platform
          </Box>
        </Typography>

        {/* Social Icons */}
        <Box
          sx={{
            display: "flex",

            alignItems: "center",

            justifyContent: "center",

            gap: {
              xs: 2.5,
              sm: 3,
              md: 3.5,
            },

            flexWrap: "wrap",
          }}
        >
          {facebookUrl && (
            <Link
              href={facebookUrl}
              target="_blank"
            >
              <Box
                sx={{
                  height: {
                    xs: 42,
                    sm: 46,
                    md: 48,
                  },

                  width: {
                    xs: 42,
                    sm: 46,
                    md: 48,
                  },

                  position: "relative",

                  transition: "transform 0.2s ease",

                  "&:hover": {
                    transform: "scale(1.05)",
                  },
                }}
              >
                <Image
                  fill
                  src="/centres/facebook-img.svg"
                  alt="Facebook"
                  style={{
                    objectFit: "contain",
                  }}
                />
              </Box>
            </Link>
          )}

          {instagramUrl && (
            <Link
              href={instagramUrl}
              target="_blank"
            >
              <Box
                sx={{
                  height: {
                    xs: 42,
                    sm: 46,
                    md: 48,
                  },

                  width: {
                    xs: 42,
                    sm: 46,
                    md: 48,
                  },

                  position: "relative",

                  transition: "transform 0.2s ease",

                  "&:hover": {
                    transform: "scale(1.05)",
                  },
                }}
              >
                <Image
                  fill
                  src="/centres/insta-img.svg"
                  alt="Instagram"
                  style={{
                    objectFit: "contain",
                  }}
                />
              </Box>
            </Link>
          )}
        </Box>
      </Box>
    </Section>
  );
}