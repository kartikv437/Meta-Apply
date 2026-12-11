"use client";

import { Box, Typography } from "@mui/material";
import SectionHeader from "@/components/common/SectionHeader";
import CustomSlider from "@/components/common/CustomSlider";
import Image from "next/image";
import Section from "@/components/common/Section";

type Props = {
    whyChooseHeadingHighlight?: string;
    whyChooseBody?: string;
}

const processSteps = [
    { number: "1", title: "Counselling\nSession" },
    { number: "2", title: "Course & Destination\nSelection" },
    { number: "3", title: "College\nShortlisting" },
    { number: "4", title: "Test Preparation\nMentorship" },
    { number: "5", title: "Offers &\nScholarships" },
    { number: "6", title: "VISA\nAssistance" },
    { number: "7", title: "Pre-departure\nOrientation" },
].map((step, index) => ({ ...step, index }));

export default function WhyChooseMetaapply({ whyChooseHeadingHighlight, whyChooseBody }: Props) {
    const paragraphs = (whyChooseBody ?? '')
        .split('\n')
        .map((p) => p.trim())
        .filter(Boolean);

    return (
        <Section
            spacing="sm"
            sx={{ background: '#F8F8F8' }}
        >
            <SectionHeader
                title="Why Choose"
                highlight="MetaApply"
            />

            <Typography
                variant="body05"
                component="p"
                sx={{
                    color: 'text.secondary',
                    mb: 2.5,
                    width: '100%',
                    minWidth: 0,
                    overflowWrap: 'break-word',
                    wordBreak: 'break-word',
                    '&:last-child': { mb: 0 },
                    fontSize: {xs: 14, sm: 16}
                }}
            >
                Your Study Abroad Journey, Guided by Experts.
            </Typography>
            <Typography
                variant="body05"
                component="p"
                sx={{
                    color: 'text.secondary',
                    mb: 2.5,
                    width: '100%',
                    minWidth: 0,
                    overflowWrap: 'break-word',
                    wordBreak: 'break-word',
                    '&:last-child': { mb: 0 },
                    fontSize: {xs: 14, sm: 16}
                }}
            >
                Choosing an international university involves much more than submitting an application. You need to understand admission requirements, course options, university fit, scholarships, documentation and visa processes. MetaApply provides end-to-end study abroad guidance for Indian students, helping you make informed decisions from profile evaluation to pre-departure preparation.
            </Typography>
            <Typography
                variant="body05"
                component="p"
                sx={{
                    color: 'text.secondary',
                    mb: 3.5,
                    width: '100%',
                    minWidth: 0,
                    overflowWrap: 'break-word',
                    wordBreak: 'break-word',
                    '&:last-child': { mb: 0 },
                    fontSize: {xs: 14, sm: 16}
                }}
            >
                Your international future, simplified into 7 easy steps
            </Typography>

            <CustomSlider
                data={processSteps}
                slidesPerView={7}
                spaceBetween={0}
                showArrows={true}
                showPagination={true}
                disablePadding
                breakpoints={{
                    0: { slidesPerView: 2 },
                    400: { slidesPerView: 3 },
                    600: { slidesPerView: 4 },
                    900: { slidesPerView: 6 },
                    1200: { slidesPerView: 7 },
                }}
                renderItem={(item: any) => {
                    const isEven = (item.index + 1) % 2 === 0; // nth-child is 1-based
                    const isLast = item.index === processSteps.length - 1;

                    return (
                        <Box
                            key={item.number}
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                            }}
                        >
                            {/* process-info */}
                            <Box
                                sx={{
                                    display: "flex",
                                    columnGap: "3px",
                                    alignItems: "end",
                                    order: isEven ? 1 : 0,
                                    pt: isEven ? "24px" : 0,
                                    pb: isEven ? 0 : "24px",
                                }}
                            >
                                <Typography
                                    component="h3"
                                    variant="heading07"
                                    fontWeight={700}
                                    sx={{
                                        color: "primary.main",
                                        mr: 0.5,
                                        lineHeight: "40px !important",
                                    }}
                                >
                                    {item.number}
                                </Typography>

                                <Typography
                                    component="p"
                                    variant="body05"
                                    fontWeight={700}
                                    sx={{
                                        color: "#2e318c",
                                        textAlign: "left",
                                        lineHeight: "normal !important",
                                        mt: 0.2,
                                        whiteSpace: "pre-line",
                                        fontSize: { xs: 14, lg: 14, xl: 16 }
                                    }}
                                >
                                    {item.title}
                                </Typography>
                            </Box>

                            {/* arrow-outer */}
                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    ml: item.index !== 0 ? { xs: "-10px", sm: "-10px" } : 0,
                                    pt: isEven ? { xs: "64px", md: "64px", lg: "64px", xl: '70px' } : 0,
                                    position: 'relative',
                                    left: { xs: 20, sm: 42, md: 42 }
                                }}
                            >
                                {[0, 1, 2, 3].map((i) => (
                                    <Box
                                        key={i}
                                        sx={{
                                            position: "relative",
                                            width: "58px",
                                            height: "97px",
                                            ml: i !== 0 ? "-10px" : 0,
                                            // hide the 4th arrow below lg, show it from lg up
                                            display: i === 3 ? { xs: "none", sm: "block", md: "none", lg: "block" } : "block",
                                            visibility: isLast && i !== 0 ? "hidden" : "visible",
                                        }}
                                    >
                                        <Image
                                            src={
                                                i === 0
                                                    ? "/study-abroad/dark-pink-vector.png"
                                                    : "/study-abroad/light-pink-vector.png"
                                            }
                                            alt="chevron"
                                            fill
                                            style={{ objectFit: "contain" }}
                                        />
                                    </Box>
                                ))}
                            </Box>
                        </Box>
                    );
                }}
            />
            <Typography
                variant="body05"
                component="p"
                sx={{
                    color: 'text.secondary',
                    mb: 2.5,
                    width: '100%',
                    minWidth: 0,
                    overflowWrap: 'break-word',
                    wordBreak: 'break-word',
                    '&:last-child': { mb: 0 },
                    fontSize: {xs: 14, sm: 16},
                    mt: 4
                }}
            >
                Our approach is designed to make the study abroad application process simpler, more organised and aligned with your long-term academic and career goals.
            </Typography>
        </Section>
    );
}
