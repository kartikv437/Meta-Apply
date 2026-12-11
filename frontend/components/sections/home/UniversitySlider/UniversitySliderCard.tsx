"use client";

import Image from "next/image";
import Link from "next/link";
import { Box, Button, Typography } from "@mui/material";
import { UniversitySlide } from "./universitySliderService";
import styles from "./UniversitySliderCard.module.css";

type Props = {
    slide: UniversitySlide;
};

const badgeIcons: Record<string, string> = {
    elite: "/Home/crown.gif",
    premium: "/Home/star.gif",
    featured: "/Home/featured.gif",
};


const DEFAULT_HEADING_COLOR = "#031621";
const DEFAULT_DESCRIPTION_COLOR = "#202020";

export default function UniversitySliderCard({ slide }: Props) {
    const badgeClassKey = slide.badgeClass || "elite";
    const badgeStyleClass = styles[badgeClassKey] || styles.badge;
    const foldStyleClass = styles[`${badgeClassKey}Fold`] || styles.eliteFold;
    const logoStyleClass = styles[`${badgeClassKey}Shadow`] || styles.eliteShadow;
    const icon = badgeIcons[badgeClassKey] || "/home/crown.gif";
    const headingColor = slide.textColor || DEFAULT_HEADING_COLOR;
    const descriptionColor = slide.textColor || DEFAULT_DESCRIPTION_COLOR;

    return (
        <Box
            sx={{
                position: "relative",
                height: '100%',
                pt: '10px'
            }}
        >
            <Box sx={{
                position: "relative",
                borderRadius: {xs: '16px', sm: "20px"},
                display: "flex",
                justifyContent: { xs: "space-between", sm: "start" },
                gap: { sm: 2.5, md: 2, lg: 3 },
                px: { xs: 2.5, sm: 3.5, lg: 5 },
                py: { xs: 3.5, sm: 4, lg: 5.5 },
                pb: { xs: 3, sm: 4, lg: 5.5 },

                background:
                    slide.backgroundType === "image" && slide.backgroundImage
                        ? `url(${slide.backgroundImage})`
                        : slide.backgroundColor,

                backgroundSize: "cover",
                backgroundPosition: "center",
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: {xs: 'start', md: 'center'}
            }}>
                {slide.badgeTitle && (
                    <Box
                        sx={{
                            position: "absolute",
                            top: { xs: -10, sm: -10, md: -10 },
                            left: { xs: 32, sm: 40, lg: 52 },
                            zIndex: 3,
                        }}
                    >
                        {/* Left fold - badge ka color use hoga, className se */}
                        <Box
                            className={foldStyleClass}
                            sx={{
                                position: "absolute",
                                top: 0,
                                left: -12,
                                width: 12,
                                height: 10,
                                borderRadius: "22px 0 0 0",
                                zIndex: 1,
                                boxShadow: '-3.77px 3.77px 3.77px 0px #00000040 inset'
                            }}
                        />

                        {/* Right fold */}
                        <Box
                            className={foldStyleClass}
                            sx={{
                                position: "absolute",
                                top: 0,
                                right: -12,
                                width: 12,
                                height: 10,
                                borderRadius: "0 22px 0 0",
                                zIndex: 1,
                                boxShadow: '-3.77px 3.77px 3.77px 0px #00000040 inset'
                            }}
                        />

                        <Box
                            className={badgeStyleClass}
                            sx={{
                                position: "relative",
                                display: "flex",
                                alignItems: "center",
                                gap: 1.2,
                                borderRadius: "0 0 12px 12px",
                                pl: '10px',
                                pr: '13px',
                                py: '5px',
                                zIndex: 2,
                                boxShadow: "0 4px 10px rgba(0,0,0,0.25)",
                            }}
                        >
                            <Box
                                sx={{
                                    width: { xs: 20, sm: 24, md: 24 },
                                    height: { xs: 20, sm: 24, md: 24 },
                                    borderRadius: "50%",
                                    bgcolor: "#fff",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    flexShrink: 0,
                                    position: 'relative'
                                }}
                            >
                                <Image src={icon} fill alt="icon" style={{ objectFit: 'contain' }}  sizes="24px"/>
                            </Box>

                            <Typography
                                variant="heading14"
                                className={styles.badgeText}
                                sx={{
                                    fontWeight: 800,
                                    fontSize: { xs: 12, sm: 14, lg: 16 },
                                    whiteSpace: "nowrap",
                                    lineHeight: 'normal'
                                }}
                            >
                                {slide.badgeTitle}
                            </Typography>
                        </Box>
                    </Box>
                )}

                {/* Left Image */}
                <Box
                    className={logoStyleClass}
                    sx={{
                        width: { xs: 125, sm: 160, md: 190, lg: 254, xl: 292 },
                        height: { xs: 52, sm: 67, md: 79, lg: 106, xl: 122 },
                        position: "relative",
                        flexShrink: 0,
                        mt: { xs: '10px', sm: '10px', lg: 'unset' },

                    }}
                >
                    {slide.leftImage && (
                        <Image
                            src={slide.leftImage}
                            alt="university logo"
                            fill
                            style={{
                                objectFit: "contain",
                                objectPosition: 'center'
                            }}
                            sizes="(max-width: 600px) 125px, (max-width: 900px) 160px, (max-width: 1200px) 190px, (max-width: 1536px) 254px, 292px"
                            quality={70}
                        />
                    )}
                </Box>

                {/* Content */}
                <Box sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    justifyContent: 'start',
                    width: { xs: 'auto', sm: '100%' },
                    mt: {xs: 1.5, sm: 0}
                }}>
                    <Box
                        sx={{
                            flex: 1,
                            display: "flex",
                            flexDirection: "column",
                            mr: 1
                        }}
                    >
                        <Typography
                            variant="heading10"
                            component='h3'
                            sx={{
                                mb: { xs: 0.4, lg: 1 },
                                fontSize: { xs: 20, sm: 20, md: 24, lg: 28 },
                                color: headingColor
                            }}
                        >
                            {slide.title}
                        </Typography>

                        <Typography
                            variant="body06"
                            component='p'
                            sx={{
                                color: descriptionColor,
                                maxWidth: { lg: '100%', xl: '82%' },
                                mb: { xs: 2, sm: 1 },
                                fontSize: { xs: 12, sm: 14, lg: 16 },
                                lineHeight: { xs: "18px", sm: "22px", lg: "24px" },
                            }}
                        >
                            {slide.description}
                        </Typography>
                    </Box>

                    {/* Button */}
                    <Box
                        sx={{
                            flexShrink: 0,
                            alignSelf: { xs: 'start', md: 'center' },
                            mt: {xs: 2, lg: 0}
                        }}
                    >
                        <Button
                            component={Link}
                            href={slide.applyNowUrl || "#"}
                            target={slide.openInNewTab ? "_blank" : "_self"}
                            rel="noopener noreferrer"
                            variant="contained"
                            sx={{
                                px: { xs: 2.8, sm: 2.5, md: 2.5, lg: 3.8 },
                                py: { xs: 1.6, sm: 1.4, md: 1.6, lg: 2.3 },
                                borderRadius: { xs: "10px", sm: "10px", lg: "16px" },
                                bgcolor: "#05082E",
                                color: "#fff",
                                textTransform: "none",
                                fontSize: { xs: 14, md: 14, lg: 18 },
                                fontWeight: 600,
                                background: '#00001F !important'
                            }}
                        >
                            Apply Now
                        </Button>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}