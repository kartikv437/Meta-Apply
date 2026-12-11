import Section from "@/components/common/Section";
import { Box, Button, Typography } from "@mui/material";
import Image from "next/image";

export default function BaseBanner() {
  return (
    <Section
      sx={{
        backgroundImage: "url(/nextstep/Banner.webp)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        pb: "0 !important",
        overflow: "hidden",
        pt: {
          xs: 6,
          sm: 8,
          md: 8,
          lg: 8,
          xl: 8,
        },
        px: { xs: 2, sm: 3, md: 0 }
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: {
            xs: "column",
            sm: "column",
            md: "column",
            lg: "row",
          },
          justifyContent: "space-between",
          alignItems: {
            xs: "center",
            lg: "stretch",
          },
          gap: {
            xs: 4,
            sm: 4,
            md: 4,
            lg: 2,
            xl: 4,
          },
          textAlign: "left",
        }}
      >
        <Box
          flex={1}
          pt={{
            xs: 0,
            sm: 2,
            md: 3,
            lg: 2,
            xl: 4,
          }}
        >
          <Typography
            variant="display01"
            fontWeight={600}
            component="h1"
            sx={{
              background:
                "-webkit-linear-gradient(180deg, #EE0081, #BF0E2E)",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              lineHeight: "125%",
              whiteSpace: {
                xs: "normal",
                sm: "normal",
                md: "normal",
                lg: "nowrap",
              },
            }}
          >
            From Campus to Career
          </Typography>

          <Typography
            mt={3}
            mb={6}
            variant="heading06"
            component="h3"
            sx={{
              color: "secondary.main",
              lineHeight: "130%",
              maxWidth: {
                xs: "100%",
                lg: "90%",
              },
            }}
          >
            Empowering Students with Placement & Internship Support
          </Typography>

          <Button
            href="#form"
            variant="contained"
            size="large"
            sx={{
              width: "fit-content",
            }}
          >
            Enquire Now
          </Button>
        </Box>

        {/* RIGHT IMAGE */}
        <Box
          sx={{
            width: {
              xs: "100%",
              sm: "100%",
              md: "100%",
              lg: "auto",
            },
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-end",
          }}
        >
          <Box
            sx={{
              height: {
                xs: "260px",
                sm: "380px",
                md: "500px",
                lg: "420px",
                xl: "100%",
              },

              width: {
                lg: "450px",
                xl: "510px",
              },

              position: "relative",

              left: {
                xs: 0,
                sm: 0,
                md: 0,
                lg: 0,
                xl: "-21%",
              },
            }}
          >
            <Image
              src="/nextstep/Banner-girl.webp"
              alt="banner"
              width={100}
              height={100}
              style={{
                width: "auto",
                height: "100%",
                objectFit: "contain",
              }}
              priority
            />
          </Box>
        </Box>
      </Box>
    </Section>
  );
}