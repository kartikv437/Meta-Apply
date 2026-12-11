'use client';

import Section from '@/components/common/Section';
import SectionHeader from '@/components/common/SectionHeader';
import { Box, Typography, Button } from '@mui/material';
import Image from 'next/image';

export default function NextStepCTA() {
  return (
    <Section
      spacing="lg"
      sx={{
        background: 'linear-gradient(90deg, #BF0E2E, #EE0081)',
        p: '0 !important',
      }}
    >
      {/* MAIN GRADIENT SECTION */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: {
            xs: 'column',
            lg: 'row',
          },
          alignItems: 'center',
          justifyContent: 'space-between',

          // Keep 1920+ exactly as before
          mt: {
            xs: 0,
            lg: '60px',
            xl: '135px',
          },

          px: {
            xs: 2,
            sm: 3,
            md: 0
          },

          gap: {
            xs: 4,
            lg: 4,
            xl: 0,
          },
        }}
      >
        {/* CONTENT */}
        <Box
          sx={{
            maxWidth: {
              xs: '100%',
              md: '80%',
              lg: '50%',
              xl: '56%',
            },

            color: 'common.white',

            py: {
              xs: 5,
              md: 6,
              xl: 8,
            },

            display: 'flex',
            flexDirection: 'column',

            alignItems: {
              xs: 'center',
              lg: 'flex-start',
            },

            textAlign: {
              xs: 'center',
              lg: 'left',
            },

            justifyContent: 'center',
          }}
        >
          <SectionHeader
            title="NextStep is built institution-first"
            mb="20px"
          />

          <Typography component="p" variant="body05">
            Unlike conventional training programs, this specially designed
            initiative delivers measurable impact for institutions while
            empowering students.
          </Typography>

          <Button
            variant="contained"
            size="large"
            href="#form"
            sx={{
              background: '#fff !important',
              color: 'text.primary',
              mt: 4,
            }}
          >
            Enquire Now
          </Button>
        </Box>

        {/* RIGHT IMAGE */}
        <Box
          sx={{
            position: 'relative',

            width: {
              xs: '100%',
              sm: '450px',
              md: '520px',
              lg: '420px',
              xl: '605px',
            },

            height: {
              xs: '300px',
              sm: '380px',
              md: '450px',
              lg: '380px',
              xl: '522px',
            },

            mt: {
              xs: 0,
              lg: '-60px',
              xl: '-135px',
            },

            mb: {
              xs: 0,
              lg: "-14px",
              xl: 0
            },

            flexShrink: 0,
          }}
        >
          <Image
            src="/nextstep/CTA-Img.webp"
            fill
            alt="Nextstep"
            style={{ objectFit: 'contain',objectPosition: 'bottom center', }}
          />
        </Box>
      </Box>
    </Section>
  );
}