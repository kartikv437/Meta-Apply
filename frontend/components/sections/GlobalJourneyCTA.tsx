"use client";

import { FormSchema } from "@/components/forms/DynamicLeadForm";
import { useFormPopup } from "@/context/FormPopupContext";
import { Box, Typography, Button, Container } from "@mui/material";
import Image from "next/image";

type Props = {
  title?: string;
  features?: string[];
  buttonText?: string;
  buttonUrl?: string;
  imageUrl?: string;
  description?: string;
  popupForm?: FormSchema;
};

const defaultFeatures = [
  "Shortlist the right universities for your profile",
  "Build a personalised study abroad roadmap",
  "Unlock scholarships and financial aid options",
];

export default function GlobalJourneyCTA({
  title = "Ready to Start Your Global Journey?",
  features = defaultFeatures,
  buttonText = "Talk to Our Experts",
  imageUrl = "/about-us/global-journey-right.svg",
  description,
  popupForm
}: Props) {
  const cardStyles = {
    mx: {
      xs: 2,
      md: 4,
      lg: 5,
    },
    mb: {
      xs: 4,
      md: 6,
      lg: 8,
    },
    borderRadius: {
      xs: "24px",
      md: "30px",
      lg: "40px",
      xl: "50px",
    },
    overflow: "hidden",
    boxShadow: "20px 25px 75px 0px #ABABAB33",
  };

  const { openForm } = useFormPopup();

  return (
    <Box component="section" sx={cardStyles}>
      {/* DESKTOP LAYOUT (MD+) */}
      <Box
        sx={{
          display: { xs: "none", md: "block" },
          position: "relative",
          minHeight: { md: "460px", lg: "520px" },
        }}
      >
        {/* Background Split Layer */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            display: "grid",
            gridTemplateColumns: "58% 42%",
            zIndex: 0,
          }}
        >
          <Box
            sx={{
              background:
                "linear-gradient(262.64deg, #5D0031 -2.68%, #000052 31.59%)",
            }}
          />
          <Box sx={{ position: "relative" }}>
            <Image
              src={imageUrl}
              alt="Global Journey"
              fill
              priority
              style={{ objectFit: "cover", objectPosition: "center" }}
            />
          </Box>
        </Box>

        {/* Content Alignment Layer */}
        <Container sx={{ position: "relative", zIndex: 1, height: "100%" }}>
          <Box
            sx={{
              width: "58%",
              py: { md: 7, lg: 8, xl: 9 },
              pr: 4,
              color: "common.white",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              minHeight: { md: "460px", lg: "520px" },
            }}
          >
            <Typography
              variant="heading07"
              component="h2"
              fontWeight={600}
              mb={3}
              sx={{
                fontSize: { md: "2.25rem", lg: "2.5rem" },
                lineHeight: 1.2,
              }}
            >
              {title}
            </Typography>

            {description ? (
              <Typography
                variant="body03"
                component="p"
                sx={{ mb: 4, maxWidth: "580px", opacity: 0.9, lineHeight: 1.7 }}
              >
                {description}
              </Typography>
            ) : (
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                  mb: 5,
                }}
              >
                {features?.map((item) => (
                  <Box key={item} sx={{ display: "flex", gap: "12px" }}>
                    <Box sx={{ position: "relative", width: 20, height: 20, mt: "2px", flexShrink: 0 }}>
                      <Image src="/about-us/tick.svg" alt="tick" fill />
                    </Box>
                    <Typography variant="body03" component="p">{item}</Typography>
                  </Box>
                ))}
              </Box>
            )}

            <Box>
              <Button
                variant="contained"
                size="large"
                onClick={() => popupForm && openForm(popupForm)}
                sx={{ prRadius: "8px", fontWeight: 600 }}
              >
                {buttonText}
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* MOBILE LAYOUT (< MD) */}
      <Box sx={{ display: { xs: "block", md: "none" } }}>
        <Box
          sx={{
            background: "linear-gradient(262.64deg, #5D0031 -2.68%, #000052 31.59%)",
            color: "common.white",
            py: 6,
          }}
        >
          <Container>
            <Typography
              variant="heading07"
              component="h2"
              fontWeight={600}
              mb={3}
              sx={{ fontSize: { xs: "1.75rem", sm: "2rem" }, lineHeight: 1.2 }}
            >
              {title}
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: "12px", mb: 4 }}>
              {features?.map((item) => (
                <Box key={item} sx={{ display: "flex", gap: "12px" }}>
                  <Box sx={{ position: "relative", width: 20, height: 20, mt: "2px", flexShrink: 0 }}>
                    <Image src="/about-us/tick.svg" alt="tick" fill />
                  </Box>
                  <Typography variant="body03" component="p">{item}</Typography>
                </Box>
              ))}
            </Box>

            <Button
              variant="contained"
              size="large"
              onClick={() => popupForm && openForm(popupForm)}
              sx={{ px: 4, py: 1.5, borderRadius: "8px", textTransform: "none", fontWeight: 600 }}
            >
              {buttonText}
            </Button>
          </Container>
        </Box>

        <Box sx={{ position: "relative", height: "280px", width: "100%" }}>
          <Image
            src={imageUrl}
            alt="Global Journey"
            fill
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
        </Box>
      </Box>
    </Box>
  );
}