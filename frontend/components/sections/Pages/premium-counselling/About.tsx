"use client";

import Section from "@/components/common/Section";
import SectionHeader from "@/components/common/SectionHeader";
import { Box, Typography } from "@mui/material";

export default function AboutSection() {
    return (
        <Box
           className="AboutCounselling"
            sx={{
                position: "relative",

                width: {
                    xs: "100%",
                    md: "calc(100% + 150px)",
                    lg: "calc(100% + 150px)",
                    xl: "calc(100% + 200px)",
                },
                // marginRight: {
                //     xl: "-200px",
                // },

                // minHeight: {
                //     xs: "auto",
                //     sm: "calc(100% + 400px)",
                //     xl: "100%",
                // },
                height: '100%',

                // backgroundImage: "url('/premium-counselling/about-bg.webp')",
                // backgroundSize: "100% 100%",
                // backgroundPosition: "center",
                // backgroundRepeat: "no-repeat",

                borderRadius: {
                    xs: "20px",
                    sm: "20px",
                    md: "36px",
                    lg: "48px",
                    xl: "60px",
                },

                pl: {
                    xs: 3,
                    sm: 4,
                    md: 6,
                    lg: 10,
                    xl: "78px",
                },

                pr: {
                    xs: 3,
                    sm: 4,
                    md: 6,
                    lg: 4,
                    xl: "78px",
                },

                py: {
                    xs: 3,
                    sm: 6,
                    md: 7,
                    lg: 8,
                    xl: 5,
                },

                display: "flex",
                alignItems: {
                    xs: "flex-start",
                    md: "center",
                },

                zIndex: 1,
            }}
        >
            {/* CONTENT */}
            <Box
                sx={{
                    width: "90%",
                    // maxWidth: {
                    //     xs: "100%",
                    //     xl: "648px",
                    // },
                    display: "flex",
                    flexDirection: "column",
                    gap: {
                        xs: "20px",
                        sm: "28px",
                        md: "32px",
                        lg: "36px",
                        xl: "44px",
                    },
                }}
            >
                {/* TOP */}
                <Box>
                    <SectionHeader
                        title="About"
                        highlight="Premium Counselling"
                        mb="12px"
                    />

                    <Typography
                        component="p"
                        variant="heading12"
                        sx={{
                            fontFamily: "Open Sans",
                            fontWeight: 400,
                            color: "#730098",
                            lineHeight: {xs: "normal", md: "1.5"},
                            fontSize: {xs: 16, md: 20}
                        }}
                    >
                        To those who dare to dream big, we are here to help them achieve it!
                    </Typography>
                </Box>

                {/* PARA */}
                <Typography
                    component="p"
                    variant="body05"
                    sx={{
                        fontFamily: "Open Sans",
                        fontWeight: 400,
                        color: "#031621",
                        fontSize: {
                            xs: "14px",
                            md: "16px",
                        },
                        lineHeight: {
                            xs: "22px",
                            md: "24px",
                        },
                    }}
                >
                    Every year, millions of students aspire to study abroad, yet only a
                    select few get the chance to secure places at the world's top
                    universities. With thousands of choices and intense global competition,
                    success demands more than ambition. MetaApply Premium Counselling
                    ensures you stand apart—offering personalised mentorship, strategic
                    guidance, and complete end-to-end support. We provide the clarity,
                    precision, and expertise required to turn elite education dream into
                    reality and shape tomorrow's global leaders today.
                </Typography>
            </Box>
        </Box>
    );
}