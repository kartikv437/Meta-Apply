import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Link from "next/link";

export interface LpCtaBannerProps {}

export default function USGUFooterCTA() {
  return (
    <Box
      component="section"
      sx={{
        background: "linear-gradient(180deg, #2E318C, #070A5F)",
        py: { xs: "56px", sm: "60px", md: "48px", lg: "3em", xl: "3em" },
        textAlign: "center",
      }}
    >
      <Container maxWidth="lg">
        {/* Heading */}
        <Typography
          component="h2"
          variant="heading07"
          sx={{
            color: "#fff",
            mb: { xs: "32px", sm: "32px", md: 4 },
            "& br": {
              display: { xs: "none", sm: "none", md: "none", lg: "inline" },
            },
          }}
        >
          Your American Education Starts Here-
          <br />
          with USGU & MetaApply IE!
        </Typography>

        {/* Contact */}
        <Typography
          component="h3"
          variant="heading09"
          sx={{
            color: "#fff",
            mb: { xs: "32px", sm: "32px", md: 4 },
            overflowWrap: "anywhere",
          }}
        >
          Contact Us :{" "}
          <Link
            href="tel:+917428697323"
            style={{ color: "#fff", textDecoration: "none" }}
          >
            +91 7428697323
          </Link>
        </Typography>

        {/* Email — label and address stacked on xs/sm */}
        <Box sx={{ mb: { xs: "40px", sm: "40px", md: 5 } }}>
          <Typography
            component="h3"
            variant="heading09"
            sx={{
              color: "#fff",
              overflowWrap: "anywhere",
              wordBreak: "break-all",
              // On xs/sm: stack label above address
              display: { xs: "flex", sm: "flex", md: "inline" },
              flexDirection: { xs: "column", sm: "column" },
              alignItems: { xs: "center", sm: "center" },
              gap: { xs: "6px", sm: "6px" },
            }}
          >
            <Box component="span">Email id :{" "}</Box>
            <Link
              href="mailto:usglobaluniversity@metaapply.io"
              style={{ color: "#fff", textDecoration: "underline" }}
            >
              usglobaluniversity@metaapply.io
            </Link>
          </Typography>
        </Box>

        {/* Button */}
        <Button
          component="a"
          href="#form-direct"
          variant="contained"
          size="large"
          sx={{
            fontSize: { xs: "14px", sm: "15px", md: "16px", lg: "16px" },
            boxShadow: "3.04px 28.92px 47.18px 0 rgb(0 0 0 / 50%)",

            p: {
              xs: "14px 20px",
              sm: "16px 24px",
              md: "1.3em 3.63em",
              lg: "1.3em 3.63em",
            },

            width: { xs: "100%", sm: "auto" },
            maxWidth: { xs: "300px", sm: "none" },

            borderRadius: "16px",
            position: "relative",
            overflow: "hidden",

            "&:hover": {
              boxShadow: "3.04px 28.92px 47.18px 0 rgb(0 0 0 / 50%)",
            },

            "&:before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              height: "100%",
              width: "100%",
              background:
                "radial-gradient(63.11% 63.11% at 31.97% 19.67%, rgba(255, 255, 255, .7) 0%, rgba(255, 255, 255, 0) 69.79%)",
            },
          }}
        >
          Register Now
        </Button>

        {/* Divider */}
        <Box
          sx={{
            mt: { xs: "44px", sm: "44px", md: 8 },
            mb: { xs: "20px", sm: "20px", md: 3 },
            height: "1px",
            background: "rgba(255,255,255,0.50)",
            mx: "auto",
            maxWidth: { xs: "100%", md: "80%" },
          }}
        />

        {/* Copyright */}
        <Typography
          variant="body03"
          component="p"
          sx={{ color: "#fff", fontWeight: 500 }}
        >
          © 2026 MetaApply. All Rights Reserved. T&C Apply
        </Typography>
      </Container>
    </Box>
  );
}