"use client";

import Section from "@/components/common/Section";
import SectionHeader from "@/components/common/SectionHeader";
import { Box, Typography, Button } from "@mui/material";
import Image from "next/image";
import { useState } from "react";

type Feature = {
    text: string;
    highlight?: string;
};

type Props = {
    title: string;
    bg: string;
    features: Feature[];
    recommended?: boolean;
};

function PricingCard({ title, bg, features, recommended }: Props) {
    const [hover, setHover] = useState(false);

    return (
        <Box
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            sx={{
                // width: "419px",
                // minHeight: "856px",
                borderRadius: "24px",
                // overflow: "visible",
                // position: "relative",
                boxShadow: "0px 4px 38px rgba(0,0,0,0.04)",
                transition: "all .3s ease",
                background: hover ? "#32003F" : "#FFFFFF",
                display: "flex",
                flexDirection: "column"
                
            }}
        >
            {/* TOP IMAGE */}
            <Box
                sx={{
                    background: `url(${bg})`,
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: 'cover',
                    // width: "100%",
                    p: {xs: '2em 2em', lg: '2.63em 3.5em'},
                    // height: "195px",
                    position: "relative",
                    // zIndex: 5,
                    overflow: "visible",
                    borderRadius: "24px",
                    // borderTopRightRadius: "24px",
                
                }}
            >
                {/* <Image
                    src={bg}
                    alt=""
                    fill
                    style={{
                        objectFit: "cover",
                        borderRadius: '24px'
                    }}
                /> */}

                {/* RECOMMENDED BADGE */}
                {recommended && (
                    <Box
                        sx={{
                            position: "absolute",
                            top: "-3px",
                            right: "0",
                            width: {xs: "140px",lg: "190px"},
                            height: {xs: "25px", lg: "33px"},
                            background: "#39B487",
                            borderTopRightRadius: "24px",
                            borderBottomLeftRadius: {xs: "18px", lg: "24px"},
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            zIndex: 50,
                            overflow: "visible",
                            "&::before": {
                                content: '""',
                                position: "absolute",
                                top: "0",
                                left: "-7.38px",
                                width: "7.38px",
                                height: "3.12px",
                                background: "#39B487",
                                boxShadow:
                                    "-1.11px 1.11px 1.11px rgba(0,0,0,0.25) inset",
                                borderTopLeftRadius: "4px",
                                zIndex: 60,
                            },
                        }}
                    >
                        <Typography
                        component='p'
                            sx={{
                                fontFamily: "var(--font-heading)",
                                fontWeight: 600,
                                fontSize: {xs: 10, lg: "14px"},
                                lineHeight: "100%",
                                letterSpacing: "0%",
                                color: "#FFFFFF",
                            }}
                        >
                            Highly Recommended
                        </Typography>
                    </Box>
                )}
                {/* GLASS TITLE */}
                <Box
                    sx={{
                        // position: "absolute",
                        top: "43px",
                        left: "56px",
                        // width: "308px",
                        height: {xs: '70px',md: '85px', lg:"110px"},
                        borderRadius: {xs: "20px", lg: "24px"},
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: "1px solid rgba(255,255,255,0.35)",
                        background: "rgba(255,255,255,0.08)",
                        backdropFilter: "blur(10px)",
                        boxShadow:
                            "inset 1px 1px 4px rgba(255,255,255,0.6), inset 1px 1px 1px rgba(255,255,255,0.4)",
                    }}
                >
                    <Typography
                        sx={{
                            fontSize: {xs: 22,sm: 24,md:30, lg: "40px"},
                            fontFamily: "var(--font-heading)",
                            lineHeight: "100%",
                            fontWeight: 700,
                            color: "#FFFFFF",
                        }}
                    >
                        {title}
                    </Typography>
                </Box>
            </Box>

            {/* CONTENT */}
            <Box
                sx={{
                    p: {xs: "1.5em 1.4em", lg: "2.5em 2.7em"},
                    display: "flex",
                    flexDirection: "column",
                    // height: "calc(100% - 195px)",
                    transition: "all .3s ease",
                    height: "100%",

                    borderBottomLeftRadius: "24px",
                    borderBottomRightRadius: "24px",

                    position: "relative",
                    zIndex: 2,
                    overflow: "visible",

                }}
            >
                {/* FEATURES */}
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: {xs: '12px', sm:  "14px"},
                        flexGrow: 1,
                    }}
                >
                    {features.map((item, i) => (
                        <Box
                            key={i}
                            sx={{
                                display: "flex",
                                alignItems: "flex-start",
                                gap: "16px",
                            }}
                        >
                            {/* ICON */}
                            <Box
                                sx={{
                                    width: "18px",
                                    height: "18px",
                                    position: "relative",
                                    mt: "2px",
                                    flexShrink: 0,
                                }}
                            >
                                <Image
                                    src={
                                        hover
                                            ? "/premium-counselling/check-white.svg"
                                            : "/premium-counselling/check.svg"
                                    }
                                    alt=""
                                    fill
                                    style={{ objectFit: "contain" }}
                                />
                            </Box>

                            {/* TEXT */}
                            <Typography
                            component='p'
                            variant="body05"
                                sx={{
                                    color: hover ? "#FFFFFF" : "#505050",
                                    transition: "all .3s ease",
                                    fontSize: {xs: 14, lg: 16},
                                    lineHeight: {xs: 'normal', md: '26px'}
                                }}
                            >
                                {item.text}

                                {item.highlight && (
                                    <Box
                                        component="span"
                                        sx={{
                                            color:
                                                item.highlight === "Add On"
                                                    ? "#FF3165"
                                                    : hover
                                                        ? "#00D639"
                                                        : "#01A928",
                                            fontWeight: 600,
                                        }}
                                    >
                                        {item.highlight}
                                    </Box>
                                )}
                            </Typography>
                        </Box>
                    ))}
                </Box>

                {/* BUTTON */}
                <Button
                href="#form"
                variant="contained"
                size="large"
                    sx={{
                        mt: "40px",
                        // width: "312px",
                        // height: "57px",
                        // alignSelf: "center",
                        // borderRadius: "16px",
                        // textTransform: "none",
                        // fontFamily: "Open Sans",
                        // fontWeight: 600,
                        p: {xs: '15px 32px', sm: '20px 32px'},
                        fontSize: {xs: 14, sm: "16px"},
                        // transition: "all .3s ease",
                        background: hover
                            ? "#FFFFFF"
                            : "linear-gradient(270.04deg, #FF3185 33.28%, #FF8EBC 99.98%)",
                        color: hover ? "#01A928" : "#FFFFFF",
                        "&:hover": {
                            background: hover
                                ? "#FFFFFF"
                                : "linear-gradient(270.04deg, #FF3185 33.28%, #FF8EBC 99.98%)",
                        },
                    }}
                >
                    Know More
                </Button>
            </Box>
        </Box>
    );
}

export default function PricingPlanSection() {
    const data = [
        {
            title: "Essential",
            bg: "/premium-counselling/Essential.webp",
            features: [
                { text: "Application Scope- ", highlight: "Up to 1 Destination" },
                {
                    text: "University Application Package- ",
                    highlight: "Up to 6 Universities",
                },
                {
                    text: "Dedicated Counsellor Support- ",
                    highlight: "10 Sessions",
                },
                { text: "Visa Success Advisory" },
                {
                    text: "Visa Readiness Mock Interview- ",
                    highlight: "5 Sessions",
                },
                { text: "SOPs / LORs Editing" },
                { text: "CV / Resume Editing" },
                { text: "Application Submission Support" },
                { text: "Loan Assistance" },
                { text: "Accommodation Assistance" },
                { text: "Option to Defer" },
                {
                    text: "Test Preparation- ",
                    highlight: "Add On",
                },
            ],
        },

        {
            title: "Exclusive",
            bg: "/premium-counselling/Exclusive.webp",
            recommended: true,
            features: [
                { text: "Application Scope- ", highlight: "Up to 2 Destinations" },
                {
                    text: "University Application Package- ",
                    highlight: "Up to 8 Universities",
                },
                {
                    text: "Dedicated Counsellor Support- ",
                    highlight: "20 Sessions",
                },
                { text: "Visa Success Advisory" },
                {
                    text: "Visa Readiness Mock Interview- ",
                    highlight: "10 Sessions",
                },
                { text: "SOPs / LORs Editing" },
                { text: "CV / Resume Editing" },
                { text: "Application Submission Support" },
                { text: "Loan Assistance" },
                { text: "Accommodation Assistance" },
                { text: "Option to Defer" },
                {
                    text: "Personalised Test Preparation Online Tutoring",
                },
            ],
        },

        {
            title: "Elite",
            bg: "/premium-counselling/Elite.webp",
            features: [
                { text: "Application Scope- ", highlight: "Up to 3 Destinations" },
                {
                    text: "University Application Package- ",
                    highlight: "Up to 12 Universities",
                },
                {
                    text: "Dedicated Counsellor Support- ",
                    highlight: "30 Sessions",
                },
                { text: "Visa Success Advisory" },
                {
                    text: "Visa Readiness Mock Interview- ",
                    highlight: "Unlimited",
                },
                { text: "SOPs / LORs Editing" },
                { text: "CV / Resume Editing" },
                { text: "Application Submission Support" },
                { text: "Loan Assistance" },
                { text: "Accommodation Assistance" },
                { text: "Option to Defer" },
                {
                    text: "Comprehensive Test Preparation Online Tutoring",
                },
            ],
        },
    ];

    return (
        <Section
            sx={{
                background: "#F9FCFF",
                position: 'relative',

                '&::before': {
                    background: 'linear-gradient(140deg, #f9f0ff, #ffffff00)',
                    content: "''",
                    position: 'absolute',
                    left: 0,
                    top: '0',
                    height: '34%',
                    width: '100%',
                }
            }}
        >
            {/* HEADING */}
            <Box
                sx={{
                    textAlign: "center",
                }}
            >   
                <SectionHeader title="Pick Your Path to" highlight="Global Education" mb="0"/>
                
                

                <Typography
                component='p'
                    sx={{
                        mt: "16px",
                        fontFamily: "var(--font-body)",
                        fontWeight: 400,
                        lineHeight: {xs: "normal", md: "1.5"},
                        fontSize: {xs: 16, md: 20},
                        color: "#730098",
                        mb: 6.5
                    }}
                >
                    Tailored approach that fits you the best.
                </Typography>
            </Box>

            {/* CARDS */}
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {xs: 'repeat(1, 1fr)',md: 'repeat(3, 1fr)'}, 
                    justifyContent: "center",
                    gap: {xs: "28px", md: "18px", lg: "32px"},
                }}
            >
                {data.map((item, i) => (
                    <PricingCard key={i} {...item} />
                ))}
            </Box>
        </Section>
    );
}