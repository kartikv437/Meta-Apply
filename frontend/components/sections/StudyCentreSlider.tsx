"use client";

import CustomSlider from "@/components/common/CustomSlider";

import { studyCentres } from "./Pages/about-us/studyCentresData";
import StudyCentreCard from "./StudyCentreCard";
import SectionHeader from "../common/SectionHeader";

import { Box, Container } from "@mui/material";

type Props = {
  buttonText?: string;
  title?: string;
  highlight?: string;
  sectionBackground?: string;
  disablePadding?: boolean;
  buttonURl?: string;
};

export default function StudyCentreSlider({
  buttonText = "Book a Visit",
  title = "Walk-in to your nearest",
  highlight = "Study Abroad Centre",
  sectionBackground,
  disablePadding,
  buttonURl
}: Props) {
  return (
    <Box
      component="section"
      sx={{
        px: {
          xs: 0,
          sm: 0,
          md: 0,
        },

        py: disablePadding
          ? 0
          : {
            xs: 8,
            md: 10,
          },

        background: sectionBackground,
      }}
    >
      <Container
        sx={{
          position: "relative",
          zIndex: 2,
        }}
      >
        <SectionHeader
          title={title}
          highlight={highlight}
        />

        <CustomSlider
          data={studyCentres}
          slidesPerView={4}
          spaceBetween={0}
          showPagination={true}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },

            480: {
              slidesPerView: 1.5,
            },

            600: {
              slidesPerView: 2,
            },

            900: {
              slidesPerView: 3,
            },

            1200: {
              slidesPerView: 4,
            },
          }}
          renderItem={(item) => (
            <StudyCentreCard
              item={item}
              buttonText={buttonText}
              buttonURl={buttonURl}
            />
          )}
        />
      </Container>
    </Box>
  );
}