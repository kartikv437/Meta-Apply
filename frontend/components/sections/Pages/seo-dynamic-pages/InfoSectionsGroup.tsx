'use client';

import { Box, Typography } from '@mui/material';
import Section from '@/components/common/Section';
import SectionHeader from '@/components/common/SectionHeader';
import MarkdownContentBlock from './MarkdownContentBlock';

type Props = {
    city?: string;
    coursesContent?: string;
    scholarshipsContent?: string;
    visaContent?: string;
    sectorsContent?: string;
};

export default function InfoSectionsGroup({
    city,
    coursesContent,
    scholarshipsContent,
    visaContent,
    sectorsContent,
}: Props) {
    return (
        <Section spacing="lg" sx={{pb: {xs: 0, md: 10} }}>
            {coursesContent && (
                <Box sx={{ mb: 7.5 }}>
                    <SectionHeader
                        title={`Among Students in ${city}`}
                        highlight="Popular Courses"
                        highlightPosition="start"
                        mb='0'
                    />
                    <Box sx={{ mt: 5 }}>
                        <MarkdownContentBlock content={coursesContent} />
                    </Box>
                </Box>
            )}

            {scholarshipsContent && (
                <Box sx={{ mb: 7.5 }}>
                    <SectionHeader
                        title="to Study Abroad"
                        highlight="Scholarships"
                        highlightPosition="start"
                        mb='0'
                    />
                    <Box sx={{ mt: 5 }}>
                        <MarkdownContentBlock content={scholarshipsContent} />
                    </Box>
                </Box>
            )}

            {visaContent && (
                <Box sx={{ mb: 7.5 }}>
                    <SectionHeader
                        title={`in ${city}`}
                        highlight="Student Visa Assistance"
                        highlightPosition="start"
                        mb='0'
                    />
                    <Box sx={{ mt: 5 }}>
                        <MarkdownContentBlock content={visaContent} />
                    </Box>
                </Box>
            )}

            {sectorsContent && (
                <Box>
                    <SectionHeader 
                        highlight={`Across ${city}`}
                        title="Students We Serve"
                        mb='0'
                    />
                    <Box sx={{ mt: 5 }}>
                        <MarkdownContentBlock content={sectorsContent} />
                    </Box>
                </Box>
            )}
        </Section>
    );
}