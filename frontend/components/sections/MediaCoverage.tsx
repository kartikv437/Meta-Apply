"use client";

import { useEffect, useState, useRef } from "react";
import { Box, Typography, Divider, Pagination } from "@mui/material";
import Link from "next/link";
import { getServices } from "@/services/httpServices";
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";

/* ================= TYPES ================= */

type Coverage = {
  id: number;
  title?: string;
  media_url?: string;
  published_date?: string;
  channel?: string;
};

/* ================= HELPER ================= */

const isValidUrl = (url?: string) => {
  if (!url) return false;
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

/* ================= COMPONENT ================= */

type Props = {
  initialData?: Coverage[];
  initialTotalPages?: number;
};

export default function MediaCoverage({ initialData = [], initialTotalPages = 1 }: Props) {
  const [data, setData] = useState<Coverage[]>(initialData);
  const [loading, setLoading] = useState(false);

  // pagination state
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(initialTotalPages);

  const coverageRef = useRef<HTMLDivElement>(null);

  const pageSize = 20;

  /* ================= FETCH ================= */

  const fetchData = async () => {
    try {
      setLoading(true);

      const res = await getServices("/media-coverages", {
        sort: ["published_date:desc", "id:desc"],
        pagination: {
          page,
          pageSize,
        },
      });

      if (!res?.isSuccess) {
        setLoading(false);
        return;
      }

      // Strapi v5 structure
      const items = res?.data?.data || [];
      const meta = res?.data?.meta?.pagination;

      setData(items);
      setTotalPages(meta?.pageCount || 1);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  /* ================= EFFECT ================= */

  useEffect(() => {
    if (page !== 1) {
      fetchData();
    }
  }, [page]);

  /* ================= UI ================= */

  return (
    <div ref={coverageRef} style={{ scrollMarginTop: '100px' }}>
      <Section
        spacing="lg"
        sx={{
          px: {
            xs: 2,
            sm: 3,
            md: 4,
            lg: 0,
          },
        }}
      >
        <Box>
          <SectionHeader title="Coverage" />

          <Box>
            {/* LOADING */}
            {loading && data.length === 0 && (
              <Typography component="p" variant="body05">
                Loading coverage...
              </Typography>
            )}

            {/* EMPTY */}
            {!loading && data.length === 0 && (
              <Typography component="p" variant="body05">
                No media coverage found
              </Typography>
            )}

            {/* LIST */}
            {data.map((item) => {
              const validLink = isValidUrl(item.media_url);

              return (
                <Box key={item.id} pb={2}>
                  {/* TITLE */}
                  {validLink ? (
                    <Link
                      href={item.media_url as string}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'block',
                        width: 'fit-content',
                        maxWidth: '100%',
                        textDecoration: 'none',
                      }}
                    >
                      <Typography
                        variant="body05"
                        component="p"
                        fontWeight={500}
                        sx={{
                          color: 'secondary.main',
                          cursor: 'pointer',
                          wordBreak: 'break-word',
                          transition: 'opacity .2s ease',

                          '&:hover': {
                            opacity: 0.8,
                          },
                        }}
                      >
                        {item.title}
                      </Typography>
                    </Link>
                  ) : (
                    <Typography
                      variant="body05"
                      component="p"
                      fontWeight={500}
                      sx={{
                        color: 'secondary.main',
                        wordBreak: 'break-word',
                      }}
                    >
                      {item.title}
                    </Typography>
                  )}

                  {/* DATE + CHANNEL */}
                  <Box
                    mt={1}
                    sx={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      gap: {
                        xs: 1,
                        sm: 2,
                        md: 3,
                      },
                    }}
                  >
                    <Typography
                      variant="body05"
                      color="#64748b"
                      fontWeight={500}
                      component="p"
                    >
                      {item.published_date
                        ? new Date(item.published_date).toLocaleDateString(
                          'en-GB',
                          {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                          }
                        )
                        : ''}
                    </Typography>

                    <Typography
                      variant="body05"
                      color="#64748b"
                      fontWeight={500}
                      component="p"
                    >
                      {item.channel || '-'}
                    </Typography>
                  </Box>

                  <Divider
                    sx={{
                      mt: 2,
                      borderColor: '#ccc',
                    }}
                  />
                </Box>
              );
            })}

            {/* PAGINATION */}
            {!loading && totalPages > 1 && (
              <Box
                mt={{
                  xs: 4,
                  md: 5,
                }}
                display="flex"
                justifyContent="center"
              >
                <Pagination
                  count={totalPages}
                  page={page}
                  onChange={(_, value) => {
                    setPage(value);

                    coverageRef.current?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start',
                    });
                  }}
                  color="primary"
                  siblingCount={0}
                  boundaryCount={1}
                  shape="rounded"
                  sx={{
                    '& .MuiTouchRipple-root': {
                      display: 'none',
                    },

                    '& .MuiPagination-ul': {
                      gap: {
                        xs: '4px',
                        sm: '6px',
                        md: '8px',
                      },
                      flexWrap: 'wrap',
                      justifyContent: 'center',
                    },

                    '& .MuiPaginationItem-root': {
                      fontFamily: 'var(--font-body)',
                      fontSize: {
                        xs: '11px',
                        sm: '12px',
                      },
                      fontWeight: 600,
                      color: 'text.primary',
                      border: '1px solid #F1F0F4',

                      height: {
                        xs: 30,
                        sm: 32,
                      },

                      width: {
                        xs: 30,
                        sm: 32,
                      },

                      minWidth: {
                        xs: 30,
                        sm: 32,
                      },

                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      borderRadius: '50%',

                      '&:hover': {
                        backgroundColor: 'transparent',
                        border: '1px solid #FF3185',
                      },
                    },

                    '& .MuiPaginationItem-root.Mui-selected': {
                      backgroundColor: 'primary.main',
                      color: 'common.white',
                    },
                  }}
                />
              </Box>
            )}
          </Box>
        </Box>
      </Section>
    </div>
  );
}
