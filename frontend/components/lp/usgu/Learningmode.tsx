"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import Section from "@/components/common/Section";
import { Button } from "@mui/material";
import VerifiedIcon from "@mui/icons-material/Verified";

export default function LearningMode() {
  return (
    <Section id="learning-mode" spacing="lg" sx={{ background: "#fff", px: { xs: 2, sm: 3, md: 3, lg: 0 } }}>
      <Typography
        component="h2"
        variant="heading07"
        sx={{ mb: { xs: 3, lg: 4.5 }, color: "#042A72" }}
      >
        Learning{" "}
        <Box component="span" sx={{ color: "#ff3185" }}>
          Mode
        </Box>
      </Typography>

      {/* ── xs / sm / md — stacked layout ── */}
      <Box sx={{ display: { xs: "flex",md: "none" }, flexDirection: "column", gap: 3 }}>
        {/* Image on top */}
        <Box sx={{ position: "relative", height: { xs: "220px", sm: "280px", md: "340px" }, borderRadius: "20px", overflow: "hidden" }}>
          <Image
            src="/lp/counselling/live-session.webp"
            alt="Live Classroom"
            fill
            style={{ objectFit: "cover", borderRadius: "20px" }}
            loading="lazy"
          />
        </Box>

        {/* Schedule panel below */}
        <Box
          sx={{
            background: "#fff",
            borderRadius: "20px",
            boxShadow: "0 25px 50px -12px rgb(0 0 0 / 25%)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          {/* Tab header */}
          <Box
            sx={{
              background: "linear-gradient(105deg, #012C7D, #121630)",
              px: "20px",
              py: "16px",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Typography component="h5" variant="heading11" sx={{ color: "#fff" }}>
              Live Classroom
            </Typography>
          </Box>

          {/* Schedule items */}
          <Box sx={{ p: { xs: "1.25em 1.25em", sm: "1.5em 1.75em" }, display: "flex", flexDirection: "column", gap: 0 }}>
            {[
              { label: "Twice a week", color: "#ff9800", textColor: "#FF3185", bgColor: "#FEF2F2", m: "0" },
              { label: "Day Timings: 12:00 AM – 2:30 PM", color: "#ff9800", textColor: "#24278B", bgColor: "#F2F6FF", m: "12px 0" },
              { label: "Evening Timings: 5:30 PM – 8:00 PM", color: "#ff9800", textColor: "#FF3185", bgColor: "#FEF2F2", m: "0" },
            ].map((item, i) => (
              <Box
                key={i}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  background: item.bgColor,
                  borderRadius: "12px",
                  p: "14px 16px",
                  margin: item.m,
                }}
              >
                <VerifiedIcon sx={{ color: item.color, fontSize: "20px", flexShrink: 0 }} />
                <Typography component="p" variant="heading14" sx={{ color: item.textColor }}>
                  {item.label}
                </Typography>
              </Box>
            ))}

            {/* CTA */}
            <Box sx={{ display: "flex", justifyContent: "center", mt: "20px" }}>
              <Button
                component="a"
                href="#form-direct"
                variant="contained"
                size="large"
                sx={{
                  fontSize: "15px",
                  p: "0.9em 2.5em",
                  borderRadius: "16px",
                  position: "relative",
                  overflow: "hidden",
                  "&:before": {
                    content: '""',
                    position: "absolute",
                    top: 0, left: 0,
                    height: "100%", width: "100%",
                    background: "radial-gradient(63.11% 63.11% at 31.97% 19.67%, rgba(255, 255, 255, .7) 0%, rgba(255, 255, 255, 0) 69.79%)",
                  },
                }}
              >
                Enrol Now
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          borderRadius: "16px",
          minHeight: { md: "431px" },
          position: "relative",
        }}
      >
        {/* Left: Schedule panel */}
        <Box
          sx={{
            background: "#fff",
            borderRadius: "28px",
            boxShadow: "0 25px 50px -12px rgb(0 0 0 / 25%)",
            display: "flex",
            flexDirection: "column",
            position: "absolute",
            height: "100%",
            width: {
  sm: "42%",
  lg: "38%",
},
            zIndex: 1,
          }}
        >
          {/* Tab header */}
          <Box
            sx={{
              background: "linear-gradient(105deg, #012C7D, #121630)",
              borderRadius: "28px 28px 0 0",
              px: "20px",
              py: "20px",
              display: "inline-flex",
              justifyContent: "center",
              width: "100%",
            }}
          >
            <Typography component="h5" variant="heading11" sx={{ color: "#fff" }}>
              Live Classroom
            </Typography>
          </Box>

          {/* Schedule items */}
          <Box sx={{ p: "1.75em 2em", height: "100%", display: "flex", flexDirection: "column" }}>
            {[
              { label: "Twice a week", color: "#ff9800", textColor: "#FF3185", bgColor: "#FEF2F2", m: "0" },
              { label: "Day Timings: 12:00 AM – 2:30 PM", color: "#ff9800", textColor: "#24278B", bgColor: "#F2F6FF", m: "12px 0" },
              { label: "Evening Timings: 5:30 PM – 8:00 PM", color: "#ff9800", textColor: "#FF3185", bgColor: "#FEF2F2", m: "0" },
            ].map((item, i) => (
              <Box
                key={i}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  background: item.bgColor,
                  borderRadius: "12px",
                  p: "18px 20px",
                  margin: item.m,
                }}
              >
                <VerifiedIcon sx={{ color: item.color, fontSize: "20px" }} />
                <Typography component="p" variant="heading14" sx={{ color: item.textColor }}>
                  {item.label}
                </Typography>
              </Box>
            ))}

            {/* CTA */}
            <Box sx={{ margin: "auto", mb: "0" }}>
              <Button
                component="a"
                href="#form-direct"
                variant="contained"
                size="large"
                sx={{
                  fontSize: "16px",
                  p: "1.3em 3.63em",
                  borderRadius: "16px",
                  position: "relative",
                  overflow: "hidden",
                  "&:before": {
                    content: '""',
                    position: "absolute",
                    top: 0, left: 0,
                    height: "100%", width: "100%",
                    background: "radial-gradient(63.11% 63.11% at 31.97% 19.67%, rgba(255, 255, 255, .7) 0%, rgba(255, 255, 255, 0) 69.79%)",
                  },
                }}
              >
                Enrol Now
              </Button>
            </Box>
          </Box>
        </Box>

        {/* Right: Classroom image */}
        <Box
          sx={{
            position: "relative",
            minHeight: { xs: "240px", md: "431px" },
          width: {
  sm: "75%",
  lg: "894px",
},
            marginLeft: "auto",
          }}
        >
          <Image
            src="/lp/counselling/live-session.webp"
            alt="Live Classroom"
            fill
            style={{ objectFit: "cover", borderRadius: "0 28px 28px 0" }}
            loading="lazy"
          />
        </Box>
      </Box>
    </Section>
  );
}