import { Box, Typography } from "@mui/material";
import Image from "next/image";

type Props = {
  title: string;
  highlight?: string;
  image: string;
  borderColor: string;
  shadowColor: string;
  innerBg: string;
  children: React.ReactNode;
  highlightPosition?: "start";
  topContent?: React.ReactNode;
  Imagewidth?: string;
};

export default function InfoSectionCard({
  title,
  highlight,
  image,
  borderColor,
  shadowColor,
  innerBg,
  children,
  highlightPosition,
  topContent,
  Imagewidth= "79px"
}: Props) {
  const isStart = highlightPosition === "start";
  return (
    <Box
      sx={{
        backgroundColor: "common.white",
        border: `1px solid ${borderColor}`,
        borderRadius: "20px",
        boxShadow: `0px 4px 20px 0px ${shadowColor}`,
        px: { xs: 2, sm: 3, lg: 4.5 },
        pt: 2,
        pb: { xs: 2.5, lg: 3.5 },
        minWidth: 0,
      }}
    >
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        gap={2}
      >
        <Typography
          variant="heading09"
          component="h3"
          sx={{ minWidth: 0, overflowWrap: "anywhere" }}
        >
          {highlight && isStart && (
            <Box component="span" sx={{ color: "primary.main" }}>
              {highlight}{" "}
            </Box>
          )}
          {title} {" "}
          {highlight && !isStart && (
            <Box component="span" sx={{ color: "primary.main" }}>
              {highlight}{" "}
            </Box>
          )}
        </Typography>

        <Box
          sx={{
            height: { xs: 76, sm: 90, lg: 100 },
            width: { xs: 68, sm: Imagewidth, lg: Imagewidth },
            position: "relative",
            flexShrink: 0,
          }}
        >
          <Image
            src={image}
            alt={title}
            fill
            style={{ objectFit: "contain" }}
          />
        </Box>
      </Box>

      {topContent && <Box>{topContent}</Box>}

      <Box
        sx={{
          background: innerBg,
          borderRadius: "16px",
          pt: { xs: 2.5, lg: 4 },
          pb: 2,
          pl: { xs: 2, sm: 3, lg: 3.75 },
          pr: { xs: 2, sm: 3, lg: 6.5 },
          minWidth: 0,
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
