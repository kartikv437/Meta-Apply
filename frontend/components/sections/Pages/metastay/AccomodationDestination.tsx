'use client';

import { Box, Typography } from '@mui/material';
import Image from 'next/image';
import CustomSlider from '@/components/common/CustomSlider';
import SectionHeader from '@/components/common/SectionHeader';
import Section from '@/components/common/Section';
import VerifiedIcon from '@mui/icons-material/Verified';

type Props = {
    bgColor?: string;
};

export default function AccomodationDestination({ bgColor }: Props) {
    const cards = [
        {
            id: 1,
            title: 'United Kingdom',
            image: '/Services-images/UK.webp',
            tag: 'Student transportation cards',
            tagColor: '#DCF3FF',
            pointer1: '£166 Pound*',
            pointer2: '9–10-month contracts*',
        },
        {
            id: 2,
            title: 'Europe',
            image: '/Services-images/Europe.webp',
            tag: 'Affordable student housing',
            tagColor: '#FFF3D4',
            pointer1: '€50 to €200 Euro*',
            pointer2: ' 6–12-month contracts*',
        },
        {
            id: 3,
            title: 'Canada',
            image: '/Services-images/Canada.webp',
            tag: 'Safe communities',
            tagColor: '#DAFFE4',
            pointer1: ' $150 CAD*',
            pointer2: '8–12-month leases*',
        },
        {
            id: 4,
            title: 'USA',
            image: '/Services-images/United_kingdom.webp',
            tag: 'On-campus employment',
            tagColor: '#DCF3FF',
            pointer1: '$150-$350 USD*',
            pointer2: ' 9–12-month leases*',
        },
        {
            id: 5,
            title: 'Australia',
            image: '/Services-images/Australia.webp',
            tag: 'Several accommodation options',
            tagColor: '#FFF3D4',
            pointer1: ' $90-$440 AUD*',
            pointer2: '6–12-month contacts*',
        },
        {
            id: 6,
            title: 'Ireland',
            image: '/Services-images/Ireland.webp',
            tag: 'Part-time work permit',
            tagColor: '#DAFFE4',
            pointer1: ' €175–€356 Euro*',
            pointer2: ' 9–12-month leases*',
        },
    ];

    return (
        <Section
            spacing="lg"
            sx={{
                backgroundColor: bgColor || '#F7FBFF',
                px: { xs: 2, sm: 3, md: 0 }
            }}
        >
            <SectionHeader
                title="Accommodation"
                highlight="Destinations"
            />

            <CustomSlider
                data={cards}
                slidesPerView={3}
                spaceBetween={0}
                showPagination={true}
                breakpoints={{
                    0: {
                        slidesPerView: 1,
                        spaceBetween: 12,
                    },
                    600: {
                        slidesPerView: 2,
                        spaceBetween: 16,
                    },
                    900: {
                        slidesPerView: 2,
                        spaceBetween: 20,
                    },
                    1200: {
                        slidesPerView: 3,
                        spaceBetween: 0,
                    },
                }}
                renderItem={(item) => (
                    <Box
                        sx={{
                            borderRadius: '20px',
                            overflow: 'hidden',
                            boxShadow:
                                '0px 8.19px 18.43px 0px #A1A1A11A, 0px 137.23px 55.3px 0px #A1A1A103',
                            mx: { xs: 0.5, sm: 0 },
                        }}
                    >
                        {/* IMAGE */}
                        <Box>
                            <Box
                                sx={{
                                    height: {
                                        xs: 180,
                                        sm: 200,
                                        md: 220,
                                        lg: 220,
                                    },
                                    width: '100%',
                                    position: 'relative',
                                }}
                            >
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                            </Box>

                            <Box
                                sx={{
                                    backgroundColor: 'common.white',
                                    p: {
                                        xs: 2,
                                        sm: 2.5,
                                        md: '16px 18px 32px',
                                        lg: '16px 18px 32px',
                                    },
                                }}
                            >
                                <Typography variant="heading11">
                                    {item.title}
                                </Typography>

                                <Box
                                    mt={0.5}
                                    sx={{
                                        backgroundColor: item.tagColor,
                                        borderRadius: '16px',
                                        px: '12px',
                                        py: '2px',
                                        width: 'fit-content',
                                        maxWidth: '100%',
                                    }}
                                >
                                    <Typography
                                        variant="body05"
                                        component="p"
                                        sx={{
                                            color: '#4B4B4B',
                                        }}
                                    >
                                        {item.tag}
                                    </Typography>
                                </Box>

                                <Box mt={2.5}>
                                    <Box
                                        sx={{
                                            display: 'flex',
                                            gap: 1.2,
                                            mb: 1.5,
                                            alignItems: 'flex-start',
                                        }}
                                    >
                                        <VerifiedIcon sx={{ color: '#00AD70' }} />

                                        <Typography
                                            sx={{
                                                color: '#4B4B4B',
                                                flex: 1,
                                            }}
                                            variant="body05"
                                        >
                                          Rent per week : <b>{item.pointer1}</b>
                                        </Typography>
                                    </Box>

                                    <Box
                                        sx={{
                                            display: 'flex',
                                            gap: 1.2,
                                            alignItems: 'flex-start',
                                        }}
                                    >
                                        <VerifiedIcon sx={{ color: '#00AD70' }} />

                                        <Typography
                                            sx={{
                                                color: '#4B4B4B',
                                                flex: 1,
                                            }}
                                            variant="body05"
                                        >
                                           Minimum Duration of Stay - <b>{item.pointer2}</b>
                                        </Typography>
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                    </Box>
                )}
            />
        </Section>
    );
}