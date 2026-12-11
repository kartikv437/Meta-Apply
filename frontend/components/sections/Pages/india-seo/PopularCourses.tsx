"use client";

import Section from "@/components/common/Section";
import SectionHeader from "@/components/common/SectionHeader";
import { Box, Typography } from "@mui/material";

const courses = [
  "Engineering",
  "Artificial Intelligence",
  "Computer Science",
  "Data Science",
  "Cyber Security",
  "Business Analytic",
  "MBA",
  "Finance",
  "Digital Marketing",
  "Medicine",
];

const COLS = 5;

export default function PopularCourses() {
  return (
    <Section spacing="none"
    >

      <SectionHeader
            title="to Study Abroad"
            highlight="Popular Courses"
            highlightPosition="start"
          />
   
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: { xs: "28px", md: "40px" },
          }}
        >
          

          <Box
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: { xs: "28px", md: "20px" },
            }}
          >

            <Typography
              component="p"
              variant="body03"
              sx={{ width: "100%", color: "text.secondary", m: 0, fontSize: { xs: 14, sm: 16, md: 18, lg: 20 } }}
            >
              The right course depends on your academic background,
              interests and career goals. Indian students can explore a
              broad range of programmes across leading international
              destinations
            </Typography>

            <Box
              component="nav"
              aria-label="Popular courses to study abroad"
              sx={{ width: "100%", overflowX: "auto" }}
            >
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: `repeat(${COLS}, 1fr)`,
                  },
                  minWidth: { xs: "600px", sm: "700px", md: "900px", lg: "100%" },
                  border: "1px solid",
                  borderColor: "rgb(187 187 187 / 50%)",
                  borderRadius: 1,
                  overflow: "hidden",
                }}
              >
                {courses.map((course, i) => {
                  const isLastInRow = (i + 1) % COLS === 0;
                  const isLastRow = i >= courses.length - COLS;

                  return (
                    <Box
                      key={course}
                      sx={{
                        p: 2,
                        textAlign: "center",
                        borderBottom: isLastRow ? "none" : "1px solid",
                        borderRight: isLastInRow ? "none" : "1px solid",
                        borderColor: "rgb(187 187 187 / 50%)",
                        backgroundColor: "#FCF8FF",
                      }}
                    >
                      <Typography
                        variant="body04"
                        component="span"
                        sx={{
                          color: "text.secondary",
                          fontSize: { xs: 14, sm: 16, md: 18, lg: 18 },
                          lineHeight: "normal !important",
                        }}
                      >
                        {course}
                      </Typography>
                    </Box>
                  );
                })}
              </Box>
            </Box>

            <Typography
              component="p"
              variant="body03"
              sx={{ width: "100%", color: "text.secondary", m: 0, fontSize: { xs: 14, sm: 16, md: 18, lg: 20 } }}
            >
              Before selecting a programme, consider the university&apos;s
              curriculum, entry requirements, career relevance, location and
              overall suitability for your goals.
            </Typography>
          </Box>
        </Box>
    </Section>
  );
}