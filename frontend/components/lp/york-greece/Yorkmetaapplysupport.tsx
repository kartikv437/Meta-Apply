import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CheckIcon from "@mui/icons-material/Check";
import Section from "@/components/common/Section";

const FONT = "var(--font-lato)";
const FONTBODY = "var(--font-DM_Sans)";

const benefits = [
  "End-to-end application support at zero cost",
  "Schengen student visa guidance",
  "Scholarship & fee waiver assistance",
  "Pre-departure & accommodation help",
  "Dedicated India counsellor on WhatsApp",
];

export default function YorkMetaApplySupport() {
  return (
    <Section spacing="md" sx={{ pt: "0 !important" }}>
      <Box
        sx={{
          background: "linear-gradient(110deg, #FFF8F5, #FFF3EC)",
          p: {
            xs: "2em 1.2em",
            sm: "2.5em 2em",
            md: "3em 3em",
            lg: "3.8em 5.4em",
          },
        }}
      >
        {/* Heading */}
        <Typography
          component="h2"
          variant="heading07"
          sx={{
            fontFamily: FONT,
            color: "#0D1F4E",
            fontWeight: 700,
            mb: 3,
          }}
        >
          Your European Dream, Made Easy with MetaApply
        </Typography>

        {/* Subtext */}
        <Typography
          variant="body05"
          component="p"
          mb={3.5}
          sx={{
            fontFamily: FONTBODY,
            color: "#4A5470",
            lineHeight: "24px",
          }}
        >
          MetaApply is your trusted partner for admissions to the University of York
          Europe Campus. From document preparation to visa guidance – we handle it
          all, for free.
        </Typography>

        {/* 2-col benefits grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
              md: "1fr 1fr",
              lg: "1fr 1fr",
            },
            gap: {
              xs: "12px 0",
              sm: "12px 32px",
              md: "12px 44px",
              lg: "12px 54px",
            },
            maxWidth: { xs: "100%", sm: "max-content", lg: "max-content" },
          }}
        >
          {benefits.map((b) => (
            <Box
              key={b}
              sx={{ display: "flex", alignItems: "center", gap: "12px" }}
            >
              {/* Orange circle checkmark */}
              <Box
                sx={{
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  background: "#E85D26",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <CheckIcon sx={{ color: "#fff", fontSize: "16px" }} />
              </Box>
              <Typography
                variant="body06"
                component="p"
                sx={{ fontFamily: FONTBODY, color: "#0D1F4E" }}
              >
                {b}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Section>
  );
}