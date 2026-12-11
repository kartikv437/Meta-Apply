"use client";
import { FormSchema } from "@/components/forms/DynamicLeadForm";
import { useFormPopup } from "@/context/FormPopupContext";
import Section from "@/components/common/Section";
import { Box, Button, Typography } from "@mui/material";
import Image from "next/image";

type CTASectionProps = {
  popupForm?: FormSchema;
  title?: string;
  btnText?: string;
  titleWidth?: any;
  btnUrl?: string;
};

export default function CTASection({ popupForm, title, btnText, titleWidth, btnUrl }: CTASectionProps) {
  const { openForm } = useFormPopup();

  const handleClick = () => {
    if (!btnUrl && popupForm) {
      openForm(popupForm);
    }
  };

  return (
    <Section spacing="lg">
      <Box
        sx={{
          position: "relative",
          overflow: "visible",
        }}
      >
        <Box
          sx={{
            position: "relative",
            overflow: "hidden",
            borderRadius: {
              xs: "0 40px 0 40px",
              md: "0 80px 0 80px",
            },
            px: {
              xs: 3,
              sm: 4,
              md: 10,
            },
            pt: {
              xs: 5,
              md: 9,
            },
            pb: {
              xs: 32,
              sm: 15,
              md: 11.5,
            },
            display: "flex",
            alignItems: "center",
            backgroundImage: `
                    url("/blogs/CTA-Bg.webp"),
                    linear-gradient(263.14deg, #732A94 2.19%, #000052 99.36%)
                    `,
            backgroundRepeat: "no-repeat",
            backgroundSize: "auto",
            backgroundPosition: "bottom center",
            boxShadow: "20px 25px 75px 0px #00000040",
          }}
        >
          {/* Content */}
          <Box
            sx={{
              position: "relative",
              zIndex: 5,
              maxWidth: titleWidth || {
                xs: "100%",
                md: 470,
              },
              textAlign: {
                xs: "left",
                md: "left",
              },
              pb: {
                xs: 6,
                sm: 38,
                md: 0,
              },
            }}
          >
            <Typography
              variant="heading07"
              component="h2"
              sx={{
                color: "common.white",
                mb: {
                  xs: 4,
                  md: 7.5,
                },
              }}
            >
              {title || "Get started on your dream to study abroad"}
            </Typography>

            <Button
              variant="contained"
              size="large"
              href={btnUrl || undefined}
              onClick={handleClick}
              sx={{
                background: "#fff",
                color: "primary.main",
                fontWeight: 600,
                mx: {
                  xs: "auto",
                  md: 0,
                },
                "&:hover": {
                  background: "#fff",
                },
                fontSize: {xs: 16, sm: 18, md: 20},
                p: {xs: '20px 20px', sm: '20px 32px'}
              }}
            >
              {btnText || "Talk to Our Experts"}
            </Button>
          </Box>

          {/* Decorative Circle */}
          <Box
            sx={{
              display: {
                xs: "none",
                md: "block",
              },
              position: "absolute",
              width: 839,
              height: 778,
              borderRadius: "50%",
              right: -224,
              top: 86,
              background: "rgba(255,255,255,0.15)",
              zIndex: 0,
            }}
          />
        </Box>

        {/* Student Image */}
        <Box
          sx={{
            position: "absolute",
            bottom: 0,
            right: {
              xs: "50%",
              md: 50,
            },
            transform: {
              xs: "translateX(50%)",
              md: "none",
            },
            width: {
              xs: 220,
              sm: 280,
              md: 390,
            },
            height: {
              xs: 250,
              sm: 380,
              md: 470,
            },
            zIndex: 4,
            pointerEvents: "none",
          }}
        >
          <Image
            src="/blogs/BlogsCTA-girl.webp"
            alt="Graduate Student"
            fill
            priority
            style={{
              objectFit: "contain",
              objectPosition: "bottom center",
            }}
          />
        </Box>
      </Box>
    </Section>
  );
}