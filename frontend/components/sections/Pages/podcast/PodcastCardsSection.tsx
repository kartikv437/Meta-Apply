import {
    Box,
    Container,
    Typography,
} from "@mui/material";

import PodcastCard from "./PodcastCard";

import { PodcastCardType } from "@/types/podcast";
import Section from "@/components/common/Section";
import SectionHeader from "@/components/common/SectionHeader";

type Props = {
    data: PodcastCardType[];
};

export default function PodcastCardsSection({
    data,
}: Props) {
    if (!data?.length) {
        return null;
    }

    return (
        <Section spacing="lg">
            <Box sx={{textAlign: 'center'}}>
                <SectionHeader highlight="Hit play, stay curious," title="and let the world" highlightPosition="start" highlight2="inspire you"/>
            </Box>

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        md: "repeat(2,1fr)",
                        lg: "repeat(3,1fr)",
                    },
                    gap: 3,
                }}
            >
                {data.map((podcast, index) => (
                    <PodcastCard
                        key={index}
                        podcast={podcast}
                    />
                ))}
            </Box>
        </Section>
    );
}