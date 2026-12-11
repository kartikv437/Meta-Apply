"use client";

import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  TextField,
  InputAdornment,
  Grid,
  Pagination,
  CircularProgress,
} from "@mui/material";
import { UniversityCourseRecord } from "@/types/university";
import {
  useUniversityFilters,
  UniversityFiltersInitialState,
} from "@/hooks/useUniversityFilters";
import { getFullCourseListings } from "@/lib/clientCourseListingsCache";
import FiltersSidebar from "./FiltersSidebar";
import CourseCard from "./CourseCard";
import Section from "@/components/common/Section";
import palette from "@/theme/palette";
import Link from "next/link";
import { paginationStyles } from "@/styles/pagination";
import { baseForm } from "@/config/forms/base.form";
import { universityForm } from "@/config/forms/university.form";
import { CompareProvider } from "@/context/CompareContext";
import CompareBar from "./CompareBar";
import CompareModal from "./CompareModal";
import { ApplySelectionProvider } from "@/context/ApplySelectionContext";
import ApplySelectionBar from "./ApplySelectionBar";

interface UniversityListingProps {
  records: UniversityCourseRecord[];
  initialFilters?: UniversityFiltersInitialState;
}

export default function UniversityListing({
  records,
  initialFilters,
}: UniversityListingProps) {
  const [allRecords, setAllRecords] = useState(records);
  const [isFullyLoaded, setIsFullyLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;

    getFullCourseListings()
      .then((full) => {
        if (!cancelled) {
          setAllRecords(full);
          setIsFullyLoaded(true);
        }
      })
      .catch((err) => {
        console.error(
          "[UniversityListing] Background full-dataset fetch failed:",
          err,
        );
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const filters = useUniversityFilters(allRecords, initialFilters);
  const {
    search,
    setSearch,
    filtered,
    paginated,
    page,
    setPage,
    totalPages,
    pageSize,
    destinations,
    categories,
    degrees,
    selectedIntakes,
  } = filters;

  const hasActiveFilters =
  destinations.length > 0 ||
  categories.length > 0 ||
  degrees.length > 0 ||
  selectedIntakes.length > 0;

  return (
     <ApplySelectionProvider>
     <CompareProvider>
      <Section spacing="none" sx={{ pt: 4, pb: 11 }}>
      <ul
        className="breadcrumb"
        style={{ display: "flex", gap: "4px", alignItems: "center" }}
      >
        <li>
          <Link href="/">
            <Typography color="#8B89A6" component="span" variant="body06">
              Home
            </Typography>
          </Link>
        </li>
        {/* <li style={{color: '#8B89A6'}}>/</li> */}
        <li>
          <Typography
            color="#8B89A6"
            component="span"
            variant="body05"
            sx={{ cursor: "context-menu" }}
          >
            /
          </Typography>
        </li>
        <li>
          <Typography
            color="#031621"
            component="span"
            variant="body06"
            sx={{ cursor: "context-menu" }}
          >
            University
          </Typography>
        </li>
      </ul>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          flexWrap: "wrap",
          pb: 4,
          mt: 1,
          borderBottom: "4px solid #F8F8F8",
        }}
      >
        <Box>
          <Typography
            variant="heading11"
            component="h1"
            sx={{ color: palette.navyBlue[400] }}
          >
            Explore: Best College &amp; Universities to Study Abroad
          </Typography>
          <Typography
            variant="body05"
            sx={{ color: palette.gray[600], mt: 1.8 }}
            component="p"
          >
            {isFullyLoaded ? (
              <Box sx={{ color: "#031621", fontWeight: 600 }} component="span">
                {filtered.length}
              </Box>
            ) : (
              <CircularProgress
                size={14}
                thickness={5}
                sx={{ color: palette.pink[400] }}
              />
            )}{" "}
            result{filtered.length === 1 ? "" : "s"} found
          </Typography>
        </Box>

        <TextField
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by University or Program name"
          sx={{
            width: { xs: "100%", sm: "380px" },
            "& .MuiOutlinedInput-root": {
              height: "46px",
              borderRadius: "8px",
            },
            "& .MuiOutlinedInput-input": {
              fontFamily: "var(--font-heading)",
              fontSize: "14px",
              fontWeight: 400,
              lineHeight: "20px",
              letterSpacing: 0,
              color: palette.text.heading,
              "&::placeholder": {
                color: palette.text.heading,
                opacity: 1,
              },
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/Icon.svg"
                  alt=""
                  width={20}
                  height={20}
                  style={{ display: "block" }}
                />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      <Grid
        container
        spacing={{ xs: 2, md: 3, lg: 8, xl: 10 }}
        // mt={4}
        sx={{ flexWrap: { xs: "wrap", md: "nowrap" } }}
      >
        <Grid
          sx={{
            width: { xs: "100%", md: "220px", lg: "330px" },
            flexShrink: 0,
          }}
        >
          <FiltersSidebar filters={filters} />
        </Grid>

        <Grid
          sx={{
            flex: 1,
            minWidth: 0,
            mt: 4,
          }}
        >
          <ApplySelectionBar />
          
          <Typography
            variant="heading11"
            sx={{
              pb: 1,
              mb: 2,
              position: "relative",
              fontSize: {xs: 20, md: 22, lg: 24},

              "&: before": {
                position: "absolute",
                content: '""',
                height: "2px",
                width: "60px",
                background: "#FFAD33",
                bottom: "0",
                left: 0,
              },
            }}
          >
            {hasActiveFilters ? "Matched University & Courses" : "University & Courses"}
          </Typography>

          {/* alignItems="stretch" (the Grid default) only stretches items that are
              themselves flex containers, so each cell below is made display:flex
              and CourseCard is given height:100% — that's what makes every card
              in a row match the tallest one instead of hugging its own content. */}
          <Grid
            container
            columnSpacing={{ xs: 2, lg: 3 }}
            rowSpacing={{ xs: 3, lg: 4 }}
            alignItems="stretch"
            mt={4.5}
          >
            {paginated.map((r) => (
              <Grid
                size={{ xs: 12, md: 6 }}
                key={r.id}
                sx={{ display: "flex" }}
              >
                <CourseCard record={r} formSchema={universityForm} />
              </Grid>
            ))}
            {filtered.length === 0 && (
              <Grid size={{ xs: 12 }}>
                <Typography
                  variant="body05"
                  sx={{ color: palette.gray[400], textAlign: "center", py: 5 }}
                >
                  No courses match the selected filters.
                </Typography>
              </Grid>
            )}
          </Grid>

          {/* <Typography component="p" variant="body06" mt={3}>
            <b>Please note :</b>  All information is sourced from web and the data may vary—kindly refer to official university websites for the most accurate details.
          </Typography> */}

          {totalPages > 1 && (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
              <Pagination
                count={totalPages}
                page={page}
                onChange={(_, value) => setPage(value)}
                sx={paginationStyles}
              />
            </Box>
          )}
        </Grid>
      </Grid>
    </Section>
    <CompareBar />
    <CompareModal />
     </CompareProvider>
     </ApplySelectionProvider>
  );
}
