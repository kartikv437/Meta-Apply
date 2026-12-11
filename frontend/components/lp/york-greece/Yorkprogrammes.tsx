import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Section from "@/components/common/Section";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Image from "next/image";

const FONT = "var(--font-lato)";
const FONTBODY = "var(--font-DM_Sans)";

// ── Trust bar items ──────────────────────────────────────────
const trustItems = [
  {
    icon: "/lp/counselling/University-of-york.svg",
    label: "Official University of York Branch Campus",
  },
  {
    icon: "/lp/counselling/EU-Schengen-zone-access.svg",
    label: "EU Schengen Zone Access",
  },
  { icon: "/lp/counselling/AIU-Recognised.svg", label: "UGC / AIU Recognised" },
  {
    icon: "/lp/counselling/Free-Metaapply-asst.svg",
    label: "Free MetaApply Assistance",
  },
];

// ── Programme data ───────────────────────────────────────────
const schools = [
  {
    badge: "SCHOOL OF BUSINESS",
    groupTitle: "Business Studies",
    courses: [
      "Business Studies (Accounting & Finance) — BA (Hons)",
      "Business Studies (Management) — BA (Hons)",
      "Business Studies (Marketing) — BA (Hons)",
      "Business Studies (Hotel & Hospitality Management) — BA (Hons)",
      "Business Analytics & Decision Sciences — MSc",
      "Finance & Risk Management — MSc",
      "Digital Marketing & Social Media — MA",
      "Marketing, Advertising and Public Relations — MA",
      "Neuromarketing — MSc",
    ],
  },
  {
    badge: "SCHOOL OF SCIENCE",
    groupTitle: "Computer Science & Psychology",
    courses: [
      "Computer Science (General) — BSc (Hons)",
      "CS – Artificial Intelligence & Data Science — BSc (Hons)",
      "CS – Business Informatics — BSc (Hons)",
      "CS – Web Technologies — BSc (Hons)",
      "AI & Data Science — MSc",
      "Web & Mobile Development — MSc",
      "Psychology — BSc",
      "Clinical Psychology — MSc",
      "Clinical Neuropsychology — MA",
      "Counselling and Psychotherapy — MSc",
    ],
  },
  {
    badge: "SCHOOL OF LAW & HUMANITIES",
    groupTitle: "Law, Languages & Communication",
    courses: [
      "Communication & Digital Media — BA (Hons)",
      "English Language, Linguistics & Literature — BA (Hons)",
      "Applied Linguistics with TESOL — MA",
      "European & International Business Law — LLM",
    ],
  },
];

export default function YorkProgrammes() {
  return (
    <>
      {/* ── Trust bar ── */}
      <Box
        sx={{
          background: "#fff",
          py: "2.5em",
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: { xs: "flex-start", md: "space-between" },
              gap: { xs: "12px", sm: "16px", md: "16px" },
              maxWidth: { xs: "100%", md: "88%" },
              m: "0 auto",
            }}
          >
            {trustItems.map((t, i) => (
              <Box
                key={i}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  width: { xs: "100%", sm: "calc(50% - 8px)", md: "auto" },
                }}
              >
                <Image
                  src={t.icon}
                  alt={t.label}
                  height={22}
                  width={22}
                  style={{ objectFit: "contain", flexShrink: 0 }}
                />
                <Typography
                  variant="body05"
                  sx={{ fontFamily: FONTBODY, color: "#000" }}
                >
                  {t.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ── Programmes section ── */}
      <Section spacing="none">
        {/* Label */}
        <Box
          sx={{
            background: "#F8F6F1",
            p: {
              xs: "2em 1.2em",
              sm: "2.5em 2em",
              md: "3em 3em",
              lg: "3.8em 5.4em",
            },
          }}
        >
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
            PROGRAMMES
          </Typography>

          {/* Heading */}
          <Typography
            component="h2"
            variant="heading07"
            sx={{
              fontFamily: FONT,
              color: "#0D1F4E",
              fontWeight: 700,
              mb: { xs: 3, sm: 4, md: 5, lg: 6 },
            }}
          >
            Find Your Degree at the University of York Europe Campus
          </Typography>

          {/* 3-col cards */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "1fr",
                md: "repeat(2, 1fr)",
                lg: "repeat(3, 1fr)",
              },
              gap: { xs: "16px", sm: "16px", md: "20px" },
            }}
          >
            {schools.map((school, i) => (
              <Box
                key={i}
                sx={{
                  background: "#fff",
                  borderRadius: "12px",
                  border: "1px solid #EAECF4",
                  p: { xs: "1.2em 1em", sm: "1.4em 1.2em", md: "1.6em 1.4em", lg: "1.8em 1.5em" },
                  // Last card spans full width on md (2-col grid) only
                  gridColumn: {
                    xs: "auto",
                    sm: "auto",
                    md: i === schools.length - 1 ? "1 / -1" : "auto",
                    lg: "auto",
                  },
                }}
              >
                {/* Orange badge header */}
                <Box
                  sx={{
                    background: "#E85D26",
                    p: "7.5px 13px",
                    borderRadius: "4px",
                    mb: 2.5,
                    width: "max-content",
                  }}
                >
                  <Typography
                    component="p"
                    sx={{
                      fontFamily: FONTBODY,
                      fontSize: { xs: "13px", sm: "14px", md: "15px", lg: "16px" },
                      fontWeight: 800,
                      color: "#fff",
                    }}
                  >
                    {school.badge}
                  </Typography>
                </Box>

                {/* Content */}
                <Box>
                  <Typography
                    component="p"
                    variant="heading14"
                    sx={{
                      fontFamily: FONT,
                      color: "#0D1F4E",
                      fontWeight: 700,
                      mb: "12px",
                    }}
                  >
                    {school.groupTitle}
                  </Typography>

                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                    }}
                  >
                    {school.courses.map((course, j) => (
                      <Box
                        key={j}
                        sx={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "8px",
                        }}
                      >
                        <ArrowForwardIcon
                          sx={{
                            color: "#E85D26",
                            fontSize: "16px",
                            mt: "3px",
                            flexShrink: 0,
                          }}
                        />
                        <Typography
                          variant="body07"
                          component="p"
                          sx={{
                            fontFamily: FONTBODY,
                            color: "#4A5470",
                            lineHeight: "normal",
                          }}
                        >
                          {course}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Section>
    </>
  );
}