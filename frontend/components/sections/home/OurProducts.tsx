"use client";

import SectionHeader from "@/components/common/SectionHeader";
import {
    Box,
    Typography,
    Link,
    Container,
} from "@mui/material";
import Image from "next/image";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const products = [
    {
        id: 1,
        logo: "/Home/mapply.svg",
        title:
            "Making your dream of studying MBBS abroad a reality with full support with admissions, visas and university selection.",
        link: "https://beadoctor.metaapply.io/",
    },
    {
        id: 2,
        logo: "/Home/testPrep.svg",
        title:
            "Getting you admission-ready — with expert coaching for IELTS, TOEFL, GRE, GMAT and more.",
        link: "/test-prep",
    },
    {
        id: 3,
        logo: "/Home/counselling.svg",
        title:
            "Helping you find the right path through psychometric testing and one-on-one expert guidance.",
        link: "https://metaapplycareercounselling.io/",
    },
    {
        id: 4,
        logo: "/Home/premiumCounselling.svg",
        title:
            "Opening doors to the world's top universities with personalised mentorship and end-to-end guidance.",
        link: "/premium-counselling",
    },
    {
        id: 5,
        logo: "/Home/NextStep.svg",
        title:
            "Bridging the gap from campus to career - with placement training, interview prep, and internship support.",
        link: "/nextstep",
    },
];

export default function ProductSection() {
    return (
        <Box
            component="section"
            sx={{
                position: "relative",
                overflow: "hidden",
                my: { xs: 4, md: 8 },

                mx: { xs: "16px", md: "30px" },

                borderRadius: {
                    xs: "24px",
                    sm: "32px",
                },

                backgroundColor: "#040437",

                "&::before": {
                    content: '""',
                    position: "absolute",
                    width: "900px",
                    height: "900px",
                    left: "-260px",
                    bottom: "-520px",
                    borderRadius: "50%",
                    background: "#7B012D",
                    filter: "blur(255px)",
                },

                "&::after": {
                    content: '""',
                    position: "absolute",
                    width: "900px",
                    height: "900px",
                    top: "-320px",
                    left: "25%",
                    borderRadius: "50%",
                    background: "#000039",
                    filter: "blur(305px)",
                },
            }}
        >
            <Container maxWidth="xl">
                <Box
                    sx={{
                        position: "relative",
                        zIndex: 2,

                        pt: { xs: 4, md: 5 },
                        pb: { xs: 4, md: 11.25 },
                    }}
                >
                    <SectionHeader
                        title="Our Products"
                        color="#FFFFFF"
                        mb="52px"
                    />

                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: {
                                xs: "1fr",
                                sm: "repeat(2,1fr)",
                                md: "repeat(3,1fr)",
                                lg: "repeat(5,1fr)",
                            },
                            gap: "16px",
                        }}
                    >
                        {products.map((item) => (
                            <ProductCard
                                key={item.id}
                                item={item}
                            />
                        ))}
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}

type ProductCardProps = {
    item: {
        logo: string;
        title: string;
        link: string;
    };
};

function ProductCard({ item }: ProductCardProps) {
    return (
        <Link
            href={item.link}
            target={item.link.startsWith("http") ? "_blank" : "_self"}
            rel={
                item.link.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
            }
            underline="none"
            sx={{ display: "block", height: "100%" }}
        >
            <Box
                sx={{
                    backgroundColor: "#FFFFFF",
                    borderRadius: "16px",

                    minHeight: {
                        xs: "auto",
                        lg: 227,
                    },
                    height: "100%",

                    p: {
                        xs: 2,
                        sm: 2.5,
                        md: 3,
                    },

                    display: "flex",
                    flexDirection: "column",
                    gap: {
                        xs: 1.5,
                        md: 2,
                    },
                    transition: "all 0.3s ease",
                    cursor: "pointer",

                    "&:hover": {
                        transform: "translateY(-10px)",
                        boxShadow: "0 16px 40px rgba(0,0,0,0.15)",
                    },
                }}
            >
                {/* Logo */}
                <Box
                    sx={{
                        position: "relative",
                        width: {
                            xs: 90,
                            sm: 110,
                            md: 151,
                        },
                        height: {
                            xs: 22,
                            sm: 26,
                            md: 32,
                        },
                        flexShrink: 0,
                    }}
                >
                    <Image
                        src={item.logo}
                        alt="product-logo"
                        fill
                        style={{
                            objectFit: "contain",
                            objectPosition: "left center",
                        }}
                    />
                </Box>

                {/* Description */}
                <Typography
                    variant="body05"
                    component="p"
                    sx={{
                        color: "#202020",

                        fontSize: {
                            xs: "12px",
                            sm: "13px",
                            md: "14px",
                        },

                        lineHeight: {
                            xs: "18px",
                            sm: "20px",
                            md: "22px",
                        },

                        flexGrow: 1,
                        maxWidth: "100%",
                    }}
                >
                    {item.title}
                </Typography>

                {/* CTA */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: {
                            xs: "flex-end",
                            lg: "flex-end",
                        },
                        gap: {
                            xs: 1,
                            md: 2,
                        },
                        mt: "auto",
                        color: "#FF3185",
                    }}
                >
                    <Typography
                        component="span"
                        variant="body05"
                        sx={{
                            fontSize: {
                                xs: "13px",
                                md: "16px",
                            },
                            fontWeight: 500,
                            color: "inherit",
                        }}
                    >
                        Explore More
                    </Typography>

                    <ArrowForwardIcon
                        sx={{
                            fontSize: {
                                xs: 16,
                                md: 24,
                            },
                            color: "inherit",
                        }}
                    />
                </Box>
            </Box>
        </Link>
    );
}
