import { useMemo, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  Stack,
  Divider,
  TextField,
  InputAdornment,
  Popover,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import FilterCheckbox from "@/components/common/FilterCheckbox";
import FilterPill from "@/components/common/FilterPill";
import { useUniversityFilters } from "@/hooks/useUniversityFilters";

type FiltersState = ReturnType<typeof useUniversityFilters>;

interface FiltersSidebarProps {
  filters: FiltersState;
}

const DEGREE_DISPLAY_LABELS: Record<string, string> = {
  Medical: "Medical",
};

function PillToggle({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <Button
      onClick={onClick}
      variant={active ? "contained" : "outlined"}
      size="small"
      sx={{
        textTransform: "none",
        color: "#fff",
        background: "transparent",
        border: "1px solid #D0D0D0",
        borderRadius: "8px",
        fontSize: { xs: 12, sm: 13, md: 12, lg: 14 },
        minWidth: 'auto',
        fontWeight: 400,
        px: { xs: 1.25, sm: 1.5, lg: 1.65 },
        flexShrink: 0,
        "&.MuiButton-contained": {
          color: "#fff",
          bgcolor: "#FF3185",
          borderColor: "#FF3185",
        },
        "&.MuiButton-outlined": {
          color: "text.secondary",
          bgcolor: "transparent",
          borderColor: "grey.300",
        },
        ...(active
          ? {
              bgcolor: "#FF3185",
              borderColor: "#FF3185",
              "&:hover": { bgcolor: "#db2777" },
            }
          : { borderColor: "grey.300", color: "text.secondary" }),
      }}
    >
      {label}
    </Button>
  );
}

function ScrollablePillRow({ children }: { children: React.ReactNode }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: { xs: "nowrap", md: "wrap" },
        gap: { xs: 1, sm: 1.5 },
        overflowX: { xs: "auto", md: "visible" },
        overflowY: "hidden",
        pb: { xs: 1, md: 0 },
        pr: { xs: 2, md: 0 },
        boxSizing: "content-box",
        scrollbarWidth: "thin",
        "&::-webkit-scrollbar": {
          height: 4,
        },
        "&::-webkit-scrollbar-thumb": {
          backgroundColor: "#D0D0D0",
          borderRadius: 4,
        },
        // fade hint at the edge on mobile to imply more content
        WebkitMaskImage: {
          xs: "linear-gradient(to right, #000 calc(100% - 16px), transparent 100%)",
          sm: "none",
        },
      }}
    >
      {children}
    </Box>
  );
}
function MobileDropdownFilter({
  label,
  placeholder,
  countLabel,
  children,
}: {
  label: string;
  placeholder: string;
  countLabel?: string;
  children: React.ReactNode;
}) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const open = Boolean(anchorEl);

  return (
    <Box sx={{ width: "100%", minWidth: 0 }}>
      <Typography
        variant="heading14"
        sx={{
          fontWeight: 600,
          color: "#2E3185",
          textDecoration: "none",
          display: "block",
          mb: 1.5,
          fontSize: 13,
        }}
      >
        {label}
      </Typography>
      <Box
        onClick={(e) => setAnchorEl(e.currentTarget)}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          border: "1px solid #7D7B9B",
          borderRadius: "10px",
          bgcolor: "#fff",
          px: 1.5,
          py: 1.1,
          cursor: "pointer",
          minWidth: 0,
        }}
      >
        <Typography
          title={countLabel ?? placeholder}
          sx={{
            fontSize: 12,
            color: countLabel ? "#031621" : "text.disabled",
            fontFamily: "var(--font-heading)",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            minWidth: 0,
          }}
        >
          {countLabel ?? placeholder}
        </Typography>
        <Box
          sx={{
            width: 26,
            height: 26,
            flexShrink: 0,
            borderRadius: "7px",
            bgcolor: "#E6EFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            ml: 1,
          }}
        >
          <KeyboardArrowDownIcon
            sx={{
              fontSize: 16,
              transform: open ? "rotate(180deg)" : "none",
              transition: "transform 0.15s ease",
            }}
          />
        </Box>
      </Box>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        marginThreshold={8}
        slotProps={{
          paper: {
            sx: {
              width: anchorEl ? anchorEl.offsetWidth : undefined,
              maxWidth: "calc(100vw - 32px)",
              maxHeight: 280,
              borderRadius: "10px",
              p: 1.5,
              mt: 0.5,
              overflowY: "auto",
              overflowX: "hidden",
            },
          },
        }}
      >
        {children}
      </Popover>
    </Box>
  );
}

export default function FiltersSidebar({ filters }: FiltersSidebarProps) {
  const {
    destinations,
    categories,
    degrees,
    selectedIntakes,
    destinationOptions,
    categoryOptions,
    intakeOptions,
    degreeOptions,
    toggleDestination,
    toggleCategory,
    toggleDegree,
    toggleIntake,
    clearAll,
  } = filters;

  const activePills = [
    ...destinations.map((d) => ({
      label: d,
      clear: () => toggleDestination(d),
    })),
    ...categories.map((c) => ({ label: c, clear: () => toggleCategory(c) })),
    ...degrees.map((d) => ({
      label: DEGREE_DISPLAY_LABELS[d] ?? d,
      clear: () => toggleDegree(d),
    })),
    ...selectedIntakes.map((i) => ({ label: i, clear: () => toggleIntake(i) })),
  ];
  const [courseSearch, setCourseSearch] = useState("");
  const visibleCategoryOptions = useMemo(() => {
    const q = courseSearch.trim().toLowerCase();
    if (!q) return categoryOptions;
    return categoryOptions.filter((c) => c.toLowerCase().includes(q));
  }, [categoryOptions, courseSearch]);

  const destinationsSummary =
    destinations.length > 0 ? destinations.join(", ") : undefined;

  const coursesSummary =
    categories.length > 0 ? categories.join(", ") : undefined;

  return (
    <Paper
      variant="outlined"
        sx={{
          borderColor: "transparent",
          alignSelf: "flex-start",
          width: "100%",
          maxWidth: "100%",
          position: "sticky",
          pr: 1,
          top: { xs: 0, md: 94, lg: 102 },
          maxHeight: { xs: "none", md: "calc(100vh - 100px)" },
          overflowY: { xs: "visible", md: "auto" },
          zIndex: 1,

          scrollbarWidth: "thin",
          scrollbarColor: "#D0D0D0 transparent",

          "&::-webkit-scrollbar": {
            width: "4px",
          },
          "&::-webkit-scrollbar-track": {
            background: "transparent",
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "#D0D0D0 !important",
            borderRadius: "4px",
          },
          background: '#F8FEFF',
        }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: { xs: 0, sm: 2.4, md: 2.8 },
        }}
      >
        <Typography component="h6" variant="heading12" sx={{ fontSize: { xs: 13, sm: 14 }, px: '20px', pt: '24px' }}>
          FILTERS
        </Typography>
        {activePills.length > 0 && (
          <Button
            onClick={clearAll}
            sx={{
              textTransform: "none",
               fontSize: { xs: 12, sm: 13, md: 14 },
              fontFamily: "var(--font-heading)",
              fontWeight: 600,
              color: "#FF1B0E",
              minWidth: 0,
              p: 0,
              pr: 1,
              mt: '24px'
            }}
          >
            CLEAR ALL
          </Button>
        )}
      </Box>

      {activePills.length > 0 ? (
        <Stack
          direction="row"
          columnGap={{ xs: 0.75, sm: 1 }}
          flexWrap="wrap"
          rowGap={{ xs: 1, sm: 1.5 }}
          mb={{ xs: 1, sm: 3, md: 3.5 }}
          sx={{px:'20px'}}
          mt={{ xs: 1, md: 0 }}
        >
          {activePills.map((p, idx) => (
            <FilterPill
              key={`${p.label}-${idx}`}
              label={p.label}
              onRemove={p.clear}
            />
          ))}
        </Stack>
      ) : (
        <Typography
          variant="body06"
          component='p'
          sx={{ color: "text.disabled",mb: { xs: 0, sm: 3, md: 3.5 },
            fontSize: { xs: 12, sm: 13, md: 14 },px: '20px'}}
        >
          No filters applied
        </Typography>
      )}

      <Box mb={{xs:0,md:2}} sx={{ background: "#F8FEFF" }} px={{ xs: 1.5, sm: 2, md: 2.5 }}
        py={{ xs: 2, sm: 2.5, md: 3 }}>
        <Typography
          variant="heading14"
          sx={{
            fontWeight: 600,
            color: "#2E3185",
            textDecoration: { xs: "none", md: "underline" },
            display: "block",
            mb: { xs: 1.5, sm: 2, md: 2.5 },
            fontSize: { xs: 13, sm: 14 },
          }}
        >
          <Box component="span" sx={{ display: { md: "none" } }}>DEGREE</Box>
          <Box component="span" sx={{ display: { xs: "none", md: "inline" } }}>DEGREE*</Box>
        </Typography>
         <ScrollablePillRow>
          {degreeOptions.map((d) => (
            <PillToggle
              key={d}
              label={DEGREE_DISPLAY_LABELS[d] ?? d}
              active={degrees.includes(d)}
              onClick={() => toggleDegree(d)}
            />
          ))}
        </ScrollablePillRow>
      </Box>

      <Box
        sx={{
          display: { xs: "flex", md: "none" },
          gap: 1.5,
          mb: {md:2},
          px: 1.5,
        }}
      >
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <MobileDropdownFilter
            label="DESTINATIONS"
            placeholder="Choose Destinations"
            countLabel={destinationsSummary}
          >
            <Box sx={{ display: "flex", flexDirection: "column" }}>
              {destinationOptions.map((d) => (
                <FilterCheckbox
                  key={d}
                  label={d}
                  checked={destinations.includes(d)}
                  onChange={() => toggleDestination(d)}
                />
              ))}
            </Box>
          </MobileDropdownFilter>
        </Box>

        <Box sx={{ flex: 1, minWidth: 0 }}>
          <MobileDropdownFilter
            label="COURSES"
            placeholder="Choose Courses"
            countLabel={coursesSummary}
          >
            <TextField
              value={courseSearch}
              onChange={(e) => setCourseSearch(e.target.value)}
              placeholder="Search courses"
              fullWidth
              size="small"
              sx={{
                mb: 1.5,
                "& .MuiOutlinedInput-root": {
                  borderRadius: 0,
                  p: "0",
                  "& fieldset": { border: "none" },
                  borderBottom: "1px solid #D0D0D0",
                },
                "& .MuiOutlinedInput-root.Mui-focused": {
                  "& fieldset": { border: "none" },
                  borderBottom: "1.5px solid #BBBBBB",
                },
                "& .MuiInputBase-input": {
                  fontFamily: "var(--font-heading)",
                  fontSize: "12px",
                  padding: "6px 0",
                },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ fontSize: 16, color: "text.disabled" }} />
                  </InputAdornment>
                ),
              }}
            />
            <Box sx={{ display: "flex", flexDirection: "column" }}>
              {visibleCategoryOptions.length === 0 ? (
                <Typography
                  variant="caption"
                  sx={{ color: "text.disabled", fontStyle: "italic" }}
                >
                  No courses match "{courseSearch}".
                </Typography>
              ) : (
                visibleCategoryOptions.map((c, idx) => (
                  <FilterCheckbox
                    key={`${c}-${idx}`}
                    label={c}
                    checked={categories.includes(c)}
                    onChange={() => toggleCategory(c)}
                  />
                ))
              )}
            </Box>
          </MobileDropdownFilter>
        </Box>
      </Box>


      <Box
        mb={2}
        sx={{ background: "#F8FEFF", display: { xs: "none", md: "block" } }}
        px={{ md: 2.5 }}
        py={{ md: 3 }}
      >
        <Typography
          variant="heading14"
          sx={{
            fontWeight: 600,
            color: "#2E3185",
            textDecoration: "underline",
            display: "block",
            mb: { md: 2.5 },
            fontSize: 14,
          }}
        >
          DESTINATION*
        </Typography>
        <Box
          sx={{
            maxHeight: { md: 130, lg: 220 },
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            scrollbarWidth: "thin",
          }}
        >
          {destinationOptions.map((d) => (
            <FilterCheckbox
              key={d}
              label={d}
              checked={destinations.includes(d)}
              onChange={() => toggleDestination(d)}
            />
          ))}
        </Box>
      </Box>

      <Box
        mb={2}
        sx={{ background: "#F8FEFF", display: { xs: "none", md: "block" } }}
        px={{ md: 2.5 }}
        py={{ md: 3 }}
      >
        <Typography
          variant="heading14"
          sx={{
            fontWeight: 600,
            color: "#2E3185",
            textDecoration: "underline",
            display: "block",
            mb: { md: 2.5 },
            fontSize: 14,
          }}
        >
          COURSES*
        </Typography>
        <TextField
          value={courseSearch}
          onChange={(e) => setCourseSearch(e.target.value)}
          placeholder="Search courses"
          fullWidth
          size="small"
          sx={{
            mb: 2,
            "& .MuiOutlinedInput-root": {
              borderRadius: 0,
              p: "0",
              "& fieldset": {
                border: "none",
              },
              borderBottom: "1px solid #D0D0D0",
            },
            "& .MuiOutlinedInput-root.Mui-focused": {
              "& fieldset": {
                border: "none",
              },
              borderBottom: "1.5px solid #BBBBBB",
            },
            "& .MuiInputBase-input": {
              fontFamily: "var(--font-heading)",
              fontSize: "14px",
              padding: "6px 0",
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ fontSize: 16, color: "text.disabled" }} />
              </InputAdornment>
            ),
          }}
        />
        <Box
          sx={{
            maxHeight: { md: 130, lg: 220 },
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            scrollbarWidth: "thin",
          }}
        >
          {visibleCategoryOptions.length === 0 ? (
            <Typography
              variant="caption"
              sx={{ color: "text.disabled", fontStyle: "italic" }}
            >
              No courses match "{courseSearch}".
            </Typography>
          ) : (
            visibleCategoryOptions.map((c, idx) => (
              <FilterCheckbox
                key={`${c}-${idx}`}
                label={c}
                checked={categories.includes(c)}
                onChange={() => toggleCategory(c)}
              />
            ))
          )}
        </Box>
      </Box>

      {/* INTAKES — fixed Jan–Dec option list. Matching runs against the
          real university.availableIntake field, split into months. */}
      <Box mb={{md:2}} sx={{ background: "#F8FEFF" }} px={{ xs: 1.5, sm: 2, md: 2.5 }}
        py={{ xs: 2, sm: 2.5, md: 3 }}>
        <Typography
          variant="heading14"
          sx={{
            fontWeight: 600,
            color: "#2E3185",
            textDecoration: { xs: "none", md: "underline" },
            display: "block",
            mb: { xs: 1.5, sm: 2, md: 2.5 },
            fontSize: { xs: 13, sm: 14 },
          }}
        >
          <Box component="span" sx={{ display: { md: "none" } }}>INTAKES</Box>
          <Box component="span" sx={{ display: { xs: "none", md: "inline" } }}>INTAKES*</Box>
        </Typography>
        <ScrollablePillRow>
          {intakeOptions.map((i) => (
            <PillToggle
              key={i}
              label={i}
              active={selectedIntakes.includes(i)}
              onClick={() => toggleIntake(i)}
            />
          ))}
        </ScrollablePillRow>
      </Box>
    </Paper>
  );
}
