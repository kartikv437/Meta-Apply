"use client";

import { useState, useMemo, useRef } from "react";
import { Box, Tabs, Tab, Typography, Pagination } from "@mui/material";
import Section from "@/components/common/Section";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { paginationStyles } from "@/styles/pagination";

type Props = {
  upcoming: any[];
  past: any[];
};

const getImageUrl = (url?: string) => {
  if (!url) return "";
  return url.startsWith("http")
    ? url
    : `${process.env.NEXT_PUBLIC_STRAPI_URL}${url}`;
};

const EventsTabs = ({ upcoming, past }: Props) => {
  const [value, setValue] = useState(0);

  const ITEMS_PER_PAGE = 16;

  const [upcomingPage, setUpcomingPage] = useState(1);

  const [pastPage, setPastPage] = useState(1);

  const eventsRef = useRef<HTMLDivElement>( null );

  const handleChange = (_: any, newValue: number) => {
    setValue(newValue);
  };

  const router = useRouter();

  const paginatedUpcoming = useMemo(() => {
    const start = (upcomingPage - 1) * ITEMS_PER_PAGE;

    return upcoming.slice(start, start + ITEMS_PER_PAGE);
  }, [upcoming, upcomingPage]);

  const paginatedPast = useMemo(() => {
    const start = (pastPage - 1) * ITEMS_PER_PAGE;

    return past.slice(start, start + ITEMS_PER_PAGE);
  }, [past, pastPage]);

  const upcomingTotalPages = Math.ceil(upcoming.length / ITEMS_PER_PAGE);

  const pastTotalPages = Math.ceil(past.length / ITEMS_PER_PAGE);

  return (
    <Section spacing="lg" sx={{ backgroundColor: "#f1f5f9", px:{xs:2,sm:3,md:0} }}>
      <Box ref={eventsRef} style={{ scrollMarginTop: "140px" }}>
        {/* Tabs */}
        <Tabs
          value={value}
          onChange={handleChange}
          TabIndicatorProps={{ style: { display: "none" } }}
          sx={{
            minHeight: "auto",
            borderRadius: "30px",
            overflowX: "auto",
            overflowY: "hidden",
            maxWidth: "100%",
            display: "inline-flex",
            border: "1px solid #2e318c",
            backgroundColor: "common.white",
            width: "max-content",
          }}
        >
          <Tab
            label="Upcoming Event"
            sx={{
              textTransform: "none",
              fontWeight: 700,
              fontSize: {
                xs: "14px",
                sm: "16px",
                md: "20px",
              }, 
              color: value === 0 ? "primary.main" : "#2e318c",
              minHeight: "43px",
              px: 2,
              py: 1,
              width: {
                xs: "160px",
                sm: "200px",
                md: "250px",
              }, borderRight: "1px solid #2E3192",
              fontFamily: "var(--font-body)",
            }}
          />

          <Tab
            label="Past Event"
            sx={{
              textTransform: "none",
              fontWeight: 700,
              fontSize: {
                xs: "14px",
                sm: "16px",
                md: "20px",
              },
              color: value === 1 ? "primary.main" : "#2e318c",
              minHeight: "43px",
              px: 2,
              py: 1,
              width: {
                xs: "160px",
                sm: "200px",
                md: "250px",
              }, 
              fontFamily: "var(--font-body)",
            }}
          />
        </Tabs>

        {/* Content */}
        <Box sx={{ mt: 6 }}>
          {value === 0 && (
            <>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, 1fr)",
                    md: "repeat(3, 1fr)",
                    lg: "repeat(4, 1fr)",
                  },
                  gap: 3,
                }}
              >
                {upcoming.length === 0 ? (
                  <Typography variant="body05">No upcoming events</Typography>
                ) : (
                  paginatedUpcoming.map((event) => (
                    <Link
                      href={`/event/${event.slug}`}
                      key={event.id}
                      style={{ textDecoration: "none" }}
                    >
                      <Box
                        sx={{
                          backgroundColor: "common.white",
                          height: "100%",
                          boxShadow: "0px 12px 16px -4px #10182812",
                          borderRadius: 3,
                          cursor: "pointer",
                          transition: "0.3s ease",
                          overflow: "hidden",

                          "&:hover": {
                            transform: "translateY(-4px)",
                            boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
                          },
                        }}
                      >
                        <Box
                          sx={{
                            height: {
                              xs: "200px",
                              sm: "180px",
                              md: "151px",
                            }, 
                            width: "100%",
                            position: "relative",
                          }}
                        >
                          <Image
                            src={getImageUrl(event.featuredImage?.url)}
                            fill
                            alt={event.pageTitle}
                            style={{ objectFit: "cover", borderRadius: "12px" }}
                          />
                        </Box>
                        <Box
                          sx={{
                            p: {
                              xs: 2,
                              sm: 2.5,
                              md: 3,
                            },
                          }}
                        > 
                        <Typography
                            variant="heading12"
                            component="h5"
                            sx={{ lineHeight: "normal" }}
                            pb={1.5}
                          >
                            {event.pageTitle}
                          </Typography>
                          <Typography
                            variant="body06"
                            component="p"
                            sx={{ lineHeight: "normal", color: "#64748b" }}
                          >
                            {new Date(event.eventDate).toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              },
                            )}
                          </Typography>
                        </Box>
                      </Box>
                    </Link>
                  ))
                )}
              </Box>

              {upcomingTotalPages > 1 && (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    mt: 5,
                  }}
                >
                  <Pagination
                    count={upcomingTotalPages}
                    page={upcomingPage}
                    onChange={(_, value) => {
                        setUpcomingPage(value);

                        eventsRef.current ?.scrollIntoView({ behavior: "smooth", block: "start", });
                    }}
                    color="primary"
                    shape="rounded"
                    sx={paginationStyles}
                  />
                </Box>
              )}
            </>
          )}

          {value === 1 && (
            <>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, 1fr)",
                    md: "repeat(3, 1fr)",
                    lg: "repeat(4, 1fr)",
                  }, gap: 3,
                }}
              >
                {past.length === 0 ? (
                  <Typography variant="body05">No past events</Typography>
                ) : (
                  paginatedPast.map((event) => (
                    <Link
                      key={event.id}
                      href={`/event/${event.slug}`}
                      style={{ textDecoration: "none" }}
                    >
                      <Box
                        sx={{
                          backgroundColor: "common.white",
                          height: "100%",
                          boxShadow: "0px 12px 16px -4px #10182812",
                          borderRadius: 3,
                          cursor: "pointer",
                          transition: "0.3s ease",
                          overflow: "hidden",

                          "&:hover": {
                            transform: "translateY(-4px)",
                            boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
                          },
                        }}
                      >
                        <Box
                          sx={{
                            height: {
                              xs: "200px",
                              sm: "180px",
                              md: "151px",
                            }, width: "100%",
                            position: "relative",
                          }}
                        >
                          <Image
                            src={getImageUrl(event.featuredImage?.url)}
                            fill
                            alt={event.pageTitle}
                            style={{ objectFit: "cover", borderRadius: "12px" }}
                          />
                        </Box>
                        <Box
                          sx={{
                            p: {
                              xs: 2,
                              sm: 2.5,
                              md: 3,
                            },
                          }}
                        >                          <Typography
                            variant="heading12"
                            component="h5"
                            sx={{ lineHeight: "normal" }}
                            pb={1.5}
                          >
                            {event.pageTitle}
                          </Typography>
                          <Typography
                            variant="body06"
                            component="p"
                            sx={{ lineHeight: "normal", color: "#64748b" }}
                          >
                            {new Date(event.eventDate).toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              },
                            )}
                          </Typography>
                        </Box>
                      </Box>
                    </Link>
                  ))
                )}
              </Box>

              {pastTotalPages > 1 && (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    mt: 5,
                  }}
                >
                  <Pagination
                    count={pastTotalPages}
                    page={pastPage}
                    onChange={(_, value) => {
                        setPastPage(value);
                        eventsRef.current ?.scrollIntoView({ behavior: "smooth", block: "start", });
                    }}
                    color="primary"
                    shape="rounded"
                    sx={paginationStyles}
                  />
                </Box>
              )}
            </>
          )}
        </Box>
      </Box>
    </Section>
  );
};

export default EventsTabs;
