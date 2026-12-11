"use client";

import Image from "next/image";
import {
    Box,
    Button,
    Container,
    Typography,
} from "@mui/material";
import Section from "@/components/common/Section";

const features = [
    {
        icon: "/premium-counselling/top-university.svg",
        title: "Top Universities",
        desc: "Helping you shortlist the right university from among the best.",
    },
    {
        icon: "/premium-counselling/admission-acumen.svg",
        title: "Admission Acumen",
        desc: "Expert strategies to make your application flawless.",
    },
    {
        icon: "/premium-counselling/psychometric-testing.svg",
        title: "Psychometric Testing",
        desc: "Aligning your strengths with perfect academic pathways.",
    },
];

export default function HeroFeature() {
    return (
        <Section spacing="none" sx={{
            position: 'relative',
            '&: before' : {
                position: 'absolute',
                content: "''",
                background: '#F18CFF',
                height: {xs: 199, md: 405},
                width: {xs: 234, md: 561},
                opacity: 0.25,
                filter: 'blur(70px)',
                zIndex: '-1',
                left: '3%',
                top: {xs: '-31%', md: '-84%'},
                borderRadius: '50%'
            }
        }}>
            {/* ================= FLOATING FEATURES CARD ================= */}
            <Box
                sx={{
                    position: 'relative',
                    p: {xs: '1.5em 2em', sm: '1em 16px', md: '3em 2em', lg: '2.5em 2.4em', xl: '3.5em 3.4em'},
                    background: 'linear-gradient(180deg, rgb(255 255 255 / 50%), rgb(255 255 255 / 0%))',
                    borderRadius: {xs: '50px', sm: '200px'},
                    mt: '-25px',
                    backdropFilter: 'blur(34px)',
                    '&: before': {
                        content: "''",
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        borderRadius: {xs: '50px', sm: '200px'},
                        border: '2px solid transparent',
                        background: 'linear-gradient(176deg, #FFFFFF, #FFC7DE) border-box',
                        mask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
                        maskComposite: 'exclude',
                        zIndex: '-1',
                    }
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",

                        flexDirection: {
                            xs: "column",
                            sm: "row",
                        },
                         "& > :nth-of-type(2)": {
                            
                            border: "solid #ffc400",
                            borderWidth: {xs: '1px 0 1px 0', sm: 0},
                            p: {xs: '1.2em 0', sm: 0},
                            m: {xs: '1.2em 0', sm: 0},
                        },

                        gap: {
                            xl: "28px",
                            lg: "24px",
                            md: "16px",
                            sm: 1,
                            xs: 0,
                        },
                    }}
                >
                    {features.map((item, index) => (
                        <Box
                            key={item.title}
                            sx={{
                                display: "flex",

                                flexDirection: 'row',

                                justifyContent: {
                                    xs: "flex-start",
                                    md: "flex-start",
                                },

                                textAlign: "left",

                                alignItems: "center",

                                gap: {xs: '0.8em', sm: '0.5em', md: '0.8em', lg: "24px"},

                                width: "100%",
                                flex: 1,
                            }}
                        >
                            <Box
                                sx={{
                                    width: {xs: 50, sm: 36, md: 52,lg: 80, xl: 104},
                                    height: {xs: 50, sm: 36, md: 52,lg: 80, xl: 104},    
                                    minWidth: {xs: 50, sm: 36, md: 52,lg: 80, xl: 104},

                                    borderRadius: "50%",
                                    background: "#3D0656",

                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}
                            >
                                <Box sx={{position: 'relative', height: {xs: 20, sm: 16,md: 22, lg: 42}, width: {xs: 40, sm: 16, md: 22, lg: 42}}}>
                                    <Image
                                        src={item.icon}
                                        alt={item.title}
                                        fill
                                        style={{objectFit: 'contain'}}
                                    />
                                </Box>
                               
                            </Box>

                            <Box>
                                <Typography
                                component='h6'
                                    sx={{
                                        color: "#031621",
                                        fontFamily: "var(--font-heading)",
                                        fontWeight: 700,
                                        fontSize: {xs: 14, sm: 14, md: "18px"},
                                        lineHeight: {xs: 'normal', md: "23px"},
                                        mb: 1,
                                    }}
                                >
                                    {item.title}
                                </Typography>

                                <Typography
                                    component='p'
                                    sx={{
                                        color: "#505050",
                                        fontFamily: "var(--font-body)",
                                        fontWeight: 400,
                                        fontSize: {xs: 12, sm: 10, md: 12 ,lg: 14},
                                        lineHeight: "140%",
                                    }}
                                >
                                    {item.desc}
                                </Typography>
                            </Box>

                            {index !== features.length - 1 && (
                                <Box
                                    sx={{
                                        display: {
                                            xs: "none",
                                            sm: "block",
                                        },

                                        width: "1px",
                                        height: {xs: "65px",lg: "90px"},

                                        background: "#FFC400",

                                        ml: "auto",
                                    }}
                                />
                            )}
                        </Box>
                    ))}
                </Box>
            </Box>
        </Section>
    );
}