"use client";

import { useState, useMemo, useEffect } from "react";
import { Box, Typography, Button, Stack } from "@mui/material";
import Section from "@/components/common/Section";
import SectionHeader from "@/components/common/SectionHeader";

type Props = {
  examName?: string;
  format?: string;
  scoringPattern?: string;
  examDates?: string;
};

export default function GlanceSection({
  examName = "Exam",
  format,
  scoringPattern,
  examDates,
}: Props) {
  const tabs = useMemo(() => {
    const arr = [];

    if (format) {
      arr.push({ key: "format", label: "Format", content: format });
    }

    if (scoringPattern) {
      arr.push({
        key: "scoring",
        label: "Scoring Pattern",
        content: scoringPattern,
      });
    }

    if (examDates) {
      arr.push({
        key: "dates",
        label: "Upcoming Exam Dates",
        content: examDates,
      });
    }

    return arr;
  }, [format, scoringPattern, examDates]);

  const [activeTab, setActiveTab] = useState<string | undefined>(undefined);

  /* Fix: set first tab dynamically AFTER render */
  useEffect(() => {
    if (tabs.length && !activeTab) {
      setActiveTab(tabs[0].key);
    }
  }, [tabs, activeTab]);

  const activeContent = tabs.find((t) => t.key === activeTab)?.content;

  return (
    <Section
      spacing="lg"
      sx={{
        background:
          "url(/test-prep/Innerpages/glance-bg.webp) no-repeat center",
        backgroundSize: "cover",
      }}
    >
      {/* TITLE ALWAYS SHOWS */}
      <SectionHeader title={examName} highlight="at a Glance" />

      {/* SHOW TABS ONLY IF DATA EXISTS */}
      {tabs.length > 0 && (
        <>
          {/* TABS — single line always, scrollable on overflow */}
          <Box
            sx={{
              width: "100%",
              overflowX: "auto",
              WebkitOverflowScrolling: "touch",
              "&::-webkit-scrollbar": { height: "4px" },
            }}
          >
            <Box
              sx={{
                display: "inline-flex",

                flexWrap: "nowrap",

              width: "auto",

              background: "#FFF0F6",

              borderRadius: {
                xs: "24px",
                sm: "24px",
                md: "30px",
                lg: "51px",
              },

              padding: "12px",
              border: "1px solid #FFBDD8",

              gap: {
                xs: 1,
                sm: 0,
                md: 1,
                lg: 0,
              },
            }}
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.key;

                return (
                  <Box
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    sx={{
                      px: 3,
                      py: 1,
                      borderRadius: "30px",
                      cursor: "pointer",
                      fontWeight: 500,
                      transition: "all 0.3s ease",
                      background: isActive
                        ? "linear-gradient(90deg, #BF0E2E, #EE0081)"
                        : "transparent",
                      color: isActive ? "#fff" : "#031621",
                      boxShadow: isActive
                        ? "0 4px 19px 0 #FF99CE"
                        : "none",
                      minWidth: {
                        xs: "auto",
                        sm: "auto",
                        md: "220px",
                        lg: "220px",
                      },

                      flexShrink: 0,

                      textAlign: "center",
                    }}
                  >
                    <Typography
                      component="p"
                      variant="heading12"
                      fontWeight={400}
                      fontSize={{ xs: "13px", sm: "15px", md: "18px" }}
                      sx={{ whiteSpace: "nowrap" }}
                    >
                      {tab.label}
                    </Typography>
                  </Box>
                );
              })}
            </Box>
          </Box>

          {/* CONTENT */}
          <Box
            mt={6}
            sx={{
              overflowX: {
                xs: "auto",
                sm: "auto",
                md: "auto",
                lg: "hidden",
              },
            }}
          >
            <Box
              sx={{
                "& table": {
                  width: "100%",

                  minWidth: {
                    xs: "700px",
                    sm: "700px",
                    md: "700px",
                    lg: "100%",
                  },

                  borderCollapse: "collapse",
                  borderRadius: "16px",
                  overflow: "hidden",
                },

                "& th": {
                  background: "#0b0f5b",
                  color: "common.white",
                  borderRight: "1px solid #C0C0C0",

                  padding: {
                    xs: "14px 16px",
                    sm: "16px 18px",
                    md: "18px 20px",
                    lg: "23.5px 26px",
                  },

                  textAlign: "left",
                  fontFamily: "var(--font-heading)",

                  fontSize: {
                    xs: "15px",
                    sm: "16px",
                    md: "18px",
                    lg: "22px",
                  },

                  fontWeight: 500,
                },
                "& thead th:last-child": {
                  borderRight: "none",
                },
                "& thead th:first-of-type": {
                  borderTopLeftRadius: "16px",
                },
                "& thead th:last-of-type": {
                  borderTopRightRadius: "16px",
                },
                "& td": {
                  padding: {
                    xs: "14px",
                    sm: "14px",
                    md: "15px",
                    lg: "16px",
                  },

                  fontFamily: "var(--font-body)",

                  fontSize: {
                    xs: "14px",
                    sm: "15px",
                    md: "16px",
                    lg: "18px",
                  },

                  color: "text.secondary",
                  borderBottom: "1px solid #C0C0C0",
                  borderRight: "1px solid #C0C0C0",

                  height: {
                    xs: "auto",
                    sm: "auto",
                    md: "auto",
                    lg: "80px",
                  },
                },

                "& tbody td:last-child": {
                  borderRight: "none",
                },

                "& tbody td:first-of-type": {
                  fontWeight: 500,
                  width: "20%",

                  whiteSpace: {
                    xs: "nowrap",
                    sm: "nowrap",
                    md: "nowrap",
                    lg: "normal",
                  },
                },

                "& tbody tr:last-child td": {
                  borderBottom: "none",
                },

                "& tr": {
                  background: "#FFF8ED",
                },

                "& tr:nth-of-type(even)": {
                  background: "#fff",
                },

                "& ul": {
                  paddingLeft: {
                    xs: "1.2rem",
                    sm: "1.5rem",
                    md: "1.8rem",
                    lg: "2rem",
                  },

                  mb: "1rem",
                  listStyle: "disc",
                },

                "& li": {
                  marginBottom: "6px",
                },

                "&": {
                  fontFamily: "var(--font-body)",

                  fontSize: {
                    xs: "15px",
                    sm: "16px",
                    md: "17px",
                    lg: "20px",
                  },

                  color: "text.secondary",
                },

                "& p": {
                  marginBottom: "16px",
                },
              }}
              dangerouslySetInnerHTML={{ __html: activeContent || "" }}
            />
          </Box>
        </>
      )}

      {/* Optional fallback (nice UX) */}
      {tabs.length === 0 && (
        <Typography variant="body05" component="p" color="text.secondary">
          No details available right now.
        </Typography>
      )}
    </Section>
  );
}