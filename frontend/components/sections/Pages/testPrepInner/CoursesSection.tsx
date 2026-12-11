"use client";

import { Box, Typography, Button } from "@mui/material";
import Section from "@/components/common/Section";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import SectionHeader from "@/components/common/SectionHeader";
import CustomSlider from "@/components/common/CustomSlider";

type Course = {
  id: number;
  title: string;
  url?: string | null;
};

type Props = {
  examName?: string;
  courses?: Course[];
};

const groupIntoColumns = (arr: Course[], rows = 2) => {
  const cols: Course[][] = [];
  for (let i = 0; i < arr.length; i += rows) {
    cols.push(arr.slice(i, i + rows));
  }
  return cols;
};

export default function CoursesSection({
  examName,
  courses = [],
}: Props) {
  if (!courses.length) return null;

  const groupedCourses = groupIntoColumns(courses, 2);

  return (
    <Section spacing="lg" sx={{ background: "#F4F9FE", py:8 }}>
      {/* TITLE */}
      <SectionHeader
        title="Course Options"
        highlight={examName}
        highlightPosition="start"
      />
      <Box
        sx={{
          "& .swiper": {
            pb: "0 !important",
          },
        }}
      >
      <CustomSlider
        data={groupedCourses}
        slidesPerView={4}
        spaceBetween={20}
        showArrows
        showPagination={false}
        autoplay
        disablePadding
        loop={true}
        breakpoints={{
          0: { slidesPerView: 1.2, spaceBetween: 0 },
          600: { slidesPerView: 2, spaceBetween: 16 },
          900: { slidesPerView: 3, spaceBetween: 20 },
          1440: { slidesPerView: 4, spaceBetween: 24 },
        }}
        renderItem={(group: Course[]) => (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: {xs: '18px 20px', md: '30px 34px'},
              width: {xs:"94%",md:"100%"},
              height: "100%",
            }}
          >
            {group.map((course) => (
              <Button
                key={course.id}
                href={course.url || "#"}
                variant="outlined"
                endIcon={
                  <ArrowForwardIcon
                    sx={{
                      fontSize: 14,
                      color: "primary.main",
                    }}
                  />
                }
                sx={{
                  width: "100%",
                  backgroundColor: "common.white",
                  justifyContent: "space-between",

                  borderRadius: {
                    xs: "16px",
                    md: "16px",
                  },

                  px: {
                    xs: 2,
                    lg: 2.2,
                  },

                  py: {
                    xs: 1.5,
                    lg: 1.5,
                  },

                  textTransform: "none",
                  borderColor: "primary.main",
                  color: "text.primary",

                  "&:hover": {
                    backgroundColor: "pink.50",
                    color: "primary.main",
                  },
                }}
              >
                <Typography
                  component="h5"
                  variant="heading12"
                  sx={{
                    lineHeight: {
                      xs: "28px",
                      md: "40px",
                    },
                    fontSize: {
                      xs: "16px",
                      lg: "20px",
                    },
                    textAlign: "left",
                    whiteSpace: 'nowrap'
                  }}
                >
                  {course.title}
                </Typography>
              </Button>
            ))}
          </Box>
        )}
      />
      </Box>
    </Section>
  );
}