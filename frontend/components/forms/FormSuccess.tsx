"use client";

import { Box, Typography, Button } from "@mui/material";
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import Image from "next/image";

export default function FormSuccess() {
  return (
    <Box
      sx={{
        minHeight: 500,
        px: 4,
        pt: 3,
        pb: 4,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
        textAlign: "center",
        width: 450,
      }}
    >
      <Box sx={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Box sx={{height: '127px', width: '119px', position: 'relative'}} mb={2}>
            <Image src="/Home/thankyou-check.gif" alt="Check" fill style={{objectFit: 'contain'}}/>
        </Box>
        <Typography
            variant="heading05"
            component="h2"
            sx={{
            color: "#15186C",
            mb: 3,
            }}
        >
            Thank You!
        </Typography>

        <Typography
            variant="heading15"
            component="p"
            fontWeight={500}
            sx={{
            mb: 5,
            color: "#000",
            fontStyle: "italic",
            background:
                "linear-gradient(90deg, #FFFFFF 0%, #FFFCEA 49.52%, #FFFFFF 100%)",
            borderRadius: "8px",
            p: "10px 14px",
            }}
        >
            Thank you for filling out your information! We have received your
            details and someone from our team will be in touch with you soon.
        </Typography>
      </Box>

      <Button variant="contained" size="large" sx={{py: 1.5, width: '90%'}} href="https://wa.me/919560708184?text=Hello!">
        <WhatsAppIcon sx={{mr: 0.2, fontSize: '28px'}}/>Connect on Whatsapp
      </Button>
    </Box>
  );
}
