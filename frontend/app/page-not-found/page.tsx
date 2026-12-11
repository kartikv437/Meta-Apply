import { Box } from "@mui/material";
import Image from "next/image";

export default function PageNotFound() {
  return (
    <Box sx={{ py: { xs: 6, md: 8 } }}>
      <Box
        sx={{
          position: "relative",
          width: { xs: "100%", lg: 1296 },
          height: { xs: 250, md: 400, lg: 551 },
          mx: "auto",
        }}
      >
        <Image
          src="/404-banner.webp"
          alt="page-not-found"
          fill
          priority
          style={{ objectFit: "contain" }}
        />
      </Box>
    </Box>
  );
}