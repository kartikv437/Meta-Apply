'use client';

import { Box, Typography } from '@mui/material';
import Section from '@/components/common/Section';
import SectionHeader from '@/components/common/SectionHeader';
import Image from 'next/image';

/* ================= CARD ================= */

function FeatureCard({
  icon,
  title,
  marginLeft,
}: {
  icon: string;
  title: string;
  marginLeft: string;
}) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        backgroundColor: 'common.white',

        p: {
          xs: '14px 16px',
          md: '15px 20px',
        },

        borderRadius: '12px',
        boxShadow: '0px 4px 15px rgba(0,0,0,0.1)',

        width: {
          xs: '100%',
          md: 392,
        },

        ml: {
          xs: 0,
          md: marginLeft,
        },

        minHeight: {
          xs: '90px',
          md: '114px',
        },

        position: 'relative',
        zIndex: 2,
      }}
    >
      <Image
        src={icon}
        alt={title}
        width={64}
        height={64}
        style={{
          objectFit: 'contain',
          flexShrink: 0,
        }}
      />

      <Typography
        variant='heading12'
        sx={{lineHeight: 'normal'}}
      >
        {title}
      </Typography>
    </Box>
  );
}
/* ================= MAIN ================= */

export default function HelpsStudents() {
  const leftCards = [
    {
      icon: '/nextstep/Bridges-the-campus-to-corporate-gap.svg',
      title: 'Bridges the Campus-to Corporate Gap',
      marginLeft: '12%',
    },
    {
      icon: '/nextstep/Interview-readiness.svg',
      title: 'Sharpens Interview Readiness',
      marginLeft: '0',
    },
    {
      icon: '/nextstep/Confidence&Community-skills.svg',
      title: 'Builds Confidence & Communication Skills',
      marginLeft: '12%',
    },
  ];

  const rightCards = [
    {
      icon: '/nextstep/Interview-readiness.svg',
      title: 'Improves Placement Success',
      marginLeft: '29%',
    },
    {
      icon: '/nextstep/Right-carrer-direction.svg',
      title: 'Helps Discover Right Career Direction',
      marginLeft: 'auto',
    },
    {
      icon: '/nextstep/Prepares-global-environments.svg',
      title: 'Prepares for Global Environments',
      marginLeft: '29%',
    },
  ];

  return (
    <Section
      sx={{
        background: 'url(/nextstep/Key-Program-Bg.webp)',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative',
        overflow: 'hidden',

        '&::before': {
          content: '""',
          position: 'absolute',
          background: 'url(/nextstep/Program-features-img.webp)',
          backgroundRepeat: 'no-repeat',

          left: '50%',
          transform: 'translateX(-50%)',

          width: {
            xs: '100%',
            md: '90%', // unchanged
          },

          height: {
            xs: '260px',
            sm: '320px',
            md: '90%', // unchanged
          },

          bottom: {
            xs: '0px',
            sm: '30px',
            md: '50px', // unchanged
          },

          backgroundPosition: {
            xs: 'center bottom',
            md: 'center', // unchanged
          },

          backgroundSize: {
            xs: '220px auto',
            sm: '280px auto',
            md: '642px auto', // unchanged
          },

          zIndex: 0,
        },
      }}
    >
      <SectionHeader
        title="How NextStep"
        highlight="Helps Students"
      />
      {/* MOBILE */}
      <Box
        sx={{
          display: {
            xs: 'flex',
            md: 'none',
          },
          flexDirection: 'column',
          gap: 2.5,

          pt: 4,

          // Extra space for the background illustration
          pb: {
            xs: '260px',
            sm: '320px',
          },

          position: 'relative',
          zIndex: 2,
        }}
      >
        {[...leftCards, ...rightCards].map((card) => (
          <FeatureCard
            key={card.title}
            icon={card.icon}
            title={card.title}
            marginLeft="0"
          />
        ))}
      </Box>

      {/* DESKTOP */}
      <Box
        sx={{
          display: {
            xs: 'none',
            md: 'grid',
          },
          gridTemplateColumns: '1fr 1fr',
          p: '8em 0 8em',
        }}
      >
        {/* LEFT COLUMN */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 5.2,
          }}
        >
          {leftCards.map((card) => (
            <FeatureCard
              key={card.title}
              {...card}
            />
          ))}
        </Box>

        {/* RIGHT COLUMN */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 5.5,
          }}
        >
          {rightCards.map((card) => (
            <FeatureCard
              key={card.title}
              {...card}
            />
          ))}
        </Box>
      </Box>
    </Section>
  );
}