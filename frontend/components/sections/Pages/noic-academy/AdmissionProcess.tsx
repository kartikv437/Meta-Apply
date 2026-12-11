"use client";

import { useMemo, useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  Container,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import Image from "next/image";
import SectionHeader from "@/components/common/SectionHeader";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

const steps = [
  {
    title: "Register for Course",
    bg: "/noic/icon-bg.svg",
    icon: "/noic/icon-1.svg",
  },
  {
    title: "Make Payment",
    bg: "/noic/icon-bg.svg",
    icon: "/noic/icon-2.svg",
  },
  {
    title: "Submit Details",
    bg: "/noic/icon-bg.svg",
    icon: "/noic/icon-3.svg",
  },
  {
    title: "Receive Confirmation",
    bg: "/noic/icon-bg.svg",
    icon: "/noic/icon-4.svg",
  },
  {
    title: "Create Account",
    bg: "/noic/icon-bg.svg",
    icon: "/noic/icon-5.svg",
  },
  {
    title: "Get Course Credentials",
    bg: "/noic/icon-bg.svg",
    icon: "/noic/icon-6.svg",
  },
  {
    title: "Extra Step One",
    bg: "/noic/icon-bg.svg",
    icon: "/noic/icon-1.svg",
  },
  {
    title: "Extra Step Two",
    bg: "/noic/icon-bg.svg",
    icon: "/noic/icon-2.svg",
  },
];

export default function AdmissionProcess() {
  const theme = useTheme();

  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(
    theme.breakpoints.between("sm", "lg")
  );

  const visibleCount = useMemo(() => {
    if (isMobile) return 1;
    if (isTablet) return 3;
    return 6;
  }, [isMobile, isTablet]);

  const [startIndex, setStartIndex] = useState(0);

  const maxStart = Math.max(0, steps.length - visibleCount);

  const canScrollLeft = startIndex > 0;
  const canScrollRight = startIndex < maxStart;

  const handleLeft = () =>
    setStartIndex((prev) => Math.max(0, prev - 1));

  const handleRight = () =>
    setStartIndex((prev) => Math.min(maxStart, prev + 1));

  const translateX = (startIndex * 100) / steps.length;

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 6, md: 10 },
        backgroundColor: "#fff",
        px: { xs: 2, sm: 3, md: 0 }
      }}
    >
      <Container>
        <SectionHeader
          title="The"
          highlight="Admission Process"
          mb="40px"
        />

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: {
              xs: 1,
              md: 3,
            },
          }}
        >
          {/* LEFT ARROW */}
          <IconButton
            onClick={handleLeft}
            disabled={!canScrollLeft}
            sx={{
              width: { xs: 32, md: 40 },
              height: { xs: 32, md: 40 },
              flexShrink: 0,
              color: canScrollLeft ? "#333" : "#ccc",
            }}
          >
            <ArrowBackIosNewIcon
              sx={{
                fontSize: {
                  xs: 18,
                  md: 22,
                },
              }}
            />
          </IconButton>

          {/* SLIDER */}
          <Box
            sx={{
              flex: 1,
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                display: "flex",
                width: `${(steps.length * 100) / visibleCount}%`,
                transform: `translateX(-${translateX}%)`,
                transition: "transform 0.4s ease",
              }}
            >
              {steps.map((step, index) => {
                const isLast = index === steps.length - 1;

                return (
                  <Box
                    key={index}
                    sx={{
                      flex: `0 0 ${100 / steps.length}%`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      position: "relative",
                      py: 2.5,
                    }}
                  >
                    {/* CONNECTOR */}
                    {!isLast && (
                      <Box
                        sx={{
                          position: "absolute",
                          top: {
                            xs: 72,
                            md: 78,
                          },
                          left: "50%",
                          right: "-50%",
                          borderTop: "2px dashed #D9D9D9",
                          zIndex: 1,
                          display: { xs: " none", sm: "block" }
                        }}
                      />
                    )}

                    {/* ICON */}
                    <Box
                      sx={{
                        width: {
                          xs: 90,
                          md: 127,
                        },
                        height: {
                          xs: 82,
                          md: 114,
                        },
                        position: "relative",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        zIndex: 2,
                      }}
                    >
                      <Image
                        src={step.bg}
                        alt=""
                        fill
                        style={{
                          objectFit: "contain",
                        }}
                      />

                      <Box
                        sx={{
                          width: {
                            xs: 32,
                            md: 42,
                          },
                          height: {
                            xs: 32,
                            md: 42,
                          },
                          position: "relative",
                          zIndex: 2,
                        }}
                      >
                        <Image
                          src={step.icon}
                          alt={step.title}
                          fill
                        />
                      </Box>
                    </Box>

                    {/* TITLE */}
                    <Typography
                      variant="heading14"
                      sx={{
                        mt: 2,
                        textAlign: "center",
                        color: "#000",
                        maxWidth: {
                          xs: 140,
                          md: 120,
                        },
                      }}
                    >
                      {step.title}
                    </Typography>
                  </Box>
                );
              })}
            </Box>
          </Box>

          {/* RIGHT ARROW */}
          <IconButton
            onClick={handleRight}
            disabled={!canScrollRight}
            sx={{
              width: { xs: 32, md: 40 },
              height: { xs: 32, md: 40 },
              flexShrink: 0,
              color: canScrollRight ? "#333" : "#ccc",
            }}
          >
            <ArrowForwardIosIcon
              sx={{
                fontSize: {
                  xs: 18,
                  md: 22,
                },
              }}
            />
          </IconButton>
        </Box>
      </Container>
    </Box>
  );
}
