'use client';

import { Box, Typography } from '@mui/material';
import DynamicLeadForm from '@/components/forms/DynamicLeadForm';
import SectionHeader from '@/components/common/SectionHeader';
import Section from '@/components/common/Section';

type Props = {
    formSchema?: any;
    aboutHeading?: string;
    aboutDescription?: string;
};

export default function TwoColumnFormSection({
    formSchema,
    aboutHeading,
    aboutDescription,
}: Props) {
    const paragraphs = (aboutDescription ?? '')
        .split('\n')
        .map((p) => p.trim())
        .filter(Boolean);

    return (
        <Section
            spacing="lg"
        >
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: '1fr',
                        md: '1fr 1fr',
                        lg: '1.2fr 1fr',
                        xl: '1.6fr 1fr',
                    },
                    gap: { xs: 3, sm: 4, md: 4, lg: 5, xl: 8.5 },
                    alignItems: 'center',
                }}
            >
                {/* LEFT */}
                <Box>
                    <SectionHeader title={aboutHeading ?? ''} mb="1" />

                    <Box sx={{ mt: 4 }}>
                        {paragraphs.map((para, i) => (
                            <Typography
                                key={i}
                                variant="body05"
                                component="p"
                                sx={{
                                    color: 'text.secondary',
                                    mb: 2.5,
                                    width: '100%',
                                    minWidth: 0,
                                    overflowWrap: 'break-word',
                                    wordBreak: 'break-word',
                                    '&:last-child': { mb: 0 },
                                    fontSize: {xs: 14, sm: 16}
                                }}
                            >
                                {para}
                            </Typography>
                        ))}
                    </Box>
                </Box>

                {/* RIGHT — FORM */}
                <Box
                    id="form"
                    sx={{
                        display: "flex",
                        justifyContent: {
                            xs: "center",
                            md: "center",
                        },
                        position: "relative",
                        zIndex: 5,
                        minWidth: 0,
                    }}
                >
                    <DynamicLeadForm
                        key={formSchema.formId}
                        schema={formSchema}
                        Setwidth={{
                            xs: '100%',
                            sm: '100%',
                            md: '100%',
                            lg: '100%',
                            xl: "formWidth",
                        }}
                    />
                </Box>
            </Box>
        </Section>
    );
}