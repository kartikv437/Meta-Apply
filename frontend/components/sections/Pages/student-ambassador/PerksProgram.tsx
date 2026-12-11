'use client';

import { Box, Container, Typography } from '@mui/material';
import SectionHeader from '@/components/common/SectionHeader';

const perksData = [
    {
        icon: '/student-ambassador/Perks&Privileges.svg',
        title: 'Perks & Privileges',
        description:
            'Earn up to ₹50,000* as referral commissions, vouchers, event invites and merch!',
    },
    {
        icon: '/student-ambassador/EarnWhileYouLearn.svg',
        title: 'Earn While You Learn',
        description:
            'Get exclusive access to paid internship opportunities and real-world experience.',
    },
    {
        icon: '/student-ambassador/BoostThatResume.svg',
        title: 'Boost That Resume',
        description:
            'Add certificates, ambassador experience and leadership skills to your CV.',
    },
    {
        icon: '/student-ambassador/BuildYourProfile.svg',
        title: 'Build Your Profile',
        description:
            'Plan events, promote the brand, and build skills that matter.',
    },
    {
        icon: '/student-ambassador/BeCampusFamous.svg',
        title: 'Be Campus-famous',
        description:
            'Create content, build your personal brand, and own your campus spotlight.',
    },
    {
        icon: '/student-ambassador/NetworkThatWorks.svg',
        title: 'Network that Works',
        description:
            'Learn from industry pros and connect with global student network.',
    },
];

export default function PerksProgramSection() {
    return (
        <Box
            sx={{
                position: 'relative',
                overflow: 'hidden',
                backgroundColor: '#F8F8F8',
                backgroundImage: 'url("/student-ambassador/Perks-Background.webp")',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: {
                    xs: 'bottom left',
                    lg: 'left bottom',
                },
                backgroundSize: {
                    xs: '100% auto',
                    sm: '85% auto',
                    md: '70% auto',
                    lg: '55% auto',
                },
                pt: {
                    xs: '40px',
                    md: '50px',
                    lg: '60px',
                },
                pb: '0px',
            }}
        >
            <Container maxWidth="xl">
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'flex-end',
                        justifyContent: 'space-between',
                        flexDirection: {
                            xs: 'column',
                            lg: 'row',
                        },
                        position: 'relative',
                        zIndex: 2,
                    }}
                >
                    {/* LEFT IMAGE */}
                    <Box
                        sx={{
                            order: { xs: 2, lg: 1 },
                            flex: '0 0 auto',
                            display: 'flex',
                            justifyContent: { xs: 'center', lg: 'flex-start' },
                            alignItems: 'flex-end',
                            alignSelf: 'flex-end',
                            width: { xs: '100%', lg: 'auto' },
                            ml: { lg: '-60px' },
                        }}
                    >
                        <Box
                            component="img"
                            src="/student-ambassador/perks_boy.svg"
                            alt="student"
                            sx={{
                                display: 'block',
                                width: {
                                    xs: '240px',
                                    sm: '300px',
                                    md: '380px',
                                    lg: '560px',
                                    xl: '700px',
                                },
                                height: 'auto',
                                objectFit: 'contain',
                                mb: '-4px',
                                zIndex: 2,
                                position: 'relative',
                            }}
                        />
                    </Box>

                    {/* RIGHT CONTENT */}
                    <Box
                        sx={{
                            order: { xs: 1, lg: 2 },
                            width: '100%',
                            maxWidth: { xs: '100%', lg: '600px', xl: '640px' },
                            flexShrink: 0,
                            position: 'relative',
                            zIndex: 3,
                            pt: { xs: 0, lg: '20px' },
                            pb: { xs: '32px', lg: '60px' },
                        }}
                    >
                        <SectionHeader
                            title="Perks of the"
                            highlight="Program"
                            mb="32px"
                        />

                        <Box
                            sx={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: {
                                    xs: '10px',
                                    sm: '12px',
                                    md: '14px',
                                    lg: '18px',
                                    xl: '24px',
                                },
                            }}
                        >
                            {perksData.map((item, index) => (
                                <Box
                                    key={index}
                                    sx={{
                                        width: '100%',
                                        background:
                                            'linear-gradient(90deg, #FFFFFF 0%, #FFECF4 100%)',
                                        borderRadius: '999px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: {
                                            xs: '10px',
                                            sm: '12px',
                                            md: '14px',
                                            lg: '16px',
                                            xl: '20px',
                                        },
                                        px: {
                                            xs: '10px',
                                            sm: '12px',
                                            md: '12px',
                                            lg: '14px',
                                            xl: '16px',
                                        },
                                        py: {
                                            xs: '8px',
                                            sm: '10px',
                                            md: '10px',
                                            lg: '12px',
                                            xl: '16px',
                                        },
                                    }}
                                >
                                    {/* ICON */}
                                    <Box
                                        component="img"
                                        src={item.icon}
                                        alt={item.title}
                                        sx={{
                                            width: {
                                                xs: '44px',
                                                sm: '52px',
                                                md: '60px',
                                                lg: '70px',
                                                xl: '84px',
                                            },
                                            height: {
                                                xs: '44px',
                                                sm: '52px',
                                                md: '60px',
                                                lg: '70px',
                                                xl: '84px',
                                            },
                                            minWidth: {
                                                xs: '44px',
                                                sm: '52px',
                                                md: '60px',
                                                lg: '70px',
                                                xl: '84px',
                                            },
                                            objectFit: 'contain',
                                            flexShrink: 0,
                                        }}
                                    />

                                    {/* TEXT */}
                                    <Typography
                                        variant="body05"
                                        component="p"
                                        sx={{
                                            color: '#454545',
                                            fontSize: {
                                                xs: '12px',
                                                sm: '13px',
                                                md: '14px',
                                                lg: '15px',
                                                xl: '16px',
                                            },
                                            lineHeight: {
                                                xs: '18px',
                                                sm: '20px',
                                                md: '22px',
                                                lg: '24px',
                                                xl: '28px',
                                            },
                                        }}
                                    >
                                        <Typography
                                            variant="body05"
                                            component="span"
                                            sx={{
                                                fontWeight: 700,
                                                fontSize: {
                                                    xs: '13px',
                                                    sm: '14px',
                                                    md: '15px',
                                                    lg: '17px',
                                                    xl: '20px',
                                                },
                                                lineHeight: '120%',
                                                color: '#454545',
                                            }}
                                        >
                                            {item.title}
                                        </Typography>{' '}
                                        - {item.description}
                                    </Typography>
                                </Box>
                            ))}
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}