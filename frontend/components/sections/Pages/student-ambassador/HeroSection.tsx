'use client';

import { Box, Button, Container, Typography } from '@mui/material';

export default function HeroSection() {
    return (
        <Box
            sx={{
                position: "relative",
                overflow: "hidden",
                backgroundImage: 'url("/student-ambassador/Hero-Background.webp")',
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
                backgroundSize: "cover",
                minHeight: {
                    xs: "auto",
                    lg: "680px",
                    xl: "820px",
                },
                pt: {
                    xs: "50px",
                    sm: "70px",
                    md: "80px",
                    lg: 0,
                },
                display: "flex",
                alignItems: "center",
            }}
        >
            {/* TOP LEFT YELLOW CIRCLE */}
            <Box
                sx={{
                    position: 'absolute',
                    top: { xs: '118px', md: '18px' },
                    left: { xs: '-12px', md: '-8px' },
                    width: { xs: '36px', md: '48px', xl: '58px' },
                    height: { xs: '36px', md: '48px', xl: '58px' },
                    borderRadius: '50%',
                    background: 'linear-gradient(180deg, #F9E48A 0%, #E7C84D 100%)',
                    zIndex: 1,
                }}
            />

            {/* BLUE DOT TOP */}
            <Box
                sx={{
                    position: 'absolute',
                    left: { xs: '6px', md: '160px' },
                    top: { xs: '160px', md: '42px' },
                    width: { xs: '8px', md: '10px' },
                    height: { xs: '8px', md: '10px' },
                    borderRadius: '50%',
                    backgroundColor: '#42A5F5',
                    zIndex: 1,
                }}
            />

            {/* PINK DOT */}
            <Box
                sx={{
                    position: 'absolute',
                    top: { xs: '118px', md: '42px' },
                    right: { xs: '14px', md: '74px' },
                    width: { xs: '28px', md: '42px', xl: '50px' },
                    height: { xs: '28px', md: '42px', xl: '50px' },
                    borderRadius: '50%',
                    background: 'linear-gradient(180deg, #FFE7EE 0%, #F8C8D6 100%)',
                    zIndex: 1,
                }}
            />

            {/* BOTTOM BLUE DOT */}
            <Box
                sx={{
                    position: 'absolute',
                    bottom: { xs: '285px', md: '110px' },
                    left: { xs: '58%', md: '52%' },
                    width: { xs: '8px', md: '10px' },
                    height: { xs: '8px', md: '10px' },
                    borderRadius: '50%',
                    backgroundColor: '#42A5F5',
                    zIndex: 1,
                }}
            />

            {/* COIN */}
            <Box
                component="img"
                src="/student-ambassador/Coin.svg"
                alt="coin"
                sx={{
                    position: 'absolute',
                    left: { xs: '-24px', md: '-24px' },
                    bottom: { xs: '18px', md: '-40px', xl: '-70px' }, // ← lg par -40px
                    width: { xs: '82px', md: '200px', xl: '276px' },  // ← lg par thoda chota
                    height: 'auto',
                    zIndex: 1,
                }}
            />

            <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2 }}>
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: { xs: "column", lg: "row" },
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: { xs: 4, sm: 5, md: 6, lg: 3 },
                        minHeight: {
                            xs: "auto",
                            lg: "580px",
                            xl: "720px",
                        },
                    }}
                >
                    {/* LEFT CONTENT */}
                    <Box
                        sx={{
                            width: "100%",
                            maxWidth: { xs: "100%", lg: "822px" },
                            textAlign: { xs: "center", lg: "left" },
                            alignItems: { xs: "center", lg: "flex-start" },
                            display: "flex",
                            flexDirection: "column",
                        }}
                    >
                        {/* TAG */}
                        <Box
                            sx={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                px: { xs: '18px', md: '27px' },
                                py: { xs: '10px', md: '12px' },
                                borderRadius: '50px',
                                backgroundColor: '#E3E4FF',
                                position: 'relative',
                                mb: { xs: '26px', md: '32px', xl: '40px' },
                                maxWidth: { xs: '90%', md: 'fit-content' },
                            }}
                        >
                            <Typography
                                variant="heading11"
                                sx={{
                                    color: "#474747",
                                    fontWeight: 600,
                                    lineHeight: "120%",
                                }}
                            >
                                MetaApply Global Student Ambassador
                            </Typography>

                            {/* STARS */}
                            <Box
                                component="img"
                                src="/student-ambassador/Star.svg"
                                alt="stars"
                                sx={{
                                    position: 'absolute',
                                    top: { xs: '-22px', md: '-40px' },
                                    right: { xs: '-8px', md: '-24px' },
                                    width: { xs: '20px', md: '28px', xl: '34px' },
                                    height: 'auto',
                                    zIndex: 2,
                                }}
                            />
                        </Box>

                        <Typography
                            variant="heading05"
                            component="h1"
                            sx={{
                                color: "#474747",
                                mb: { xs: 3, md: 4, xl: 5 },
                                maxWidth: { xs: "100%", lg: "834px" },
                                "& br": {
                                    display: { xs: "none", md: "block" },
                                },
                            }}
                        >
                            Be the Voice of Your{' '}
                            <Box component="span" sx={{ color: 'pink.400' }}>
                                Campus
                            </Box>{' '}
                            Become a{' '}
                            <Box component="span" sx={{ color: 'pink.400' }}>
                                Leader
                            </Box>{' '}
                            of Tomorrow
                        </Typography>

                        {/* BUTTON */}
                        <Button
                            disableElevation
                            href='#form'
                            sx={{
                                minWidth: { xs: "140px", sm: "160px", md: "180px" },
                                height: { xs: "48px", md: "52px", xl: "56px" },
                                typography: "heading12",
                                borderRadius: "10px",
                                background: "linear-gradient(180deg, #FF7CB1 0%, #FF3185 100%)",
                                color: "common.white",
                                textTransform: "none",
                                boxShadow: "none",
                                "&:hover": {
                                    background: "linear-gradient(180deg, #FF7CB1 0%, #FF3185 100%)",
                                },
                            }}
                        >
                            Apply Now
                        </Button>
                    </Box>

                    {/* RIGHT IMAGE */}
                    <Box
                        sx={{
                            width: "100%",
                            maxWidth: {
                                xs: "280px",
                                sm: "340px",
                                md: "420px",
                                lg: "440px",
                                xl: "507px",
                            },
                            mx: { xs: "auto", lg: 0 },
                            position: "relative",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "flex-end",
                        }}
                    >
                        {/* CURLY ARROW */}
                        <Box
                            component="img"
                            src="/student-ambassador/CurvyArrow.svg"
                            alt="curvy-arrow"
                            sx={{
                                display: { xs: "none", sm: "block" },
                                position: "absolute",
                                top: { sm: "10%", md: "5%" },
                                right: { sm: "-10px", md: "-27%" },
                                width: { sm: "110px", md: "170px", xl: "210px" },
                            }}
                        />

                        {/* GIRL */}
                        <Box
                            component="img"
                            src="/student-ambassador/banner_girl.svg"
                            alt="student ambassador"
                            sx={{
                                width: '100%',
                                maxWidth: {
                                    xs: '260px',
                                    sm: '320px',
                                    md: '420px',
                                    lg: '440px',
                                    xl: '507px',
                                },
                                height: 'auto',
                                objectFit: 'contain',
                                display: 'block',
                                position: 'relative',
                                zIndex: 2,
                            }}
                        />
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}