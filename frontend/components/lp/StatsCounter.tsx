import { Container } from '@mui/material';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

// ── Types ──────────────────────────────────────────────────────
export type StatItem = {
  id: number;
  value: number;
  suffix: string;
  label: string;
};

export type StatsCounterProps = {
  data?: StatItem[];
  bgColor?: string;
  boxShadow?: string;
  textColor?: string;
};

// ── Default data ──────────────────────────────────────────────
const DEFAULT_STATS: StatItem[] = [
  { id: 1, value: 5, suffix: 'K+', label: 'Students\nEnrolled' },
  { id: 2, value: 650, suffix: '+', label: 'Partnered\nUniversities' },
  { id: 3, value: 75, suffix: 'K+', label: 'Global\nCommunity' },
  { id: 4, value: 30, suffix: '+', label: 'Study\nDestinations' },
];

// ── Vertical divider ───────────────────────────────────────────
function VerticalDivider() {
  return (
    <Box
      sx={{
        width: '1px',
        alignSelf: 'center',
        height: '50%',
        flexShrink: 0,
        background: 'rgba(255,255,255,0.35)',
        borderRadius: '2px',
      }}
    />
  );
}

// ── Single stat card ───────────────────────────────────────────
function StatCard({
  value,
  suffix,
  label,
  textColor,
}: StatItem & { textColor: string }) {
  const lines = label.split('\n');

  return (
    <Box
      sx={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: { xs: '4px', sm: '6px', md: '10px' },
        textAlign: 'center',
        minWidth: 0,
        overflow: 'hidden',
      }}
    >
      <Typography
        component="h3"
        variant="heading06"
        sx={{
          color: textColor,
          fontWeight: 700,
          lineHeight: 1,
          '@media (max-width: 599px)': { fontSize: '1.35rem' },
          '@media (min-width: 600px) and (max-width: 899px)': { fontSize: '1.6rem' },
          whiteSpace: 'nowrap',
        }}
      >
        {value}{suffix}
      </Typography>

      <Typography
        variant="heading12"
        sx={{
          color: textColor,
          fontWeight: 400,
          // Only override font size on xs/sm — md and above inherit the theme variant untouched
          '@media (max-width: 599px)': { fontSize: '0.7rem' },
          '@media (min-width: 600px) and (max-width: 899px)': { fontSize: '0.8rem' },
        }}
      >
        {lines.map((line, i) => (
          <Box component="span" key={i} sx={{ display: 'block', lineHeight: '120%' }}>
            {line}
          </Box>
        ))}
      </Typography>
    </Box>
  );
}

// ── Main component ─────────────────────────────────────────────
export default function StatsCounter({
  data = DEFAULT_STATS,
  bgColor = '#000364',
  boxShadow = '0 4px 4px 0px rgba(0,0,0,0.15)',
  textColor = '#fff',
}: StatsCounterProps) {

  return (
    <Box component="section">
      <Container>
        <Box
          sx={{
            width: '100%',
            mt: { xs: '-1em', sm: '-2.5em' },
            position: 'relative',
            zIndex: 4,
          }}
        >
          <Box
            sx={{
              background: bgColor,
              boxShadow: boxShadow,
              py: { xs: '1.1em', sm: '1.5em', md: '2.2em' },
              px: { xs: '0.4em', sm: '0.75em', md: '1.8em' },
              borderRadius: { xs: '16px', md: '20px' },
              display: 'flex',
              // Always a single row — never wrap
              flexWrap: 'nowrap',
              alignItems: 'stretch',
              width: '100%',
              mx: 'auto',
              overflow: 'hidden',
            }}
          >
            {data.map((stat, index) => {
              const isLastItem = index === data.length - 1;

              return (
                <Box
                  key={stat.id}
                  sx={{
                    display: 'flex',
                    alignItems: 'stretch',
                    flex: 1,
                    minWidth: 0,
                  }}
                >
                  <StatCard
                    {...stat}
                    textColor={textColor}
                  />

                  {/* Vertical divider between every item on all screen sizes */}
                  {!isLastItem && (
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <VerticalDivider />
                    </Box>
                  )}
                </Box>
              );
            })}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}