"use client";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import CustomSlider from "../common/CustomSlider";

type University = {
  id: number;
  logo: string;
  name: string;
  width?: number;
  height?: number;
};

type MBBSUniversityLogosProps = {
  universities?: University[];
  slidesPerView?: number;
};

const defaultUniversities: University[] = [
  {
    id: 1,
    logo: "/lp/mbbs/st-matthew.webp",
    name: "matthew",
    height: 68,
    width: 228
  },
  {
    id: 2,
    logo: "/lp/mbbs/South-University-logo.webp",
    name: "South University",
    width: 157,
    height: 71
  },
  {
    id: 3,
    logo: "/lp/mbbs/Alte-University.webp",
    width: 125,
    height: 54,
    name: "Alte",
  },
  {
    id: 4,
    logo: "/lp/mbbs/SUSOM.webp",
    width: 176,
    height: 67,
    name: "SUSOM",
  },
  {
    id: 5,
    logo: "/lp/mbbs/dtmu-logo.webp",
    width: 223,
    height: 61,
    name: "dtmu",
  },
  {
    id: 6,
    logo: "/lp/mbbs/muoa-logo.webp",
    width: 224,
    height: 49,
    name: "muoa",
  },
  {
    id: 7,
    logo: "/lp/mbbs/IBSU-logo.webp",
    width: 127,
    height: 76,
    name: "IBSU",
  },
  {
    id: 8,
    logo: "/lp/mbbs/UOD-logo.webp",
    width: 164,
    height: 54,
    name: "UOD",
  },
  {
    id: 9,
    logo: "/lp/mbbs/Pécs-logo.webp",
    width: 192,
    height: 54,
    name: "Pécs",
  },
  {
    id: 10,
    logo: "/lp/mbbs/UOE-logo.webp",
    width: 160,
    height: 54,
    name: "UOE",
  },
  {
    id: 11,
    logo: "/lp/mbbs/Trinity-dublin.webp",
    width: 188,
    height: 54,
    name: "Trinity",
  },
  {
    id: 12,
    logo: "/lp/mbbs/okan-logo.webp",
    width: 183,
    height: 54,
    name: "okan",
  },
  {
    id: 13,
    logo: "/lp/mbbs/aston-logo.webp",
    width: 130,
    height: 54,
    name: "aston",
  },
  {
    id: 14,
    logo: "/lp/mbbs/sjsm-logo.webp",
    width: 181,
    height: 54,
    name: "sjsm",
  },
  {
    id: 15,
    logo: "/lp/mbbs/bangor-logo.webp",
    width: 175,
    height: 48,
    name: "bangor",
  },
  {
    id: 16,
    logo: "/lp/mbbs/Brunel-logo.webp",
    width: 135,
    height: 54,
    name: "bangor",
  },
  {
    id: 17,
    logo: "/lp/mbbs/cardiff.webp",
    width: 99,
    height: 54,
    name: "cardiff",
  },
  {
    id: 18,
    logo: "/lp/mbbs/Keele-logo.webp",
    width: 107,
    height: 54,
    name: "Keele",
  },
  {
    id: 19,
    logo: "/lp/mbbs/qmul-logo.webp",
    width: 204,
    height: 54,
    name: "qmul",
  },
  {
    id: 20,
    logo: "/lp/mbbs/QUB-logo.webp",
    width: 150,
    height: 54,
    name: "QUB",
  },
  {
    id: 21,
    logo: "/lp/mbbs/swansea-university.webp",
    width: 98,
    height: 54,
    name: "swansea",
  },
  {
    id: 22,
    logo: "/lp/mbbs/swansea.webp",
    width: 74,
    height: 54,
    name: "swansea",
  },
  {
    id: 23,
    logo: "/lp/mbbs/UAB.webp",
    width: 167,
    height: 54,
    name: "UAB",
  },
  {
    id: 24,
    logo: "/lp/mbbs/uob-logo.webp",
    width: 180,
    height: 54,
    name: "uob-logo",
  },
  {
    id: 25,
    logo: "/lp/mbbs/uclan_primary_logo.webp",
    width: 167,
    height: 54,
    name: "uclan_primary_logo",
  },
  {
    id: 26,
    logo: "/lp/mbbs/university-of-dundee.webp",
    width: 124,
    height: 54,
    name: "university-of-dundee",
  },
  {
    id: 27,
    logo: "/lp/mbbs/University_of_Kent.webp",
    width: 107,
    height: 54,
    name: "University_of_Kent",
  },
  {
    id: 28,
    logo: "/lp/mbbs/University_of_Edinburgh.webp",
    width: 228,
    height: 44,
    name: "University_of_Edinburgh",
  },
  {
    id: 29,
    logo: "/lp/mbbs/Halic-logo.webp",
    width: 46,
    height: 54,
    name: "Halic-logo",
  },
  {
    id: 30,
    logo: "/lp/mbbs/UEA_Logo.webp",
    width: 228,
    height: 46,
    name: "UEA_Logo",
  },
  {
    id: 31,
    logo: "/lp/mbbs/Ajman-University.webp",
    width: 163,
    height: 54,
    name: "Ajman",
  },
  {
    id: 32,
    logo: "/lp/mbbs/UO-leicester-logo.webp",
    width: 159,
    height: 54,
    name: "UO",
  },
  {
    id: 33,
    logo: "/lp/mbbs/UO-lincoln.webp",
    width: 228,
    height: 53,
    name: "UO-lincoln",
  },
  {
    id: 34,
    logo: "/lp/mbbs/Nottingham-logo.webp",
    width: 139,
    height: 54,
    name: "Nottingham",
  },
  {
    id: 35,
    logo: "/lp/mbbs/university-of-plymouth.webp",
    width: 190,
    height: 54,
    name: "plymouth",
  },
  {
    id: 36,
    logo: "/lp/mbbs/NSU-florida.webp",
    width: 96,
    height: 52,
    name: "florida",
  },
];

// ── Main component ─────────────────────────────────────────────
export default function MBBSUniversityLogos({
  universities = defaultUniversities,
  slidesPerView = 3,
}: MBBSUniversityLogosProps) {
  return (
    <Box
      component="section"
      id="TopUniversities"
      sx={{
        py: { xs: "40px", md: 11.25 },
        px:{xs:2,sm:3,md:0}
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            alignItems: {xs:"left",sm:"center"},
            justifyContent: 'center',
            gap: { xs: "20px", md: "0" },
            flexDirection: { xs: "column", sm: "row" },
          }}
        >
          {/* ── Left: cream title card ── */}
          <Box
            sx={{
              background: "linear-gradient(131deg, #99E6FC, #ffffff 70%)",
              borderRadius: "20px",
              p: { xs: "20px 24px", md: "2.5em 2.13em" },
              flexShrink: 0,
              width: { xs: "100%", sm: "28%" },
            }}
          >
            <Typography
              variant="heading08"
              component="h2"
              sx={{ display: "block", lineHeight: 1.3 }}
            >
              <Box
                component="span"
                sx={{ color: "primary.main", display: "block" }}
              >
                Our Top
              </Box>
              Universities
            </Typography>
          </Box>

          {/* ── Right: swiper ── */}
          <Box sx={{ flex: 1, minWidth: 0, alignItems: 'center' }}>
            <CustomSlider
              data={universities}
              slidesPerView={slidesPerView}
              spaceBetween={40}
              autoplay
              autoplayDelay={2500}
              showArrows={false}
              showPagination={false}
              loop
              breakpoints={{
                0: {
                  slidesPerView: 2,
                  spaceBetween: 20,
                },
                768: {
                  slidesPerView: Math.min(slidesPerView, 3),
                  spaceBetween: 30,
                },
                1200: {
                  slidesPerView,
                  spaceBetween: 40,
                },
              }}
              renderItem={(item) => (
                <Box
                  sx={{
                    height: {
                      xs: 70,
                      sm: 80,
                      md: 90,
                    },
                    width: '100%',
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    px: {
                      xs: 1,
                      sm: 2,
                      md: 0,
                    },
                  }}
                >
                  <Image
                    src={item.logo}
                    alt={item.name}
                    width={item.width}
                    height={item.height}
                    style={{
                      maxWidth: "100%",
                      maxHeight: "100%",
                      objectFit: "contain",
                    }}
                  />
                </Box>
              )}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
