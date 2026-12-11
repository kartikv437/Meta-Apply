'use client';

import SectionHeader from '@/components/common/SectionHeader';
import { Box, Typography } from '@mui/material';
import Image from 'next/image';

export default function MetaInsureLeftInfo() {
  const cards = [
    {
      id: 1,
      title: 'Travel Insurance',
      desc: 'Protects against trip delays, baggage loss, cancellation, and travel-related emergencies during international journey.',
      image: '/Services-images/travel-insurance.webp',
    },
    {
      id: 2,
      title: 'Health Insurance',
      desc: 'Covers hospitalisation, doctor visits, prescription drugs, and emergency medical treatments while you\'re studying abroad.',
      image: '/Services-images/health-insurance.webp',
    },
  ];

  return (
    <Box>
     
      <SectionHeader title='Types of' highlight='International Insurance'/>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3.5 }}>
        {cards.map((item) => (
          <Box
            key={item.id}
            sx={{
              display: 'flex',
              flexDirection: {
                xs: 'column',
                sm: 'row',
              },
              gap: 3,
              alignItems: {
                xs: 'flex-start',
                sm: 'center',
              },
              backgroundColor: 'common.white',
              borderRadius: '16px',

              pr: {
                xs: 2,
                sm: 4,
              },

              pl: {
                xs: 2,
                sm: 3,
              },

              py: 3,

              boxShadow: '0px 8px 32px 0px #A5A5A526',
            }}
          >
            <Box
              sx={{
                position: 'relative',

                width: {
                  xs: '100%',
                  sm: 162,
                },

                maxWidth: {
                  xs: 320,
                  sm: 'none',
                },

                height: {
                  xs: 220,
                  sm: 200,
                },

                borderRadius: '12px',

                minWidth: {
                  xs: '100%',
                  sm: 162,
                },
              }}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                style={{
                  objectFit: 'cover',
                  borderRadius: '12px',
                }}
              />
            </Box>

            <Box >
              <Typography
                variant="heading10"
                component="h5"
                sx={{
                  fontWeight: 500,
                  color: 'secondary.main',
                  mb: 2,
                  display: 'block',
                }}
              >
                {item.title}
              </Typography>
              <Typography
                variant="body05"
                component='p'
                sx={{
                  color: 'text.secondary',
                  lineHeight: 1.6,
                  wordBreak: 'break-word',
                }}
              >
                {item.desc}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}