"use client";

import { Box, Typography, Button } from "@mui/material";
import Image from "next/image";

type Props = {
  pdfUrl: string;
};

export default function CountryGuideSuccess({
  pdfUrl,
}: Props) {
  return (
    <Box
      sx={{
        p: {xs: "20px 20px 24px" ,sm: "16px 32px 36px"},
        textAlign: "center",
        display: 'flex',
        flexDirection: 'column',
        justifyContent: "center",
        alignItems: 'center',
        maxWidth: '450px'
      }}
    >
      <Box sx={{height: '120px', width: '120px', position: 'relative'}}>
        <Image alt="Green tick" src="/Home/Green-tick-icon.gif" fill style={{objectFit:'contain'}}/>
      </Box>

      <Typography
        variant="heading11"
        component='h2'
        sx={{
          mb: 4,
          color: '#2E318C',
          maxWidth: '90%',
          lineHeight: '32px !important'
        }}
      >
        Your form has been submitted successfully!
      </Typography>

      <Button
        variant="contained"
        size="medium"
        onClick={() => window.open(pdfUrl, "_blank")}
        sx={{display: 'flex', gap: 1.5, fontSize: {xs: '14px', sm: '16px'}, px: '35px', py: '17px', alignItems: 'center'}}
      >
        <Image src="/Home/download-icon.svg" height={18} width={18} alt="Arrow" style={{paddingTop: '3px'}}/>Download PDF Now
      </Button>
    </Box>
  );
}