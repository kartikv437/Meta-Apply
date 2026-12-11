import Link from "next/link";

import { Box, Button, Container, Typography } from "@mui/material";

import YouTubeIcon from "@mui/icons-material/YouTube";
import Section from "@/components/common/Section";
import Image from "next/image";

export default function PodcastYoutubeCTA() {
    return (
        <Section spacing="lg" sx={{ backgroundColor: "#FFFBEB" }}>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                }}
            >
                {/* ICON */}
                <Box
                    sx={{
                        width: 130,
                        height: 130,
                        position: "relative",
                    }}
                >
                    <Image
                        src="/podcast/youtubeicon.svg"
                        fill
                        alt="youtube"
                        style={{ objectFit: "cover" }}
                    />
                </Box>

                {/* TITLE */}
                <Typography
                    variant="heading09"
                    component="h2"
                    sx={{
                        color: "#2e318c",
                        lineHeight: "40px",
                        maxWidth: "80%",
                        mt: "15px",
                        mb: 3
                    }}
                >
                    Tap into our MetaApply YouTube Channel for the Latest Buzz and Captivating Conversations.
                </Typography>

                {/* BUTTON */}
                <Link
                    href="https://www.youtube.com/@metaapply"
                    target="_blank"
                    style={{
                        textDecoration: "none",
                    }}
                >
                    <Button
                        variant="contained"
                        size="large"
                    >
                        Subscribe Now
                    </Button>
                </Link>
            </Box>
        </Section>
    );
}
