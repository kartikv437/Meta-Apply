"use client";

import React from "react";
import { Box, Typography, Button, Stack } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";

interface CellData {
  ok: boolean;
  text: string;
}

interface RowData {
  factor: string;
  india: CellData;
  uzb: CellData;
}

type Props = {
  thirdColTitle?: string;
}

const rows: RowData[] = [
  {
    factor: "Seat Availability",
    india: { ok: false, text: "Extremely Limited Due to High Competition" },
    uzb: { ok: true, text: "High Seat Availability" },
  },
  {
    factor: "NEET Criteria",
    india: { ok: false, text: "Very High Cut-Off Required" },
    uzb: { ok: true, text: "NEET Qualification Only (No Cut-Off Race)" },
  },
  {
    factor: "Donation or Capitation",
    india: { ok: false, text: "Common In Private Colleges" },
    uzb: { ok: true, text: "No Donation or Capitation Fees" },
  },
  {
    factor: "Total MBBS Cost",
    india: { ok: false, text: "70 Lakhs – ₹1.5 Cr *" },
    uzb: { ok: true, text: "₹20–45 Lakhs * (Country Dependent)" },
  },
  {
    factor: "Admission Timeline",
    india: { ok: false, text: "Long & Uncertain Counselling Cycles" },
    uzb: {
      ok: true,
      text: "Simple, Transparent & Faster (Offer Within A Week)",
    },
  },
  {
    factor: "University Recognition",
    india: { ok: true, text: "NMC Compliant" },
    uzb: { ok: true, text: "NMC Compliant & WHO Recognised Universities" },
  },
  {
    factor: "Medium & Clinical Exposure",
    india: { ok: false, text: "English, But Limited Early Clinical Exposure" },
    uzb: { ok: true, text: "100% English Medium With Early Clinical Exposure" },
  },
  {
    factor: "ROI & Global Exposure",
    india: { ok: false, text: "Extremely Low Due To High Competition" },
    uzb: {
      ok: true,
      text: "Faster ROI + International exposure (EU advantage in Hungary & Albania)",
    },
  },
];

// Column widths (percentages)
const COL = { factor: "28%", india: "36%", uzb: "36%" };

const DIVIDER = "2px solid #fff";
const ROW_BORDER = "2px solid #fff";

function CellContent({ ok, text }: CellData) {
  return (
    <Stack direction="row" alignItems="center" spacing={1.2}>
      {ok ? (
        <CheckCircleIcon
          sx={{
            color: "#00C100",
            fontSize: { xs: 26, sm: 28, md: 32, lg: 40 },
            flexShrink: 0,
            mt: "1px",
          }}
        />
      ) : (
        <CancelIcon
          sx={{
            color: "#DD0000",
            fontSize: { xs: 26, sm: 28, md: 32, lg: 40 },
            flexShrink: 0,
            mt: "1px",
          }}
        />
      )}
      <Typography
        variant="heading12"
        component="h5"
        sx={{
          lineHeight: { xs: "18px !important", sm: "20px !important", md: "24px !important", lg: "28px !important" },
          fontWeight: 500,
          fontSize: { xs: "12px !important", sm: "13px !important", md: "18px !important", lg:"20px !important" },
        }}
      >
        {text}
      </Typography>
    </Stack>
  );
}

export default function MBBSComparisonSection({ thirdColTitle }: Props) {
  return (
    <Section
      spacing="lg"
      sx={{
        background:
          "linear-gradient(146.63deg, #3FB98C 10.6%, #0074BB 61.68%, #0264A0 71.13%)",
        px: { xs: 2, sm: 3, md: 3, lg: 0 },
      }}
    >
      <SectionHeader title="Why Study MBBS Abroad?" color="#fff" />

      <Box
        sx={{
          display: { xs: "block", lg: "none" },
          overflowX: "auto",
          WebkitOverflowScrolling: "touch",
        }}
      >
        <Box
          sx={{
            minWidth: "630px",
            width: "100%",
            borderRadius: "16px",
            overflow: "hidden",
            border: "2px solid #fff",
            backgroundColor: "#fff",
            boxShadow: "0 15px 40px rgba(0, 0, 0, 0.15)",
          }}
        >
          <Box
            sx={{
              display: "flex",
              backgroundColor: "#004f7c",
              borderBottom: "1px solid #fff",
            }}
          >
            {/* Factor header */}
            <Box
              sx={{
                flex: 1,
                flexShrink: 0,
                p: "18px 14px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Typography
                variant="heading12"
                component="h2"
                sx={{ color: "#fff", fontWeight: 700, textAlign: "center" }}
              >
                Factors
              </Typography>
            </Box>

            {/* India header */}
            <Box
              sx={{
                flex: 1,
                p: "18px 14px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderLeft: DIVIDER,
              }}
            >
              <Typography
                variant="heading12"
                component="h2"
                sx={{ color: "#fff", fontWeight: 700, textAlign: "center" }}
              >
                MBBS in India
              </Typography>
            </Box>

            {/* Uzbekistan header */}
            <Box
              sx={{
                flex: 1,
                p: "18px 14px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderLeft: DIVIDER,
              }}
            >
              <Typography
                variant="heading12"
                component="h2"
                sx={{ color: "#fff", fontWeight: 700, textAlign: "center" }}
              >
                {thirdColTitle}
              </Typography>
            </Box>
          </Box>

          {/* DATA ROWS (mobile) */}
          {rows.map((row, idx) => {
            const isLast = idx === rows.length - 1;
            return (
              <Box
                key={row.factor}
                sx={{
                  display: "flex",
                  alignItems: "stretch",
                  borderBottom: isLast ? "none" : ROW_BORDER,
                  minHeight: "64px",
                }}
              >
                {/* Factor */}
                <Box
                  sx={{
                    flex: 1,
                    p: "12px 12px",
                    display: "flex",
                    alignItems: "center",
                    backgroundColor: "#F5F5F5",
                    borderRight: "2px solid #fff",
                  }}
                >
                  <Typography
                    component="h5"
                    sx={{
                      fontWeight: 600,
                      fontSize: { xs: "12px !important", sm: "13px !important", md: "18px !important", lg:"20px" },
                      fontFamily: "var(--font-heading)",
                      lineHeight: "1.4",
                    }}
                  >
                    {row.factor}
                  </Typography>
                </Box>

                {/* India */}
                <Box
                  sx={{
                    flex: 1,
                    px: "12px",
                    py: "12px",
                    display: "flex",
                    alignItems: "center",
                    backgroundColor: row.india.ok ? "#C8FFE1" : "#FFEAEA",
                    borderRight: "2px solid #fff",
                  }}
                >
                  <CellContent ok={row.india.ok} text={row.india.text} />
                </Box>

                {/* Uzbekistan */}
                <Box
                  sx={{
                    flex: 1,
                    px: "12px",
                    py: "12px",
                    display: "flex",
                    alignItems: "center",
                    backgroundColor: row.uzb.ok ? "#C8FFE1" : "#FFEAEA",
                  }}
                >
                  <CellContent ok={row.uzb.ok} text={row.uzb.text} />
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>

      <Box
        sx={{
          display: { xs: "none", lg: "block" },
          borderRadius: "20px",
          overflow: "hidden",
          border: "2px solid #fff",
          backgroundColor: "#fff",
          boxShadow: "0 15px 40px rgba(0, 0, 0, 0.15)",
        }}
      >
        {/* HEADER ROW */}
        <Box
          sx={{
            display: "flex",
            backgroundColor: "#004f7c",
            borderBottom: "1px solid #fff",
          }}
        >
          <Box
            sx={{
              width: COL.factor,
              p: "40px 30px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography
              variant="heading09"
              component="h2"
              sx={{ color: "#fff", fontWeight: 700 }}
            >
              Factors
            </Typography>
          </Box>

          <Box
            sx={{
              width: COL.india,
              p: "40px 30px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderLeft: DIVIDER,
            }}
          >
            <Typography
              variant="heading09"
              component="h2"
              sx={{ color: "#fff", fontWeight: 700 }}
            >
              MBBS in India
            </Typography>
          </Box>

          <Box
            sx={{
              width: COL.uzb,
              p: "40px 30px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderLeft: DIVIDER,
            }}
          >
            <Typography
              variant="heading09"
              component="h2"
              sx={{ color: "#fff", fontWeight: 700 }}
            >
              {thirdColTitle}
            </Typography>
          </Box>
        </Box>

        {/* DATA ROWS */}
        {rows.map((row, idx) => {
          const isLast = idx === rows.length - 1;
          return (
            <Box
              key={row.factor}
              sx={{
                display: "flex",
                alignItems: "stretch",
                borderBottom: isLast ? "none" : ROW_BORDER,
                minHeight: "72px",
              }}
            >
              {/* Factor */}
              <Box
                sx={{
                  width: COL.factor,
                  p: "16px 30px",
                  display: "flex",
                  alignItems: "center",
                  backgroundColor: "#F5F5F5",
                  borderRight: "2px solid #fff",
                }}
              >
                <Typography
                  component="h5"
                  sx={{
                    fontWeight: 600,
                    fontSize: "22px",
                    fontFamily: "var(--font-heading)",
                  }}
                >
                  {row.factor}
                </Typography>
              </Box>

              {/* India */}
              <Box
                sx={{
                  width: COL.india,
                  px: 3,
                  py: 2.5,
                  display: "flex",
                  alignItems: "center",
                  backgroundColor: row.india.ok ? "#C8FFE1" : "#FFEAEA",
                  borderRight: "2px solid #fff",
                }}
              >
                <CellContent ok={row.india.ok} text={row.india.text} />
              </Box>

              {/* Uzbekistan */}
              <Box
                sx={{
                  width: COL.uzb,
                  px: 3,
                  py: 2.5,
                  display: "flex",
                  alignItems: "center",
                  backgroundColor: row.uzb.ok ? "#C8FFE1" : "#FFEAEA",
                }}
              >
                <CellContent ok={row.uzb.ok} text={row.uzb.text} />
              </Box>
            </Box>
          );
        })}
      </Box>

      {/* CTA Button */}
      <Box sx={{ textAlign: "center", mt: 4 }}>
        <Button
          variant="contained"
          disableElevation
          size="large"
          href="#form-direct"
          sx={{
            fontSize: { xs: "14px", lg: "16px" },
            p: { xs: "14px 28px", lg: "20px 42px" },
          }}
        >
          Start Your Application With Us
        </Button>
      </Box>

      {/* T&C */}
      <Typography
        variant="body03"
        component="p"
        sx={{
          color: "#fff",
          textAlign: {xs:"center",md:"right"},
          mt: 1.5,
        }}
      >
        *T&amp;C Apply
      </Typography>
    </Section>
  );
}