import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Section from "@/components/common/Section";
import SectionHeader from "@/components/common/SectionHeader";
import { Button } from "@mui/material";
import Image from "next/image";

// ── Types ──────────────────────────────────────────────────────

interface PlanCard {
  title: string;
  subtitle: string;
  headerBg: string;
  curriculumItems: string[];
  badge?: string; // e.g. "Best Seller"
  badgeBg?: string;
}

// ── Data ───────────────────────────────────────────────────────

const plans: PlanCard[] = [
  {
    title: "IELTS",
    subtitle: "ESSENTIAL",
    headerBg: "/lp/counselling/essential-bg.webp",
    curriculumItems: [
      "150+ Simulated Tests & Module wise Practice",
      "4 Week (Weekday) and 8 Week (Weekend) Online Course",
      "25+ Hours of Instructor Led Training",
      "50 + Hours of Self-study Material",
      "Faculty Support beyond Scheduled Classes",
      "Interactive Platform with 24/7 Access",
      "6 Months' Access of Online Learning Portal",
    ],
  },
  {
    title: "IELTS",
    subtitle: "PREMIUM",
    headerBg: "/lp/counselling/premium-bg.webp",
    curriculumItems: [
      "240+ Simulated Tests & Module wise Practice",
      "4 Week (Weekday) and 8 Week (Weekend) Online Course",
      "25+ Hours of Instructor Led Training",
      "50 + Hours of Self-study Material",
      "Faculty Support beyond Scheduled Classes",
      "Interactive Platform with 24/7 Access",
      "6 Months' Access of Online Learning Portal",
      "Interactive E-book",
    ],
  },
  {
    title: "IELTS",
    subtitle: "COMPREHENSIVE",
    headerBg: "/lp/counselling/comprehensive-bg.webp",
    badge: "/lp/counselling/bestSelllerBadge.svg",
    badgeBg: "#2ecc71",
    curriculumItems: [
      "270+ Simulated Tests & Module wise Practice",
      "4 Week (Weekday) and 8 Week (Weekend) Online Course",
      "25+ Hours of Instructor Led Training",
      "50 + Hours of Self-study Material",
      "Faculty Support beyond Scheduled Classes",
      "Interactive Platform with 24/7 Access",
      "6 Months' Access of Online Learning Portal",
      "Interactive E-book",
    ],
  },
];

// ── Decorative sparkle ✦ ────────────────────────────────────────

function Sparkle() {
  return (
    <Box
      component="span"
      sx={{
        display: "inline-block",
        ml: "6px",
        fontSize: "20px",
        color: "#fff",
        verticalAlign: "middle",
        lineHeight: 1,
        mb: "10px",
      }}
    >
      ✦
    </Box>
  );
}

// ── Decorative chevron pattern (right side of header) ───────────

function ChevronPattern({ color }: { color: string }) {
  return (
    <Box
      sx={{
        position: "absolute",
        right: 0,
        top: 0,
        bottom: 0,
        width: "80px",
        opacity: 0.18,
        backgroundImage: `repeating-linear-gradient(
          -45deg,
          transparent,
          transparent 6px,
          ${color} 6px,
          ${color} 8px
        )`,
        borderRadius: "0 16px 0 0",
      }}
    />
  );
}

// ── Single plan card ───────────────────────────────────────────

function PlanCard({ plan }: { plan: PlanCard }) {
  return (
    <Box
      sx={{
        background: "#fff",
        borderRadius: "16px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        flex: 1,
        position: "relative",
      }}
    >
      {/* Badge */}
      {plan.badge && (
        <Box
          sx={{
            position: "absolute",
            top: "-3px", // flush to top corner
            right: "-5px",
            zIndex: 2,
            lineHeight: 0, // removes bottom gap under image
          }}
        >
          <Image
            src={plan.badge} 
            alt="Best Seller"
            width={124}
            height={40}
            style={{ objectFit: "contain" }}
          />
        </Box>
      )}

      {/* Coloured header */}
      <Box
        sx={{
          background: `url(${plan.headerBg})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          p: "1.5em",
          position: "relative",
          overflow: "hidden",
          minHeight: "120px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
        }}
      >
        <Typography
          component="h3"
          variant="heading08"
          sx={{
            color: "#fff",
            fontWeight: 800,
            lineHeight: "42px",
            position: "relative",
            zIndex: 1,
          }}
        >
          {plan.title}
          <br />
          <Typography component="span" variant="heading09">
            {plan.subtitle}
          </Typography>
          <Sparkle />
        </Typography>
      </Box>

      {/* Content */}
      <Box
        sx={{
          p: "24px 28px 32px",
          flexGrow: 1,
          boxShadow: "0 13.72px 54.89px hsl(0deg 0% 84% / 25%)",
        }}
      >
        <Typography
          variant="heading12"
          component="p"
          sx={{  mb: "16px" }}
        >
          Curriculum
        </Typography>

        <Box
          component="ul"
          sx={{
            m: 0,
            p: 0,
            listStyle: "none",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          {plan.curriculumItems.map((item, i) => (
            <Box
              key={i}
              component="li"
              sx={{ display: "flex", alignItems: "flex-start", gap: "10px" }}
            >
              {/* Small square bullet */}
              <Box
                sx={{
                  width: "4px",
                  height: "4px",
                  borderRadius: "50%",
                  background: "#828282",
                  flexShrink: 0,
                  mt: "7px",
                }}
              />
              <Typography
                variant="body05"
                component='p'
                sx={{ color: "#828282", lineHeight: 'normal', fontWeight: 500 }}
              >
                {item}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

// ── Main section ───────────────────────────────────────────────

export default function ChoosePreference() {
  return (
    <Section
      spacing="lg"
      sx={{
        background:
          "linear-gradient(112deg, rgb(237 52 50 / 10%), rgb(245 137 33 / 10%))",
      }}
    >
      {/* Heading */}
      <Box sx={{ textAlign: "center" }}>
        <SectionHeader title="Choose Your " highlight="Preference" />
      </Box>

      {/* Cards */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: "24px",
          alignItems: "stretch",
        }}
      >
        {plans.map((plan, i) => (
          <PlanCard key={i} plan={plan} />
        ))}
      </Box>

      {/* CTA */}
      <Box sx={{ textAlign: "center", mt: { xs: "32px", md: "44px" } }}>
        <Button
          component="a"
          href="#form-direct"
          variant="contained"
          size="large"
          sx={{
            fontSize: "16px",
            p: "20px 42px",
          }}
        >
          Book a Free Demo Now
        </Button>
      </Box>
    </Section>
  );
}
