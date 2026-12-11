"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Image from "next/image";
import DynamicLeadForm from "@/components/forms/DynamicLeadForm";

const FONT = "var(--font-lato)";
const FONTBODY = "var(--font-DM_Sans)";

const stats = [
  { value: "Top 8%", label: "Globally" },
  { value: "Russell", label: "Group Member" },
  { value: "Gold", label: "TEF 2023 Award" },
];

const chips = [
  { icon: "/lp/counselling/Bachelors.svg", label: "Bachelor's & Master's", height: 14, width: 19 },
  { icon: "/lp/counselling/University.svg", label: "Thessaloniki, Greece", height: 16, width: 18 },
  { icon: "/lp/counselling/Degree.svg", label: "York UK Degree", height: 16, width: 17 },
];

export default function YorkHeroBanner({ formSchema }: { formSchema: any }) {
  return (
    <Box
      component="section"
      sx={{
        background: "url(/lp/counselling/heroBg.webp)",
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        position: "relative",
        overflow: "hidden",
        py: { xs: "40px", md: "5em" },
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: { xs: 5, md: '3rem' },
            alignItems: "center",
          }}
        >
          {/* ── Left copy ── */}
          <Box sx={{ textAlign: { xs: "center", md: "left" } }}>

            {/* Tag pill */}
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                border: "1px solid rgb(232 93 38 / 40%)",
                background: 'rgb(232 93 38 / 15%)',
                borderRadius: "30px",
                p: '2px 14px',
                mb: 2,
              }}
            >
              <Typography
                sx={{
                  fontFamily: FONTBODY,
                  fontSize: "12px",
                  fontWeight: 700,
                  color: '#FF7A45',
                  letterSpacing: "1px",
                  lineHeight: '24px'
                }}
              >
                FOR INDIAN STUDENTS · EU DEGREE · AFFORDABLE FEES
              </Typography>
            </Box>

            {/* Headline
                lg: original lineHeight '66px', no fontSize override (uses variant)
                xs/sm/md: smaller fontSize + lineHeight so text doesn't overflow
            */}
            <Typography
              component="h1"
              variant="heading04"
              sx={{
                fontFamily: FONT,
                color: "#fff",
                fontWeight: 700,
                lineHeight: '66px',
                mb: "4px",
              }}
            >
              Study at the University of York Europe Campus
              <Box component='span' sx={{ color: '#F5C842', display: 'block' }}>in the Heart of Greece</Box>
            </Typography>

            {/* Subtext */}
            <Typography
              variant="body05"
              component='p'
              sx={{
                fontFamily: FONTBODY,
                color: "#fff",
                lineHeight: '24px',
                margin: { xs: "10px 0 20px", lg: "14px 0 36px" },
              }}
            >
              Earn a globally recognised University of York UK degree at the Europe
              Campus in Thessaloniki, Greece at a fraction of UK cost.
            </Typography>

            {/* Stats label */}
            <Typography
              variant="body05"
              component='p'
              sx={{
                fontFamily: FONTBODY,
                color: "#fff",
                lineHeight: '24px',
                fontWeight: 700,
                mb: 2
              }}
            >
              The University of York among the best universities in the world
            </Typography>

            {/* Stats row
                - flexWrap: nowrap always → keeps all 3 stats + dividers in ONE line
                - xs/sm/md: tighter pr/pl so they fit on small screens
                - lg: original pr/pl "36px"
            */}
            <Box
              sx={{
                display: "flex",
                flexWrap: "nowrap",
                justifyContent: { xs: "center", md: "flex-start" },
                alignItems: "stretch",
                gap: 0,
                mb: { xs: 3, lg: 5 },
              }}
            >
              {stats.map((s, i) => (
                <Box
                  key={i}
                  sx={{
                    pr: { xs: "12px", sm: "20px", lg: "36px" },
                    pl: i === 0 ? 0 : { xs: "12px", sm: "20px", lg: "36px" },
                    borderLeft: i > 0 ? "1px solid rgb(255 255 255 / 50%)" : "none",
                  }}
                >
                  <Typography
                    variant="heading09"
                    component='h3'
                    sx={{
                      fontFamily: FONT,
                      fontWeight: 700,
                      color: "#F5C842",
                      lineHeight: '32px',
                      mb: '4px'
                    }}
                  >
                    {s.value}
                  </Typography>
                  <Typography
                    variant="body07"
                    component='p'
                    sx={{
                      fontFamily: FONTBODY,
                      color: "#fff",
                      lineHeight: 'normal',
                      letterSpacing: '0.48px',
                      fontWeight: 500,
                      mb: 2
                    }}
                  >
                    {s.label}
                  </Typography>
                </Box>
              ))}
            </Box>

            {/* Feature chips */}
            <Box
              sx={{
                display: "flex",
                flexWrap: { xs: "wrap", sm: "nowrap" },
                justifyContent: { xs: "center", md: "flex-start" },
                alignItems: "center",
                gap: { xs: "4px", sm: "8px", lg: "12px" },
              }}
            >
              {chips.map((c, i) => (
                <Box
                  key={i}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: { xs: "3px", lg: "4px" },
                    background: "rgb(255 255 255 / 7%)",
                    border: "1px solid rgb(255 255 255 / 15%)",
                    borderRadius: "100px",
                    px: { xs: "8px", sm: "12px", lg: "16px" },
                    py: "4px",
                    flexShrink: 1,
                    minWidth: 0,
                    mb: { xs: 1, lg: 3 },
                  }}
                >
                  <Image src={c.icon} alt={c.label} height={c.height} width={c.width} />
                  <Typography
                    variant="body06"
                    sx={{
                      fontFamily: FONT,
                      color: "#fff",
                      fontWeight: 500,
                      lineHeight: 1.2,
                      fontSize: {
                        xs: "10px",
                        sm: "12px",
                        lg: "16px",
                      },
                      whiteSpace: "nowrap",
                    }}
                  >
                    {c.label}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>

          {/* ── Right: Form ── */}
          <Box
            id="form-direct"
            sx={{
              width: { xs: "100%", lg: '51.5%' },
            }}
          >
            <DynamicLeadForm
              key={formSchema.formId}
              schema={formSchema}
              Setwidth={{ xs: "100%", sm: "100%", md: "100%", lg: "100%", xl: "100%" }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}