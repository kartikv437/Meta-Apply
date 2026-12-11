"use client";

import React from "react";
import { Box, Button, Chip, FormControl, Grid, MenuItem, Paper, Select, Stack, Typography } from "@mui/material";
import PublicIcon from "@mui/icons-material/Public";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { ALL_PROGRAMS, COUNTRY_DATA, POPULAR_COUNTRIES } from "./data";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Image from "next/image";

interface DestinationStepProps {
  country: string;
  program: string;
  onSelectCountry: (code: string) => void;
  onSelectProgram: (program: string) => void;
  onCalculate: () => void;
}

/** Step 1: pick a destination country, then a study program, then calculate. */
export default function DestinationStep({
  country,
  program,
  onSelectCountry,
  onSelectProgram,
  onCalculate,
}: DestinationStepProps) {
  const availablePrograms = country ? Object.keys(COUNTRY_DATA[country].courses) : [];
  const canCalculate = Boolean(country && program);

  const handleSelectCountry = (code: string) => {
    onSelectCountry(code);
    onSelectProgram(""); // reset program since choices depend on the country
  };

  return (
    <>
      <Typography variant="heading12" component='h2' mb={{xs: 1.4, lg: 2, xl: 2.5}} sx={{ color: '#15186C', fontSize: {xs: 17, lg: 20} }}>
        Select the Country you want to study in?
      </Typography>

      <FormControl fullWidth sx={{ mb: 3 }}>
        <Box
          sx={{
            position: "relative",
            width: {xs: "100%", sm: "80%"},
          }}
        >
          <Select
            displayEmpty
            value={country}
            onChange={(e) =>
              handleSelectCountry(e.target.value as string)
            }
            renderValue={(val) =>
              val ? (
                <Typography
                  variant="heading13"
                  component="p"
                  sx={{
                    fontWeight: 400,
                    p: 0,
                    fontSize: {xs: 14, lg: 18}
                  }}
                >
                  {val as string}
                </Typography>
              ) : (
                <Typography
                  variant="heading13"
                  component="p"
                  sx={{
                    fontWeight: 400,
                    p: 0,
                    fontSize: {xs: 14, lg: 18}
                  }}
                >
                  Choose Destination
                </Typography>
              )
            }

            MenuProps={{
              PaperProps: {
                sx: {
                  minHeight: 300,
                  maxHeight: 400,

                  borderRadius: "12px",
                  boxShadow: "0px 8px 24px rgba(0, 0, 0, 0.12)",

                  "& .MuiList-root": {
                    paddingTop: 0,
                    paddingBottom: 0,
                  },
                },
              },
            }}

            sx={{
              width: "100%",
              height: '100%',
              minHeight: {xs: 45, lg: 67},
              borderRadius: {xs: "12px", lg: "16px"},
              outline: "none",
              fontFamily: "var(--font-heading)",

              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#554E4E",
              },

              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#554E4E",
              },

              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "#554E4E",
                borderWidth: "1px",
              },
              "& .MuiSelect-select": {
                p: {xs: '13.5px 32px 13.5px 16px', sm: '14.5px 32px 14.5px 18px', lg: '16.5px 32px 16.5px 20px'}
              },

            }}
          >
            {Object.keys(COUNTRY_DATA).map((code) => (
              <MenuItem
                key={code}
                value={code}

              >
                <Typography
                  variant="heading15"
                  component="p"
                  sx={{
                    fontWeight: 400,
                  }}
                >
                  {code}
                </Typography>
              </MenuItem>
            ))}
          </Select>

          {/* Custom Arrow */}
          <Box
            sx={{
              position: "absolute",
              right: {xs: 8, lg: 12},
              top: 8,
              height: "calc(100% - 16px)",
              width: {xs: 36, lg: 47},
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#E6EFFF",
              borderRadius: {xs: "10px", lg: "12px"},
              pointerEvents: "none",
            }}
          >
            <KeyboardArrowDownIcon
              sx={{
                fontSize: {xs: 24, lg: 28},
                color: "#000",
              }}
            />
          </Box>
        </Box>
      </FormControl>

      <Box sx={{
        background: "linear-gradient(90deg, #FFFFFF 0%, #FFE5F0 50.45%, #FFFFFF 100.9%)",
        p: {xs: '3.5px 28.5px 3.5px 11.5px', sm: '6.5px 28.5px 6.5px 11.5px', md: '5.5px 28.5px 5.5px 11.5px', lg: '10.5px 28.5px 10.5px 11.5px'},
        mb: {xs: 2.2, lg: 3},
        display: 'flex',
        gap: '5px',
        alignItems: 'center'
      }}>
        <Box sx={{ position: 'relative', height: {xs: 14, sm: 16, md: 15, lg: 18}, width: {xs: 14, sm: 16, md: 15, lg: 18} }}>
          <Image src="/study-abroad/Globe.svg" alt="globe" fill />
        </Box>
        <Typography variant="heading14" component='p' sx={{
          color: "#990541",
          fontWeight: 500,
          fontSize: {xs: 11, sm: 13, lg: 16}
        }}>
          Popular Countries
        </Typography>
      </Box>

      <Grid container rowGap={{xs: 1.5, lg: 2.5}} columnGap={{xs: 1.3, sm: 1.5, lg: 2.5, xl: 3}} sx={{ mb: {xs: 4, xl: 6.5} }}>
        {POPULAR_COUNTRIES.map((code) => {
          const selected = code === country;
          return (
            <Grid size={{ xs: 2.65, sm: 2, md: 2, lg: 2 }} key={code}>
              <Paper
                onClick={() => handleSelectCountry(code)}
                elevation={0}
                sx={{
                  display: "flex",
                  flexDirection: 'column',
                  alignItems: 'center',
                  p: {xs: '12px', xl: '18px'},
                  borderRadius: '6.05px',
                  boxShadow: '0px 9.46px 15.13px 0px #00000008',
                  cursor: "pointer",
                  border: selected ? "1px solid transparent" : "1px solid #E3E6F0",
                  background: selected
                    ? "linear-gradient(#fff,#fff) padding-box, linear-gradient(140deg,#ff3581,#2E318C) border-box"
                    : "#fff",
                  transform: selected ? "scale(1.04)" : "none",
                  transition: "0.2s all",
                  "&:hover": { transform: "scale(1.04)" },
                }}
              >
                <Box sx={{ position: 'relative', width: 37, height: 24 }}>
                  <Image src={COUNTRY_DATA[code].flag} fill alt={code} />
                </Box>
                <Typography variant="heading15" component='p' fontWeight={500} sx={{ display: "block", mt: {xs: 0.8, lg: 1.3}, fontSize: {xs: 11, lg: 12} }}>
                  {code}
                </Typography>
              </Paper>
            </Grid>
          );
        })}
      </Grid>

      <Typography variant="heading12" component='h3' mb={{xs: 1.4, lg: 2, xl: 2.5}} sx={{ color: '#15186C', fontSize: {xs: 17, lg: 20} }}>
        Select your desired Study Program
      </Typography>

      <Stack direction="row" spacing={{sm: 1.2, xl: 1.6}} sx={{ flexWrap: "wrap", columnGap: {xs: 1, sm: 0}, rowGap: 1.5, width: '100%', mb: 3 }}>
        {ALL_PROGRAMS.map((label) => {
          const enabled = availablePrograms.includes(label);
          const selected = program === label;
          return (
            <Button
              key={label}
              disabled={!enabled}
              onClick={() => onSelectProgram(label)}
              sx={{
                fontFamily: 'var(--font-heading)',
                fontSize: {xs: 10, lg: 12, xl: 12},
                borderRadius: 2,
                px: {xs: 0.2, xl: 2},
                py: {xs: 1.4, lg: 1.5},
                width: {xs: 'calc(50% - 4px)', sm: 'calc(25% - 8px)', xl: 'calc(25% - 10px)'},
                textTransform: "none",
                fontWeight: 500,
                border: selected ? "1px solid #FF3185" : "1px solid #96BDFF",
                color: selected ? "#031621" : enabled ? "#000" : "#7E7878",
                "&:hover": { bgcolor: 'none' },
                "&.Mui-disabled": { cursor: 'not-allowed', pointerEvents: 'auto', background: 'none', color: '#7E7878', borderColor: '#D0D0D0'  },
                lineHeight: 'normal',
              }}
            >
              {label}
            </Button>
          );
        })}
      </Stack>

      <Button
        fullWidth
        variant="contained"
        disabled={!canCalculate}
        onClick={onCalculate}
        sx={{
          borderRadius: '12px',
          py: {xs: 1.5, sm: 1.8, lg: 2.5},
          fontSize: {xs: 14, sm: 16, lg: 20},
          fontWeight: 600,
          textTransform: "none",
          color: "#fff",
          "&.Mui-disabled": { color: "#fff", opacity: 0.5 },
          mt: 'auto'
        }}
      >
        Calculate my Budget
      </Button>
    </>
  );
}