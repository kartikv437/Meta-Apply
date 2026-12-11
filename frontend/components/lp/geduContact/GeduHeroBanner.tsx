"use client";

import Image from "next/image";
import { Box, Container, Grid, Typography } from "@mui/material";
import DynamicLeadForm from "@/components/forms/DynamicLeadForm";
import { FormSchema } from "@/components/forms/DynamicLeadForm";

interface GeduHeroBannerProps {
  formSchema: FormSchema;
}

export default function GeduHeroBanner({
  formSchema,
}: GeduHeroBannerProps) {
  return (
    <Box
    component='section'
      sx={{
        backgroundImage: "url('/lp/gedu/gedu-bg.webp')",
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
        >
          {/* LEFT CONTENT */}

          <Grid size={{ xs: 12, md: 6 }} pt={{xs: 0, md: 9}} sx={{display:'flex', flexDirection: 'column', height:'auto'}}>
            <Box>
                <Typography
                variant="heading09"
                component='h1'
                sx={{
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: {
                    xs: 22,
                    md: 32,
                    },
                    mb: 3,
                    lineHeight: 1.2,
                }}
                >
                In Collaboration with MetaApply IE
                </Typography>

                <Typography
                component='p'
                variant="body04"
                sx={{
                    color: "#fff",
                    mb: 2
                }}
                >
                We provide a comprehensive, one-stop solution for students aspiring to pursue higher education abroad. At GEDU Services, we understand the challenges students face while striving to achieve their study abroad dreams.
                </Typography>

                <Typography
                component='p'
                variant="body04"
                sx={{
                    color: "#fff",
                    mb: 2
                }}
                >
                To simplify the process and empower students, GEDU Services, in partnership with MetaApply IE, offers a wide range of study abroad services all under one roof. From visa application assistance and guidance on financial aid to help with accommodation and finding affordable flight tickets, we are dedicated to turning every study abroad aspiration into a successful and memorable reality.
                </Typography>
            </Box>

            <Box
              sx={{
                display: {
                  xs: "none",
                  md: "block",
                },
                alignSelf: 'end',
                mt: 'auto'
              }}
            >
              <Image
                src="/lp/gedu/woman-celebrating.webp"
                alt="GEDU Student"
                width={450}
                height={520}
                style={{
                  width: "100%",
                  height: "auto",
                }}
                priority
              />
            </Box>
          </Grid>

          {/* RIGHT FORM */}

          <Grid size={{ xs: 12, md: 6 }} py= {{xs: 0, md: 6, lg: 0}} sx={{alignSelf:'center'}}>
             
              <DynamicLeadForm
                schema={formSchema}
                gridLayout
              />
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
}