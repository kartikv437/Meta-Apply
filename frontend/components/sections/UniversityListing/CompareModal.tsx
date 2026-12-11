"use client";

import { Modal, Box, Typography, IconButton, Button } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { useCompare } from "@/context/CompareContext";
import palette from "@/theme/palette";
import { useFormPopup } from "@/context/FormPopupContext";
import { universityForm } from "@/config/forms/university.form";

function formatFee(
  value: number | null,
  currency: string | null,
): string | null {
  if (value === null || value === undefined) return null;
  return currency
    ? `${value.toLocaleString()} ${currency}`
    : `${value.toLocaleString()}`;
}

const rowSx = {
  display: "flex",
  borderBottom: `1px solid ${palette.gray[100]}`,
  "&:last-of-type": { borderBottom: "none" },
};

const labelCellSx = {
  width: { xs: 130, md: 200 },
  flexShrink: 0,
  bgcolor: "#F9F9F9",
  borderRight: `1px solid ${palette.gray[100]}`,
  display: "flex",
  alignItems: "center",
  px: "20px",
  py: "24px",
};

const valueCellSx = {
  flex: 1,
  minWidth: 220,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center" as const,
  px: 2,
  py: "24px",
  borderRight: `1px solid ${palette.gray[100]}`,
  "&:last-of-type": { borderRight: "none" },
};

export default function CompareModal() {
  const { selected, isModalOpen, closeModal } = useCompare();
  const { openForm } = useFormPopup();

  if (selected.length === 0) return null;

  return (
    <Modal open={isModalOpen} onClose={closeModal}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          bgcolor: palette.common.white,
          borderRadius: "16px",
          width: { xs: "95%", md: "90%" },
          maxWidth: 1103,
          maxHeight: "88vh",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0px 20px 60px rgba(0,0,0,0.3)",
        }}
      >
        {/* Header */}
        <Box
          sx={{
            background: `linear-gradient(90deg, ${palette.navyBlue[400]}, ${palette.navyBlue[700]})`,
            px: 3,
            py: "20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
          }}
        >
          <Typography
            variant="heading13"
            sx={{ color: palette.common.white, fontSize: "20px" }}
          >
            University Comparison
          </Typography>
          <IconButton
            onClick={closeModal}
            sx={{
              bgcolor: "rgba(255,255,255,0.15)",
              width: 36,
              height: 36,
              "&:hover": { bgcolor: "rgba(255,255,255,0.25)" },
            }}
          >
            <CloseIcon sx={{ color: palette.common.white, fontSize: 18 }} />
          </IconButton>
        </Box>

        {/* Body */}
        <Box sx={{ overflow: "auto", flex: 1 }}>
          <Box sx={{ minWidth: 200 + selected.length * 220 }}>
            {/* UNIVERSITY */}
            <Box
              sx={{
                ...rowSx,
                position: { xs: "sticky", md: "sticky" },
                top: 0,
                zIndex: 6,
                background: "#fff",
              }}
            >
              <Box
                sx={{
                   ...labelCellSx,
                  position: { xs: "sticky", md: "none" },
                  left: 0,
                  zIndex: 5,
                }}
              >
                <Typography
                  variant="heading15"
                  sx={{ color: palette.text.heading, fontSize: "14px" }}
                >
                  UNIVERSITY
                </Typography>
              </Box>
              {selected.map((r) => (
                <Box
                  key={r.id}
                  sx={{
                    ...valueCellSx,
                    flexDirection: "column",
                    gap: "8px",
                    background:
                      "linear-gradient(180deg, #FFF6FA 0%, #FFFFFF 100%)",
                  }}
                >
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: "8px",
                      bgcolor: palette.common.white,
                      border: `1px solid ${palette.gray[100]}`,
                      boxShadow: "0px 4px 4px rgba(193,193,193,0.25)",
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
                          fontSize: 12,
                          fontWeight: 700,
                          color: palette.navyBlue[400],
                        }}
                      >
                        {r.university.universityName.slice(0, 3).toUpperCase()}
                      </Typography>
                    )}
                  </Box>
                  <Typography
                    variant="heading15"
                    sx={{
                      fontSize: "14px",
                      color: "#2E318C",
                      textAlign: "center",
                    }}
                  >
                    {r.university.universityName}
                  </Typography>
                </Box>
              ))}
            </Box>

            {/* Location */}
            <Box sx={rowSx}>
             <Box
                sx={{
                  ...labelCellSx,
                  position: { xs: "sticky", md: "none" },
                  left: 0,
                  zIndex: 5,
                }}
              >
                <Typography
                  variant="body06"
                  sx={{ fontWeight: 600, color: palette.text.heading }}
                >
                  Location
                </Typography>
              </Box>
              {selected.map((r) => (
                <Box key={r.id} sx={valueCellSx}>
                  <Typography
                    variant="body06"
                    sx={{ color: palette.text.heading }}
                  >
                    {r.university.city ? `${r.university.city}, ` : ""}
                    {r.program.countryName || "—"}
                  </Typography>
                </Box>
              ))}
            </Box>

            {/* Campus */}
            <Box sx={rowSx}>
             <Box
                sx={{
                  ...labelCellSx,
                  position: { xs: "sticky", md: "none" },
                  left: 0,
                  zIndex: 5,
                }}
              >
                <Typography
                  variant="body06"
                  sx={{ fontWeight: 600, color: palette.text.heading }}
                >
                  Campus
                </Typography>
              </Box>
              {selected.map((r) => (
                <Box key={r.id} sx={valueCellSx}>
                  <Typography
                    variant="body06"
                    sx={{ color: palette.text.heading }}
                  >
                    {r.university.city || "—"}
                  </Typography>
                </Box>
              ))}
            </Box>

            {/* Course */}
            <Box sx={rowSx}>
              <Box
                sx={{
                  ...labelCellSx,
                  position: { xs: "sticky", md: "none" },
                  left: 0,
                  zIndex: 5,
                }}
              >
                <Typography
                  variant="body06"
                  sx={{ fontWeight: 600, color: palette.text.heading }}
                >
                  Course
                </Typography>
              </Box>
              {selected.map((r) => (
                <Box key={r.id} sx={valueCellSx}>
                  <Typography
                    variant="body06"
                    sx={{ fontWeight: 600, color: "#2E3185" }}
                  >
                    {r.program.name || r.program.degreeName || "—"}
                  </Typography>
                </Box>
              ))}
            </Box>

            {/* Tuition Fee */}
            <Box sx={rowSx}>
              <Box
                sx={{
                  ...labelCellSx,
                  position: { xs: "sticky", md: "none" },
                  left: 0,
                  zIndex: 5,
                }}
              >
                <Typography
                  variant="body06"
                  sx={{ fontWeight: 600, color: palette.text.heading }}
                >
                  Tuition Fee
                </Typography>
              </Box>
              {selected.map((r) => {
                const fee =
                  formatFee(
                    r.university.avgTuitionMaxFee,
                    r.university.currency,
                  ) ||
                  formatFee(
                    r.university.avgTuitionMinFee,
                    r.university.currency,
                  );
                return (
                  <Box key={r.id} sx={valueCellSx}>
                    {fee ? (
                      <Box
                        sx={{
                          bgcolor: "#FFFAF2",
                          border: "1px solid #FFE5BF",
                          borderRadius: "4px",
                          px: "13px",
                          py: "7px",
                        }}
                      >
                        <Typography
                          variant="body06"
                          sx={{ fontWeight: 600, color: "#8D5A08" }}
                        >
                          {fee} / Year
                        </Typography>
                      </Box>
                    ) : (
                      <Typography
                        variant="body06"
                        sx={{ color: palette.text.heading }}
                      >
                        —
                      </Typography>
                    )}
                  </Box>
                );
              })}
            </Box>

            {/* Intakes */}
            <Box sx={rowSx}>
              <Box
                sx={{
                  ...labelCellSx,
                  position: { xs: "sticky", md: "none" },
                  left: 0,
                  zIndex: 5,
                }}
              >
                <Typography
                  variant="body06"
                  sx={{ fontWeight: 600, color: palette.text.heading }}
                >
                  Intakes
                </Typography>
              </Box>
              {selected.map((r) => (
                <Box key={r.id} sx={valueCellSx}>
                  <Typography
                    variant="body06"
                    sx={{ color: palette.text.heading }}
                  >
                    {r.university.availableIntake || "—"}
                  </Typography>
                </Box>
              ))}
            </Box>

            {/* Duration */}
            <Box sx={rowSx}>
              <Box
                sx={{
                  ...labelCellSx,
                  position: { xs: "sticky", md: "none" },
                  left: 0,
                  zIndex: 5,
                }}
              >
                <Typography
                  variant="body06"
                  sx={{ fontWeight: 600, color: palette.text.heading }}
                >
                  Duration
                </Typography>
              </Box>
              {selected.map((r) => (
                <Box key={r.id} sx={valueCellSx}>
                  <Typography
                    variant="body06"
                    sx={{ color: palette.text.heading }}
                  >
                    {r.program.duration != null
                      ? `${r.program.duration} Months`
                      : "—"}
                  </Typography>
                </Box>
              ))}
            </Box>

            {/* Application Fee */}
            <Box sx={rowSx}>
              <Box
                sx={{
                  ...labelCellSx,
                  position: { xs: "sticky", md: "none" },
                  left: 0,
                  zIndex: 5,
                }}
              >
                <Typography
                  variant="body06"
                  sx={{ fontWeight: 600, color: palette.text.heading }}
                >
                  Application Fee
                </Typography>
              </Box>
              {selected.map((r) => (
                <Box key={r.id} sx={valueCellSx}>
                  <Typography
                    variant="body06"
                    sx={{ color: palette.text.heading }}
                  >
                    {formatFee(r.program.applicationFee, r.program.currency) ||
                      "—"}
                  </Typography>
                </Box>
              ))}
            </Box>

            {/* Entry Requirements */}
            <Box sx={rowSx}>
              <Box
                sx={{
                  ...labelCellSx,
                  position: { xs: "sticky", md: "none" },
                  left: 0,
                  zIndex: 5,
                }}
              >
                <Typography
                  variant="body06"
                  sx={{ fontWeight: 600, color: palette.text.heading }}
                >
                  Entry Requirements
                </Typography>
              </Box>
              {selected.map((r) => (
                <Box key={r.id} sx={valueCellSx}>
                  <Typography
                    variant="body06"
                    sx={{ color: palette.text.heading }}
                  >
                    {r.university.entryRequirements || "—"}
                  </Typography>
                </Box>
              ))}
            </Box>

            {/* Apply Now */}
            <Box
              sx={{
                ...rowSx,
                borderBottom: "none",
                position: { xs: "sticky", md: "sticky" },
                bottom: 0,
                zIndex: 5,
                background: "#fff",
              }}
            >
              <Box
                sx={{
                  ...labelCellSx,
                  position: { xs: "sticky", md: "none" },
                  left: 0,
                  zIndex: 5,
                }}
              />
              {selected.map((r) => (
                <Box key={r.id} sx={{ ...valueCellSx, py: "16px" }}>
                  <Button
                    variant="contained"
                    endIcon={<ChevronRightIcon sx={{ fontSize: 14 }} />}
                    onClick={() => {
                      closeModal();

                      openForm(universityForm, {
                        mx_College_or_University: r.university.universityName,
                        mx_Program:
                          r.program.name || r.program.degreeName || "",
                      });
                    }}
                    sx={{
                      bgcolor: palette.pink[400],
                      borderRadius: "8px",
                      textTransform: "none",
                      px: "10px",
                      py: "9px",
                      minHeight: "36px",
                      "&:hover": { bgcolor: palette.pink[500] },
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
                      Apply Now
                    </Typography>
                  </Button>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>
    </Modal>
  );
}
