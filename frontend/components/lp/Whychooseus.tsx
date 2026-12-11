import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Section from "@/components/common/Section";
import SectionHeader from "@/components/common/SectionHeader";
import VerifiedIcon from "@mui/icons-material/Verified";

const items = [
  "Our experts craft personalised study plans based on your university, course, and exam goals.",
  "We simplify your English exam prep with focused, quality resources.",
  "Our expert faculty with 10+ years of experience shares proven quick strategies to help you succeed.",
  "Choose amongst hybrid IELTS coaching—online, offline, or blended learning options.",
  "Flexible IELTS timings let you balance learning with your academic schedules.",
  "We provide personalised feedback and support to improve your performance.",
];

export default function WhyChooseUs() {
  return (
    <Section spacing="lg" sx={{ background: "#fff",}}>
      {/* Heading */}
      <Box sx={{ textAlign: "center"}}>
        <SectionHeader title="Why " highlight="Choose Us?" />
      </Box>

      {/* 2-col grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: "16px",
        }}
      >
        {items.map((text, i) => (
          <Box
            key={i}
            sx={{
              display: "flex",
              alignItems: "flex-start",
              gap: "9px",
              background: "#FFEAF3",
              borderRadius: "20px",
              p: '10px 12px',
              minHeight: '68px'
            }}
          >
            <VerifiedIcon
              sx={{ color: "#005CF4", fontSize: "26px", flexShrink: 0,}}
            />
            <Typography
              variant="body05"
              component="p"
              sx={{  lineHeight: '24px', color: '#000' }}
            >
              {text}
            </Typography>
          </Box>
        ))}
      </Box>
    </Section>
  );
}