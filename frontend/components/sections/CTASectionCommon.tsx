"use client";

import Section from "@/components/common/Section";
import { Box, Button, Typography, useTheme } from "@mui/material";
import Image from "next/image";
import { FormSchema } from "../forms/DynamicLeadForm";
import { useFormPopup } from "@/context/FormPopupContext";

type Props = {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonUrl?: string;
  image: string;
  ImageWidth?: string;

  imageSx?: object;
  contentSx?: object;
  sectionSx?: object;
  componentSx?: object;
  buttonSx?: object;
  popupForm?: FormSchema;
};

const CARD_GRADIENT =
  "linear-gradient(263.14deg, #8547A1 2.19%, #000052 99.36%)";
const CARD_SHADOW = "20px 25px 75px 0px #00000040";
const CIRCLE_GRADIENT =
  "linear-gradient(104.81deg, #FFC058 10.22%, #FF5EA0 89.54%)";

export default function CTASectionCommon({
  title,
  description,
  buttonText,
  buttonUrl,
  image,
  ImageWidth,

  imageSx,
  contentSx,
  sectionSx,
  componentSx,
  buttonSx,
  popupForm,
}: Props) {
  const { openForm } = useFormPopup();
  const theme = useTheme();

  const mobile = theme.breakpoints.down("sm");
  const tablet = theme.breakpoints.between("sm", "md");
  const laptop = theme.breakpoints.between("md", "lg");
  const desktop = theme.breakpoints.up("lg");
  const tabletToLaptop = theme.breakpoints.between("sm", "lg");


  const desktopImageWidth = parseFloat(ImageWidth || "400") || 400;
  const imageRatio = desktopImageWidth / 435;
  const imgW = (height: number, min: number) =>
    Math.round(Math.max(min, height * imageRatio));

  const tabletImgW = `min(${imgW(320, 253)}px, 40cqw)`;
  const ratio = imageRatio.toFixed(4);

  const handleClick = () => {
    if (popupForm) {
      openForm(popupForm);
      return;
    }
    if (buttonUrl) {
      window.location.href = buttonUrl;
    }
  };

  return (
    <Section spacing="lg" sx={{ ...componentSx }}>
      <Box
        sx={{
          position: "relative",
          p: 0,

          [mobile]: {
            borderRadius: "0px 40px 40px 40px",
            background: CARD_GRADIENT,
            boxShadow: CARD_SHADOW,
            overflow: "hidden",
            textAlign: "center",
            mt: 0,
          },
          [tablet]: {
            borderRadius: "0 60px 0 60px",
            background: "transparent",
            boxShadow: "none",
            overflow: "visible",
            textAlign: "left",
            mt: 0,
            containerType: "inline-size",
          },
          [laptop]: {
            borderRadius: "0 60px 0 60px",
            background: "transparent",
            boxShadow: "none",
            overflow: "visible",
            textAlign: "left",
            mt: 0,
          },
          [desktop]: {
            borderRadius: "0 80px 0 80px",
            background: "transparent",
            boxShadow: "none",
            overflow: "visible",
            mt: 7.5,
          },
        }}
      >
        <Box
          sx={{
            position: "relative",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",

            [mobile]: {
              mt: 0,
              p: "2em 1em 0",
              minHeight: "auto",
              borderRadius: 0,
              background: "transparent",
              boxShadow: "none",
            },
            [tablet]: {
              mt: 5,
              px: 5,
              pt: 5,
              pb: 5,
              minHeight: 280,
              borderRadius: "0 60px 0 60px",
              background: CARD_GRADIENT,
              boxShadow: CARD_SHADOW,
            },
            [laptop]: {
              mt: 6,
              px: 6,
              pt: 6,
              pb: 6,
              minHeight: 360,
              borderRadius: "0 60px 0 60px",
              background: CARD_GRADIENT,
              boxShadow: CARD_SHADOW,
            },
            [desktop]: {
              mt: 7.5,
              px: 10,
              pt: 9,
              pb: 14.5,
              minHeight: 475,
              borderRadius: "0 80px 0 80px",
              background: CARD_GRADIENT,
              backgroundPosition: "bottom center",
              boxShadow: CARD_SHADOW,
              ...sectionSx,
            },
          }}
        >
          <Box
            sx={{
              position: "relative",
              zIndex: 5,

              [mobile]: {
                width: "100%",
                maxWidth: "100%",
                textAlign: "center",
                p: 0,
                pb: 3,
              },
              [tablet]: {
                width: "100%",
                maxWidth: "50%",
                textAlign: "left",
                p: 0,
              },
              [laptop]: {
                width: "100%",
                maxWidth: "52%",
                textAlign: "left",
                p: 0,
              },
              [desktop]: {
                maxWidth: "65%",
                textAlign: "left",
                p: 0,
                ...contentSx,
              },
            }}
          >
            <Typography
              variant="heading07"
              component="h2"
              sx={{
                color: "common.white",
                wordBreak: "break-word",
                fontWeight: { xs: 400, md: 600 },
                fontSize: { xs: 22, sm: 24, md: 30, lg: 36, xl: 40 },
                mb: {
                  xs: 2.5,
                  sm: description ? 2 : 3,
                  md: description ? 2.5 : 4,
                  lg: 2.5,
                },
                [tabletToLaptop]: {
                  lineHeight: 1.35,
                },
              }}
            >
              {title}
            </Typography>

            <Typography
              variant="body05"
              component="p"
              sx={{
                color: "common.white",
                wordBreak: "break-word",
                mb: { xs: description ? 3 : 0, lg: 5 },
                [tablet]: {
                  fontSize: 15,
                  lineHeight: 1.5,
                },
              }}
            >
              {description}
            </Typography>

            <Button
              variant="contained"
              size="large"
              onClick={handleClick}
              sx={{
                background: "#fff",
                color: "primary.main",
                fontWeight: { md: 600 },
                "&:hover": { background: "#fff" },

                [mobile]: {
                  maxWidth: "100%",
                  height: 56,
                  px: 3,
                  fontSize: 16,
                  lineHeight: 1.2,
                  whiteSpace: "normal",
                },
                [tablet]: {
                  width: "auto",
                  minWidth: 200,
                  maxWidth: "100%",
                  height: 52,
                  px: 4,
                  fontSize: 16,
                  lineHeight: 1.2,
                  whiteSpace: "nowrap",
                },
                [laptop]: {
                  width: "auto",
                  minWidth: 240,
                  maxWidth: "100%",
                  height: 60,
                  px: 4,
                  fontSize: 18,
                  lineHeight: 1.2,
                  whiteSpace: "nowrap",
                },
                [desktop]: {
                  ...buttonSx,
                },
              }}
            >
              {buttonText}
            </Button>
          </Box>

          <Box
            sx={{
              display: { xs: "none", sm: "block" },
              position: "absolute",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.2)",
              zIndex: 0,
              pointerEvents: "none",
              "&::before": {
                content: '""',
                position: "absolute",
                inset: 0,
                background: CIRCLE_GRADIENT,
                borderRadius: "50%",
                zIndex: -1,
              },

              [tablet]: {
                width: `calc(1.8 * ${tabletImgW})`,
                height: `calc(1.8 * ${tabletImgW} * 0.9273)`,
                aspectRatio: "auto",
                right: `calc(12px - 0.48 * ${tabletImgW})`,
                top: "auto",
                bottom: `calc(0.82 * min(320px, ${tabletImgW} / ${ratio}) - 1.669 * ${tabletImgW})`,
                "&::before": { margin: "6.9%" },
              },
              [laptop]: {
                width: "62%",
                height: "auto",
                aspectRatio: "839 / 778",
                right: "-14%",
                top: 70,
                "&::before": { margin: "6.9%" },
              },
              [desktop]: {
                width: 839,
                height: 778,
                right: -175,
                top: 86,
                "&::before": { margin: "58px" },
              },
            }}
          />
        </Box>

        <Box
          sx={{
            zIndex: 4,
            bottom: 0,

            [mobile]: {
              position: "relative",
              right: "auto",
              left: "auto",
              transform: "none",
              width: `min(${imgW(255, 220)}px, 100%)`,
              height: 255,
              ml: "auto",
              mr: 0,
            },
            [tablet]: {
              position: "absolute",
              right: 12,
              left: "auto",
              transform: "none",
              width: tabletImgW,
              height: 320,
              m: 0,
            },
            [laptop]: {
              position: "absolute",
              right: "1%",
              left: "auto",
              transform: "none",
              width: `min(${imgW(410, 324)}px, 42%)`,
              height: 410,
              m: 0,
            },
            [desktop]: {
              position: "absolute",
              right: 50,
              width: ImageWidth || 400,
              height: 535,
              m: 0,
              ...imageSx,
            },
          }}
        >
          <Box
            sx={{
              display: { xs: "block", sm: "none" },
              position: "absolute",
              width: "180%",
              aspectRatio: "839 / 778",
              left: "50%",
              transform: "translateX(-45.5%)",
              top: "30%",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.2)",
              zIndex: -1,
              pointerEvents: "none",
              "&::before": {
                content: '""',
                position: "absolute",
                inset: 0,
                margin: "6%",
                background: CIRCLE_GRADIENT,
                borderRadius: "50%",
              },
            }}
          />

          <Image
            src={image}
            alt="Graduate Student"
            fill
            sizes={`(max-width: 600px) 300px, (max-width: 1200px) 45vw, ${desktopImageWidth}px`}
            style={{
              objectFit: "contain",
              objectPosition: "bottom center",
            }}
            priority
          />
        </Box>
      </Box>
    </Section>
  );
}