"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import Section from "@/components/common/Section";
import CustomSlider from "@/components/common/CustomSlider";

const FONT = "var(--font-poppins)";

const universities = [
  {
    id: 1,
    logo: "/lp/counselling/GBS-dubai.svg",
    bullets: [
      "Transfer to 70+ countries after 2nd year",
      "Gap year accepted",
      "Pathway to global opportunities",
    ],
  },
  {
    id: 2,
    logo: "/lp/counselling/Marjon.svg",
    bullets: [
      "100% placement guarantee",
      "12 months internship opportunity",
      "Career-focused programs like AI",
    ],
  },
  {
    id: 3,
    logo: "/lp/counselling/northwood.svg",
    bullets: [
      "Scholarships available",
      "Transfer to USA in 3rd year",
      "Strong US academic foundation",
    ],
  },
  {
    id: 4,
    logo: "/lp/counselling/amity.svg",
    bullets: [
      "International campus and degree",
      "Dual accreditation",
      "Direct entry to the global job market",
    ],
  },
  {
    id: 5,
    logo: "/lp/counselling/uob-logo-new.svg",
    bullets: [
      "Scholarships available of up to 30%",
      "Dual accreditation",
      "Open doors to global job market",
    ],
  },
  {
    id: 6,
    logo: "/lp/counselling/Bildschirmfoto.svg",
    bullets: [
      "German degree",
      "Scholarships available of up to 35%",
      "Pathway to Germany",
    ],
  },
  {
    id: 7,
    logo: "/lp/counselling/curtin.svg",
    bullets: [
      "Scholarships available of up to 30%",
      "Dual accreditation",
      "Pathway to Australia",
    ],
  },
  {
    id: 8,
    logo: "/lp/counselling/heroit.svg",
    bullets: [
      "Scholarships available of up to 30%",
      "Located in UAE Knowledge Park",
      "Students eligible for UK work permit",
    ],
  },
  {
    id: 9,
    logo: "/lp/counselling/Education-pathways.svg",
    bullets: [
      "2 months scholarship with medical courses",
      "Progression available to various countries",
      "Scholarships available of up to 40%",
    ],
  },
  {
    id: 10,
    logo: "/lp/counselling/WDU.svg",
    bullets: [
      "Dual accreditation (Australia + UAE)",
      "Pathway to Australian job market",
      "Scholarships available of up to 30%",
    ],
  },
  {
    id: 11,
    logo: "/lp/counselling/DMU.svg",
    bullets: [
      "Scholarships available of up to 30%",
      "Globally recognised UG & PG degrees",
      "UK accreditation",
    ],
  },
  {
    id: 12,
    logo: "/lp/counselling/RIT.svg",
    bullets: [
      "94% employability rate",
      "100% internship opportunities",
      "Exchange courses available to New York, USA",
    ],
  },
  {
    id: 13,
    logo: "/lp/counselling/ajman.svg",
    bullets: [
      "Industry focused programmes",
      "Internship options in top UAE companies",
      "Scholarships available of up to 35%",
    ],
  },
  {
    id: 14,
    logo: "/lp/counselling/HTMI.svg",
    bullets: [
      "100% internship and job support",
      "Job options to Switzerland and across the world",
      "Diploma courses available of 1 year",
    ],
  },
];

function UniversityCard({ logo, bullets }: (typeof universities)[0]) {
  return (
    <Box
      sx={{
        border: "1.5px solid #e91e8c",
        borderRadius: "16px",
        overflow: "hidden",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Logo area */}
      <Box
        sx={{
          background: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "96px",
        }}
      >
        <img src={logo} alt="university" style={{width: 'auto'}} loading="lazy"/>
      </Box>

      {/* Bullets */}
      <Box
        sx={{
          p: "20px 20px 24px",
          background: "#FFECF4",
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        {bullets.map((b, i) => (
          <Box
            key={i}
            sx={{ display: "flex", alignItems: "flex-start", gap: "10px" }}
          >
            {/* Pink sparkle ✦ */}
            <Image src="/lp/counselling/VectorStar.png" width={18} height={20} style={{objectFit: 'contain'}} alt="vector"/>
            <Typography
              variant="body05"
              sx={{  lineHeight: 'normal' }}
            >
              {b}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default function PartneredUniversities() {
  return (
    <Section
      spacing="lg"
      sx={{
        background:
          "linear-gradient(130.93deg, rgba(255, 255, 255, 0.6) 22.53%, rgba(246, 245, 242, 0.6) 43.15%, rgba(255, 238, 230, 0.6) 66.16%, rgba(255, 232, 239, 0.6) 88.69%)",
      }}
    >
      <Typography
        variant="heading07"
        component="h2"
        mb={4.5}
        sx={{ lineHeight: "normal", fontFamily: FONT }}
      >
        Our Partnered{" "}
        <Box component="span" sx={{ color: "primary.main" }}>
          Universities
        </Box>
      </Typography>

      <Box>
        <CustomSlider
          data={universities}
          slidesPerView={4}
          spaceBetween={20}
          showArrows={true}
          showPagination={false}
          disablePadding
          loop={false}
          breakpoints={{
            0: { slidesPerView: 1.2, spaceBetween: 14 },
            480: { slidesPerView: 2, spaceBetween: 16 },
            768: { slidesPerView: 3, spaceBetween: 18 },
            1024: { slidesPerView: 4, spaceBetween: 20 },
          }}
          renderItem={(uni) => <UniversityCard {...uni} />}
        />
      </Box>
    </Section>
  );
}
