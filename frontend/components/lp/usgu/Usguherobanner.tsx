"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import { Button } from "@mui/material";
import Image from "next/image";

export default function USGUHeroBanner() {
  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        background:
          "linear-gradient(107deg, #06162f 25%, #98122f 100%) !important",
        minHeight: { xs: "auto", md: "520px" },
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        pt: { xs: "48px", md: "4em" },
      }}
    >
      {/* Background US flag image */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          display: { xs: "none", md: "block" },
        }}
      >
        <Image
          src="/lp/counselling/close-up-american-flag.webp"
          alt=""
          fill
          priority
          style={{ objectFit: "contain", objectPosition: "center right" }}
        />
      </Box>

      {/* Background US flag image - mobile */}
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: { xs: "300px", sm: "380px" },
          zIndex: 0,
          display: { xs: "block", md: "none" },
        }}
      >
        <Image
          src="/lp/counselling/flag.webp"
          alt=""
          fill
          priority
          style={{ objectFit: "fill", objectPosition: "center top" }}
        />
      </Box>

      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "center", md: "flex-start" },
        }}
      >
        <Box
          sx={{
            width: { xs: "100%", md: "61%" },
            display: "flex",
            flexDirection: "column",
            alignItems: { xs: "center", md: "flex-start" },
            textAlign: { xs: "center", md: "left" },
          }}
        >
          {/* Partner logos */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: "1em", sm: "1.5em", md: "2em" },
              justifyContent: { xs: "center", md: "flex-start" },
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                pr: { xs: "1em", sm: "1.5em", md: "2em" },
                borderRight: "1px solid #ffffff59",
              }}
            >
              <Image
                src="/lp/counselling/United-States-Global-University.svg"
                alt="USGU"
                width={224}
                height={90}
                style={{
                  objectFit: "contain",
                  width: "clamp(100px, 18vw, 224px)",
                  height: "auto",
                }}
              />
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
              }}
            >
              <Image
                src="/lp/counselling/bppe-logo-white.svg"
                alt="BPPE"
                width={114}
                height={90}
                style={{
                  objectFit: "contain",
                  width: "clamp(60px, 10vw, 114px)",
                  height: "auto",
                }}
              />
            </Box>
          </Box>

          {/* Headline */}
          <Typography
            component="h1"
            variant="display01"
            sx={{
              color: "#fff",
              lineHeight: 1.2,
              mb: { xs: 2, md: 3 },
              mt: { xs: 3, md: 4 },
              fontWeight: 400,
              fontSize: { xs: "26px", sm: "38px", md: "44px", lg: "70px", xl:"80px" },
            }}
          >
            Earn Your
            <br />
            U.S. Certification in Just{" "}
            <Box component="span" sx={{ fontWeight: 700 }}>
              4 Weeks!
            </Box>
          </Typography>

          {/* Tagline */}
          <Typography
            variant="body01"
            component="p"
            sx={{
              color: "#fff",
              mb: { xs: 3, sm: 4, md: 6 },
              fontWeight: 400,
              fontSize: { xs: "13px", sm: "15px", md: "18px", lg: "28px" },
              lineHeight: 1.5,
            }}
          >
            Practical Training | Career Focused | Job Ready
          </Typography>

          {/* CTA */}
          <Button
            component="a"
            href="#about-section"
            variant="contained"
            size="large"
            sx={{
              fontSize: { xs: "14px", sm: "15px", md: "16px" },
              boxShadow: "3.04px 28.92px 47.18px 0 rgb(0 0 0 / 50%)",
              p: { xs: "0.9em 2.5em", sm: "1.1em 3em", md: "1.3em 3.63em" },
              borderRadius: "16px",
              position: "relative",
              overflow: "hidden",
              "&: hover": {
                boxShadow: "3.04px 28.92px 47.18px 0 rgb(0 0 0 / 50%)",
              },
              "&:before": {
                content: '""',
                position: "absolute",
                top: 0,
                left: 0,
                height: "100%",
                width: "100%",
                background:
                  "radial-gradient(63.11% 63.11% at 31.97% 19.67%, rgba(255, 255, 255, .7) 0%, rgba(255, 255, 255, 0) 69.79%)",
              },
            }}
          >
            Enrol Now
          </Button>
        </Box>

        {/* Student image */}
        <Box
          sx={{
            position: "relative",
            width: { xs: "100%", sm: "80%", md: "340px", lg: "536px" },
            height: { xs: "420px", sm: "520px", md: "500px", lg: "714px" },
            mt: { xs: 3, sm: 4, md: 0 },
            flexShrink: 0,
            mx: { xs: "auto", md: 0 },
          }}
        >
          <Image
            src="/lp/counselling/banner-girl-USGU.webp"
            alt="Student"
            fill
            priority
            style={{ objectFit: "contain", objectPosition: "bottom center" }}
          />
        </Box>
      </Container>
    </Box>
  );
}