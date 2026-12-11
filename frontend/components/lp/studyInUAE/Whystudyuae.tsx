import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import Section from "@/components/common/Section";
import SectionHeader from "@/components/common/SectionHeader";

const FONT = "var(--font-poppins)";

const features = [
  {
    id: 1,
    icon: "/lp/counselling/coins.svg",
    title: "Affordable\nTuition Fees",
    description:
      "Live your dream of studying abroad with budget-friendly education options by studying in the UAE.",
  },
  {
    id: 2,
    icon: "/lp/counselling/A-alphabet.svg",
    title: "English-Taught\nProgrammes",
    description:
      "Access globally recognised degrees taught in English, regardless of your background.",
  },
  {
    id: 3,
    icon: "/lp/counselling/visa-process.svg",
    title: "End to End\nAdmission Support",
    description:
      "From university applications to settling in after departure, we are with you throughout.",
  },
  {
    id: 4,
    icon: "/lp/counselling/student-graduation.svg",
    title: "Multi-accredited\nDegree",
    description:
      "World renowned universities with UAE campus gives you the opportunity to get dual accredited degree.",
  },
  {
    id: 5,
    icon: "/lp/counselling/psd-certification-3d-illustration-b.svg",
    title: "Flexible Learning\nOptions",
    description:
      "Get a chance to experience high-quality education with flexible learning options. Pick from weekday, weeknight, or weekend batches.",
  },
  {
    id: 6,
    icon: "/lp/counselling/22800800_Business_briefcase_icon.svg",
    title: "Part-time Work\nOptions",
    description:
      "Gain working experience in the field of your study and earn extra cash while you study in UAE.",
  },
];

export default function WhyStudyUAE() {
  return (
    <Section spacing="lg" sx={{ background: "#fff" }}>
      <Box sx={{ mb: { xs: "28px", md: "40px" } }}>
        <Typography
          variant="heading07"
          component="h2"
          mb={2}
          sx={{ lineHeight: "normal", fontFamily: FONT }}
        >
          Why Study in the{" "}
          <Box component="span" sx={{ color: "primary.main" }}>
            UAE
          </Box>
        </Typography>

        {/* <SectionHeader title="Why Study in the " highlight="UAE" mb="0" /> */}
        <Typography
          variant="body05"
          sx={{
            lineHeight: "normal",
            color: "#000",
          }}
        >
          Even the UAE’s skyline will fall short in front of your achievements!
        </Typography>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
            md: "repeat(3, 1fr)",
          },
          gap: "1.5em 1.5em",
        }}
      >
        {features.map((f, i) => (
          <Box
            key={f.id}
            sx={{
              p: { xs: "24px", md: "1.5em 2.5em" },
              boxShadow: "0px 10px 40px 0px #CDCDCD40",
              borderRadius: "16px",
            }}
          >
            {/* Icon + title row */}
            <Box
              sx={{
                display: "flex",
                alignItems: "flex-start",
                gap: "1em",
                mb: "1.5em",
              }}
            >
              <Box
                sx={{
                  width: 70,
                  height: 70,
                  flexShrink: 0,
                  position: "relative",
                }}
              >
                <Image
                  src={f.icon}
                  alt={f.title}
                  fill
                  style={{ objectFit: "contain" }}
                  loading="lazy"
                />
              </Box>
              <Typography
                component="h3"
                variant="heading12"
                sx={{
                  fontFamily: FONT,
                  color: "#4F4F4F",
                  lineHeight: "normal",
                  whiteSpace: "pre-line",
                  fontWeight: 700,
                }}
              >
                {f.title}
              </Typography>
            </Box>

            {/* Description */}
            <Typography
              variant="body05"
              sx={{ color: "#505050", lineHeight: "normal" }}
            >
              {f.description}
            </Typography>
          </Box>
        ))}
      </Box>
    </Section>
  );
}
