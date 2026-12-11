"use client"

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import Section from "@/components/common/Section";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import CustomSlider from "@/components/common/CustomSlider";
import SectionHeader from "@/components/common/SectionHeader";

const programs = [
  {
    id: 1,
    image: "/lp/counselling/Social-media.webp",
    title: "Social Media Marketing with Artificial Intelligence",
    bullets: [
      "Hands-on training in modern digital tools.",
      "AI-driven campaign analytics.",
      "Content creation & strategy for real-world impact.",
    ],
  },
  {
    id: 2,
    image: "/lp/counselling/AR.webp",
    title: "Prompt Engineering with Artificial Intelligence",
    bullets: [
      "Explore AI powered innovations & AR applications.",
      "Learn prompt engineering for generative AI tools.",
      "Practical projects combining AI, AR, and business.",
    ],
  },
  {
    id: 3,
    image: "/lp/counselling/Accounting-Programs.webp",
    title: "Business & Accounting",
    bullets: [
      "Foundations of accounting and financial management.",
      "Cost accounting and budgeting.",
      "Preparation of financial strategies.",
    ],
  },
];

function ProgramCard({ image, title, bullets }: (typeof programs)[0]) {
  return (
    <Box
      sx={{
        background: "#fff",
        borderRadius: "20px",
        p: { xs: "1.2em", sm: "1.5em", lg: "1.8em" },
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      {/* Image */}
      <Box
        sx={{
          position: "relative",
          height: { xs: "200px", sm: "230px", lg: "260px" },
          flexShrink: 0,
        }}
      >
        <Image
          src={image}
          alt={title}
          fill
          style={{ objectFit: "cover", borderRadius: "16px" }}
          loading="lazy"
        />
      </Box>

      {/* Content */}
      <Box sx={{ pt: { xs: "16px", lg: "24px" }, flexGrow: 1 }}>
        <Typography
          component="h3"
          variant="heading11"
          sx={{
            color: "#042A72",
            mb: { xs: "16px", lg: "25px" },
            lineHeight: 1.35,
          }}
        >
          {title}
        </Typography>

        <Box sx={{ display: "flex", flexDirection: "column", gap: "8px", pb: "4px" }}>
          {bullets.map((b, i) => (
            <Box
              key={i}
              sx={{ display: "flex", alignItems: "flex-start", gap: "8px" }}
            >
              <CheckBoxIcon
                sx={{
                  color: "#00a522",
                  fontSize: { xs: "22px", lg: "26px" },
                  flexShrink: 0,
                }}
              />
              <Typography variant="body05" sx={{ lineHeight: "20px" }}>
                {b}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default function OfferedPrograms() {
  return (
    <Section
    id="offered-programs"
      sx={{
        background: "linear-gradient(107deg, #06162F 13%, #C8102F 100%)",
        py: { xs: "2.5em", sm: "3em", lg: "4em" },
        px: { xs: 2, sm: 3, md: 3, lg: 0 },
      }}
    >
      <SectionHeader title="Offered Programs" color="#fff" />

      <Box>
        <CustomSlider
          data={programs}
          slidesPerView={3}
          spaceBetween={30}
          showArrows={false}
          showPagination={false}
          disablePadding
          autoplay={true}
          loop={true}
          breakpoints={{
            0:    { slidesPerView: 1,   spaceBetween: 16 },
            480:  { slidesPerView: 1.5, spaceBetween: 16 },
            768:  { slidesPerView: 2,   spaceBetween: 18 },
            1024: { slidesPerView: 3,   spaceBetween: 30 },
          }}
          renderItem={(prog) => <ProgramCard {...prog} />}
        />
      </Box>
    </Section>
  );
}