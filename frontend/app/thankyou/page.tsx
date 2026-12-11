import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Button, Container } from "@mui/material";
import Image from "next/image";
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { generateSEO, SITE_URL } from "@/lib/seo";
import LpHeader from "@/components/lp/LpNavbar";

export async function
generateMetadata() {

  return generateSEO({
    metaTitle:
      "Thankyou - MetaApply",

    metaDescription:
      "",

    canonicalURL:
      `${SITE_URL}/thankyou`,

    ogType: "article",

    ogTitle:
      "Thankyou - MetaApply",

    ogDescription:
      "",

    ogURL:
      `${SITE_URL}/thankyou`,
  });
}

export default function ThankYouPage() {
  return (
    <>
    {/* <LpHeader/> */}
    <Box
      component="section"
      sx={{
        minHeight: "calc(100vh - 115px)",
        background: "url(/lp/Thank_you_page_bg.webp)",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "bottom center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Container>
        {/* Content */}
        <Box sx={{ position: "relative", zIndex: 1 }}>
          {/* Heading */}
          <Typography
            component="h1"
            variant="heading04"
            sx={{
              color: "#fff",
              fontWeight: 700,
              mb: "20px",
            }}
          >
            Thank You
          </Typography>

          {/* Subtext */}
          <Typography
            component="p"
            sx={{
              color: "#fff",
              fontFamily: "var(--font-body)",
              fontSize: "30px",
              lineHeight: "normal",
              mb: 7.5,
            }}
          >
            Thank you for filling out your information! We have received your
            details and someone from our team will be in touch with you soon.
          </Typography>

          {/* WhatsApp button — only if url provided */}

          
            <Button
                component="a"
                href='https://wa.me/919560708184?text=Hello!'
                target="_blank"
                rel="noopener noreferrer"
                variant="contained"
                size="large"
                sx={{ p: "15px 20px" }}
            >
                <WhatsAppIcon sx={{ fontSize: "36px", mr: "8px" }} />
                Connect on WhatsApp
            </Button>
        </Box>
      </Container>
    </Box>
    </>
  );
}

