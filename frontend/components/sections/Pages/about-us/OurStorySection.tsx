"use client";

import SectionHeader from "@/components/common/SectionHeader";
import {
    Box,
    Container,
    Typography,
} from "@mui/material";
import Image from "next/image";

export default function StorySection() {
    return (
        <Box
            component="section"
            sx={{
                width: "100%",
                background: "#FFFFFF",

                py: {
                    xs: "60px",
                    sm: "70px",
                    md: "80px",
                    lg: "100px",
                },

                px: {
                    xs: 2,
                    sm: 3,
                    md: 0,
                },

                overflow: "hidden",
            }}
        >
            <Container>
                <Box
                    sx={{
                        width: "100%",
                        maxWidth: "1314px",
                        mx: "auto",
                        position: "relative",
                    }}
                >
                    {/* TOP CONTENT */}
                    <Box
                        sx={{
                            display: "flex",

                            flexDirection: {
                                xs: "column",
                                md: "row",
                            },

                            justifyContent:
                                "space-between",

                            gap: {
                                xs: "20px",
                                sm: "24px",
                                md: "28px",
                                lg: "32px",
                            },

                            position: "relative",

                            zIndex: 2,
                        }}
                    >
                        <Box
                            sx={{
                                width: "100%",

                                maxWidth: {
                                    xs: "100%",
                                    md: "calc(100% - 220px)",
                                    lg: "919px",
                                },

                                flex: 1,

                                minWidth: 0,
                            }}
                        >
                            <SectionHeader
                                title="Our"
                                highlight="Story"
                                mb="18px"
                            />

                            <Typography
                                sx={{
                                    fontFamily:
                                        "Open Sans",

                                    fontWeight: 400,

                                    fontSize: {
                                        xs: "14px",
                                        sm: "15px",
                                        md: "16px",
                                    },

                                    color:
                                        "#202020",

                                    lineHeight: {
                                        xs: "24px",
                                        sm: "26px",
                                        md: "28px",
                                    },
                                }}
                            >
                                MetaApply IE is a
                                global leader in
                                international
                                education, with
                                end-to-end specialised
                                services in higher
                                education and language
                                learning. Our mission
                                is to revolutionise
                                the study abroad
                                journey through
                                robust, AI-powered
                                recommendations that
                                connect students to
                                world-class programmes
                                at the best
                                universities around
                                the world. A proud
                                venture of MetaApply
                                (MAPPLY EDUCATION
                                PRIVATE LIMITED) and
                                IE Intercâmbio,
                                MetaApply IE empowers
                                students to navigate
                                their educational
                                journeys with ease.
                                 We transcend boundaries 
                                 to reach and empower 
                                 aspiring students worldwide.
                            </Typography>
                        </Box>

                        {/* ROBOT IMAGE */}
                        <Box
                            sx={{
                                position: {
                                    xs: "absolute",
                                    xl: "absolute",
                                },

                                left: {
                                    xs: "18px",
                                    sm: "28px",
                                    md: "unset",
                                },

                                right: {
                                    xs: "unset",
                                    sm: "unset",
                                    md: "20px",
                                    xl: 0,
                                },

                                top: {
                                    xs: "calc(115%)",
                                    sm: "calc(80% + 80px)",
                                    md: "170px",
                                    lg: "50px",
                                    xl: "-20px",
                                },

                                width: {
                                    xs: "68px",
                                    sm: "88px",
                                    md: "190px",
                                    lg: "240px",
                                    xl: "327px",
                                },

                                zIndex: 3,
                            }}
                        >
                            <Box
                                sx={{
                                    position:
                                        "relative",

                                    width: "100%",

                                    aspectRatio:
                                        "327/675",
                                }}
                            >
                                <Image
                                    src="/about-us/MISA.svg"
                                    alt="MISA Robot"
                                    fill
                                    priority
                                    style={{
                                        objectFit:
                                            "contain",
                                    }}
                                />
                            </Box>
                        </Box>
                    </Box>

                    {/* BOTTOM CARD */}
                    <Box
                        sx={{
                            width: "100%",

                            borderRadius:
                                "16px",

                            overflow:
                                "hidden",

                            position:
                                "relative",

                            minHeight: {
                                xs: "auto",
                                md: "405px",
                            },

                            mt: {
                                xs: "22px",
                                sm: "20px",
                                md: "40px",
                            },
                        }}
                    >
                        {/* BG IMAGE */}
                        <Box
                            sx={{
                                position:
                                    "absolute",

                                inset: 0,

                                zIndex: 1,
                            }}
                        >
                            <Image
                                src="/about-us/MISA-BG.svg"
                                alt="MISA Background"
                                fill
                                style={{
                                    objectFit:
                                        "cover",

                                    objectPosition:
                                        "center",
                                }}
                            />
                        </Box>

                        {/* CONTENT */}
                        <Box
                            sx={{
                                position:
                                    "relative",

                                zIndex: 2,

                                width: {
                                    xs: "100%",
                                    lg: "867px",
                                },
                                pt: {
                                    xs: "105px",
                                    sm: "120px",
                                    md: "60px",
                                },

                                pb: {
                                    xs: "28px",
                                    sm: "36px",
                                    md: "50px",
                                },

                                pl: {
                                    xs: "16px",
                                    sm: "32px",
                                    md: "56px",
                                },

                                pr: {
                                    xs: "16px",
                                    sm: "24px",
                                    md: 0,
                                },
                            }}
                        >
                            {/* TITLE BLOCK */}
                            <Box
                                sx={{
                                    pl: {
                                        xs: "92px",
                                        sm: "102px",
                                        md: 0,
                                    },

                                    mb: {
                                        xs: "16px",
                                        sm: "20px",
                                        md: "24px",
                                    },
                                }}
                            >
                                {/* MEET */}
                                <Typography
                                    sx={{
                                        fontFamily:
                                            "Plus Jakarta Sans",

                                        fontWeight: 600,

                                        fontSize: {
                                            xs: "13px",
                                            sm: "16px",
                                            md: "20px",
                                        },

                                        lineHeight: {
                                            xs: "16px",
                                            md: "20px",
                                        },

                                        color:
                                            "#FFFFFF",

                                        mb: {
                                            xs: "2px",
                                            md: "4px",
                                        },
                                    }}
                                >
                                    Meet
                                </Typography>

                                <Box
                                    sx={{
                                        display:
                                            "flex",

                                        alignItems:
                                        {
                                            xs: "center",
                                            md: "flex-end",
                                        },

                                        gap: {
                                            xs: "6px",
                                            sm: "10px",
                                        },

                                        flexWrap:
                                        {
                                            xs: "wrap",
                                            sm: "nowrap",
                                        },
                                    }}
                                >
                                    {/* MISA */}
                                    <Typography
                                        sx={{
                                            fontFamily:
                                                "Plus Jakarta Sans",

                                            fontWeight: 700,

                                            fontSize:
                                            {
                                                xs: "22px",
                                                sm: "30px",
                                                md: "40px",
                                            },

                                            lineHeight:
                                            {
                                                xs: "24px",
                                                sm: "34px",
                                                md: "40px",
                                            },

                                            color:
                                                "#FFFFFF",

                                            flexShrink: 0,
                                        }}
                                    >
                                        MISA
                                    </Typography>

                                    {/* RIGHT TITLE */}
                                    <Typography
                                        sx={{
                                            fontFamily:
                                                "Plus Jakarta Sans",

                                            fontWeight: 700,

                                            fontSize: {
                                                xs: "11px",
                                                sm: "16px",
                                                md: "20px",
                                            },

                                            lineHeight:
                                            {
                                                xs: "16px",
                                                sm: "22px",
                                                md: "28px",
                                            },

                                            color:
                                                "#FFFFFF",

                                            maxWidth: {
                                                xs: "170px",
                                                sm: "280px",
                                                md: "unset",
                                            },

                                            wordBreak:
                                                "normal",

                                            whiteSpace:
                                                "normal",
                                        }}
                                    >
                                        - My International
                                        Study Advisor
                                    </Typography>
                                </Box>
                            </Box>

                            {/* DESCRIPTION */}
                            <Typography
                                sx={{
                                    fontFamily:
                                        "Open Sans",

                                    fontWeight: 400,

                                    fontSize: {
                                        xs: "14px",
                                        sm: "15px",
                                        md: "16px",
                                    },

                                    color:
                                        "#FFFFFF",

                                    lineHeight: {
                                        xs: "24px",
                                        sm: "26px",
                                        md: "28px",
                                    },

                                    mt: {
                                        xs: "10px",
                                        sm: "14px",
                                        md: 0,
                                    },

                                    pr: {
                                        md: 16,
                                        lg: 0,
                                    },
                                }}
                            >
                                Introducing MISA,
                                your dedicated advisor 
                                for all study abroad needs.
                                MISA goes beyond the
                                ordinary, offering
                                end-to-end assistance
                                for your study abroad
                                journey to ensure it's
                                not just seamless but
                                also exciting and
                                fulfilling. From
                                university
                                shortlisting to
                                admission processes,
                                visa applications,
                                travel arrangements,
                                accommodation,
                                financial guidance,
                                and beyond, MISA is
                                your reliable
                                companion every step
                                of the way. As the
                                educational landscape
                                evolves with the rise
                                of EdTech and the
                                integration of AI,
                                MISA stays ahead of
                                the curve, leveraging
                                technology to enhance
                                your experience and
                                provide personalised
                                support. Think of MISA
                                as your trusted partner, 
                                available 24/7, best
                                friend, counsellor,
                                and personal guide,
                                committed to turning
                                your study abroad
                                dreams into reality.
                            </Typography>
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}