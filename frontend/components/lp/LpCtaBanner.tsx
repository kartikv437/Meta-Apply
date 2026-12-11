import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { ReactNode } from "react";

export interface LpCtaBannerProps {
  heading: string; // "Start Your Application Today with Us!"
  textColor?: string; // default #fff
  bgColor?: string; // default navy gradient
  buttonText?: string; // "Apply Now"
  buttonUrl?: string; // "#form-direct"
  buttonBgColor?: string; // default #E91E8C
  buttonTextColor?: string; // default #fff
  showCopyright?: boolean; // default true
  copyrightText?: string; // "© 2026 MetaApply. All Rights Reserved."
  showbutton?: boolean;
  headingFontFamily?: string;
  Subheading?: string;
  buttonIcon?: ReactNode;
  buttonIconPosition?: "start" | "end";
}

export default function LpCtaBanner({
  headingFontFamily="var(--font-heading)",
  heading,
  textColor = "#fff",
  buttonIcon,
  bgColor,
  Subheading,
  showbutton = true,
  buttonText,
  buttonUrl,
  buttonBgColor,
  buttonTextColor = "#fff",
  showCopyright = true,
  buttonIconPosition,
  copyrightText = "© 2026 MetaApply. All Rights Reserved.",
}: LpCtaBannerProps) {
  return (
    <Box
      component="section"
      sx={{
        background: bgColor ?? "linear-gradient(180deg, #2E318C, #070A5F)",
        py: { xs: "48px", md: "2.5em 0" },
        textAlign: "center",
      }}
    >
      <Container maxWidth="lg">
        {/* Heading */}
        <Typography
          component="h2"
          variant="heading07"
          sx={{
            color: textColor,
            fontFamily: headingFontFamily,
            maxWidth: '80%',
            margin: '0 auto'
          }}
        >
          {heading}
        </Typography>

        <Typography
          component="h2"
          variant="heading09"
          mt={2}
          sx={{
            fontWeight: 400,
            color: textColor,
            fontFamily: headingFontFamily
          }}
        >
          {Subheading}
        </Typography>

        {/* Button */}
        {showbutton && (
          <Button
            component="a"
            href={buttonUrl}
            variant="contained"
            size="large"
            startIcon={buttonIconPosition !== "end" ? buttonIcon : undefined}
            endIcon={buttonIconPosition === "end" ? buttonIcon : undefined}
            sx={{
              fontSize: "16px",
              fontWeight: 600,
              mt: { xs: "24px", md: 5.5 },
              color: buttonTextColor,
              p: "20px 42px",
              background: buttonBgColor
                ? buttonBgColor
                : "linear-gradient(270.04deg, #FF3185 33.28%, #FF8EBC 99.98%)",
              "&:hover": {
                background: buttonBgColor
                  ? buttonBgColor
                  : "linear-gradient(270.04deg, #DD1F6C 33.28%, #FF5FA0 99.98%)",
              },
              "& .MuiButton-endIcon": {
                marginLeft: "4px", // default is 8px
              },
            }}
          >
            {buttonText}
          </Button>
        )}

        {/* Divider + copyright */}
        {showCopyright && (
          <>
            <Box
              sx={{
                mt: { xs: "36px", md: 8 },
                mb: { xs: "16px", md: 3 },
                height: "1px",
                background: "rgba(255,255,255,0.50)",
                mx: "auto",
                maxWidth: "80%",
              }}
            />
            <Typography
              variant="body03"
              component="p"
              sx={{
                color: textColor === "#fff" ? "#fff" : textColor,
                fontWeight: 500,
              }}
            >
              {copyrightText}
            </Typography>
          </>
        )}
      </Container>
    </Box>
  );
}
