"use client";

import { Box, useMediaQuery, useTheme } from "@mui/material";
import CustomSlider from "@/components/common/CustomSlider";
import Image from "next/image";
import SectionHeader from "../common/SectionHeader";
import Section from "../common/Section";

/* ================= TYPES ================= */

type PartnerItem = {
  id: number;
  name: string;
  logo: string;
};

type Props = {
  title: string;
  highlightText: string;
  data: PartnerItem[];
};

/* ================= COMPONENT ================= */

export default function BankingPartnerSlider({
  title,
  highlightText,
  data,
}: Props) {

  
  return (
    <Section spacing="lg" sx={{backgroundColor: 'gray.50',px:{xs:2,sm:3,md:0}}}>
      <Box sx={{ position: "relative" }}>
        {/* HEADER */}
        <SectionHeader
          title={title}
          highlight={highlightText}
          
        />

        {/* SLIDER */}
        <CustomSlider
          loop={true}
          autoplay={true}
          data={data}
          slidesPerView={4}
          spaceBetween={16}
          breakpoints={{
            0: {
              slidesPerView: 1.2,
              spaceBetween: 12,
            },
            480: {
              slidesPerView: 1.5,
              spaceBetween: 12,
            },
            600: {
              slidesPerView: 2,
              spaceBetween: 16,
            },
            900: {
              slidesPerView: 3,
              spaceBetween: 16,
            },
            1200: {
              slidesPerView: 4,
              spaceBetween: 16,
            },
          }}
          renderItem={(item) => <PartnerCard item={item} />}
        />
      </Box>
    </Section>
  );
}

/* ================= CARD ================= */

const PartnerCard = ({ item }: { item: PartnerItem }) => {
  return (
   <Box
  sx={{
    height: {
      xs: 100,
      sm: 110,
      md: 120,
    },
    borderRadius: "16px",
    boxShadow: "0px 10px 32px 0px #E3E3E3CC",
    backgroundColor: "common.white",
    px: { xs: 2, md: 3 },
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  }}
>
      <Image
        src={item.logo}
        alt={item.name}
        width={300}
        height={112}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
        }}
      />
    </Box>
  );
};