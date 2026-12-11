"use client";

import { Box, Button, Container, Typography } from "@mui/material";
import Image from "next/image";
import { useFormPopup } from "@/context/FormPopupContext";
import { countryGuideFields } from "@/config/forms/countryGuide.form";
import SystemUpdateAltIcon from "@mui/icons-material/SystemUpdateAlt";
import { useEffect, useState } from "react";

type Props = {
  countryGuideLink: string;
  destinationId: number;
  countrySlug: string;
  // Height of the hero banner — strip appears after scrolling past it
  // Defaults to 600px if not passed
  heroBannerHeight?: number;
};

export default function DestinationGuideStrip({
  countryGuideLink,
  destinationId,
  countrySlug,
  heroBannerHeight = 100,
}: Props) {
  const { openForm } = useFormPopup();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > heroBannerHeight);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // check on mount in case already scrolled

    return () => window.removeEventListener("scroll", handleScroll);
  }, [heroBannerHeight]);

  const handleDownload = () => {
    openForm({
      ...countryGuideFields,
      formId: `country-guide-${destinationId}`,
      pdfUrl: `${process.env.NEXT_PUBLIC_STRAPI_URL}${countryGuideLink}`,
      extraPayload: {
        mx_Program_Products: "Study Abroad",
        mx_Marketing_Pages: "study-abroad-destination",
        mx_Marketing_Sub_Pages: `study-in-${countrySlug}-brochure`,
      },
    });
  };

  return (
    <Box
      sx={{
        position: "sticky",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 5,
        background: "#030036",
        py: "10px",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20%)",
        transition: "opacity 0.35s ease, transform 0.35s ease",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <Container>
        <Box
          sx={{
            mx: "auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: { xs: 2, md: 4 },
            flexDirection: { xs: "column", sm: "row" },
          }}
        >
          {/* Left — icon + text */}
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 0, mt: "5px" }}
          >
            <Box sx={{ display: { xs: "none", sm: "block" } }}>
            <Image
              src="/study-abroad/Travel.gif"
              width={100}
              height={100}
              alt=""
              style={{ flexShrink: 0}}
            />
            </Box>
            <Box>
              <Typography
                component="h5"
                fontWeight={700}
                fontFamily="var(--font-heading)"
                color="common.white"
                sx={{ m: {xs: '5px 0 0 0' ,sm: "5px 0 8px 0"} }}
                fontSize={{ xs: "20px", sm: "18px", md: "24px", lg: "28px" }}
                lineHeight={{ xs: "20px", sm: "22px", md: "24px", lg: "32px" }}
              >
                Download Destination Guide
              </Typography>
              <Typography
                variant="body05"
                component="p"
                mb={2}
                color="#fff"
                fontSize={{ xs: "20px", sm: "14px", md: "14px", lg: "16px" }}
                lineHeight={{ xs: "20px", sm: "20px", md: "20px", lg: "24px" }}
                sx={{display: {xs: 'none', sm: 'block'}}}
              >
                Get destination-wise insights, requirements, and university
                options.
              </Typography>
            </Box>
          </Box>

          {/* Right — CTA */}
          <Button
            variant="contained"
            onClick={handleDownload}
            size="large"
            sx={{
              p: {xs: '11px 15px', sm: "14px 30px"},
              width: {xs: '100%', sm: 'max-content'},
              fontSize: { xs: "14px", sm: "14px", md: "18px" },
              lineHeight: { xs: "14px", sm: "28px" },
              whiteSpace: "nowrap",
              "& .MuiButton-startIcon svg": {
                fontSize: { xs: "18px", md: "22px" },
              },
              mb: {xs: 2 ,sm: "0"}
            }}
            startIcon={<SystemUpdateAltIcon />}
          >
            Download Now
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
