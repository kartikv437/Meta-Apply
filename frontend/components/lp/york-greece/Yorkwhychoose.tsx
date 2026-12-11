import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Section from "@/components/common/Section";

const FONT = "var(--font-lato)";
const FONTBODY = "var(--font-DM_Sans)";

const features = [
  {
    symbol: "/lp/counselling/British-degree.svg",
    title: "Prestigious British Degree",
    description:
      "Graduate with a University of York, UK degree — globally recognised and respected by employers worldwide.",
  },
  {
    symbol: "/lp/counselling/Lower-cost.svg",
    title: "Significantly Lower Cost",
    description:
      "Study in Europe at a fraction of UK or US university fees, with lower cost of living in Thessaloniki.",
  },
  {
    symbol: "/lp/counselling/EU.svg",
    title: "EU Schengen Access",
    description:
      "Based in Greece, giving you access to travel and internship opportunities across 27 European countries.",
  },
  {
    symbol: "/lp/counselling/Future-ready-programmes.svg",
    title: "Future-Ready Programmes",
    description:
      "Cutting-edge MSc in AI & Data Science, Web & Mobile Development. Neuromarketing — skills the job market demands now.",
  },
];

export default function YorkWhyChoose() {
  return (
    <Section spacing="md">
      <Box
        sx={{
          background: "#0D1F4E",
          p: {
            xs: "2em 1.2em",
            sm: "2.5em 2em",
            md: "3em 3em",
            lg: "3.8em 5.4em",
          },
        }}
      >
        {/* Orange label */}
        <Typography
          component="h6"
          sx={{
            fontFamily: FONT,
            fontSize: {xs: "16px", lg: "20px"},
            fontWeight: 700,
            color: "#E85D26",
            letterSpacing: "1.2px",
            mb: "8px",
          }}
        >
          WHY CHOOSE THE UNIVERSITY OF YORK EUROPE CAMPUS
        </Typography>

        <Typography
          component="h2"
          variant="heading07"
          sx={{
            fontFamily: FONT,
            color: "#fff",
            fontWeight: 700,
            mb: { xs: 3, sm: 4, md: 5, lg: 6 },
          }}
        >
          The Smart Choice for Ambitious Indian Students
        </Typography>

        {/* 4 feature cards */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(2, 1fr)",
              lg: "repeat(4, 1fr)",
            },
            gap: { xs: "16px", sm: "20px", md: "24px", lg: "28px" },
          }}
        >
          {features.map((f, i) => (
            <Box
              key={f.title}
              sx={{
                background: "rgb(255 255 255 / 4%)",
                border: "1px solid rgb(255 255 255 / 10%)",
                borderRadius: "12px",
                p: {
                  xs: "1.2em 1em",
                  sm: "1.4em 1.2em",
                  md: "1.6em 1.4em",
                  lg: "1.8em 1.4em",
                },
              }}
            >
              <img src={f.symbol} alt={f.title} />

              {/* Title */}
              <Typography
                variant="heading14"
                component="h6"
                mt={1.5}
                mb={1}
                sx={{
                  fontFamily: FONTBODY,
                  color: "#fff",
                  fontWeight: 700,
                  display: "block",
                }}
              >
                {f.title}
              </Typography>

              {/* Description */}
              <Typography
                variant="body06"
                component="p"
                sx={{
                  fontFamily: FONTBODY,
                  color: "rgb(255 255 255 / 50%)",
                  lineHeight: "20.8px",
                }}
              >
                {f.description}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Section>
  );
}