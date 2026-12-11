"use client";

import Section from "@/components/common/Section";
import SectionHeader from "@/components/common/SectionHeader";
import { Box, Typography } from "@mui/material";
import Image from "next/image";

const cards = [
    {
        title: "Personalised \nGuidance",
        desc: "Exclusive one-to-one mentorship tailored to your goals, strengths, and aspirations for global academic excellence.",
    },
    {
        title: "Global University \nShortlisting",
        desc: "Handpicked top global universities curated to match your profile, academic ambitions, and future career pathways.",
    },
    {
        title: "Application \nGuidance",
        desc: "Personalised strategic support for essays, CVs, and recommendations to make your profile standout to elite universities.",
    },
    {
        title: "Interview \nPreparation",
        desc: "Expert coaching for interviews, scholarship panels, and others to build confidence and present your best self.",
    },
    {
        title: "Scholarship & Financial \nPlanning",
        desc: "Insights on merit-based scholarships, application strategies, and planning to maximise global education funding.",
    },
    {
        title: "Additional \nServices",
        desc: "We also offer financial, accommodation, insurance, and flight assistance to those who need it.",
    },
];

export default function WhyMetaApplySection() {
    return (
        <Section
            sx={{

                backgroundImage: "url(/premium-counselling/Why-metaapply.webp)",
                backgroundRepeat: 'no-repeat',
                backgroundSize: 'cover'
            }}
        >


            {/* TOP HEADING */}

            {/* <Box sx={{ mb: 4 }}>
                    <Typography
                        sx={{
                            fontFamily: "Plus Jakarta Sans",
                            fontWeight: 700,
                            fontSize: "40px",
                            lineHeight: "48px",
                            color: "#031621",
                        }}
                    >
                        Why{" "}
                        <Box component="span" sx={{ color: "#FF3185" }}>
                            MetaApply <br />
                            Premium Counselling
                        </Box>
                    </Typography>

                    <Typography
                        sx={{
                            mt: 1,
                            fontFamily: "Open Sans",
                            fontSize: "20px",
                            lineHeight: "24px",
                            color: "#730098",
                            fontWeight: 400,
                        }}
                    >
                        Because elite dreams require precise guidance.
                    </Typography>
                </Box> */}

            {/* MAIN GRID */}
            <Box
                sx={{
                    display: "flex",
                    gap: {xs: "2em", lg: "3em"},
                    alignItems: "end",
                    flexDirection: {xs: "column",md: "row"}
                }}
            >
                <Box sx={{width: {xs: "100%", md: "44%"}}}>
                    <SectionHeader title="Why" highlight="MetaApply Premium Counselling" mb="0px" maxWidth="85%"/>
                    <Typography
                        component='p'
                        sx={{
                            mb: 6.5,
                            fontFamily: "var(--font-heading)",
                            lineHeight: {xs: "normal", md: "1.5"},
                            fontSize: {xs: 16, md: 20},
                            color: "#730098",
                        }}
                    >
                        Because elite dreams require precise guidance.
                    </Typography>

                    {/* LEFT IMAGE */}
                    <Box
                        sx={{
                            width: "100%",
                            height: {xs: 340, sm: 532, md: 392, lg:"564px"},
                            borderRadius: "24px",
                            overflow: "hidden",
                            position: 'relative'
                        }}
                    >
                        <Image
                            src="/premium-counselling/why-metaapply.svg"
                            alt="why metaapply"
                            fill
                            style={{ objectFit: "cover" }}
                        />
                    </Box>
                </Box>

                {/* RIGHT CARDS */}
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {xs: "repeat(1, 1fr)", sm: "repeat(2, 1fr)"},
                        gap: {xs: "1.2em 1.2em", lg: "1.8em 1.2em"},
                        width: {xs: "100%", md: "56%"}
                    }}
                >
                    {cards.map((card, i) => (
                        <Box
                            key={i}
                            sx={{
                                p: {xs: '1em 1.4em', lg: "2em 1.5em"},

                                borderRadius: "24px",
                                border: "1px solid transparent",
                                background:
                                    "linear-gradient(white, white) padding-box, linear-gradient(132deg, #FF3185 0%, #6E0092 68%) border-box",
                                // minHeight: "215px",
                                // display: "flex",
                                // flexDirection: "column",
                                // justifyContent: "flex-start",
                            }}
                        >
                            <Typography
                            component='h6'
                                sx={{
                                    fontFamily: "var(--font-heading)",
                                    fontWeight: 500,
                                    fontSize: {xs: 16, md: "20px"},
                                    lineHeight: {xs: "20px", md: "24px"},
                                    // color: "#031621",
                                    mb: "12px",
                                    whiteSpace: 'pre-line'
                                    // textAlign: "left",
                                    // maxWidth: "260px",
                                }}
                            >
                                {card.title}
                            </Typography>

                            <Typography
                            component='p'
                                sx={{
                                    fontFamily: "var(--font-body)",
                                    // fontWeight: 400,
                                    fontSize: {xs: 14, lg: "16px"},
                                    lineHeight: {xs: "22px", lg: "24px"},
                                    color: "#505050",
                                    width: "100%",
                                }}
                            >
                                {card.desc}
                            </Typography>
                        </Box>
                    ))}
                </Box>
            </Box>
        </Section>

    );
}
