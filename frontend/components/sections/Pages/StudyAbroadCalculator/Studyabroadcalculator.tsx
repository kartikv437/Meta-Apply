"use client";

import { useState } from "react";
import { Box, Paper, Typography } from "@mui/material";
import DestinationStep from "./Destinationstep";
import ResultsStep from "./Resultsstep";
import Image from "next/image";
import Section from "@/components/common/Section";

export default function StudyAbroadCalculator() {
  const [country, setCountry] = useState("");
  const [program, setProgram] = useState("");
  const [step, setStep] = useState<1 | 2>(1);

  const handleCalculate = () => {
    if (country && program) setStep(2);
  };

  const handleStartOver = () => {
    setCountry("");
    setProgram("");
    setStep(1);
  };

  return (
    <Section spacing="sm" sx={{ background: "linear-gradient(165deg, #E7F4FF 7%, #FFF2DF 74%)" }}>
      <Paper
        elevation={0}
        sx={{
          borderRadius: '20px',
          p: { xs: 2.5, md: 3.5, lg: 5 },
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: { xs: 3, lg: 3.5, xl: 4 },
          mx: "auto",
        }}
      >
        <Box>
          {/* Left hero panel */}
          <Box
            sx={{
              position: 'relative',
              width: { xs: 436.66, md: 354.4, lg: 436.66, xl: 487 },
              height: { xs: 600.75, md: 517.91, lg: 600.75, xl: 670 },
              display: { xs: "none", md: "block" },
            }}
          >
            <Image src="/study-abroad/budget-cal.-img.webp" alt="cost calculator" fill style={{ objectFit: 'cover', borderRadius: '20px' }} />
            <Typography variant="heading09" component='h1' sx={{
              color: '#15186C',
              position: 'absolute',
              top: 30,
              left: 35,
              fontSize: {md: 24, lg: 28, xl: 32},
              lineHeight: {md: '35px !important', lg: '40px !important', xl: '44px !important'},
            }}>
              Study Abroad <Box component='br' sx={{display: 'block'}}></Box>Budget Calculator</Typography>
          </Box>

          <Box
            sx={{
              position: 'relative',
              width: { xs: '100%'},
              height: { xs: 162, sm: 250 },
              display: { xs: "block", md: "none" },
            }}
          >
            <Image src="/study-abroad/budget-cal-mobile-img.webp" alt="cost calculator" fill style={{ objectFit: 'cover', borderRadius: '20px', objectPosition: 'top left' }} />
            <Typography variant="heading09" component='h1' sx={{
              color: '#15186C',
              position: 'absolute',
              top: {xs: 10, sm: 20},
              left: {xs: 12, sm: 25},
              fontSize: {xs: 18, sm: 24},
              lineHeight: {xs: '100% !important', sm: '32px !important'},
            }}>
              Study Abroad <Box component='br' sx={{display: {xs: 'none', sm: 'block'}}}></Box>Budget Calculator</Typography>
          </Box>

        </Box>


        {/* Right panel: active step */}
        <Box sx={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'start' }}>
          {step === 1 ? (
            <DestinationStep
              country={country}
              program={program}
              onSelectCountry={setCountry}
              onSelectProgram={setProgram}
              onCalculate={handleCalculate}
            />
          ) : (
            <ResultsStep country={country} program={program} onStartOver={handleStartOver} />
          )}
        </Box>
      </Paper>
    </Section>
  );
}