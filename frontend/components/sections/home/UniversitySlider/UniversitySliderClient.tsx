"use client";

import Section from "@/components/common/Section";
import CustomSlider from "@/components/common/CustomSlider";
import UniversitySliderCard from "./UniversitySliderCard";
import {
    UniversitySliderData,
} from "./universitySliderService";
import { Box } from "@mui/material";

interface Props {
    slider: UniversitySliderData;
}

export default function UniversitySliderClient({ slider }: Props) {
    return (
        <Section spacing="md" className="HomeUniSlider" sx={{pb: '0 !important'}}>
            <Box
                sx={{
                    "& .swiper-pagination": {
                        position: {xs: 'relative'},
                        // top: 'auto !important', 
                        bottom: { xs: '0 !important' },
                        left: "50% !important",
                        transform: "translateX(-50%)",
                        width: "max-content",
                        display: "flex !important",
                        alignItems: "center",
                        justifyContent: 'center',
                        gap: "12px",
                        zIndex: 5,
                        height: '10px',
                        mt: {xs: 2}
                    },

                    "& .swiper-pagination-bullet": {
                        width: "8px",
                        height: "8px",
                        margin: "0 !important",
                        border: '1px solid #554E4E',
                        background: "transparent",
                        transition: "all .3s ease",
                    },

                    "& .swiper-pagination-bullet-active": {
                        width: "17.5px",
                        borderRadius: "999px",
                        opacity: 1,
                        background: "#031621",

                    },
                }}
            >
                <CustomSlider
                    data={slider.slides}
                    slidesPerView={1}
                    showPagination
                    paginationOnDesktop={true}
                    showArrows={false}
                    disablePadding
                    breakpoints={{
                        0: {
                            slidesPerView: 1,
                            spaceBetween: 10,
                        },
                    }}
                    renderItem={(slide) => (
                        <UniversitySliderCard slide={slide} />
                    )}
                />
            </Box>
        </Section>
    );
}