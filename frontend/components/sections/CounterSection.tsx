'use client';
import { Box, Container, Typography } from '@mui/material';
import Grid from '@mui/material/Grid';
import { useEffect, useMemo, useState, useRef } from 'react';

type CounterItem = {
  id: number;
  value: number;
  suffix: string;
  label: string;
  leadingZero?: boolean;
};

type CounterSectionProps = {
  counterWidth?: 'full' | 'default';
  data?: CounterItem[];
};

const defaultCounterData: CounterItem[] = [
  { id: 1, value: 30, suffix: '+', label: 'Study\nDestinations' },
  { id: 2, value: 75, suffix: 'K+', label: 'Student\nCommunity' },
  { id: 3, value: 5, suffix: 'K+', label: 'Enrolled\nStudents' },
  { id: 4, value: 45, suffix: '+', label: 'Global\nOffices' },
];

function useCountUp(end: number, duration = 2000, start = 0, shouldStart = true) {
  const [count, setCount] = useState(start);

  useEffect(() => {
    if (!shouldStart) return;

    let startTimestamp: number | null = null;
    let animationFrameId = 0;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;

      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const current = Math.ceil(progress * (end - start) + start);

      setCount(current);

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);

    return () => window.cancelAnimationFrame(animationFrameId);
  }, [end, duration, start, shouldStart]);

  return count;
}

function useInView(ref: React.RefObject<HTMLDivElement | null>) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [ref]);

  return isVisible;
}

function CounterCard({
  value,
  suffix,
  label,
  leadingZero = false,
  showDivider,
  isVisible = false,
  index
}: CounterItem & {
  showDivider: boolean;
  isVisible: boolean;
  index: number
}) {
  // const count = useCountUp(value, 2000, 0, isVisible);
  const lines = useMemo(() => label.split('\n'), [label]);

  const formattedCount = leadingZero
    ? String(value).padStart(2, '0')
    : String(value);

  return (
    <Box
      sx={{
        position: 'relative',
        textAlign: 'center',
        py: {
          xs: 2.5,
          sm: 3,
          md: 3.5,
          lg: 3.5,
        },
        px: {
          xs: 1,
          sm: 2,
          md: 2,
          lg: 2,
        },
      }}
    >
      {showDivider && (
        <Box
          sx={{
            display: {
              xs: index % 2 === 0 ? 'block' : 'none',
              sm: index % 2 === 0 ? 'block' : 'none',
              md: showDivider ? 'block' : 'none',
            },
            position: 'absolute',
            right: 0,
            top: '50%',
            transform: 'translateY(-50%)',
            height: {
              xs: '70px',
              sm: '90px',
              md: '110px',
              lg: '125px',
            },
          }}
        >
          <Box
            sx={{
              width: '2px',
              height: '100%',
              background:
                'linear-gradient(180deg, #FFEADD 1.31%, #FF9CC5 33.87%, #FF3185 49.66%, #FFACCE 70.39%, #FFE4D2 99.99%)',
              borderRadius: '2px',
            }}
          />
        </Box>
      )}

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: {
            xs: 1,
            sm: 1.5,
            md: 1.5,
            lg: 1.5,
          },
        }}
      >
        <Typography
          variant="heading07"
          component="h3"
          fontWeight={700}
          aria-live="polite"
          aria-label={`${formattedCount}${suffix}`}
          sx={{
            lineHeight: '100%',
            fontSize: {
              xs: 24,
              sm: 28,
              md: 32,
              lg: 32,
            },
          }}
        >
          {formattedCount}
          {suffix}
        </Typography>

        <Typography
          variant="heading14"
          fontWeight={400}
          sx={{
            color: 'text.secondary',
            textAlign: 'center',
            lineHeight: '130%',
            fontSize: {
              xs: 13,
              sm: 14,
              md: 16,
              lg: 16,
            },
          }}
        >
          {lines.map((line, index) => (
            <Box
              component="span"
              key={`line-${index}`}
              sx={{ display: 'block' }}
            >
              {line}
            </Box>
          ))}
        </Typography>
      </Box>
    </Box>
  );
}

export default function CounterSection({
  counterWidth = 'default',
  data = defaultCounterData,
}: CounterSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isVisible = useInView(containerRef);

  return (
    <Grid
      ref={containerRef}
      container
      sx={{
        width: '100%',
        maxWidth: {
          xs: '100%',
          sm: '95%',
          md:
            counterWidth === 'full'
              ? '100%'
              : '90%',
          lg:
            counterWidth === 'full'
              ? '100%'
              : '80%',
        },
        margin: '0 auto',
      }}
    >
      {data.map((item, index) => (
        <Grid
          size={{
            xs: 6,
            sm: 6,
            md: 3,
            lg: 3,
          }}
          key={item.id}
          sx={{
    position: "relative",

            "&::after":
              index === 0 || index === 1
                ? {
                  content: '""',
                  display: { xs: "block", sm: "block", md: "none" },
                  position: "absolute",
                  bottom: 0,
                  left: "10%",
                  width: "80%",
                  height: "2px",
                  background:
                    "linear-gradient(90deg, #FFEADD 1.31%, #FF9CC5 33.87%, #FF3185 49.66%, #FFACCE 70.39%, #FFE4D2 99.99%)",
                }
                : {},
          }}
        >
          <CounterCard
            {...item}
            index={index}
            showDivider={index !== data.length - 1}
            isVisible={isVisible}
          />
        </Grid>
      ))}
    </Grid>
  );
}