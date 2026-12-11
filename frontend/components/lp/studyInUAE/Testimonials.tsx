"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Section from "@/components/common/Section";
import StarIcon from "@mui/icons-material/Star";
import CustomSlider from "@/components/common/CustomSlider";
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';

const FONT = "var(--font-poppins)";

const testimonials = [
    
  {
    id: 1,
    text: "After 12th, I was confused about my options of studying in India or should I go abroad. But the MetaApply IE team made it easier for me. With their constant assistance, after 1 month, here I am studying in UAE.",
    name: "Radhika Singh",
    bg: "linear-gradient(135deg, #ffe5f0, #ffcce1)",
    nameColor: "#cc276a",
    quoteColor: "#cc276a",
    rating: 5,
  },
  {
    id: 2,
    text: "I always wanted to study abroad but money was a big challenge for me. Thanks to MetaApply IE team, I am now studying in UAE with affordable tuition fees and earning through part-time jobs.",
    name: "Adil Khan",
    bg: "linear-gradient(135deg, #e5e6ff, #c0c2ff)",
    nameColor: "#222466",
    quoteColor: "#222466",
    rating: 5,
  },
  {
    id: 3,
    text: "The visa application was giving me a hard time, then I connected with MetaApply IE. The team helped me so much that I got my Dubai student visa within a week and now I am all set to fly to UAE.",
    name: "Raman Suresh",
    bg: "linear-gradient(135deg, #ffe5f0, #ffcce1)",
    nameColor: "#cc276a",
    quoteColor: "#cc276a",
    rating: 5,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <Box sx={{ display: "flex", gap: "0", mt: "2px" }}>
      {Array.from({ length: count }).map((_, i) => (
        <StarIcon key={i} sx={{ color: "#f5a623", fontSize: "28px" }} />
      ))}
    </Box>
  );
}

function TestimonialCard({
  text,
  name,
  bg,
  nameColor,
  quoteColor,
  rating,
}: (typeof testimonials)[0]) {
  return (
    <Box
      sx={{
        background: bg,
        borderRadius: "8px",
        p: "3em 2em 2em",
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      
      <FormatQuoteIcon sx={{color: nameColor, fontSize: '40px', lineHeight: '10px', transform: 'rotate(180deg)', mt: '-0.5em'}}/>

      {/* Review text */}
      <Typography
        variant="body05"
        sx={{
          color: nameColor,
          lineHeight: '24px',
          flexGrow: 1,
          fontWeight: 600,
          mb: 4,
          mt: 3
        }}
      >
        {text}
      </Typography>

      {/* Name + stars */}
      <Box>
        <Typography
          variant="body05"
          sx={{ color: nameColor, fontWeight: 800 }}
        >
          {name}
        </Typography>
        <StarRating count={rating} />
      </Box>
    </Box>
  );
}

export default function Testimonials() {
  return (
    <Section spacing="lg">
      <Typography
        variant="heading07"
        component="h2"
        mb={4.5}
        sx={{ lineHeight: "normal", fontFamily: FONT }}
      >
        Testimonials
      </Typography>

      <Box
      >
        <CustomSlider
          data={testimonials}
          slidesPerView={3}
          spaceBetween={50}
          showArrows={true}
          showPagination={false}
          disablePadding
          loop={true}
          autoplay={true}
          autoplayDelay={4000}
          breakpoints={{
            0: { slidesPerView: 1, spaceBetween: 16 },
            480: { slidesPerView: 1.5, spaceBetween: 16 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 50 },
          }}
          renderItem={(t) => <TestimonialCard {...t} />}
        />
      </Box>
    </Section>
  );
}
