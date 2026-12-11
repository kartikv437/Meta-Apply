"use client";

import { Box, Container, Typography } from "@mui/material";
import Image from "next/image";
import palette from "@/theme/palette";
import SectionHeader from "@/components/common/SectionHeader";
import Link from "next/link";

export const examGroups = [
  {
    title: "English Language Proficiency Exams",
    exams: [
      {
        image: "/test-prep/IELTS_logo.svg",
        alt: "IELTS",
        link: "/test-prep/ielts",
      },
      {
        image: "/test-prep/toefl-logo.svg",
        alt: "TOEFL",
        link: "/test-prep/toefl",
      },
      {
        image: "/test-prep/duolingo_english_test.svg",
        alt: "Duolingo",
        link: "/test-prep/duolingo",
      },
      { image: "/test-prep/PTE_logo.svg", alt: "PTE", link: "/test-prep/pte" },
    ],
  },
  {
    title: "Standardised Academic Aptitude Exams",
    exams: [
      { image: "/test-prep/SAT-Logo.svg", alt: "SAT", link: "/test-prep/sat" },
      { image: "/test-prep/AP-logo.svg", alt: "AP", link: "/test-prep/ap" },
      { image: "/test-prep/GRE-LOGO.svg", alt: "GRE", link: "/test-prep/gre" },
      {
        image: "/test-prep/Gmat-logo.svg",
        alt: "GMAT",
        link: "/test-prep/gmat",
      },
    ],
  },
];

export default function KnowExamsSection() {
  return (
    <Box component="section" sx={{ width: "100%", pt: { xs: 6, md: 10 } }}>
      <Container disableGutters>
        <Box
          sx={{
            width: "100%",
            // mx: "auto",
            display: "flex",
            flexDirection: "column",
            gap: { xs: 0, md: "24px" },
            px: { xs: 2, sm: 3, md: 0 },
          }}
        >
          <SectionHeader
            title="Know Your"
            highlight="Study Abroad Exams"
            mb="0"
          />

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                lg: "repeat(2, minmax(0, 1fr))",
              },
              gap: { xs: "28px", md: "40px", lg: "48px", xl: "68px" },
            }}
          >
            {examGroups.map((group, index) => (
              <Box
                key={index}
                sx={{
                  width: "100%",
                  borderRadius: { xs: "18px", md: "24px" },
                  backgroundColor: palette.common.white,
                  px: { xs: 2, sm: 3, md: "32px", xl: "48px" },
                  py: { xs: 3, sm: 4, md: "32px" },
                  boxSizing: "border-box",
                  boxShadow: `
                    0px 40px 92px 0px #68037C0D,
                    0px 40px 109px 0px #68037C03, 
                    0px 40px 100px 0px #68037C00
                  `,
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: { xs: "28px", md: "40px", xl: "48px" },
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "Plus Jakarta Sans",
                      fontWeight: 600,
                      fontSize: {
                        xs: "20px",
                        sm: "24px",
                        md: "28px",
                      },
                      lineHeight: {
                        xs: "30px",
                        md: "36px",
                      },
                      textAlign: "center",
                      width: { xs: "100%", md: "90%" },
                      margin: "0 auto",
                      color: palette.navyBlue[400],
                      minHeight: {
                        xs: "60px",
                        md: "72px",
                      },
                    }}
                  >
                    {group.title}
                  </Typography>

                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: {
                        xs: "1fr",
                        sm: "repeat(2, minmax(0, 1fr))",
                      },
                      gap: { xs: "16px", md: "20px", xl: "24px" },
                    }}
                  >
                    {group.exams.map((exam, i) => (
                      <Link key={i} href={exam.link}>
                        <Box
                          sx={{
                            width: "100%",
                            minHeight: { xs: "92px", md: "104px" },
                            border: `1px solid ${palette.gray[200]}`,
                            borderRadius: "16px",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            backgroundColor: palette.common.white,
                            p: 2,
                            transition: "all 0.2s ease",
                            "&: hover": {
                              border: "1px solid #ff3185",
                            },
                          }}
                        >
                          <Box
                            sx={{
                              position: "relative",
                              width: 120,
                              height: 48,
                            }}
                          >
                            <Image
                              src={exam.image}
                              alt={exam.alt}
                              fill
                              style={{ objectFit: "contain" }}
                            />
                          </Box>
                        </Box>
                      </Link>
                    ))}
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
