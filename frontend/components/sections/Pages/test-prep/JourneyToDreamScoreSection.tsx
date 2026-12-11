"use client";

import {
    Box,
    Container,
    Typography,
    useMediaQuery,
    Button,
} from "@mui/material";

import { useTheme } from "@mui/material/styles";

import SectionHeader from "@/components/common/SectionHeader";
import CustomSlider from "@/components/common/CustomSlider";

import Image from "next/image";

import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import palette from "@/theme/palette";

const journeySteps = [
    {
        id: 1,
        title: "Book Your Consultation",
        icon: "/test-prep/Book-your-consultation.svg",
    },
    {
        id: 2,
        title: "Take a Diagnostic Assessment",
        icon: "/test-prep/Take-a-diagnostic-assessment.svg",
    },
    {
        id: 3,
        title: "Get a Personalised Study Plan",
        icon: "/test-prep/Get-a-personalised-studyplan.svg",
    },
    {
        id: 4,
        title: "Begin Mentor-Guided Test Preparation",
        icon: "/test-prep/Begin-mentor-guided-test-prep.svg",
    },
    {
        id: 5,
        title: "Take Mock Tests & Receive Expert Feedback",
        icon: "/test-prep/Take-mock-tests.svg",
    },
    {
        id: 6,
        title: "Achieve Your Target Score",
        icon: "/test-prep/Achieve-your-target-score.svg",
    },
];

type JourneyItem = {
    id: number;
    title: string;
    icon: string;
};

export default function JourneyToDreamScoreSection() {
    const theme = useTheme();

    const isMobile = useMediaQuery(
        theme.breakpoints.down("md")
    );

    const JourneyCard = ({
        item,
        index,
    }: {
        item: JourneyItem;
        index: number;
    }) => {
        const isLast =
            index === journeySteps.length - 1;

        return (
            <Box
                sx={{
                    position: "relative",

                    textAlign: "center",

                    px: {
                        xs: 1,
                        md: 0,
                    },

                    minHeight: {
                        xs: "180px",
                        md: "220px",
                    },

                    "&::before": {
                        content: '""',

                        display: isLast
                            ? "none"
                            : "block",

                        position: "absolute",

                        top: {xs:"40px",md:"50px"},

                        left: "72%",

                        width: "60%",

                        borderTop:
                            "1.5px dashed #6E0092",

                        zIndex: 0,
                    },
                }}
            >
                {/* ARROW */}
                {!isLast && (
                    <ArrowForwardIosIcon
                        sx={{
                            position: "absolute",

                            top: {xs:"30px",md:"40px"},

                            right: {
                                xs:"-15px",
                                lg: "-20px",
                            },

                            display: "block",

                            fontSize: 22,

                            color: "#6E0092",

                            zIndex: 2,
                        }}
                    />
                )}

                {/* ICON */}
                <Box
                    sx={{
                        width: {
                            xs: 80,
                            md: 100,
                        },

                        height: {
                            xs: 80,
                            md: 100,
                        },

                        borderRadius: "50%",

                        background: "#6E0092",

                        boxShadow:
                            "-26px -26px 13px -30.33px #676565 inset",

                        display: "flex",

                        alignItems: "center",

                        justifyContent: "center",

                        mx: "auto",

                        mb: 3,

                        position: "relative",

                        zIndex: 2,
                    }}
                >
                    <Box
                        sx={{
                            width: {
                                xs: 38,
                                md: 46,
                            },

                            height: {
                                xs: 38,
                                md: 46,
                            },

                            position: "relative",
                        }}
                    >
                        <Image
                            src={item.icon}
                            alt={item.title}
                            fill
                            style={{
                                objectFit: "contain",
                            }}
                        />
                    </Box>
                </Box>

                {/* TITLE */}
                <Typography
                    variant="heading14"
                    component="h6"
                    sx={{
                        maxWidth: {
                            xs: "100%",
                            md: "80%",
                        },

                        mx: "auto",

                        lineHeight: 1.5,

                        fontSize: {
                            xs: "14px",
                            md: "16px",
                        },
                    }}
                >
                    {item.title}
                </Typography>
            </Box>
        );
    };

    return (
        <Box
            component="section"
            sx={{
                width: "100%",

                overflow: "hidden",

                px: {
                    xs: "16px",
                    sm: "24px",
                    md: "24px",
                    lg: "32px",
                    xl: "40px",
                },

                ".swiper-button-disabled": {
                    opacity: 0.4,
                },

                ".prev-swiper, .next-swiper": {
                    display: {
                        xs: "flex !important",
                        md: "flex !important",
                    },
                },
            }}
        >
            {/* BG WRAPPER */}
            <Box
                sx={{
                    background:
                        "url(/test-prep/Background-1.webp)",

                    backgroundSize: "cover",

                    backgroundPosition: "center",

                    borderRadius: "24px",

                    overflow: "hidden",

                    py: {
                        xs: 7,
                        md: 10,
                    },
                }}
            >
                <Container>
                    <SectionHeader
                        title="Journey to Your Dream Score with"
                        highlight="MetaApply TestPrep"
                    />

                    {/* MOBILE SLIDER */}
                    {isMobile ? (
                        <Box mt={6}>
                            <CustomSlider
                                data={journeySteps}
                                slidesPerView={2}
                                spaceBetween={16}
                                showArrows
                                showPagination={true}
                                loop={false}
                                disablePadding
                                breakpoints={{
                                    0: {
                                        slidesPerView: 2,
                                        spaceBetween: 16,
                                    },

                                    480: {
                                        slidesPerView: 3,
                                        spaceBetween: 16,
                                    },

                                    768: {
                                        slidesPerView: 4,
                                        spaceBetween: 20,
                                    },

                                    992: {
                                        slidesPerView: 4,
                                        spaceBetween: 20,
                                    },
                                }}
                                renderItem={(
                                    item: JourneyItem
                                ) => {
                                    const index =
                                        journeySteps.findIndex(
                                            (j) =>
                                                j.id === item.id
                                        );

                                    return (
                                        <JourneyCard
                                            item={item}
                                            index={index}
                                        />
                                    );
                                }}
                            />
                        </Box>
                    ) : (
                        <Box
                            sx={{
                                display: "grid",

                                gridTemplateColumns: {
                                    md: "repeat(3, 1fr)",
                                    lg: "repeat(6, 1fr)",
                                },

                                gap: {
                                    md: 4,
                                    lg: 2,
                                },

                                mt: 6,

                                alignItems: "flex-start",
                            }}
                        >
                            {journeySteps.map(
                                (item, index) => (
                                    <JourneyCard
                                        key={item.id}
                                        item={item}
                                        index={index}
                                    />
                                )
                            )}
                        </Box>
                    )}

                    {/* EXTRA BUTTON */}
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            mt: {
                                xs: 5,
                                md: 7,
                            },
                        }}
                    >
                        {/* <Button
                        sx={{
                            width: "239px",
                            height: "60px",
                            borderRadius: "12px",
                            px: "32px",
                            py: "12px",
                            textTransform: "none",
                            fontFamily: "Plus Jakarta Sans",
                            fontWeight: 600,
                            fontSize: "20px",
                            color: palette.common.white,
                            background:
                                "linear-gradient(270.04deg, #FF3185 33.28%, #FF7BB0 99.98%)",

                            "&:hover": {
                                background:
                                    "linear-gradient(270.04deg, #FF3185 33.28%, #FF7BB0 99.98%)",
                            },
                        }}
                    >
                        Book a Free Demo
                    </Button> */}
                    </Box>
                </Container>
            </Box>
        </Box>
    );
}