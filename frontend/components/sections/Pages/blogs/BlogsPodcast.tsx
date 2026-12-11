"use client";

import CustomSlider from "@/components/common/CustomSlider";
import Section from "@/components/common/Section";
import SectionHeader from "@/components/common/SectionHeader";
import PodcastCard from "../podcast/PodcastCard";
import { useMediaQuery, useTheme } from "@mui/material";

type Props = {
    card: any[];
};

export default function BlogsPodcast({ card }: Props) {

    if (!card?.length) return null;

    const theme = useTheme();
      const isMobileOrTablet = useMediaQuery(
        theme.breakpoints.down("md"),
        { noSsr: true }
      ); 

    return (
        <Section
            spacing="lg"
            sx={{ backgroundColor: '#F7FAFF' }}
        >
            {/* Heading */}
            <SectionHeader title="Explore" highlight="MetaApply Podcasts" />

            <CustomSlider
                data={card}
                slidesPerView={3}
                loop={isMobileOrTablet}
                autoplay={isMobileOrTablet}
                spaceBetween={24}
                showArrows={card.length > 3}
                breakpoints={{
                    0:   { slidesPerView: 1, spaceBetween: 16 },
                    600: { slidesPerView: 2, spaceBetween: 20 },
                    900: { slidesPerView: 3, spaceBetween: 24 },
                }}
                renderItem={(item) => (
                    <PodcastCard podcast={item} tagsHide />
                )}
            />
        </Section>
    );
}