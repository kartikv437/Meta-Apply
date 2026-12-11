"use client";

import { Box, Typography, Button, IconButton, Container } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useCompare } from "@/context/CompareContext";
import palette from "@/theme/palette";

const SLOTS = 3;

export default function CompareBar() {
  const { selected, toggleCompare, clearAll, openModal } = useCompare();

  if (selected.length === 0) return null;

  return (
    <Box
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1200,
        bgcolor: palette.common.white,
        borderTop: `2px solid ${palette.gray[100]}`,
        boxShadow: "0px -4px 12px rgba(0,0,0,0.1)",
        px: { xs: 2, md: "40px" },
        py: "18px",
        display: "flex",
        justifyContent: "center",
        overflowX: {xs: "none", lg: "auto"},
      }}>
    <Container maxWidth="lg" sx={{p: 0}}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          flexWrap: {xs: "wrap", lg: "nowrap"},
          gap: {xs: "20px", lg: "31px"},
          width: "100%",
          justifyContent: 'space-between'
        }}
      >
        {/* Title + count */}
        <Box
          sx={{
            flexShrink: 0,
            whiteSpace: "nowrap",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Typography
            variant="heading14"
            sx={{ color: palette.text.heading, lineHeight: "24px" }}
          >
            Compare Universities
          </Typography>
          <Typography
            variant="body06"
            sx={{ color: "#767797", lineHeight: "21px" }}
          >
            {selected.length} of {SLOTS} selected
          </Typography>
        </Box>

        {/* Slots — never wrap; scroll horizontally if too narrow */}
        <Box
          sx={{
            display: "flex",
            gap: "12px",
            flexWrap: "nowrap",
            flexShrink: 0,
            overflow: 'auto',
            maxWidth: '100%',
            pb: 1.5
          }}
        >
          {Array.from({ length: SLOTS }).map((_, i) => {
            const r = selected[i];
            if (!r) {
              return (
                <Box
                  key={`empty-${i}`}
                  sx={{
                    width: 233,
                    height: 78,
                    boxSizing: "border-box",
                    border: `1px solid ${palette.gray[100]}`,
                    borderRadius: "8px",
                    bgcolor: "#F5F5F5",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Typography variant="body05" sx={{ color: "#767797" }}>
                    Add university
                  </Typography>
                </Box>
              );
            }
            return (
              <Box
                key={r.id}
                sx={{
                  width: 265,
                  height: 78,
                  boxSizing: "border-box",
                  border: `1px solid ${palette.gray[100]}`,
                  borderRadius: "8px",
                  bgcolor: "#F5F5F5",
                  px: "12px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  flexShrink: 0,
                }}
              >
                <Box
                  sx={{
                    width: 31,
                    height: 31,
                    flexShrink: 0,
                    bgcolor: palette.common.white,
                    border: `1px solid ${palette.gray[100]}`,
                    borderRadius: "6px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                  }}
                >
                  {r.university.universityLogo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={r.university.universityLogo}
                      alt=""
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                      }}
                    />
                  ) : (
                    <Typography
                      sx={{
                        fontSize: 10,
                        fontWeight: 700,
                        color: palette.navyBlue[400],
                      }}
                    >
                      {r.university.universityName.slice(0, 3).toUpperCase()}
                    </Typography>
                  )}
                </Box>
                <Box sx={{ minWidth: 0, flex: 1 }}>
                  <Typography
                    sx={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "12px",
                      fontWeight: 600,
                      color: "#2E318C",
                      lineHeight: "21px",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                    }}
                  >
                    {r.university.universityName}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "var(--font-body)",
                      fontSize: "12px",
                      color: "#767797",
                      lineHeight: "18px",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {r.program.countryName || r.university.city}
                  </Typography>
                </Box>
                <IconButton
                  size="small"
                  onClick={() => toggleCompare(r)}
                  sx={{ p: 0.25, flexShrink: 0 }}
                >
                  <CloseIcon sx={{ fontSize: 16, color: "#767797" }} />
                </IconButton>
              </Box>
            );
          })}
        </Box>

        {/* Clear all + compare now */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: {xs: "start", lg: "start"},
            gap: "12px",
            flexShrink: 0,
            width: {xs: "100%", lg: "auto"}
          }}
        >
          <Typography
            onClick={clearAll}
            variant="heading14"
            sx={{
              color: "#E30C00",
              cursor: "pointer",
              userSelect: "none",
              whiteSpace: "nowrap",
              lineHeight: "22px",
            }}
          >
            CLEAR ALL
          </Typography>
          <Button
            variant="contained"
            disabled={selected.length < 2}
            onClick={openModal}
            sx={{
              bgcolor: selected.length < 2 ? "#FFC3DC" : palette.pink[400],
              borderRadius: "8px",
              textTransform: "none",
              px: "10px",
              py: "9px",
              minHeight: "36px",
              whiteSpace: "nowrap",
              flexShrink: 0,
              "&:hover": { bgcolor: palette.pink[500] },
              "&.Mui-disabled": { color: palette.common.white, opacity: 0.5 },
            }}
          >
            <Typography
              component="span"
              sx={{
                fontFamily: "var(--font-heading)",
                fontSize: "14px",
                fontWeight: 500,
                color: palette.common.white,
                lineHeight: "20px",
              }}
            >
              Compare Now &nbsp;›
            </Typography>
          </Button>
        </Box>
      </Box>
    </Container>
    </Box>
  );
}
