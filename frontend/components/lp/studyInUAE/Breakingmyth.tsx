import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Button, Container } from "@mui/material";
import NorthEastIcon from "@mui/icons-material/NorthEast";

const FONT = "var(--font-poppins)";

export default function BreakingMyth() {
  return (
    <Box
      component="section"
      sx={{
        background:
          "radial-gradient(74.09% 204.68% at 77.06% 0%, rgba(255, 169, 196, 0.99) 0%, #ED2A79 34.11%, #DB226E 50%, #B71356 100%)",
        py: { xs: "48px", md: "6.3em" },
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Container>
        {/* Sparkle stars — top right decoration */}
        {/* {[
          { top: "20%", right: "18%", size: "32px" },
          { top: "12%", right: "12%", size: "20px" },
          { top: "35%", right: "14%", size: "14px" },
        ].map((s, i) => (
          <Box
            key={i}
            sx={{
              position: "absolute",
              top: s.top,
              right: s.right,
              color: "rgba(255,255,255,0.7)",
              fontSize: s.size,
              lineHeight: 1,
              pointerEvents: "none",
            }}
          >
            ✦
          </Box>
        ))} */}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr auto" },
            alignItems: "center",
            gap: { xs: 4, md: 8 },
            mx: "auto",
          }}
        >
          {/* Left text */}
          <Box>
            <Typography
              component="h2"
              variant="heading04"
              sx={{
                fontFamily: FONT,
                color: "#fff",
                fontWeight: 300,
                mb: 4.5,
                lineHeight: "62px",
              }}
            >
              Breaking the Myth!
            </Typography>
            <Typography
              variant="body03"
              component="p"
              sx={{
                color: "#fff",
                mb: 2,
                lineHeight: "normal",
              }}
            >
              The popular tourist location now becomes the top study abroad
              destination.
            </Typography>
            <Typography
              variant="body03"
              component="p"
              sx={{
                color: "#fff",
                mb: 2,
                lineHeight: "normal",
              }}
            >
              Connect today and hop on your study in UAE journey!
            </Typography>
          </Box>

          {/* CTA button */}
          <Box sx={{position: 'relative'}}>
            <Button
              component="a"
              href="#form-direct"
              variant="contained"
              size="large"
              endIcon={
                <Box
                  sx={{
                    width: 20,
                    height: 20,
                    borderRadius: "50%",
                    background: "#ff3185",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    ml: "4px",
                  }}
                >
                  <NorthEastIcon sx={{ fontSize: "12px", color: "#fff" }} />
                </Box>
              }
              sx={{
                background: "#fff",
                borderRadius: "10px",
                color: "#ff3185",
                p: "17px 2.5em",
                fontSize: "16px",
                fontWeight: 600,
                whiteSpace: "nowrap",
                "&:hover": { background: "#fff", boxShadow: "none" },
              }}
            >
              Start Your Application With Us
            </Button>

            <img src="/lp/counselling/white-star.svg" alt="star" style={{position: 'absolute', top: '-66px', right: '-50px;'}}/>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
