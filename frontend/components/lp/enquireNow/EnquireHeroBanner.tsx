"use client";

import Image from "next/image";
import { Box, Container, Grid, Typography } from "@mui/material";
import DynamicLeadForm from "@/components/forms/DynamicLeadForm";
import { enquireForm } from "@/config/forms/enquire.form";

export default function EnquireHeroBanner() {
  return (
    <Box
    component='section'
      sx={{
        backgroundImage: "url('/lp/enquire/banner.webp')",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundSize: "cover",
        py: {xs: 7, md: 0}
      }}
    >
      <Container maxWidth="lg">
        <Grid
          container
          spacing={{
            xs: 4,
            md: 5,
          }}
          alignItems="stretch"
          justifyContent="space-between"
        >
          {/* LEFT CONTENT */}

          <Grid size={{ xs: 12, md: 7 }} pt={{xs: 0, md: 9}} sx={{display:'flex', flexDirection: 'column', height:'auto'}}>
            <Box>
                <Typography
                variant="heading07"
                component='h1'
                sx={{
                    color: "#fff",
                    fontSize: {
                    // xs: 32,
                    // md: 42,
                    },
                    mb: 3,
                    lineHeight: {xs: '40px !important' ,md: '55px !important'},
                    maxWidth: {xs: '100%', lg: '90%'}
                }}
                >
                From career counselling and test prep to MBBS and study abroad, your one-stop shop.
                </Typography>

            </Box>

            <Box
              sx={{
                display: {
                  xs: "none",
                  md: "block",
                },
                alignSelf: 'center',
                mt: 'auto'
              }}
            >
              <Image
                src="/lp/enquire/Girl-Pic.webp"
                alt="GEDU Student"
                width={450}
                height={567}
                style={{
                  width: "100%",
                  height: "auto",
                }}
                priority
              />
            </Box>
          </Grid>

          {/* RIGHT FORM */}

          <Grid size={{ xs: 12, md: 5, lg: 4 }} py= {{xs: 0, md: 6, lg: 0}} sx={{alignSelf:'center'}}>
             
              <DynamicLeadForm
                schema={enquireForm}
              />
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
}