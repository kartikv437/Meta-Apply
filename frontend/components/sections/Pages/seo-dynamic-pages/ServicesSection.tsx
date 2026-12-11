'use client';

import { Box, Typography } from '@mui/material';
import Section from '@/components/common/Section';
import SectionHeader from '@/components/common/SectionHeader';

type ServiceCard = {
    title: string;
    description: string;
};

type Props = {
    city?: string;
    services?: ServiceCard[];
};

export default function ServicesSection({ city, services }: Props) {
    if (!services || services.length === 0) return null;

    return (
        <Section spacing="lg">
            
            <SectionHeader title={`We Offer in ${city}`} highlight='Study Abroad Services' highlightPosition='start'/>

            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: '1fr',
                        sm: 'repeat(2, 1fr)',
                        md: 'repeat(3, 1fr)',
                    },
                    gap: 3,
                }}
            >
                {services.map((service, i) => (
                    <Box
                        key={i}
                        sx={{
                            p: 3,
                            borderRadius: 2,
                            backgroundColor: '#fff',
                            boxShadow: '0px 8px 40px 0px #B4B4B433',
                        }}
                    >
                        <Typography
                            variant="heading12"
                            component="h3"
                            mb={1.5}
                        >
                            {service.title}
                        </Typography>
                        <Typography
                            variant="body06"
                            component="p"
                            sx={{ color: 'text.secondary' }}
                        >
                            {service.description}
                        </Typography>
                    </Box>
                ))}
            </Box>
        </Section>
    );
}