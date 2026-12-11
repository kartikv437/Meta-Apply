import Link from "next/link";
import Image from "next/image";

import { Box, Button, Grid, Typography } from "@mui/material";

import Section from "@/components/common/Section";
import SectionHeader from "@/components/common/SectionHeader";

import { LatestPodcastType } from "@/types/podcast";

import { getYoutubeThumbnail } from "@/utils/getYoutubeThumbnail";

type Props = {
    data: LatestPodcastType;
};

export default function LatestPodcastSection({ data }: Props) {
    if (!data) {
        return null;
    }

    const thumbnail = getYoutubeThumbnail(data.url);

    return (
        <Section
            spacing="lg"
            sx={{
                backgroundColor: "#FFFAF0",
            }}
        >
            <Box sx={{textAlign: 'center'}}>
                <SectionHeader title="Latest" highlight="Podcast" mb="3"/>
            </Box>
            

            <Grid
                container
                spacing={{
                    xs: 3,
                    md: 3,
                }}
                alignItems="center"
                pt={2}
            >
                {/* LEFT CONTENT */}
                <Grid size={{ xs: 12, md: 6 }}>
                    <Typography
                        variant="heading10"
                        component="h3"
                        sx={{
                            lineHeight: "normal",
                            mb: 1.5,

                            "& span": {
                                color: "primary.main",
                            },
                        }}
                        dangerouslySetInnerHTML={{
                            __html: data.title,
                        }}
                    />

                    <Typography
                        variant="body05"
                        component="p"
                        sx={{
                            color: "text.secondary",
                            mb: 2
                        }}
                    >
                        {data.description}
                    </Typography>

                    <Link
                        href={data.url}
                        target="_blank"
                        style={{
                            textDecoration: "none",
                        }}
                    >
                        <Button
                            variant="contained"
                            size="large"
                        >
                            Watch Now
                        </Button>
                    </Link>
                </Grid>

                {/* RIGHT IMAGE */}
                <Grid size={{ xs: 12, md: 6 }}>
                    <Link
                        href={data.url}
                        target="_blank"
                        style={{
                            textDecoration: "none",
                        }}
                    >
                        <Box
                            sx={{
                                position: "relative",
                                width: "100%",
                                aspectRatio: "16 / 9",
                                borderRadius: "20px",
                                overflow: "hidden",
                            }}
                        >
                            <Image
                                src={thumbnail}
                                alt={data.title}
                                fill
                                style={{
                                    objectFit: "cover",
                                    objectPosition: 'top'
                                }}
                            />
                        </Box>
                    </Link>
                </Grid>
            </Grid>
        </Section>
    );
}
