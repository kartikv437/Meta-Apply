"use client";

import SectionHeader from "@/components/common/SectionHeader";
import { Box, Typography } from "@mui/material";
import Image from "next/image";

export default function AboutSection() {
    return (
        <Box
            sx={{
                py: { xs: "40px", sm: "60px", md: "80px" },
                background: "#FFFFFF",
                display: "flex",
                justifyContent: "center",
                px: { xs: "16px", sm: "24px", md: "40px" },
            }}
        >
            {/* CARD */}
            <Box
                sx={{
                    width: "100%",
                    maxWidth: "1288px",
                    borderRadius: { xs: "16px", md: "24px" },
                    background: "linear-gradient(135deg, #ECF5FF 0%, #FFFFFF 100%)",
                    borderLeft: "3px solid #FF3185",
                    //   pt: { xs: "32px", sm: "40px", md: "60px" },
                    //   pr: { xs: "24px", sm: "40px", md: "100px" },
                    //   pb: { xs: "32px", sm: "40px", md: "48px" },
                    pl: { xs: "24px", sm: "40px", md: "100px" },
                    display: "flex",
                    flexDirection: { xs: "column", md: "row" },
                    alignItems: { xs: "flex-start", md: "center" },
                    gap: { xs: "0", lg: "8px" },
                    position: "relative",
                    overflow: "visible",
                }}
            >
                {/* LEFT: Text Content */}
                <Box
                    sx={{
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                        gap: "16px",
                        zIndex: 2,
                        pt: { xs: "32px", sm: "40px", md: "60px" },
                        pb: { xs: "0", md: "24px" },
                        pr: { xs: "24px", md: 0, lg: "100px" },
                    }}
                >
                    {/* Heading */}
                    <SectionHeader
                        title="About"
                        highlight="MISA"
                        mb="0px"
                    />

                    {/* Description */}
                    <Box
                        sx={{
                            color: "#505050",
                            maxWidth: { xs: "100%", lg: "764px" },
                            display: "flex",
                            flexDirection: "column",
                            mb: "1rem"
                        }}
                    >
                        <Typography
                            variant="body05"
                            component="p"
                            sx={{ color: "inherit", mb: "1rem" }}
                        >
                            I'm "My International Study Advisor" – or MISA, as those who know
                            me like to say. I'm the official mascot of MetaApply IE. In
                            today's AI-driven world, I'm your AI-powered study abroad advisor
                            (or 'chatbot', as the technician calls me), here to make your
                            journey smooth and stress-free.
                        </Typography>

                        <Typography
                            variant="body05" // 18px desktop → 16px mobile
                            component="p"
                            sx={{ color: "inherit", mb: "1rem" }}
                        >
                            I simplify the complex process of studying overseas, guiding you
                            every step of the way. From application to admission, I provide
                            timely updates, tailored advice, and expert support. And that's
                            not all – whenever you need one-to-one guidance, I'll connect you
                            directly with a MetaApply IE counsellor, ensuring you always have
                            the right help at the right time.
                        </Typography>
                    </Box>
                </Box>

                {/* RIGHT: Illustration */}
                <Box
                    sx={{
                        width: { xs: "240px", sm: "320px", md: "380px", lg: "434px" },
                        height: { xs: "280px", sm: "360px", md: "440px", lg: "500px" },
                        flexShrink: 0,
                        position: "relative",
                        zIndex: 2,
                        alignSelf: { xs: "center", lg: "flex-end" },
                        mr: { xs: 0, lg: "-20px" },
                        mt: { xs: 0, lg: "-62px" },
                        mb: { xs: 0, lg: "-33px" },
                    }}
                >
                    <Image
                        src="/meet-misa/About-MISA.svg"
                        alt="MISA chatbot illustration"
                        fill
                        style={{ objectFit: "contain" }}
                    />
                </Box>
            </Box>
        </Box>
    );
}