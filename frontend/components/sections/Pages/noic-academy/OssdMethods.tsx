"use client";

import { Box, Typography, Container } from "@mui/material";
import Image from "next/image";
import SectionHeader from "@/components/common/SectionHeader";

const pointsSync = [
  {
    title: "Mode of Learning:",
    desc: "Live online teaching with direct interaction with NOIC teachers.",
  },
  {
    title: "Course Duration:",
    desc: "32+ hours of live teaching to be completed within 2 months.",
  },
  {
    title: "Doubt Clearance:",
    desc: "Students connect with mentors for doubt clearing session.",
  },
  {
    title: "Learning Materials:",
    desc: "Available in the online course shells.",
  },
  {
    title: "Communication Channels:",
    desc: "Students connect with a mentor for progress and concerns; Relevant training will be provided to all mentors by NOIC Academy.",
  },
  {
    title: "Progress Monitoring:",
    desc: "The course Mentor connects with parents to discuss student learning, progress, concerns, and suggestions.",
  },
];

const pointsAsync = [
  {
    title: "Mode of Learning:",
    desc: "Self-learning with no live teaching.",
  },
  {
    title: "Course Duration:",
    desc: "The course needs to be completed by self-learning in 3 months.",
  },
  {
    title: "Doubt Clearance:",
    desc: "Students connect with mentors for doubt-clearing sessions.",
  },
  {
    title: "Learning Materials:",
    desc: "Available in the online course shells.",
  },
  {
    title: "Communication Channels:",
    desc: "Students connect with a mentor for progress and concerns; Relevant training will be provided to all mentors by NOIC Academy.",
  },
  {
    title: "Progress Monitoring:",
    desc: "The mentor provides feedback on the student performance and shares it with parents.",
  },
];

function Card({
  titlePink,
  titleBlack,
  points,
}: {
  titlePink: string;
  titleBlack: string;
  points: typeof pointsSync;
}) {
  return (
    <Box
      sx={{
        background: "#fff",
        borderRadius: "16px",
        p: { xs: 2.5, sm: 3 },
        width: "100%",
        flex: 1,
        minWidth: 0,
        boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
      }}
    >
      {/* TITLE */}
      <Typography
        sx={{
          fontFamily: "Open Sans",
          fontWeight: 700,
          fontSize: {
            xs: "24px",
            sm: "28px",
            md: "32px",
          },
          lineHeight: {
            xs: "34px",
            sm: "40px",
            md: "48px",
          },
          textAlign: "center",
          mb: 3,
        }}
      >
        <Box component="span" sx={{ color: "#FF3185" }}>
          {titlePink}
        </Box>{" "}
        <Box component="span" sx={{ color: "#000" }}>
          {titleBlack}
        </Box>
      </Typography>

      {/* POINTS */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        {points.map((item, i) => (
          <Box
            key={i}
            sx={{
              display: "flex",
              alignItems: "flex-start",
              gap: 1.5,
            }}
          >
            <Box
              sx={{
                mt: "3px",
                flexShrink: 0,
              }}
            >
              <Image
                src="/noic/star.svg"
                alt="star"
                width={22}
                height={22}
              />
            </Box>

            <Typography
              sx={{
                fontFamily: "Open Sans",
                fontSize: {
                  xs: "14px",
                  sm: "15px",
                },
                lineHeight: "24px",
                color: "#636363",
              }}
            >
              <Box component="span" sx={{ fontWeight: 700 }}>
                {item.title}
              </Box>{" "}
              {item.desc}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default function OSSDMethods() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 6, md: 10 },
        background: "url(/noic/OSSD-bg.svg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        px: { xs: 2, sm: 3, md: 0 }
      }}
    >
      <Container>
        <SectionHeader
          title="The"
          highlight="OSSD Learning Methods"
          mb="20px"
        />

        <Typography
          sx={{
            fontFamily: "Open Sans",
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
            mb: 3,
            fontWeight: 400,
            maxWidth: "1100px",
          }}
        >
          Experience the flexibility of the OSSD Curriculum, which seamlessly
          blends synchronous and asynchronous learning methods. This globally
          recognised program empowers students to:
        </Typography>

        {/* BULLETS */}
        <Box sx={{ mb: 4 }}>
          {[
            "Learn at their own pace",
            "Choose courses that spark their passion",
            "Pursue extracurricular activities that fuel their interests",
          ].map((item, i) => (
            <Box
              key={i}
              sx={{
                display: "flex",
                alignItems: "flex-start",
                gap: 1.5,
                mb: 1,
              }}
            >
              <Image
                src="/noic/star.svg"
                alt="star"
                width={22}
                height={22}
              />

              <Typography
                sx={{
                  fontSize: {
                    xs: "16px",
                    sm: "18px",
                    md: "20px",
                  },
                  lineHeight: {
                    xs: "26px",
                    md: "30px",
                  },
                  fontFamily: "Open Sans",
                  fontWeight: 400,
                  color: "#000",
                }}
              >
                {item}
              </Typography>
            </Box>
          ))}
        </Box>

        <Typography
          sx={{
            mb: { xs: 4, md: 6 },
            fontSize: {
              xs: "16px",
              sm: "18px",
              md: "20px",
            },
            lineHeight: {
              xs: "28px",
              md: "30px",
            },
            fontFamily: "Open Sans",
            fontWeight: 400,
            color: "#000",
            maxWidth: "1100px",
          }}
        >
          Unlock a world of possibilities with the OSSD Curriculum, where
          flexibility meets academic excellence.
        </Typography>

        {/* CARDS */}
        <Box
          sx={{
            display: "flex",
            flexDirection: {
              xs: "column",
              lg: "row",
            },
            gap: {
              xs: 3,
              md: 4,
            },
            justifyContent: "space-between",
            alignItems: "stretch",
          }}
        >
          <Card
            titlePink="Synchronous"
            titleBlack="Learning Method"
            points={pointsSync}
          />

          <Card
            titlePink="Asynchronous"
            titleBlack="Learning Method"
            points={pointsAsync}
          />
        </Box>
      </Container>
    </Box>
  );
}