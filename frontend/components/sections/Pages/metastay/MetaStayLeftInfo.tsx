'use client';

import { Box, Typography } from '@mui/material';
import Image from 'next/image';

export default function MetaStayLeftInfo() {
  const cards = [
    {
      id: 1,
      title: 'Free Services',
      icon: '/Services-images/Services-Icon.svg',
    },
    {
      id: 2,
      title: 'Verified Properties',
      icon: '/Services-images/Properties-Icon.svg',
    },
    {
      id: 3,
      title: 'Best Prices',
      icon: '/Services-images/Money_bag.svg',
    },
    {
      id: 4,
      title: '30+ Countries',
      icon: '/Services-images/20-Countries.svg',
    },
  ];

  return (
    <Box
      sx={{
        width: '100%',
        minWidth: 0,
      }}
    >
      <Typography
        variant="heading07"
        component="h2"
        sx={{
          mb: 2,
          fontWeight: 600,
          display: 'block',
          width: '100%',
          minWidth: 0,
          overflowWrap: 'break-word',
          wordBreak: 'break-word',
        }}
      >
        Why to Choose{' '}
        <Box component="span" sx={{ color: 'primary.main' }}>
          MetaStay
        </Box>
      </Typography>

      <Typography
        variant="body05"
        component="p"
        sx={{
          color: 'text.secondary',
          mb: 7.5,
          mt: 3,
          display: 'block',
          width: '100%',
          minWidth: 0,
          overflowWrap: 'break-word',
          wordBreak: 'break-word',
        }}
      >
        Finding safe, affordable, and student-friendly accommodation abroad can be challenging – but not with MetaStay. We’ve partnered with trusted global providers to offer housing options tailored to your budget, preferred location, and lifestyle. With MetaStay, finding your home away from home is simple and stress-free.
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'repeat(2, minmax(0, 1fr))',
            sm: 'repeat(2, minmax(0, 1fr))',
            md: 'repeat(2, 1fr)',
          },

          gap: 4,
          maxWidth: {
            xs: '100%',
            sm: '100%',
            md: '75%',
          },

          width: '100%',
          minWidth: 0,
          m: '0 auto',
        }}
      >
        {cards.map((item) => (
          <Box
            key={item.id}
            sx={{
              backgroundColor: 'common.white',
              borderRadius: '12px',
              pt: 1.5,
              px: 1.5,
              pb: 2,
              textAlign: 'center',
              boxShadow: '0px 8px 28px 0px #DDDDDD66',

              width: '100%',
              minWidth: 0,
            }}
          >
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                height: '80px',
                width: '80px',
                m: '0 auto 10px',
                flexShrink: 0,
              }}
            >
              <Image
                src={item.icon}
                alt={item.title}
                height={80}
                width={80}
                style={{
                  objectFit: 'contain',
                  width: '100%',
                  height: '100%',
                }}
              />
            </Box>

            <Typography
              variant="body03"
              component="h6"
              sx={{
                overflowWrap: 'break-word',
                wordBreak: 'break-word',
              }}
            >
              {item.title}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}