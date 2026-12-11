'use client';

import SectionHeader from '@/components/common/SectionHeader';
import { Box, Typography } from '@mui/material';
import Image from 'next/image';

export default function MetaFinanceLeftInfo() {
  const cards = [
    {
      id: 1,
      title: 'Secured',
      tag: 'Collateral',
      desc: 'Refers to loan that is given to the applicant in the form of a collateral, like property or fixed deposit. A secured loan has less rate of interest. ',
      image: '/Services-images/Secured.webp',
    },
    {
      id: 2,
      title: 'Unsecured',
      tag: 'Collateral Free',
      desc: 'Refers to a loan type without any collaterals. However, banks do check the applicant’s financial profile. An unsecured loan carries a high interest rate.',
      image: '/Services-images/unsecured.webp',
    },
  ];

  return (
    <Box>
      
      <SectionHeader title='Types of' highlight='Education Loan'/>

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
                xs: 'center',
                sm: 'center',
              },
              backgroundColor: 'common.white',
              borderRadius: '16px',
              pr: { xs: 2, sm: 4 },
              pl: { xs: 2, sm: 3 },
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
                style={{ objectFit: 'cover', borderRadius: '12px' }}
              />
            </Box>

            <Box sx={{textAlign:{xs:"center",sm:"left"}}}>
              <Typography
                variant="heading10"
                component="h5"
                sx={{
                  fontWeight: 500,
                  color: 'secondary.main',
                  display: 'block',
                }}
              >
                {item.title}
              </Typography>
              <Typography
                variant="body05"
                component='p'
                sx={{
                  fontWeight: 600,
                  mb: 2,
                }}
              >
                {item.tag}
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