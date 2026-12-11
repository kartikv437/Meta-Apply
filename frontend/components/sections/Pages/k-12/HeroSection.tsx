"use client";

import Section from "@/components/common/Section";
import DynamicLeadForm from "@/components/forms/DynamicLeadForm";
import { K12Form } from "@/config/forms/k12.fields";
import { Box, Typography } from "@mui/material";

export default function HeroSection() {

  return (
    <Section id="enquire-form"
      spacing="lg"
      sx={{
        position: "relative",
        backgroundImage: "url('/k12/k12-banner.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        overflow: "hidden",

        px: {
          xs: 2,
          sm: 3,
          md: 4,
          lg: 0,
        },

        "&:before": {
          content: '""',
          position: "absolute",
          inset: 0,

          backgroundImage: "url('/k12/banner-ovrlay.svg')",
          backgroundRepeat: "no-repeat",
          backgroundSize: {
            xs: "cover",
            sm: "cover",
            md: "cover",
            lg: "auto",
          },

          backgroundPosition: {
            xs: "center",
            sm: "center",
            md: "center",
            lg: "left top",
          },
        },
      }}
    >
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          minWidth: 0,
        }}
      >
        <Box
          sx={{
            display: "grid",

            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr",
              md: "1fr",
              lg: "1fr 1fr",
            },

            gap: {
              xs: 4,
              sm: 5,
              md: 6,
              lg: 4,
            },

            alignItems: "center",

            width: "100%",
            minWidth: 0,
          }}
        >
          {/* LEFT */}
          <Box
            sx={{
              minWidth: 0,

              textAlign: {
                xs: "center",
                sm: "center",
                md: "center",
                lg: "left",
              },
            }}
          >
            <Typography
              variant="display02"
              component="h1"
              fontWeight={500}
              sx={{
                color: "common.white",
                mb: 3,

                wordBreak: "break-word",
                overflowWrap: "break-word",
              }}
            >
              Experience Premium
              <br />
              <Box component="span" sx={{ color: "#FFAD2B" }}>
                K-12 Education
              </Box>
            </Typography>

            <Typography
              variant="body03"
              component="p"
              sx={{
                color: "common.white",
                lineHeight: "normal",

                maxWidth: {
                  xs: "100%",
                  sm: "100%",
                  md: "85%",
                  lg: "74%",
                },

                mx: {
                  xs: "auto",
                  sm: "auto",
                  md: "auto",
                  lg: 0,
                },
              }}
            >
              MetaApply connects your child to premier K-12 schools that foster
              academic excellence and holistic development, ensuring they thrive
              in a global environment.
            </Typography>
          </Box>

          {/* RIGHT */}
          <Box
            sx={{
              display: "flex",

              justifyContent: {
                xs: "center",
                sm: "center",
                md: "center",
                lg: "flex-end",
              },

              width: "100%",
              minWidth: 0,
            }}
          >
            <Box
              sx={{
                width: {
                  xs: "100%",
                  sm: "100%",
                  md: "85%",
                  lg: "75%",
                },

                maxWidth: "100%",
                minWidth: 0,
              }}
            >
              <DynamicLeadForm
                schema={K12Form}
                Setwidth="100%"
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </Section>
  );
}
