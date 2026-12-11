"use client";

import { Box, Typography, Container } from "@mui/material";
import Image from "next/image";
import SectionHeader from "@/components/common/SectionHeader";

export default function AboutNoic() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 6, md: 10 },
        px: { xs: 2, sm: 3, md: 0 },
        backgroundColor: "#fff",
      }}
    >
      <Container>
        <Box
          sx={{
            display: "flex",
            flexDirection: {
              xs: "column",
              lg: "row",
            },
            alignItems: "center",
            justifyContent: "space-between",
            gap: { xs: 5, md: 6, lg: 8 },
          }}
        >
          {/* LEFT CONTENT */}
          <Box
            sx={{
              flex: 1,
              width: "100%",
              maxWidth: { lg: 670 },
            }}
          >
            <SectionHeader
              title="About"
              highlight="NOIC Academy"
              mb="24px"
            />

            <Typography
              component="div"
              sx={{
                fontFamily: "Open Sans",
                fontWeight: 400,
                fontSize: {
                  xs: "16px",
                  sm: "18px",
                  md: "20px",
                },
                lineHeight: {
                  xs: "28px",
                  md: "30px",
                },
                color: "#000",
                display: "flex",
                flexDirection: "column",
                gap: 2.5,
                "& p": {
                  m: 0,
                },
              }}
            >
              <Box component="p">
                Located in the heart of Markham, Ontario, Canada, NOIC Academy is a
                distinguished private boarding school that has established itself as a
                paragon of academic excellence. With a steadfast commitment to
                delivering high-quality education, the school has earned a reputation
                for its rigorous academic standards and exceptional student outcomes.
              </Box>

              <Box component="p">
                As a testament to its unwavering dedication to excellence, NOIC Academy
                was granted the esteemed status of an IB World School in March 2015.
                This prestigious accreditation, awarded by the International
                Baccalaureate Organisation (IBO), authorises the school to offer the
                highly respected International Baccalaureate Diploma Programme (IBDP).
              </Box>

              <Box component="p">
                NOIC Academy’s academic excellence is further underscored by its dual
                inspection and accreditation by both the Ontario Ministry of Education
                and the IBO. This ensures that students receive a world-class education
                that meets the highest standards of academic rigor and excellence.
              </Box>

              <Box component="p">
                By combining academic excellence with a supportive and inclusive
                learning environment, NOIC Academy empowers students to achieve their
                full potential and succeed in an increasingly complex and
                interconnected world.
              </Box>
            </Typography>
          </Box>

          {/* RIGHT IMAGE */}
          <Box
            sx={{
              flex: 1,
              width: "100%",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                position: "relative",
                width: "100%",
                maxWidth: {
                  xs: 320,
                  sm: 450,
                  md: 550,
                  lg: 600,
                },
                aspectRatio: "600 / 776",
              }}
            >
              <Image
                src="/noic/OBJECTS.svg"
                alt="NOIC Academy"
                fill
                priority
                style={{
                  objectFit: "contain",
                }}
              />
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}