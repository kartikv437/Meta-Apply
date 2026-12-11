"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Section from "@/components/common/Section";
import { useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

const FONT = "var(--font-poppins)";

const faqs = [
  {
    id: 1,
    question: "Is studying in Dubai an affordable option?",
    answer:
      "Yes, there are various universities in Dubai that provide affordable education with flexible learning and payment options. You can study at your own pace, at your preferred time, and pay the fee yourself by working in Dubai.",
  },
  {
    id: 2,
    question: "Is IELTS required for Dubai?",
    answer:
      "No! To study in Dubai, UAE, it is not compulsory for you to take the IELTS, TOEFL or any other English proficiency exam if you have great English scores in your high school or under graduation.",
  },
  {
    id: 3,
    question: "Can I get scholarship to study in Dubai?",
    answer:
      "Yes, you can get up to 35% scholarship if you apply to any of these universities; GBS Dubai, Northwood University, Amity University, Plymouth Marjon University, University of Bolton, University of Europe, and Curtin University.",
  },
];

function FAQItem({
  question,
  answer,
  open,
  onToggle,
}: {
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <Box
      sx={{
        background: "#fff",
        borderRadius: "6px",
        border: "1px solid #FFE4B2",
        overflow: "hidden",
        cursor: "pointer",
      }}
      onClick={onToggle}
    >
      {/* Question row */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: { xs: "20px", md: "48px" },
          py: "20px",
          gap: "16px",
        }}
      >
        <Typography
          variant="body03"
          sx={{ fontFamily: FONT, color: "#454545", fontWeight: 600 }}
        >
          {question}
        </Typography>
        <Box sx={{ flexShrink: 0 }}>
          {open ? (
            <RemoveIcon sx={{ color: "#454545", fontSize: "28px" }} />
          ) : (
            <AddIcon sx={{ color: "#454545", fontSize: "28px" }} />
          )}
        </Box>
      </Box>

      {/* Answer — CSS grid trick for smooth slide animation */}
      <Box
        sx={{
          display: "grid",
          gridTemplateRows: open ? "1fr" : "0fr",   // ✅ CSS grid slide trick
          transition: "grid-template-rows 0.3s ease",
        }}
      >
        <Box sx={{ overflow: "hidden" }}>
          <Typography
            variant="body05"
            component="div"
            sx={{
              fontFamily: FONT,
              lineHeight: "normal",
              px: { xs: "20px", md: "48px" },
              pt: "4px",
              pb: "20px",
            }}
          >
            {answer}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default function FAQSection() {
  // ✅ single openId — only one accordion open at a time
  const [openId, setOpenId] = useState<number | null>(null);

  const handleToggle = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <Section spacing="none">
      <Typography
        variant="heading07"
        component="h2"
        mb={4.5}
        sx={{ lineHeight: "normal", fontFamily: FONT }}
      >
        Frequently Asked{" "}
        <Box component="span" sx={{ color: "primary.main" }}>
          Questions
        </Box>
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: "12px", pb: 10 }}>
        {faqs.map((faq) => (
          <FAQItem
            key={faq.id}
            question={faq.question}
            answer={faq.answer}
            open={openId === faq.id}         
            onToggle={() => handleToggle(faq.id)}
          />
        ))}
      </Box>

      <Typography
        variant="body03"
        pb={2}
        sx={{
          textAlign: "right",
          display: "block",
        }}
      >
        *T&C Apply
      </Typography>
    </Section>
  );
}