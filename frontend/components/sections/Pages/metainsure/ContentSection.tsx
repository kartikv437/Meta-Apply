"use client";

import Section from "@/components/common/Section";
import SectionHeader from "@/components/common/SectionHeader";
import { Box, Typography } from "@mui/material";

export default function ContentSection() {
  return (
    <Section
      spacing="lg"
      sx={{
        px: { xs: 2, sm: 3, md: 0 },
      }}
    >
      <Box
        sx={{
          textAlign: "center",
          width: "100%",
          minWidth: 0,
        }}
      >
        <SectionHeader
          title="What is"
          highlight="International Insurance Policy?"
        />

        <Typography
          variant="body02"
          component="p"
          sx={{
            color: "text.secondary",
            lineHeight: "160%",
            width: "100%",
            minWidth: 0,
            overflowWrap: "break-word",
            wordBreak: "break-word",
            maxWidth: {
              xs: "100%",
              sm: "100%",
              md: "100%",
              lg: "unset",
            },
            mx: "auto",
          }}
        >
          When you're planning to study abroad, you never know what the journey
          may hold. To stay on the safer side and have everything in place, it
          is crucial for every study abroad aspirant to have international
          insurance.
          <br></br>
          This policy is a specially designed coverage plan that protects
          students studying abroad from unexpected medical emergencies, travel
          disruptions, or other health-related issues.
          <br></br>
          To ensure access to quality healthcare when needed, having health
          insurance is necessary. Additionally, in the case of unpredictable
          travel scenarios, it is wise to have travel insurance as well.
        </Typography>
      </Box>
    </Section>
  );
}
