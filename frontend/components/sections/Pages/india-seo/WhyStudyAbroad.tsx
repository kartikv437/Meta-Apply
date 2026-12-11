'use client';

import { Box, Typography } from '@mui/material';
import Section from '@/components/common/Section';
import SectionHeader from '@/components/common/SectionHeader';

type Benefit = {
    title: string;
    description: string;
    shortCard?: boolean;
};

const benefits: Benefit[] = [
    {
        title: "Globally Recognised Education",
        description:
            "International universities offer a wide range of programmes across technology, business, engineering, healthcare, finance, data science and other fields.",
        shortCard: true,
    },
    {
        title: "Diverse Course Options",
        description:
            "Students can explore specialised courses and flexible programmes that may not be available in the same format locally.",
    },
    {
        title: "International Exposure",
        description:
            "Studying abroad allows students to experience new cultures, work with peers from different backgrounds and develop a broader global outlook.",
    },
    {
        title: "Career & Industry Exposure",
        description:
            "Many international study destinations provide opportunities to gain practical experience through internships, industry projects and other forms of professional exposure, subject to local rules.",
    },
    {
        title: "Global Networking",
        description:
            "International universities bring together students, faculty and professionals from around the world, helping students develop valuable global connections.",
    },
    {
        title: "Personal Growth",
        description:
            "Living and studying in another country can help students develop independence, adaptability, communication skills and confidence.",
    },
];

export default function WhyStudyAbroad() {

    return (
        <Section spacing="lg">
            
            <SectionHeader title="Why" highlight='Study Abroad' title2='from India?'/>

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
                {benefits.map((benefit, index) => (
                    <Box
                        key={benefit.title}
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
                            {benefit.title}
                        </Typography>
                        <Typography
                            variant="body06"
                            component="p"
                            sx={{ color: 'text.secondary' }}
                        >
                            {benefit.description}
                        </Typography>
                    </Box>
                ))}
            </Box>
        </Section>
    );
}
