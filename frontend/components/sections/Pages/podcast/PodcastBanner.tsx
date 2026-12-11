"use client";

import Link from "next/link";
import Image from "next/image";

import { Box, Button, Container, Typography } from "@mui/material";

import CustomSlider from "@/components/common/CustomSlider";

import { BannerPodcastType } from "@/types/podcast";

type Props = {
    data: BannerPodcastType[];
};

export default function PodcastBanner({ data }: Props) {
    if (!data?.length) {
        return null;
    }

    return (
        <Box
            component="section"
            sx={{
                background: "url(/podcast/bannerbg.webp) no-repeat center",
                backgroundSize: "cover",
                pt: {
                    xs: 4,
                    md: 5,
                    xl: 6,
                },
                overflow: "hidden",
            }}
        >
            <Container sx={{ textAlign: "center" }}>
                {/* SEO H1 - visually hidden, preserves existing visual design */}
                <Typography
                    variant="h1"
                    component="h1"
                    sx={{
                        position: "absolute",
                        width: "1px",
                        height: "1px",
                        padding: 0,
                        margin: "-1px",
                        overflow: "hidden",
                        clip: "rect(0, 0, 0, 0)",
                        whiteSpace: "nowrap",
                        border: 0,
                    }}
                >
                    ABC Podcast: Abroad &amp; Beyond Campus
                </Typography>

                {/* TOP LOGO IMAGE */}
                <Box
                    sx={{
                        position: "relative",
                        width: "100%",

                        height: {
                            xs: "140px",
                            sm: "180px",
                            md: "240px",
                            lg: "280px",
                            xl: "330px",
                        },

                        mb: {
                            xs: 3,
                            xl: 4,
                        },
                    }}
                >
                    <Image
                        src="/podcast/banner-information.webp"
                        alt="ABC Podcast"
                        fill
                        priority
                        style={{
                            objectFit: "contain",
                        }}
                    />
                </Box>

                {/* BUTTON */}
                <Button
                    variant="contained"
                    size="large"
                    href="https://www.youtube.com/@metaapply"
                    target="_blank"
                >
                    Explore Now
                </Button>
            </Container>

            {/* SLIDER */}
            <Box
                mt={{
                    xs: 4,
                    md: 5,
                    xl: 6,
                }}
                sx={{
                    mb: "-5em"
                }}
            >
                <CustomSlider
                    data={data.map((item, index) => ({
                        ...item,
                        customIndex: index,
                    }))}
                    slidesPerView={6}
                    spaceBetween={40}
                    autoplay
                    loop
                    disablePadding
                    showPagination={false}
                    showArrows={false}
                    breakpoints={{
                        0: {
                            slidesPerView: 2,
                        },
                        600: {
                            slidesPerView: 3,
                        },
                        900: {
                            slidesPerView: 4,
                        },
                        1200: {
                            slidesPerView: 6,
                        },
                    }}
                    renderItem={(item) => (
                        <Link
                            href={item.url}
                            target="_blank"
                            style={{
                                textDecoration: "none",
                            }}
                        >
                            <Box
                                sx={{
                                    position: "relative",
                                    width: "100%",
                                    aspectRatio: "9 / 16",
                                    borderRadius: "12px 12px 0 0",
                                    overflow: "hidden",

                                    mt:
                                        item.customIndex % 2 === 0
                                            ? "0px"
                                            : {
                                                xs: "1.5em",
                                                sm: "2.5em",
                                                md: "3.5em",
                                                xl: "5em",
                                            },
                                }}
                            >
                                <Image
                                    src={`${process.env.NEXT_PUBLIC_STRAPI_URL}${item.image?.url}`}
                                    alt="Podcast Banner"
                                    fill
                                    style={{
                                        objectFit: "cover",
                                    }}
                                />
                            </Box>
                        </Link>
                    )}
                />
            </Box>
        </Box>
    );
}