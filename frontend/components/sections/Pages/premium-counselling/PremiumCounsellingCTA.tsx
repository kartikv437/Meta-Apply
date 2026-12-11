"use client";

import Section from "@/components/common/Section";
import { Box, Button, Container, Typography } from "@mui/material";
import Image from "next/image";
import { FormSchema } from "@/components/forms/DynamicLeadForm";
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

export default function PremiumCounsellingCTA({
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
  popupForm
}: Props) {

  const { openForm } = useFormPopup();

  return (
    <Section spacing="lg" sx={{ ...componentSx, pt: '0 !important' }}>
      <Box
        sx={{
          position: "relative",
          overflow: "visible",
          borderRadius: {xs: '0px 40px 40px 40px', sm: "0 80px 0 80px"},
          background:
              "linear-gradient(72deg, #320B44, #8547A1)",
          p: {xs: '0',sm: '3.5em 2.5em 4em', lg: '4em 0 5em 5em', xl: '4.5em 0 6em 6em'},
          boxShadow: "20px 25px 75px 0px #00000040",
          mt: {xs: 0, lg: 7.5},
          backgroundPosition: "bottom center",
          textAlign: {xs: 'center', sm: 'left'}
        }}
      >
        <Box
          sx={{
            
            // position: "relative",
            overflow: "hidden",
            // borderRadius: "0 80px 0 80px",
            // px: { xs: 4, md: 10 },
            // pt: { xs: 5, md: 9 },
            // pb: { xs: 5, md: 14.5 },
            
            display: "flex",
            alignItems: "center",
            
            p: {xs: '2em 1em 0', sm: 0},
            
            // minHeight: '475px',
             ...sectionSx,
          }}
        >
          {/* Left Content */}
          <Box
            sx={{
              position: "relative",
              zIndex: 5,
              maxWidth: { xs: "100%", sm: "70%", md: '75%', lg: '65%' },
               ...contentSx,
            }}
          >
            <Typography
              variant="heading05"
              component="h2"
              fontWeight={500}
              sx={{ color: "common.white", mr: {xs: 0, lg: 2} , lineHeight:{xs: "38px", md: "44px", lg: "normal"}}}
              mb={2.5}
              fontSize={{xs: 22, sm: 26, md: 34, lg: 46, xl: 48}}
              
            >
              {title}
            </Typography>

            {/* <Typography
              variant="body05"
              component="p"
              sx={{ color: "common.white" }}
              mb={5}
            >
              {description}
            </Typography> */}

            <Button
              variant="contained"
              size="medium"
              onClick={() => {
                if (popupForm) {
                  openForm(popupForm);
                  return;
                }

                if (buttonUrl) {
                  window.location.href = buttonUrl;
                }
              }}
              sx={{
                background: "#fff",
                color: "primary.main",
                fontWeight: 600,
                p: '16.5px 1.3em',
                "&:hover": {
                  background: "#fff",
                },
                ...buttonSx
              }}
            >
              {buttonText}
            </Button>
          </Box>

          {/* Decorative Circle */}
          {/* <Box
            sx={{
              position: "absolute",
              width: {xs: 778, lg: 694.49, xl: 839},
              height: {xs: 778, lg: 644, xl: 778},
              borderRadius: "50%",
              right: -175,
              top: 200,
              background: "rgba(255,255,255,0.2)",
              zIndex: 0,
              "&::before": {
                content: '""',
                margin: '48px',
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(104.81deg, #FFDE77 10.22%, #E4A800 89.54%)",
                borderRadius: "50%",
                zIndex: -1,
              },
            }}
          /> */}
        </Box>
        {/* Student Image */}
        <Box
          sx={{
            position: {xs: "relative", sm: "absolute"},
            right: -1,
            bottom: 0,
            width: {xs: 297, sm: 314, md: 358, lg: 502, xl: 664},
            height: { xs: 255, sm: 271, md: 308, lg: 432, xl: 572 },
            zIndex: 4,
            ...imageSx,
            marginLeft: 'auto'
          }}
        >
          <Image
            src={image}
            alt="Graduate Student"
            fill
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
