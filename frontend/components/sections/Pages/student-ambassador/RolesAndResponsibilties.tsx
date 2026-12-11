'use client';

import { Box, Container, Typography } from '@mui/material';
import SectionHeader from '@/components/common/SectionHeader';

const rolesData = [
    {
        title: 'The Brand Voice',
        description:
            'Build awareness about MetaApply, promote our vision and values among your peers.',
        image: '/student-ambassador/Brand_Voice.svg',
    },
    {
        title: 'The Idea Generator',
        description:
            'Be it an event idea or a new way to connect with students – your voice matters here.',
        image: '/student-ambassador/Business_Idea.svg',
    },
    {
        title: 'The Campus Connector',
        description:
            'Be our voice at the campus gatherings, manage fun events, and make things happen.',
        image: '/student-ambassador/Campus_Connector.svg',
    },
    {
        title: 'The Content Creator',
        description:
            "Make the kind of content you'd double-tap. Reels, posts, stories – you do you!",
        image: '/student-ambassador/Content_Creator.svg',
    },
    {
        title: 'The Referral Genius',
        description:
            'Introduce students to MetaApply and earn referral commission for successful leads.',
        image: '/student-ambassador/Referral_Genius.svg',
    },
];

export default function RolesResponsibilities() {
    return (
        <Box
            sx={{
                background: '#FFF6FA',
                py: {
                    xs: '56px',
                    md: '80px',
                    lg: '100px',
                },
                overflow: 'hidden',
            }}
        >
            <Container maxWidth="xl">
                <Box
                    sx={{
                        width: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                    }}
                >
                    {/* HEADER */}
                    <Box
                        sx={{
                            width: '100%',
                            mb: {
                                xs: '42px',
                                md: '56px',
                            },
                        }}
                    >
                        <SectionHeader
                            title="Roles and"
                            highlight="Responsibilities"
                            mb="0px"
                        />
                    </Box>

                    {/* CARDS */}
                    <Box
                        sx={{
                            width: '100%',
                            display: 'grid',
                            gridTemplateColumns: {
                                xs: 'repeat(2, 1fr)',
                                md: 'repeat(3, 1fr)',
                                lg: 'repeat(5, 1fr)',
                            },
                            gap: {
                                xs: '56px 16px',
                                sm: '64px 20px',
                                md: '64px 24px',
                                lg: '0px 20px',
                                xl: '0px 36px',
                            },
                            justifyItems: 'center',
                            '& > :last-child:nth-of-type(odd)': {
                                gridColumn: { xs: '1 / -1', md: 'auto' },
                            },
                        }}
                    >
                        {rolesData.map((item, index) => (
                            <Box
                                key={index}
                                sx={{
                                    width: '100%',
                                    maxWidth: {
                                        xs: '200px',
                                        sm: '240px',
                                        md: '260px',
                                        lg: '100%',
                                    },
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                }}
                            >
                                {/* IMAGE */}
                                <Box
                                    component="img"
                                    src={item.image}
                                    alt={item.title}
                                    sx={{
                                        width: {
                                            xs: '120px',
                                            sm: '140px',
                                            md: '160px',
                                            lg: '177px',
                                        },
                                        height: 'auto',
                                        objectFit: 'contain',
                                        position: 'relative',
                                        zIndex: 1,
                                        mb: '-38px',
                                    }}
                                />

                                {/* CARD */}
                                <Box
                                    sx={{
                                        width: '100%',
                                        minHeight: {
                                            xs: '160px',
                                            lg: '168px',
                                        },
                                        background: '#FFFFFF',
                                        borderRadius: '20px',
                                        pt: '48px',
                                        pb: '20px',
                                        px: {
                                            xs: '12px',
                                            sm: '14px',
                                            lg: '18px',
                                        },
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        textAlign: 'center',
                                        gap: '8px',
                                        position: 'relative',
                                        zIndex: 2,
                                        boxShadow: `
                                            0px 8px 17px rgba(171,171,171,0.10),
                                            0px 31px 31px rgba(171,171,171,0.09),
                                            0px 69px 41px rgba(171,171,171,0.05),
                                            0px 122px 49px rgba(171,171,171,0.01)
                                        `,
                                    }}
                                >
                                    {/* TITLE */}
                                    <Typography
                                        variant="heading12"
                                        component="h3"
                                        sx={{
                                            color: '#424242',
                                            fontWeight: 600,
                                            fontSize: {
                                                xs: '14px',
                                                sm: '16px',
                                                md: '18px',
                                                lg: '20px',
                                            },
                                            lineHeight: '1.4',
                                            textAlign: 'center',
                                        }}
                                    >
                                        {item.title}
                                    </Typography>

                                    {/* DESCRIPTION */}
                                    <Typography
                                        variant="body05"
                                        component="p"
                                        sx={{
                                            width: '100%',
                                            color: '#474747',
                                            fontWeight: 400,
                                            fontSize: {
                                                xs: '12px',
                                                sm: '13px',
                                                md: '14px',
                                                lg: '16px',
                                            },
                                            lineHeight: '1.5',
                                            textAlign: 'center',
                                        }}
                                    >
                                        {item.description}
                                    </Typography>
                                </Box>
                            </Box>
                        ))}
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}