"use client";

import Section from "@/components/common/Section";
import { Box, Typography } from "@mui/material";
import { useState } from "react";

type SectionItem = {
  id: string;
  label: string;
};

type Props = {
  sections: SectionItem[];
  children: React.ReactNode;
  setAdmissionTab?: (tab: string) => void;
};

export default function StudyAbroadContent({
  sections,
  children,
  setAdmissionTab,
}: Props) {
  const [active, setActive] = useState(sections[0]?.id);

  const handleClick = (id: string) => {
    setActive(id);

    let scrollId = id;

    if (id === "documents") {
      setAdmissionTab?.("documents");
      scrollId = "admission-checklist";
    }

    if (id === "visa") {
      setAdmissionTab?.("visa");
      scrollId = "admission-checklist";
    }

    const el = document.getElementById(scrollId);

    if (el) {
      const headerOffset = 140;
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <Section spacing="lg">
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "320px minmax(0, 1fr)",
            xl: "399px minmax(0, 1fr)",
          },
          gap: {
            xs: 4,
            lg: 5,
          },
          alignItems: "start",
          minWidth: 0,
          px: { xs: 2, sm: 2, md: 0 },
        }}
      >
        {/* Left Sidebar */}
        <Box
          sx={{
            position: {
              xs: "relative",
              lg: "sticky",
            },
            top: {
              lg: 150,
            },
            height: "fit-content",
            width: "100%",
            zIndex: 2,
            display: {
              xs: "flex",
              lg: "block",
            },
            overflowX: {
              xs: "auto",
              lg: "visible",
            },
            whiteSpace: "nowrap",
            gap: 1,
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": {
              display: "none",
            },
          }}
        >
          {sections.map((item, index) => {
            const isActive = active === item.id;
            const isBeforeActive = sections[index + 1]?.id === active;

            return (
              <Box
                key={item.id}
                onClick={() => handleClick(item.id)}
                sx={{
                  cursor: "pointer",
                  py: {
                    xs: 2,
                    lg: 2.5,
                  },
                  px: {
                    xs: 2,
                    lg: 2.8,
                  },
                  borderBottom: "1px solid",
                  borderColor:
                    isActive || isBeforeActive
                      ? "transparent"
                      : "#CBD5E1",
                  borderLeft: isActive
                    ? "2px solid #FF3185"
                    : "2px solid transparent",
                  bgcolor: active === item.id ? "#FFF5F8" : "transparent",
                  borderRadius: isActive ? "12px" : "0px",
                  transition: "all 0.3s ease",
                }}
              >
                <Typography
                  variant="heading13"
                  component="h6"
                  fontWeight={500}
                  sx={{
                    color: active === item.id ? "primary.main" : "text.primary",
                  }}
                >
                  {item.label}
                </Typography>
              </Box>
            );
          })}
        </Box>

        {/* Right Content */}
        <Box sx={{ minWidth: 0 }}>{children}</Box>
      </Box>
    </Section>
  );
}
