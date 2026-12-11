import { Box, Card, Typography, Button, Stack, alpha, Tooltip } from "@mui/material";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { UniversityCourseRecord } from "@/types/university";
import palette from "@/theme/palette";
import {
  getAttributeGradient,
  getAttributeFoldColor,
  getAttributeTextColor,
  getProgramTypeStyle,
} from "@/lib/programAttributeGradient";
import { FormSchema } from "@/components/forms/DynamicLeadForm";
import { useFormPopup } from "@/context/FormPopupContext";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useCompare } from "@/context/CompareContext";
import { useApplySelection } from "@/context/ApplySelectionContext";
import Image from "next/image";
import InfoIcon from '@mui/icons-material/Info';
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import { getCountryFlag } from "@/lib/countryFlags";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import { useState } from "react";

// Renders "value currency", "value" alone, or null (nothing to show) — so a
// missing currency never gets concatenated into visible text like "null USD".
function formatFee(
  value: number | null,
  currency: string | null,
): string | null {
  if (value === null || value === undefined) return null;
  return currency
    ? `${value.toLocaleString()} ${currency}`
    : `${value.toLocaleString()}`;
}

// Shared dot bullet used in place of the default <ul> marker.
const bulletSx = {
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: 1,
  "&::before": {
    content: '""',
    width: 4,
    height: 4,
    flexShrink: 0,
    transform: "rotate(45deg)",
    background: `linear-gradient(135deg, ${palette.gray[800]}, ${palette.gray[600]}, ${palette.gray[400]})`,
  },
} as const;

interface CourseCardProps {
  record: UniversityCourseRecord;
  formSchema: FormSchema;
}

export default function CourseCard({ record, formSchema }: CourseCardProps) {
  const { openForm } = useFormPopup();

  const [open, setOpen] = useState(false);

  const handleToggle = () => {
    setOpen((prev) => !prev);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const { university: u, program: p } = record;
  const programTypeStyle = getProgramTypeStyle(p.programType);
  const { isSelected, toggleCompare, isFull: isCompareFull, } = useCompare();
  const selected = isSelected(record.id);
  const disabled = !selected && isCompareFull;
  const intakes = u.availableIntake
    ? u.availableIntake.split(",").map((s) => s.trim())
    : [];

  const Maxtuition = formatFee(u.avgTuitionMaxFee, u.currency);
  const Mintuition = formatFee(u.avgTuitionMinFee, u.currency);

  let tuitionRange: string | null = null;

  if (
    u.avgTuitionMinFee != null &&
    u.avgTuitionMaxFee != null &&
    u.avgTuitionMinFee !== u.avgTuitionMaxFee
  ) {
    const minPart = u.avgTuitionMinFee.toLocaleString();
    const maxPart = formatFee(u.avgTuitionMaxFee, u.currency);
    tuitionRange = `${minPart} - ${maxPart}`;
  } else {
    // Either min/max are equal (flat fee) or one of them is missing —
    // just show a single value, preferring max.
    tuitionRange = Maxtuition || Mintuition || null;
  }

  const applicationFee = formatFee(p.applicationFee, p.currency); // now program-level, not university-level
  const hasAnyDetails =
    tuitionRange ||
    applicationFee ||
    u.entryRequirements ||
    intakes.length > 0 ||
    p.duration != null;

  const { isSelected: isApplySelected, toggleSelect, isFull: isApplyFull, } = useApplySelection();
  const applySelected = isApplySelected(record.id);
  const applyDisabled = !applySelected && isApplyFull;

  const flag = getCountryFlag(p.countryName);

  return (
    <Card
      variant="outlined"
      sx={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        overflow: "visible",
        height: "100%",
        width: "100%",
        borderRadius: '16px',
        boxShadow: "none",
        ...(programTypeStyle?.borderGradient
          ? {
            border: "1px solid transparent",
            background: `
            linear-gradient(#fff, #fff) padding-box,
            ${programTypeStyle.borderGradient} border-box
          `,
          }
          : {
            border: "1px solid #E9E9E9",
            background: "#fff",
          }),

      }}
    >



      {(programTypeStyle || p.programAttributes) && (
        <Box
          sx={{
            position: "absolute",
            top: "-1px",
            right: "-10px",
            zIndex: 1,
          }}
        >
          <Box
            sx={{
              px: 2.2,
              py: "0px",
              borderRadius: "0px 8px 0 8px",
              background:
                programTypeStyle?.background ??
                getAttributeGradient(p.programAttributes),
              whiteSpace: "nowrap",
              height: "24px",
              display: "flex",
              alignItems: "center",
              columnGap: '4px'
            }}
          >
            <Typography
              component="span"
              variant="body07"
              fontWeight={600}
              sx={{
                lineHeight: "16px",
                color:
                  programTypeStyle?.text ??
                  getAttributeTextColor(p.programAttributes),
              }}
            >
              {programTypeStyle ? (
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Image
                    src={programTypeStyle.icon}
                    alt={p.programType ?? ""}
                    width={16}
                    height={16}
                  />

                  <Typography
                    component="span"
                    variant="body07"
                    sx={{
                      color: programTypeStyle.text,
                      ml: 0.5,
                      mr: 0.3,
                      fontWeight: 600,
                      textTransform: 'uppercase'
                    }}
                  >
                    {p.programType}
                  </Typography>
                  University
                </Box>
              ) : (
                p.programAttributes
              )}
            </Typography>
          </Box>

          <Box
            sx={{
              position: "absolute",
              right: 0,
              bottom: -10,
              width: 0,
              height: 0,
              borderRight: "10px solid transparent",
              borderTop: `10px solid ${programTypeStyle?.fold ??
                getAttributeFoldColor(p.programAttributes)
                }`,
            }}
          />
        </Box>
      )}

      {/* Header band — bleeds to card edges, rounded only at the bottom to sit
          flush under the card's own top radius (which clips it via overflow: hidden) */}
      <Box
        sx={{
          background: programTypeStyle?.headerBackground ?? "#FFF1F7",
          borderRadius: "16px 16px 0 0",
          minHeight: "108px",
          boxSizing: "border-box",
          pt: "34px",
          pl: "16px",
          pr: "16px",
          pb: "24px",
          display: "flex",
          alignItems: "end",
        }}
      >
        <Stack
          direction="row"
          spacing={1.5}
          alignItems="center"
          sx={{ width: "100%" }}
          justifyContent={"space-between"}
        >
          <Box sx={{
            display: 'flex',
            gap: 1.5,
            alignItems: 'center'
          }}>
            {/* <Box
              sx={{
                width: 48,
                height: 48,
                boxShadow: '0px 4px 4px 0px #C1C1C140',
                bgcolor: palette.common.white,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                overflow: "hidden",
              }}
            >
              {u.universityLogo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={u.universityLogo}
                  alt=""
                  style={{ width: "100%", height: "100%", objectFit: "contain" }}
                />
              ) : (
                <Typography
                  variant="heading15"
                  component="span"
                  sx={{ color: palette.navyBlue[400] }}
                >
                  {u.universityName.slice(0, 3).toUpperCase()}
                </Typography>
              )}
            </Box> */}

            <Box
              sx={{
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                gap: "2px",
              }}
            >
              <Typography
                variant="heading14"
                component="p"
                sx={{
                  color: programTypeStyle?.text ?? palette.navyBlue[400],
                  whiteSpace: "wrap",
                  overflow: "hidden",
                  lineHeight: "22px",
                  fontSize: { xs: 15, lg: 16 },
                }}
              >
                {u.universityName}
              </Typography>
              <Typography
                variant="body06"
                component="p"
                sx={{
                  lineHeight: "normal !important",
                  color: programTypeStyle?.text ?? palette.navyBlue[600],
                  whiteSpace: "wrap",
                  overflow: "hidden",
                  fontSize: { xs: 12, lg: 14 },
                }}
              >
                {u.city ? (
                  <>
                    <Box component='span' sx={{ textTransform: 'capitalize' }}>{u.city}, {p.countryName}</Box>
                    <Box
                      component="span"
                      sx={{ display: "inline-block", width: 10 }}
                    />
                    Campus city -{" "}
                    <Box
                      component="span"
                      sx={{ color: programTypeStyle?.text ?? "text.primary", fontWeight: 600, textTransform: 'capitalize' }}
                    >
                      {u.city}
                    </Box>
                  </>
                ) : (
                  p.countryName || "—"
                )}
              </Typography>
            </Box>
          </Box>

          {flag && (
            <Image
              src={flag}
              alt={`${p.countryName} flag`}
              width={44}
              height={44}
            />
          )}
        </Stack>
      </Box>

      {/* Body */}
      <Box
        sx={{
          px: 2,
          pb: 1,
          pt: 1.5,
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
        }}
      >
        <Box
          sx={{ display: "flex", flexDirection: "column", gap: "14px", mb: 7 }}
        >
          <Typography
            variant="heading14"
            component="p"
            sx={{ color: palette.navyBlue[400], fontSize: { xs: 14, lg: 16 } }}
          >
            {p.name || p.degreeName || "Program name unavailable"}
          </Typography>

          {intakes.length > 0 && (
            <Box sx={{
              background: '#FFF0D8',
              border: '1px solid #FFD496',
              borderRadius: '4px',
              p: '3px 12px'
            }}>
              <Typography
                variant="heading15"
                component="span"
                sx={{
                  lineHeight: { xs: "16px", lg: "16px" },
                  color: "#505F79",
                  fontSize: { xs: 12, lg: 14 },
                  fontWeight: 400
                }}
              >
                Intakes-{" "}
              </Typography>
              <Typography
                variant="heading15"
                component="span"
                sx={{
                  lineHeight: { xs: "16px", lg: "16px" },
                  fontWeight: 600,
                  fontSize: { xs: 12, lg: 14 },
                }}
              >
                {intakes.join(", ")}
              </Typography>
            </Box>
          )}

          <Box
            component="ul"
            sx={{
              listStyle: "none",
              m: 0,
              p: 0,
              display: "flex",
              flexDirection: "column",
              gap: { xs: "8px", lg: "12px" },

            }}
          >

            {p.duration != null && (
              <Box component="li" sx={bulletSx}>
                <Typography
                  variant="heading15"
                  component="span"
                  sx={{
                    lineHeight: { xs: "16px", lg: "16px" },
                    color: "#505F79",
                    fontSize: { xs: 12, lg: 14 },
                    fontWeight: 400
                  }}
                >
                  Duration-{" "}
                </Typography>
                <Typography
                  variant="heading15"
                  component="span"
                  sx={{
                    lineHeight: { xs: "16px", lg: "16px" },
                    fontWeight: 600,
                    fontSize: { xs: 12, lg: 14 },
                  }}
                >
                  {p.duration} Months
                </Typography>
              </Box>
            )}

            {applicationFee && (
              <Box component="li" sx={bulletSx}>
                <Typography
                  variant="heading15"
                  component="span"
                  sx={{
                    lineHeight: { xs: "16px", lg: "16px" },
                    color: "#505F79",
                    fontSize: { xs: 12, lg: 14 },
                    fontWeight: 400
                  }}
                >
                  Application Fee-{" "}
                </Typography>
                <Typography
                  variant="heading15"
                  component="span"
                  sx={{
                    lineHeight: { xs: "16px", lg: "16px" },
                    fontWeight: 600,
                    fontSize: { xs: 12, lg: 14 },
                  }}
                >
                  {applicationFee}
                </Typography>
              </Box>
            )}

            {u.entryRequirements && (
              <Box component="li" sx={bulletSx}>
                <Typography
                  variant="heading15"
                  component="span"
                  sx={{
                    lineHeight: { xs: "16px", lg: "16px" },
                    color: "#505F79",
                    fontSize: { xs: 12, lg: 14 },
                    fontWeight: 400
                  }}
                >
                  Entry Requirements-{" "}
                </Typography>
                <Typography
                  variant="heading15"
                  component="span"
                  sx={{
                    lineHeight: { xs: "16px", lg: "16px" },
                    fontWeight: 600,
                    fontSize: { xs: 12, lg: 14 },
                  }}
                >
                  {u.entryRequirements}
                </Typography>
              </Box>
            )}

            {!hasAnyDetails && (
              <Typography
                variant="body06"
                component="li"
                sx={{
                  listStyle: "none",
                  color: palette.gray[500],
                  fontStyle: "italic",
                }}
              >
                Program details not yet available for this university.
              </Typography>
            )}
          </Box>
        </Box>

        <Box
          sx={{
            mt: "auto",
            display: "flex",
            justifyContent: "flex-end",
            gap: 2,
            alignItems: "center"
          }}
        >
          <Box
            onClick={() => !applyDisabled && toggleSelect(record)}
            sx={{
              width: { xs: 32, md: 38 },
              height: { xs: 32, md: 38 },
              borderRadius: "50%",
              bgcolor: "#fff",
              border: "1px solid #d3d3d378",
              boxShadow: "0px 4px 4px 0px #D1D1D140",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: applyDisabled ? "not-allowed" : "pointer",
              opacity: applyDisabled ? 0.5 : 1,
              transition: "all .2s ease",

              "&:hover": applyDisabled
                ? {}
                : {
                  transform: "scale(1.05)",
                },
            }}
          >
            {applySelected ? (
              <FavoriteRoundedIcon
                sx={{
                  color: "#E30C00",
                  fontSize: { xs: 18, md: 22 },
                }}
              />
            ) : (
              <FavoriteBorderRoundedIcon
                sx={{
                  color: "#7E7878",
                  fontSize: { xs: 18, md: 22 },
                }}
              />
            )}
          </Box>
          <Button
            variant="contained"
            endIcon={<ChevronRightIcon sx={{ fontSize: 14 }} />}
            onClick={() => {
              if (p.applyNowURL?.trim()) {
                const url = /^https?:\/\//i.test(p.applyNowURL)
                  ? p.applyNowURL
                  : `https://${p.applyNowURL}`;

                window.open(url, "_blank", "noopener,noreferrer");
                return;
              }

              openForm(formSchema, {
                mx_College_or_University: u.universityName,
                mx_Program_Names: p.name || p.degreeName || "",
              });
            }}
            sx={{
              bgcolor: palette.pink[400],
              color: palette.common.white,
              "&:hover": { bgcolor: "palette.pink[500]" },
              borderRadius: "8px",
              textTransform: "none",
              px: 1.25,
              py: 1.125,
              minHeight: "36px",
              alignSelf: "end",
            }}
          >
            <Typography
              variant="heading15"
              component="span"
              sx={{ lineHeight: "20px", fontWeight: 500 }}
            >
              Apply Now
            </Typography>
          </Button>

        </Box>
        <ClickAwayListener onClickAway={handleClose}>
          <Box>
            <Tooltip
              TransitionProps={{ timeout: 200 }}
              open={open}
              onClose={handleClose}
              disableInteractive
              disableHoverListener
              disableFocusListener
              disableTouchListener
              title="*Data from web sources may vary; check official university sites for exact details."
              placement="top-start"
              arrow
              slotProps={{
                tooltip: {
                  sx: {
                    bgcolor: "#F4F3F6",
                    color: palette.gray[500],
                    fontSize: 10,
                    maxWidth: 260,
                    p: 1,
                    borderRadius: "8px",
                    lineHeight: "13px",
                    fontFamily: "var(--font-heading)",
                    top: { xs: 12, md: 3 },
                  },
                },
                arrow: {
                  sx: {
                    color: "#F4F3F6",
                    "&::before": {
                      border: "1px solid #E9E9E9",
                    },
                  },
                },
              }}
            >
              <Typography
                variant="heading15"
                component="p"
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggle();
                }}
                sx={{
                  cursor: "pointer",
                  color: "#9A98B1",
                  width: "max-content",
                  display: "flex",
                  alignItems: "center",
                  fontSize: 12,
                  fontWeight: 400,
                }}
              >
                *T&C Apply
                <InfoIcon sx={{ fontSize: 14, ml: 0.5, color: "#9A98B1" }} />
              </Typography>
            </Tooltip>
          </Box>
        </ClickAwayListener>
      </Box>
      <Box
        className="compareBar"
        onClick={() => !disabled && toggleCompare(record)}
        sx={{
          boxSizing: "border-box",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "10px",
          width: "100%",
          height: "48px",
          px: "22px",
          py: "10px",
          background:
            "linear-gradient(90deg, rgba(0,101,255,0) 0%, rgba(0,101,255,0.1) 50%, rgba(0,101,255,0) 100%)",
          borderTop: "1px solid rgba(0,101,255,0.1)",
          borderRadius: "0 0 12px 12px",
          cursor: disabled ? "not-allowed" : "pointer",
          opacity: disabled ? 0.5 : 1,
        }}
      >
        {selected ? (
          <>
            <CheckCircleIcon sx={{ fontSize: 18, color: "#0065FF" }} />
            <Typography
              variant="heading15"
              component="span"
              sx={{ fontSize: "12px", lineHeight: "18px", color: "#0065FF" }}
            >
              Added
            </Typography>
          </>
        ) : (
          <>
            <Box className="compareRadio">
              <Box className="compareRippleHighlight" />
            </Box>
            <Typography
              variant="heading15"
              component="span"
              sx={{
                fontSize: "12px",
                lineHeight: "18px",
                color: palette.text.heading,
              }}
            >
              Add to compare
            </Typography>
          </>
        )}
      </Box>
    </Card>
  );
}
