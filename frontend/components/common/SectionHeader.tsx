import { Typography, Box } from '@mui/material';

type Props = {
  title: string;
  highlight?: string;
  highlight2?: string;
  title2?: string;
  highlightPosition?: 'start';
  color?: string;
  mb?: string;
  tagline?: string;
  maxWidth?: string;
  taglineColor?: string;
};

export default function SectionHeader({ title, highlight, title2, highlightPosition, color, mb, tagline, maxWidth,taglineColor, highlight2 }: Props) {
  const isStart = highlightPosition === 'start';
  return (
    <Box mb={{ xs: mb?mb:3, md: mb? mb: 6.5 }} sx={{maxWidth: maxWidth}}>
      <Typography variant="heading07" component="h2" sx={{lineHeight: "normal", color: color}}>
        {highlight && isStart && (
          <Box component="span" sx={{ color: 'primary.main' }}>
            {highlight}{" "}
          </Box>
        )}

        {title}{" "}

        {/* Default behavior: highlight AFTER title */}
        {highlight && !isStart && (
          <Box component="span" sx={{ color: 'primary.main' }}>
            {highlight}{" "}
          </Box>
        )}

        {title2}{" "}

        {highlight2 && (
          <Box component="span" sx={{ color: 'primary.main' }}>
            {highlight2}{" "}
          </Box>
        )}
      </Typography>

      <Typography mt={2} variant="heading11" component='p' fontWeight={500}  sx={{color: taglineColor,}}>{tagline}</Typography>
    </Box>
  );
}