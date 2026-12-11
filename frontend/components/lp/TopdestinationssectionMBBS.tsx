"use client";

import { Box, Typography } from "@mui/material";
import CustomSlider from "@/components/common/CustomSlider"; // adjust path as needed
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";

/* ================= DATA ================= */

const destinations = [
  { id: 1, name: "Russia", flag: "/lp/mbbs/Russia-rec-flag.svg" },
  { id: 2, name: "Georgia", flag: "/lp/mbbs/Georgia-rec-flag.svg" },
  { id: 3, name: "UK", flag: "/lp/mbbs/UK-rec-flag.svg" },
  { id: 4, name: "Kyrgyzstan", flag: "/lp/mbbs/Kyrgyzstan-rec-flag.svg" },
  { id: 5, name: "Kazakhstan", flag: "/lp/mbbs/Kazakhstan-rec-flag.svg" },
  { id: 6, name: "Uzbekistan", flag: "/lp/mbbs/Uzbekistan-rec-flag.svg" },
  { id: 7, name: "Albania", flag: "/lp/mbbs/Albania-rec-flag.svg" },
  { id: 8, name: "Hungary", flag: "/lp/mbbs/Hungary-rec-flag.svg" },
];

/* ================= CARD ================= */

function DestinationCard({ name, flag }: { name: string; flag: string }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 1.2,
        background: "linear-gradient(199deg, #FFE2EC, #FFF7FA)",
        borderRadius: "12px",
        p: "1.5em 1.5em 0.5em 1.5em",
      }}
    >
      {/* Flag image */}
      <Box
        component="img"
        src={flag}
        alt={`${name} flag`}
        sx={{
          width: "100%",
          maxWidth: 84,
          height: 52,
          objectFit: "cover",
          display: "block",
        }}
      />

      {/* Country name */}
      <Typography variant="body05" component="p">
        {name}
      </Typography>
    </Box>
  );
}

/* ================= SECTION ================= */

export default function TopDestinationsSection() {
  return (
    <Section spacing="none" sx={{marginTop: '-10.5em', pt: '4em !important', zIndex: 2, position: 'relative'}}>
      <Box
        sx={{
          background:
            "linear-gradient(246.16deg, #0264A0 7.23%, #0074BB 38.12%, #3FB98C 95.51%)",
          borderRadius: "16px",
          p: "1em 4em 2em",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <SectionHeader
          title="Top MBBS Abroad Destinations"
          color="#fff"
          mb="2"
        />

        {/* Slider */}
        <CustomSlider
          data={destinations}
          slidesPerView={8}
          spaceBetween={20}
          showArrows={false}
          showPagination={false}
          disablePadding
          loop={false}
          breakpoints={{
            0: { slidesPerView: 2.5, spaceBetween: 12 },
            480: { slidesPerView: 3.5, spaceBetween: 14 },
            768: { slidesPerView: 5, spaceBetween: 16 },
            1200: { slidesPerView: 8, spaceBetween: 16 },
          }}
          renderItem={(item) => (
            <DestinationCard name={item.name} flag={item.flag} />
          )}
        />
      </Box>
    </Section>
  );
}
