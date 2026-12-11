"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import {
  Box,
  Grid,
  Pagination,
  Typography,
  CircularProgress,
} from "@mui/material";

import Section from "@/components/common/Section";
import BlogCard from "../blogs/BlogCard";
import SectionHeader from "@/components/common/SectionHeader";
import { paginationStyles } from "@/styles/pagination";
import AuthorsSidebar from "./Sidebar";
import { useMediaQuery, useTheme } from "@mui/material";

type Props = {
  initialBlogs: any[];
  authors: any[];
  totalPages: number;
  totalCount: number;
  currentAuthorId?: number;

  title?: string;
  highlight?: string;
  showPagination?: boolean;

  endpoint?: string;
  pageSize?: number;
  authorId?: number;
};


export default function Blogs({
  initialBlogs,
  authors,
  totalPages,
  currentAuthorId,
  title = "All",
  highlight = "Blogs",
  showPagination = true,
  endpoint = "/api/blogs",
  authorId,
  pageSize,
}: Props) {
  const [debouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [blogs, setBlogs] = useState(initialBlogs);
  const [pageCount, setPageCount] = useState(totalPages);
  const [loading, setLoading] = useState(false);
  const hasPaginated = useRef(false);

  const isFirstRender = useRef(true);
  // const discoverRef = useRef<HTMLDivElement>(null);
  const theme = useTheme();

  const isDesktop = useMediaQuery(theme.breakpoints.up("lg"));

  const ITEMS_PER_PAGE = isDesktop ? 16 : 6;

  const fetchPage = useCallback(
    async (pageNum: number, query: string) => {
      if (!showPagination) return;

      setLoading(true);

      try {
        const params = new URLSearchParams({
          page: String(pageNum),
          pageSize: String(pageSize ?? ITEMS_PER_PAGE),
          ...(authorId && {
            authorId: String(authorId),
          }),
        });

        const res = await fetch(`${endpoint}?${params}`);
        const data = await res.json();

        setBlogs(data.blogs);
        setPageCount(data.pageCount);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    },
    [showPagination, endpoint, pageSize, ITEMS_PER_PAGE]
  );

  useEffect(() => {
    if (!showPagination || loading) return;

    if (!hasPaginated.current) return;

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [blogs, loading, showPagination]);

  useEffect(() => {
    setPage(1);
  }, [ITEMS_PER_PAGE]);

  useEffect(() => {
    if (!showPagination) return;

    setPage(1);
  }, [debouncedSearch, showPagination]);

  useEffect(() => {
    if (!showPagination) return;

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    fetchPage(page, debouncedSearch);
  }, [page, debouncedSearch, fetchPage, showPagination]);

  const handlePageChange = (
    _: React.ChangeEvent<unknown>,
    value: number
  ) => {
    hasPaginated.current = true;
    setPage(value);
  };
  return (
    <div
      // ref={discoverRef}
      // style={{
      //   scrollMarginTop: "80px",
      // }}
    >
      <Section
        spacing="md"
        // sx={{
        //   pt: {
        //     xs: "48px !important",
        //     md: "64px !important",
        //   },
        //   pb: {
        //     xs: "48px !important",
        //     md: "64px !important",
        //   },
        // }}
      >
        <Box
          mb={{
            xs: "30px",
            md: "40px",
          }}
          sx={{
            display: "flex",
            flexDirection: {
              xs: "column",
              sm: "row",
            },
            alignItems: {
              xs: "flex-start",
              sm: "center",
            },
            justifyContent: "space-between",
            gap: {
              xs: 2,
              sm: 3,
            },
          }}
        >
          <SectionHeader
            title={title}
            highlight={highlight}
            mb="0"
          />
        </Box>

        <Grid
          container
          spacing={{
            xs: 5,
            md: 0,
          }}
          columnSpacing={{
            xs: "2em",
            lg: "3em",
          }}
        >
          {/* LEFT */}
          <Grid
            size={{
              xs: 12,
              lg: 8,
            }}
          >
            {loading ? (
              <Box
                display="flex"
                justifyContent="center"
                py={10}
              >
                <CircularProgress
                  sx={{
                    color: "#ff2d8d",
                  }}
                />
              </Box>
            ) : (
              <>
                <Grid
                  container
                  spacing={{
                    xs: 2.5,
                    sm: 3,
                    md: 4,
                  }}
                >
                  {blogs.map((blog: any) => (
                    <Grid
                      key={blog.id}
                      size={{
                        xs: 12,
                        sm: 6,
                      }}
                    >
                      <BlogCard blog={blog} />
                    </Grid>
                  ))}
                </Grid>

                {blogs.length === 0 && (
                  <Box
                    py={10}
                    textAlign="center"
                  >
                    <Typography color="text.secondary">
                      No blogs found.
                    </Typography>
                  </Box>
                )}

                {showPagination && pageCount > 1 && (
                  <Box
                    mt={{
                      xs: 4,
                      md: 5,
                    }}
                    display="flex"
                    justifyContent="center"
                  >
                    <Pagination
                      count={pageCount}
                      page={page}
                      color="primary"
                      siblingCount={0}
                      boundaryCount={1}
                      onChange={handlePageChange}
                      sx={paginationStyles}
                    />
                  </Box>
                )}
              </>
            )}
          </Grid>

          {/* RIGHT */}
          <Grid
            size={{
              xs: 12,
              lg: 4,
            }}
            sx={{
              mt: {
                xs: 1,
                lg: 0,
              },
            }}
          >
            <AuthorsSidebar
              authors={authors}
              excludeAuthorId={currentAuthorId}
            />
          </Grid>
        </Grid>
      </Section>
    </div>
  );
}