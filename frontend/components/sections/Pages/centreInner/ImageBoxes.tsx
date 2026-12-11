"use client";

import { Box, Typography } from "@mui/material";
import { ResponsiveStyleValue } from "@mui/system";
import Image from "next/image";

/* ================= DATA ================= */
type CardItem = {
  image: string;
  cardTitle: string;
  cardDescription: string;
};

type Props = {
  cards: CardItem[];
  gridTemplateColumns?: ResponsiveStyleValue<string | number>;
};

/* ================= COMPONENT ================= */

export default function ImageBoxes({
  cards,
  gridTemplateColumns = {
    xs: "1fr",
    sm: "repeat(2, 1fr)",
    lg: "repeat(3, 1fr)",
  },
}: Props) {
  return (
    <Box
      display="grid"
      gridTemplateColumns={gridTemplateColumns}
      columnGap={{ xs: 2, md: 3, lg: 3.5, xl: 4 }}
      rowGap={{ xs: 6, sm: 7, md: 8, lg: 3.5, xl: 10 }}
      mt={{ xs: 7, sm: 8, md: 9, lg: 11.5 }}
    >
      {cards.map((Card, index) => (
        <Box
          key={index}
          sx={{
            borderRadius: "16px",
            backgroundColor: "common.white",
            boxShadow: "0px 13px 19px 0px rgb(0 0 0 / 7%)",
            px: { xs: 2, sm: 2.5, md: 3 },
            pt: { xs: 1.5, sm: 2, md: 3, xl: 2 },
            pb: { xs: 2.5, sm: 3 },
            textAlign: "center",
            height: "100%",
          }}
        >
          <Box
            sx={{
              position: "relative",
              width: { xs: 72, sm: 84, md: 100 },
              height: { xs: 72, sm: 84, md: 100 },
              m: {
                xs: "-34px auto 0",
                sm: "-38px auto 0",
                md: "-42px auto 0",
              },
            }}
          >
            <Image
              src={Card.image}
              fill
              style={{ objectFit: "contain" }}
              alt={Card.cardTitle}
            />
          </Box>

          <Typography
            variant="heading11"
            component="h5"
            mb={{ xs: 1.5, sm: 2, md: 3 }}
            mt={{ xs: 4, sm: 5, md: 7 }}
            sx={{
              lineHeight: "120%",
            }}
          >
            {Card.cardTitle}
          </Typography>

          <Typography
            variant="body05"
            component="p"
            sx={{
              color: "text.secondary",
              fontSize: {
                xs: "14px",
                sm: "15px",
                md: "16px",
              },
              lineHeight: {
                xs: "150%",
                sm: "160%",
              },
            }}
          >
            {Card.cardDescription}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}