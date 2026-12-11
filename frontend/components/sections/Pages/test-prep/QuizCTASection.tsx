"use client";

import { Box, Button, Container, Typography } from "@mui/material";
import Section from "@/components/common/Section";
import Image from "next/image";

export default function QuizCTASection() {
  return (
    <Section
      spacing="lg"
      container={false}
      sx={{
        py: {
          xs: 6,
          md: 8,
        },

        px: {
          xs: "16px",
          sm: "24px",
          md: "32px",
          xl: "40px",
        },
        mb: 0,
        overflow: "hidden",
      }}
    >
      {/* Main Card */}
      <Box
        sx={{
          width: "100%",
          // maxWidth: "1840px",
          mx: "auto",
          borderTopRightRadius: { xs: "40px", md: "80px" },
          borderBottomLeftRadius: { xs: "40px", md: "80px" },
          background:
            "linear-gradient(262.64deg, #5D0031 -2.68%, #000052 31.59%)",
          boxShadow: "20px 25px 75px 0px #ABABAB33",
          overflow: "hidden",
          position: "relative",
          pt: { xs: 5, md: 6 },
          // pb: { xs: 5, md: 6 },
          minHeight: { xs: "auto", md: "421px" },
        }}
      >
        <Container maxWidth={false}>
          <Box
            sx={{
              display: "flex",
              flexDirection: {
                xs: "column",
                md: "row",
              },
              justifyContent: "space-between",
              alignItems: {
                xs: "flex-start",
                md: "center",
              },
              gap: {
                xs: 5,
                md: 4,
                lg: 6,
              },
              position: "relative",
              zIndex: 2,
            }}
          >
            {/* Left Content */}
            <Box
              sx={{
                width: "100%",
                maxWidth: { xs: "100%", lg: "875px" },
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                textAlign: "left",
                alignItems: "flex-start",
              }}
            >
              {/* Text */}
              <Typography
                sx={{
                  fontFamily: "Plus Jakarta Sans",
                  fontWeight: 500,
                  fontSize: {
                    xs: "28px",
                    sm: "34px",
                    md: "30px",
                    lg: "40px",
                  },
                  lineHeight: {
                    xs: "40px",
                    sm: "48px",
                    md: "38px",
                    lg: "52px",
                  },
                  color: "#FFFFFF",
                  maxWidth: {
                    xs: "100%",
                    md: "875px",
                  },
                }}
              >
                Test your English Language Skills with this 5 minutes Quiz
              </Typography>

              {/* Button */}
              <Button
              href="/testprep-quiz"
                sx={{
                  mt: {
                    xs: 3,
                    md: 5,
                  },
                  width: { xs: "100%", sm: "236px" },
                  maxWidth: "236px",
                  height: "60px",
                  borderRadius: "12px",
                  px: "32px",
                  py: "12px",
                  textTransform: "none",
                  fontFamily: "Plus Jakarta Sans",
                  fontWeight: 600,
                  fontSize: {
                    xs: "18px",
                    md: "20px",
                  },
                  lineHeight: "100%",
                  color: "#FFFFFF",
                  background:
                    "linear-gradient(270.04deg, #FF3185 33.28%, #FF7BB0 99.98%)",
                  boxShadow: "none",

                  "&:hover": {
                    background:
                      "linear-gradient(270.04deg, #FF3185 33.28%, #FF7BB0 99.98%)",
                    boxShadow: "none",
                  },
                }}
              >
                Take the Test Now
              </Button>
            </Box>

            {/* Right Image */}
            <Box
              sx={{
                width: {
                  xs: "240px",
                  sm: "320px",
                  md: "371px",
                },
                height: {
                  xs: "220px",
                  sm: "320px",
                  md: "370px",
                },
                position: "relative",
                flexShrink: 0,
                display: "flex",
                justifyContent: "center",
                alignItems: "flex-end",
                alignSelf: {
                  xs: "center",
                  md: "flex-end",
                },
                mx: {
                  xs: "auto",
                  md: 0,
                },
              }}
            >
              <Image
                src="/test-prep/CTA.svg"
                alt="Quiz Illustration"
                fill
                priority
                style={{
                  objectFit: "contain",
                }}
              />
            </Box>
          </Box>
        </Container>
      </Box>
    </Section>
  );
}
