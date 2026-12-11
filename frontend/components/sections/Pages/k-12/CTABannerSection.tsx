"use client";
import Section from "@/components/common/Section";
import SectionHeader from "@/components/common/SectionHeader";
import { Box, Typography, Button } from "@mui/material";
import Image from "next/image";

export default function CTABannerSection() {
  return (
    <Section
      spacing="lg"
      sx={{
        background: "url(/k12/k12-CTA-BG.webp)",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
        pb: "0 !important",
      }}
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: '1fr', sm: '1fr', md: '1fr', lg: 'repeat(2, 1fr)', xl: 'repeat(2, 1fr)' },
          gap: "32px",
        }}
      >
        {/* ── Left ── */}
        <Box sx={{ flex: "0 0 58%", textAlign: { xs: 'center', sm: 'center', md: 'center', lg: 'left', xl: 'left' } }}>
          <Box
            sx={{
              ml: { xs: 'auto', lg: 0 },
              mr: { xs: 'auto', lg: 0 },
              mb: '30px',
              width: 'fit-content',
            }}
          >
            <Image
              src="/k12/CC_Logo.svg"
              height={54}
              width={158}
              alt="career counselling"
            />
          </Box>

          <SectionHeader
            title="Your child's future deserves the right direction. Get clarity today!"
            color="common.white"
          />

          <Button variant="contained" size="large" onClick={() => {
            const el = document.getElementById("enquire-form");
            if (el) {
              const offset = 80; // navbar ki height ke barabar
              const top = el.getBoundingClientRect().top + window.scrollY - offset;
              window.scrollTo({ top, behavior: "smooth" });
            }
          }}>
            Talk to Our Counsellors Today
          </Button>
        </Box>

        {/* ── Right: Illustration ── */}
        <Box
          sx={{
            height: { xs: '220px', sm: '280px', md: '320px', lg: '382px', xl: '382px' },
            width: '100%',
            position: 'relative',
            display: 'block'
          }}
        >
          <Image fill src='/k12/k12-Illustration.webp' alt="Career Counselling" style={{ objectFit: 'contain' }} />
        </Box>
      </Box>
    </Section>
  );
}
