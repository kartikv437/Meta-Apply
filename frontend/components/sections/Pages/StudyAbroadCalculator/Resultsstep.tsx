import { Box, Button, Divider, Grid, Paper, Stack, Typography } from "@mui/material";
import type { ApproxField } from "./types";
import { COUNTRY_DATA, calculateCosts, formatRange } from "./data";
import Image from "next/image";
import type { CostRange } from "./types";

interface ResultsStepProps {
  country: string;
  program: string;
  onStartOver: () => void;
}

/** Step 2: cost breakdown for the selected country + program, plus a reset button. */
export default function ResultsStep({ country, program, onStartOver }: ResultsStepProps) {
  const countryData = COUNTRY_DATA[country];
  const results = calculateCosts(countryData, program);

  if (!results) return null; // guards against an invalid country/program pairing

  const cards: { key: ApproxField; icon: string; bg: string; value: CostRange; label: string }[] = [
    { key: "living", icon: "/study-abroad/expenses-icon.svg", bg: "#ff3581", value: results.living, label: "Living Expenses (Per Year)" },
    { key: "tuition", icon: "/study-abroad/fee-icon.svg", bg: "#06B217", value: results.tuition, label: "Tuition Fee (Per Year)" },
    { key: "visa", icon: "/study-abroad/visa-icon.svg", bg: "#F5A623", value: results.visa, label: "VISA Fee (Per Year)" },
    { key: "total", icon: "/study-abroad/total-expenses.svg", bg: "#9B51E0", value: results.total, label: "Total Expenses (Per Year)" },
  ];

  return (
    <>
      <Typography variant="heading12" component='h3' mb={{xs: 1.4, lg: 2, xl: 2.5}} sx={{ color: '#15186C', fontSize: {xs: 17, lg: 20} }}>
        Overview of your expenditure
      </Typography>

      <Stack direction="row" columnGap={{xs: 2, lg: 2.5}} sx={{flexWrap: 'wrap'}}>
        <Typography variant="body06" component='p' color="gray.700" sx={{fontSize: {xs: 13, lg: 14}}}>
          Country- <Box component='span' style={{ color: "#FF3185", fontWeight: 600 }}>{country}</Box>
        </Typography>
        <Typography variant="body06" component='p' color="gray.700" sx={{fontSize: {xs: 13, lg: 14}}}>
          Course- <Box component='span' style={{ color: "#FF3185", fontWeight: 600 }}>{program}</Box>
        </Typography>
        <Typography variant="body06" component='p' color="gray.700" sx={{fontSize: {xs: 13, lg: 14}}}>
          Currency- <Box component='span' style={{ color: "#FF3185", fontWeight: 600 }}>{countryData.currencyCode}</Box>
        </Typography>
      </Stack>

      <Grid container columnSpacing={{sm: 2, lg: 3}} rowSpacing={{sm: 5.5, lg: 7}} sx={{ mb: 4, mt: {xs: 6.5, xl: 9.5}, maxWidth: {lg: '80%', xl: '76%'}, rowGap: {xs: 4, sm: 5.5, lg: 7} }}>
        {cards.map((card) => (
          <Grid size={{ xs: 12, sm: 6 }} key={card.label} sx={{width: '100%'}}>
            <Paper
              elevation={0}
              sx={{
                borderRadius: 2, 
                p: {xs: '0 12px 18px', sm: '0 12px 24px', lg: '0 24px 24px'}, 
                pt: 0,
                display: "flex",
                flexDirection: 'column',
                alignItems: 'center',
                border: "1px solid #E3E6F0", 
                bgcolor: "#fff", 
                position: "relative",
                boxShadow: '0px 9.46px 15.13px 0px #00000008',
                height: '100%',
                textAlign: 'center',
                width: '100%'
              }}
            >
              <Box
                sx={{
                  width: {xs: 45, sm: 50, xl: 65},
                  height: {xs: 45, sm: 50, xl: 65},
                  mt: {xs: '-22.5px', sm: '-25px', xl: '-32.5px'},
                  mb: '14px',
                  position: 'relative'
                }}
              >
                <Image src={card.icon} alt={card.label} fill />
              </Box>
              <Typography variant="heading14" component='h4' sx={{fontSize: {xs: 14, lg: 16}, lineHeight:{xs: '20px !important', lg: '24px'}}}>
                {card.key === "visa" && countryData.visa === "NA"
                  ? "NA"
                  : (
                    <>
                      {formatRange(card.value, countryData.currency)}{" "}
                      {countryData.approxFields?.includes(card.key) && (
                        <Box component='span' sx={{display: 'inline-block'}}>
                          (Approx.)
                        </Box>
                      )}
                    </>
                  )}
              </Typography>
               
              <Typography variant="body06" mt={0.4} component='p' color="gray.700" sx={{fontSize: {xs: 12, lg: 14}}}>
                {card.label}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Button
        fullWidth
        variant="contained"
        onClick={onStartOver}
        sx={{
          borderRadius: '12px',
          py: {xs: 1.5, sm: 1.8, lg: 2.5},
          fontSize: {xs: 14, sm: 16, lg: 20},
          fontWeight: 600,
          textTransform: "none",
          color: "#fff",
          "&.Mui-disabled": { color: "#fff", opacity: 0.5 },
          mt: 'auto',
          }}
      >
        Start over
      </Button>
    </>
  );
}