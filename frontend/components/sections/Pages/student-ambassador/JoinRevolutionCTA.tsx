'use client';

import { Box, Button, Container, Typography } from '@mui/material';

export default function JoinRevolutionCTA() {
    return (
        <Box
            sx={{
                py: {
                    xs: 6,
                    md: 10,
                },
                px: { xs: 2, sm: 3, md: 0 },
            }}
        >
            <Container maxWidth="xl">
                <Box
                    sx={{
                        position: 'relative',
                        overflow: 'hidden',
                        borderRadius: {
                            xs: '24px',
                            md: '32px',
                        },
                        backgroundColor: '#AA265B',
                        border: '1.1px solid rgba(255,255,255,0.07)',
                        minHeight: {
                            xs: '260px',
                            sm: '320px',
                            md: '440px',
                            lg: '500px',
                            xl: '560px',
                        },
                        px: {
                            xs: '24px',
                            sm: '40px',
                            md: '60px',
                        },
                        py: {
                            xs: '44px',
                            sm: '56px',
                            md: '80px',
                        },
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    {/* BACKGROUND IMAGE */}
                    <Box
                        component="img"
                        src="/student-ambassador/scholarshipCTABG.svg"
                        alt="cta background"
                        sx={{
                            position: 'absolute',
                            inset: 0,
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            pointerEvents: 'none',
                            userSelect: 'none',
                        }}
                    />

                    {/* CONTENT */}
                    <Box
                        sx={{
                            position: 'relative',
                            zIndex: 2,
                            width: '100%',
                            maxWidth: '1185px',
                            mx: 'auto',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            textAlign: 'center',
                        }}
                    >
                        {/* HEADING */}
                        <Typography
                            variant="heading07"
                            component="h2"
                            sx={{
                                color: 'common.white',
                                fontWeight: 400,
                                fontSize: {
                                    xs: '24px',
                                    sm: '32px',
                                    md: '42px',
                                    lg: '48px',
                                    xl: '56px',
                                },
                                lineHeight: {
                                    xs: '36px',
                                    sm: '46px',
                                    md: '58px',
                                    lg: '64px',
                                    xl: '68px',
                                },
                                maxWidth: '1099px',
                            }}
                        >
                            Join MetaApply's student-driven revolution —
                            <Box
                                component="span"
                                sx={{
                                    display: 'block',
                                    fontWeight: 700,
                                }}
                            >
                                build skills, build impact
                            </Box>
                        </Typography>

                        {/* BUTTON */}
                        <Button
                            disableElevation
                            href='#form'
                            sx={{
                                mt: {
                                    xs: '20px',
                                    sm: '24px',
                                    md: '36px',
                                },
                                minWidth: {
                                    xs: '150px',
                                    sm: '180px',
                                    md: '217px',
                                },
                                height: {
                                    xs: '44px',
                                    sm: '50px',
                                    md: '59px',
                                },
                                px: {
                                    xs: '20px',
                                    sm: '26px',
                                    md: '29.33px',
                                },
                                py: {
                                    xs: '7px',
                                    md: '7.33px',
                                },
                                borderRadius: '3.67px',
                                backgroundColor: 'common.white',
                                color: 'pink.400',
                                typography: 'heading12',
                                fontWeight: 700,
                                textTransform: 'none',
                                boxShadow: 'none',
                                '&:hover': {
                                    backgroundColor: 'common.white',
                                    boxShadow: 'none',
                                },
                            }}
                        >
                            Connect Now
                        </Button>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}