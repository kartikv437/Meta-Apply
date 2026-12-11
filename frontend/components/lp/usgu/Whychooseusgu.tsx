import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import Section from "@/components/common/Section";

const features = [
  {
    id: 1,
    icon: "/lp/counselling/U.S.Based-Curriculum.svg",
    label: "U.S.-based Curriculum with International Access",
    width: 74,
  },
  {
    id: 2,
    icon: "/lp/counselling/SEVIS-M1-Visa.svg",
    label: "SEVIS-approved for M1 Visa Programs",
    width: 56,
  },
  {
    id: 3,
    icon: "/lp/counselling/Flexible-learning.svg",
    label: "Flexible Online and Hybrid Learning",
    width: 74,
  },
  {
    id: 4,
    icon: "/lp/counselling/Military&veteran-support.svg",
    label: "Military & Veteran Support",
    width: 74,
  },
  {
    id: 5,
    icon: "/lp/counselling/Global-learning.svg",
    label: "Global Learning Centres & Partnerships",
    width: 74,
  },
];

export default function WhyChooseUSGU() {
  return (
    <Section
    id="why-choose-us"
      spacing="lg"
      sx={{
        background: "#FFEBF3",
        px: { xs: 2, sm: 3, md: 3, lg: 0 },
      }}
    >
      <Typography
        component="h2"
        variant="heading07"
        sx={{
          mb: { xs: 3, lg: 4.5 },
          color: "#042A72",
          textAlign: "center",
        }}
      >
        Why Choose{" "}
        <Box component="span" sx={{ color: "#ff3185" }}>
          USGU Certification Programs?
        </Box>
      </Typography>

      
      <Box
        sx={{
          display: { xs: "grid", lg: "none" },

          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(2, 1fr)",
          },

          gap: {
            xs: "16px",
            sm: "18px",
            md: "20px",
          },
        }}
      >
        {features.map((f, index) => (
          <Box
            key={f.id}
            sx={{
              ...(index === 4 && {
                gridColumn: {
                  xs: "auto",
                  sm: "1 / span 2",
                  md: "1 / span 2",
                },

                maxWidth: {
                  xs: "100%",
                  sm: "50%",
                  md: "50%",
                },

                mx: {
                  xs: 0,
                  sm: "auto",
                  md: "auto",
                },
              }),
            }}
          >
            <FeatureCard
              icon={f.icon}
              label={f.label}
              width={f.width}
            />
          </Box>
        ))}
      </Box>

      
      <Box sx={{ display: { xs: "none", lg: "block" } }}>
        {/* Top 3 */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "3em 1.75em",
            mb: "3em",
          }}
        >
          {features.slice(0, 3).map((f) => (
            <FeatureCard
              key={f.id}
              icon={f.icon}
              label={f.label}
              width={f.width}
            />
          ))}
        </Box>

        {/* Bottom 2 */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 400px)",
            justifyContent: "center",
            gap: "3em 1.75em",
          }}
        >
          {features.slice(3).map((f) => (
            <FeatureCard
              key={f.id}
              icon={f.icon}
              label={f.label}
              width={f.width}
            />
          ))}
        </Box>
      </Box>
    </Section>
  );
}

function FeatureCard({
  icon,
  label,
  width,
}: {
  icon: string;
  label: string;
  width: number;
}) {
  return (
    <Box
      sx={{
        background: "#fff",
        borderRadius: "20px",

        p: {
          xs: "16px",
          sm: "18px",
          md: "20px",
          lg: "1.5em 1.25em",
        },

        display: "flex",
        alignItems: "center",

        gap: {
          xs: "12px",
          sm: "14px",
          md: "16px",
          lg: "1.5em",
        },

        boxShadow: "0 10px 20px 0 rgb(206 206 206 / 25%)",
      }}
    >
      <Box
        sx={{
          width: {
            xs: 48,
            sm: 52,
            md: 60,
            lg: width,
          },

          height: {
            xs: 48,
            sm: 52,
            md: 60,
            lg: 74,
          },

          flexShrink: 0,
          position: "relative",
        }}
      >
        <Image
          src={icon}
          alt=""
          fill
          style={{ objectFit: "contain" }}
          loading="lazy"
        />
      </Box>

      <Typography
        variant="heading12"
        sx={{
          fontWeight: 500,
          lineHeight: "normal !important",

          fontSize: {
            xs: "14px",
            sm: "15px",
            md:"18px",
            lg:"20px"
          },
        }}
      >
        {label}
      </Typography>
    </Box>
  );
}