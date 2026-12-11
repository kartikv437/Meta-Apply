"use client";

import Image from "next/image";
import { Box, Typography } from "@mui/material";

const MISA_LETTERS = ["M", "I", "S", "A"] as const;

const LETTER_SX = {
  fontFamily: "var(--bs-font-family, 'Open Sans', sans-serif)",
  fontSize: { xl: "200px", lg: "160px", md: "130px", sm: "100px", xs: "72px" },
  background: "linear-gradient(190deg, transparent, #fff)",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
  opacity: 0.1,
  cursor: "default",
  transition: "opacity 0.3s ease, filter 0.3s ease",
  px: { xl: "3rem", lg: "2rem", md: "1.5rem", xs: "1rem" },
  height: { xl: "400px", lg: "320px", md: "260px", sm: "200px", xs: "160px" },
  display: "flex",
  alignItems: "center",
  userSelect: "none",
  flexShrink: 0,
  "&:hover": {
    opacity: 1,
    background: "linear-gradient(190deg, #fff, #fff)",
    backgroundClip: "text",
    WebkitTextFillColor: "transparent",
    filter: "drop-shadow(0 0 20px rgba(255,255,255,0.8))",
  },
} as const;

export default function MisaBanner() {
  return (
    /**
     * .BannerWrapp
     * CSS class: .mascot .BannerWrapp
     * ::before → element-1.svg (bottom-left decorative ring)
     * ::after  → element-2.svg (top-right decorative element)
     */
    <Box
      className="BannerWrapp"
      sx={{
        position: "relative",
        /**
         * .mascot .BannerWrapp:before
         * content: url(../images/MISA-Mascot/element-1.svg)
         * position: absolute; left: 0; bottom: -4px; z-index: 1
         */
        "&::before": {
          content: '""',
          backgroundImage: "url('/meet-misa/element-1.svg')",
          backgroundRepeat: "no-repeat",
          backgroundSize: "contain",
          position: "absolute",
          left: 0,
          bottom: "-4px",
          zIndex: 2,
          width: { xl: "267px", lg: "220px", md: "180px", xs: "120px" },
          height: { xl: "320px", lg: "260px", md: "200px", xs: "140px" },
          pointerEvents: "none",
        },
        /**
         * .mascot .BannerWrapp:after
         * content: url(../images/MISA-Mascot/element-2.svg)
         * position: absolute; right: 0; top: 10%; z-index: 1
         */
        "&::after": {
          content: '""',
          backgroundImage: "url('/meet-misa/element-2.svg')",
          backgroundRepeat: "no-repeat",
          backgroundSize: "contain",
          position: "absolute",
          right: 0,
          top: "10%",
          zIndex: 1,
          width: { xl: "200px", lg: "160px", md: "130px", xs: "80px" },
          height: { xl: "260px", lg: "210px", md: "170px", xs: "100px" },
          pointerEvents: "none",
        },
      }}
    >
      {/* ── .hero-section.newHome ── */}
      <Box
        component="section"
        className="hero-section newHome"
        sx={{
          /**
           * .newHome.hero-section
           * background: url(../images/constellation-bg.webp)
           * background-repeat: no-repeat; background-size: 100% 100%
           * position: relative
           */
          position: "relative",
          width: "100%",
          overflow: "hidden",
          backgroundImage: "url('/meet-misa/constellation-bg.webp')",
          backgroundRepeat: "no-repeat",
          backgroundSize: "100% 100%",
          backgroundColor: "#1a0a3b",
          /**
           * .mascot .newHome.hero-section
           * padding: 3em 0 2em
           */
          pt: { xl: "3em", xs: "3em" },
          pb: { xl: "2em", xs: "2em" },
          minHeight: { xl: "620px", lg: "560px", md: "480px", sm: "420px", xs: "380px" },
          /**
           * .mascot .newHome.hero-section:before
           * content: url(../images/MISA-Mascot/circle-element.svg)
           * position: absolute; left: 12%; top: 19%; z-index: 1; transform: scale(0.7)
           */
          "&::before": {
            content: '""',
            backgroundImage: "url('/meet-misa/circle-element.svg')",
            backgroundRepeat: "no-repeat",
            backgroundSize: "contain",
            position: "absolute",
            left: "12%",
            top: "19%",
            width: "60px",
            height: "60px",
            zIndex: 1,
            transform: "scale(0.7)",
            pointerEvents: "none",
            display: { xs: "none", md: "block" },
          },
          /**
           * .mascot .newHome.hero-section:after
           * content: url(../images/MISA-Mascot/circle-element.svg)
           * position: absolute; right: 1%; bottom: 18%; z-index: 1
           */
          "&::after": {
            content: '""',
            backgroundImage: "url('/meet-misa/circle-element.svg')",
            backgroundRepeat: "no-repeat",
            backgroundSize: "contain",
            position: "absolute",
            right: "1%",
            bottom: "18%",
            width: "60px",
            height: "60px",
            zIndex: 1,
            pointerEvents: "none",
            display: { xs: "none", md: "block" },
          },
        }}
      >
        {/* particles.js canvas — #particles-js */}
        <Box
          id="particles-js"
          sx={{
            position: "absolute",
            inset: 0,
            /**
             * .newHome #particles-js
             * z-index: 2 (within .mascot context)
             */
            zIndex: 2,
            pointerEvents: "none",
          }}
        />

        {/* Decorative pill — top-right, partially off-screen */}
        <Box
          aria-hidden
          sx={{
            position: "absolute",
            top: { xl: "6%", xs: "4%" },
            right: { xl: "-30px", xs: "-40px" },
            width: { xl: "80px", xs: "55px" },
            height: { xl: "160px", xs: "110px" },
            borderRadius: "50px",
            background: "linear-gradient(180deg, #C0C2FF 0%, #FF7FB3 100%)",
            opacity: 0.75,
            zIndex: 1,
            pointerEvents: "none",
            display: { xs: "none", sm: "block" },
          }}
        />

        {/* Small orb — right center */}
        <Box
          aria-hidden
          sx={{
            position: "absolute",
            bottom: { xl: "28%", xs: "20%" },
            right: { xl: "3%", xs: "2%" },
            width: { xl: "28px", xs: "18px" },
            height: { xl: "28px", xs: "18px" },
            borderRadius: "50%",
            background: "linear-gradient(135deg, #FF7FB3 0%, #5459FF 100%)",
            opacity: 0.9,
            zIndex: 1,
            pointerEvents: "none",
            display: { xs: "none", sm: "block" },
          }}
        />

        {/* Small dot — left center */}
        <Box
          aria-hidden
          sx={{
            position: "absolute",
            top: { xl: "28%", xs: "22%" },
            left: { xl: "10%", xs: "6%" },
            width: { xl: "18px", xs: "12px" },
            height: { xl: "18px", xs: "12px" },
            borderRadius: "50%",
            background: "#FF3185",
            opacity: 0.8,
            zIndex: 1,
            pointerEvents: "none",
            display: { xs: "none", sm: "block" },
          }}
        />

        {/* .container wrapping the banner content */}
        <Box
          className="container"
          sx={{
            position: "relative",
            zIndex: 3,
            width: "100%",
            maxWidth: "1320px",
            mx: "auto",
            px: { xs: "15px", md: "12px" },
          }}
        >
          {/* .bannerAreaHome */}
          <Box
            className="bannerAreaHome"
            sx={{
              /**
               * .newHome .bannerAreaHome
               * text-align: center
               */
              textAlign: "center",
            }}
          >
            {/* H1 title */}
            <Typography
              component="h1"
              className="large"
              sx={{
                /**
                 * .mascot .newHome .bannerAreaHome h1.large
                 * max-width: 94%; line-height: 78px
                 * At lg: max-width: 95%; line-height: 62px; font-size: 46px
                 */
                maxWidth: { xl: "94%", lg: "95%", xs: "100%" },
                mx: "auto",
                fontWeight: 700,
                color: "#fff",
                lineHeight: { xl: "78px", lg: "62px", md: "52px", xs: "42px" },
                fontSize: {
                  xl: "clamp(32px, 3.2vw, 56px)",
                  lg: "46px",
                  md: "38px",
                  sm: "32px",
                  xs: "26px",
                },
                fontFamily: "var(--bs-font-family, 'Open Sans', sans-serif)",
              }}
            >
              Meet MISA: Your AI-Powered Chatbot for Global Education
            </Typography>

            {/* .BannerMisaText — [M] [I] [robot-img] [S] [A] */}
            <Box
              className="BannerMisaText"
              sx={{
                /**
                 * .newHome .BannerMisaText
                 * position: absolute; left: 50%; top: 45%; transform: translate(-50%, -50%)
                 * width: 100%; display: flex; justify-content: center; z-index: 2
                 */
                position: "relative",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                width: "100%",
                mt: { xl: 0, xs: 0 },
              }}
            >
              {/* M, I */}
              {MISA_LETTERS.slice(0, 2).map((letter) => (
                <Box key={letter} component="span" sx={LETTER_SX}>
                  {letter}
                </Box>
              ))}

              {/* .BannerMisaImg — robot image */}
              <Box
                className="BannerMisaImg"
                sx={{
                  position: "relative",
                  flexShrink: 0,
                  width: {
                    xl: "280px",
                    lg: "240px",
                    md: "210px",
                    sm: "185px",
                    xs: "145px",
                  },
                  height: {
                    xl: "584px",
                    lg: "480px",
                    md: "400px",
                    sm: "310px",
                    xs: "230px",
                  },
                  /**
                   * .mascot .newHome .BannerMisaImg img
                   * padding-top: 2em; z-index: 3
                   */
                  pt: "2em",
                  zIndex: 3,
                  display: "flex",
                  alignItems: "flex-end",
                }}
              >
                <Image
                  src="/meet-misa/MISA_Static_R1.webp"
                  alt="MISA – AI-Powered Chatbot for Global Education"
                  fill
                  priority
                  sizes="(max-width: 600px) 145px, (max-width: 900px) 210px, 280px"
                  style={{ objectFit: "contain", objectPosition: "bottom" }}
                />
              </Box>

              {/* S, A */}
              {MISA_LETTERS.slice(2).map((letter) => (
                <Box key={letter} component="span" sx={LETTER_SX}>
                  {letter}
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        {/* Bottom purple glow */}
        <Box
          aria-hidden
          sx={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: { xl: "200px", xs: "120px" },
            background:
              "radial-gradient(ellipse 60% 80% at 50% 100%, rgba(120,60,200,0.75) 0%, transparent 100%)",
            zIndex: 1,
            pointerEvents: "none",
          }}
        />
      </Box>
    </Box>
  );
}