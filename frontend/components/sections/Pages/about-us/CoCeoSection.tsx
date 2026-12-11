"use client";

import Section from "@/components/common/Section";
import SectionHeader from "@/components/common/SectionHeader";
import {
    Box,
    Container,
    Typography,
} from "@mui/material";
import Image from "next/image";
import { useState } from "react";

const coFounders = [
    {
        name: "Vanita Kerai",
        role: "CEO",
        image: "/about-us/vanita-kerai.jpg",
        description:
            "Vanita Kerai is CEO of MetaApply IE, bringing over 30 years of experience in international education, commercial growth and business transformation. \n\nShe has held senior leadership and board-level roles across global education organisations, leading international expansion, student recruitment, digital transformation and high-performing commercial teams across the UK, Europe, India, LATAM, Africa and the Middle East. \n\nAt MetaApply IE, Vanita is focused on building a technology-enabled, student-first global education business, strengthening university partnerships, expanding international markets and creating new routes for students to access education opportunities worldwide.",
    },
    {
        name: "Sumit Varlani",
        role: "Chief Operating Officer",
        image: "/about-us/Sumit.webp",
        description:
            "Sumit Varlani is Chief Operating Officer at MetaApply IE, with 20+ years of leadership experience across education, EdTech and technology. He leads business operations, strategy, technology and AI-enabled transformation, and cross-functional execution, building scalable systems that support MetaApply’s growth and student-first mission.",
    },
    {
        name: "Firoz Sait",
        role: "Chief Sales and Revenue Officer",
        image: "/about-us/Firoz.webp",
        description:
            "Firoz Sait is Chief Sales & Revenue Officer at MetaApply, with 25+ years of leadership experience across BFSI, technology and international education. He drives sales, revenue growth, strategic partnerships and business transformation, leading commercial strategy, market expansion and high-performing teams.",
    },
    {
        name: "Rodrigo Araujo",
        role: "Chief Operating Officer LATAM",
        image: "/about-us/Rodrigo.webp",
        description:
            "Rodrigo Araujo is COO LATAM at IE International Education (MetaApply Company), leading customer service, quality, products and technology. With 20+ years of experience, he drives operations, digital transformation and the end-to-end student journey, combining automation, data and process design to support international growth.",
    },
    
];

export default function CoCEOSection() {
    const [featured, ...rest] = coFounders;
    const [expanded, setExpanded] = useState(false);

    return (
        <Section
            sx={{
                background:
                    "linear-gradient(180deg, #F6F8FB 0%, #F8F6FA 100%)",
            }}
        >
            {/* HEADING */}
            <SectionHeader
                title="Our"
                highlight="Leadership Team"
                mb="0px"
            />

            {/* CARDS */}
            <Box
                sx={{
                    mt: 4.5,
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        lg: "1fr 1.35fr",
                    },
                    gap: {
                        xs: "20px",
                        lg: "28px",
                    },
                    alignItems: "stretch",
                }}
            >
                {/* FEATURED CARD (e.g. Vanita) */}
                <Box
                    sx={{
                        background: "#FFFFFF",
                        borderRadius: "16px",
                        p: { xs: "20px", sm: "24px", lg: "35px 40px 40px 32px" },
                        display: "flex",
                        flexDirection: "column",
                        gap: "28px",
                        width: "100%",
                        boxSizing: "border-box",
                        boxShadow: '0px 8px 32px 0px #A5A5A526'
                    }}
                >
                    {/* IMAGE */}
                    <Box
                        sx={{
                            position: "relative",
                            borderRadius: "50%",
                            overflow: "hidden",
                            width: {
                                xs: "180px",
                                sm: "220px",
                                xl: "309px",
                            },
                            height: {
                                xs: "180px",
                                sm: "220px",
                                xl: "309px",
                            },
                            margin: '0 auto'
                        }}
                    >
                        <Image
                            src={featured.image}
                            alt={featured.name}
                            fill
                            style={{
                                objectFit: "cover",
                                objectPosition: "top center",
                            }}
                        />
                    </Box>

                    {/* DESCRIPTION */}
                    <Box>
                        <Typography
                            variant="body05"
                            component='p'
                            sx={{
                                fontSize: { xs: 14, lg: 16 },
                                lineHeight: { xs: "22px", lg: '24px' },
                                color: "text.secondary",
                                display: "-webkit-box",
                                overflow: "hidden",
                                transition: "all 0.3s ease",
                                WebkitBoxOrient: "vertical",
                                WebkitLineClamp: {
                                    xs: expanded ? "unset" : 3,
                                    lg: "unset",
                                },
                                whiteSpace: 'pre-line'
                            }}
                        >
                            {featured.description}
                        </Typography>

                        <Typography
                            component='p'
                            variant="body05"
                            onClick={() => setExpanded((prev) => !prev)}
                            sx={{

                                display: { xs: "inline-block", lg: "none" },
                                fontSize: { xs: 14, md: 14, lg: 16 },
                                fontWeight: 600,
                                lineHeight: { xs: "22px", lg: '24px' },
                                color: "#2E318C",
                            }}
                        >
                            {expanded ? "Read less" : "Read more"}
                        </Typography>
                    </Box>

                    {/* NAME & ROLE */}
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 0, mt: 'auto' }}>
                        <Typography
                            variant="heading14"
                            component='h6'
                            sx={{
                                fontSize: { xs: 15, md: 16, lg: 20 },
                                lineHeight: { xs: "normal", sm: "20px", lg: '28px' },
                                color: "#2E318C",
                                mt: { md: 0, lg: 2 },
                            }}
                        >
                            {featured.name}
                        </Typography>

                        <Typography
                            variant="body05"
                            component='p'
                            sx={{
                                fontWeight: 600,
                                fontSize: { xs: 13, lg: 16 },
                                lineHeight: "normal",
                            }}
                        >
                            {featured.role}
                        </Typography>
                    </Box>
                </Box>

                {/* STACKED SMALL CARDS */}
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: { xs: "20px", lg: "24px" },
                        justifyContent: 'space-between'
                    }}
                >
                    {rest.map((founder, index) => (
                        <Box
                            key={index}
                            sx={{
                                background: "#FFFFFF",
                                borderRadius: "16px",
                                p: { xs: "20px", sm: "27px 40px 23px 22px"},
                                display: "flex",
                                flexDirection: {
                                    xs: "column",
                                    sm: "row",
                                },
                                gap: {
                                    xs: "14px",
                                    sm: "24px",
                                },
                                width: "100%",
                                boxShadow: '0px 8px 32px 0px #A5A5A526'
                            }}
                        >
                            {/* IMAGE */}
                            <Box
                                sx={{
                                    position: "relative",
                                    flexShrink: 0,
                                    borderRadius: "50%",
                                    overflow: "hidden",
                                    margin: { xs: "0 auto", sm: "0" },
                                    width: {
                                        xs: "150px",
                                        sm: "150px",
                                        md: 174,
                                    },
                                    height: {
                                        xs: "150px",
                                        sm: "150px",
                                        md: 174,
                                    },
                                    alignSelf: {
                                        xs: "center",
                                    },
                                }}
                            >
                                <Image
                                    src={founder.image}
                                    alt={founder.name}
                                    fill
                                    style={{
                                        objectFit: "cover",
                                        objectPosition: "top center",
                                    }}
                                />
                            </Box>

                            {/* CONTENT */}
                            <Box
                                sx={{
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "center",
                                    gap: "10px",
                                    flex: 1,
                                    minWidth: 0,
                                }}
                            >
                                {/* DESCRIPTION */}
                                <Typography
                                    variant="body05"
                                    component='p'
                                    sx={{
                                        fontSize: { xs: 14, lg: 16 },
                                        lineHeight: { xs: "22px", lg: '24px' },
                                        color: "text.secondary",
                                    }}
                                >
                                    {founder.description}
                                </Typography>

                                {/* NAME & ROLE */}
                                <Box sx={{ display: "flex", flexDirection: "column", gap: 0 }}>
                                    <Typography
                                        variant="heading14"
                                        component='h6'
                                        sx={{
                                            fontSize: { xs: 15, md: 16, lg: 20 },
                                            lineHeight: { xs: "normal", sm: "20px", lg: '28px' },
                                            color: "#2E318C",
                                            mt: 2,
                                        }}
                                    >
                                        {founder.name}
                                    </Typography>

                                    <Typography
                                        variant="body05"
                                        component='p'
                                        sx={{
                                            fontWeight: 600,
                                            fontSize: { xs: 13, lg: 16 },
                                            lineHeight: "normal",
                                        }}
                                    >
                                        {founder.role}
                                    </Typography>
                                </Box>
                            </Box>
                        </Box>
                    ))}
                </Box>
            </Box>
        </Section>
    );
}