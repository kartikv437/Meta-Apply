"use client";

import { Box, Container, Typography } from "@mui/material";

export default function GeduCopyright() {
  return (
    <Box
      component="section"
      sx={{
        backgroundColor: "#2e318c",
        p: "1.4em 0",
        textAlign: 'center'
      }}
    >
      <Container maxWidth="xl">
        <Typography
          variant="body03"
          align="center"
          sx={{
            color: "#fff",
            fontSize: {
              xs: "14px",
              sm: "16px",
              md: "20px",
            },
            fontWeight: 400,
            lineHeight: 1.5,
          }}
        >
          © 2026 MetaApply. All Rights Reserved.
        </Typography>
      </Container>
    </Box>
  );
}