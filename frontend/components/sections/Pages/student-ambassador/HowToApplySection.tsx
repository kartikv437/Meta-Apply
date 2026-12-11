'use client';

import DynamicLeadForm from '@/components/forms/DynamicLeadForm';
import SectionHeader from '@/components/common/SectionHeader';

import {
    Box,
    Container,
    Typography,
} from '@mui/material';

import { studentAmbassadorBaseFields } from '@/config/forms/base.fields';

const schema = {
    formId: "SAP",
    submitLabel: "Enquire Now",
  
    extraPayload: {
      mx_Program_Products: "SAP",
      mx_Marketing_Pages: "Student Ambassador",
    },
  
    fields: studentAmbassadorBaseFields,
    fixedCountryId: 101, 
  };

const steps = [
    {
        title: 'Fill the Application Form',
        description:
            "Share a few quick details about yourself and why you're excited to be part of the movement.",
    },

    {
        title: 'Get Shortlisted Instantly',
        description:
            "Our team will review your application. If you're a great fit, you'll hear from us right away — no long waits!",
    },

    {
        title: 'Kick-start Your Journey',
        description:
            'Once selected, you’ll receive your official onboarding kit, tasks, and rewards checklist. Welcome to the crew!',
    },
];

export default function HowToApplySection() {
    return (
        <Box
            sx={{
                py: {
                    xs: 7,
                    sm: 8,
                    md: 10,
                },

                background: '#2E318C',

                overflow: 'hidden',
            }}
        >
            <Container maxWidth="xl">
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: {
                            xs: '1fr',
                            lg: '1fr 500px',
                            xl: '1fr 540px',
                        },
                        gap: {
                            xs: 5,
                            sm: 6,
                            md: 7,
                            lg: 8,
                            xl: 10,
                        },
                        alignItems: 'center',
                    }}
                >
                    {/* LEFT */}
                    <Box>
                        <SectionHeader
                            title="How To Apply?"
                            color="common.white"
                        />

                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'stretch',
                                gap: {
                                    xs: '12px',
                                    sm: '14px',
                                    md: '18px',
                                },
                            }}
                        >
                            {/* PINK LINE */}
                            <Box
                                sx={{
                                    width: '2px',
                                    flexShrink: 0,
                                    borderRadius: '20px',
                                    background:
                                        'linear-gradient(180deg, #FF3185 0%, #FF7CB1 100%)',
                                    mt: '6px',
                                }}
                            />

                            {/* STEPS */}
                            <Box
                                sx={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: {
                                        xs: '12px',
                                        sm: '14px',
                                        md: '18px',
                                        lg: '20px',
                                    },
                                    width: '100%',
                                    maxWidth: {
                                        xs: '100%',
                                        lg: '596px',
                                    },
                                }}
                            >
                                {steps.map((item, index) => (
                                    <Box
                                        key={index}
                                        sx={{
                                            border: '1px solid rgba(255,255,255,0.85)',
                                            borderRadius: '20px',
                                            px: {
                                                xs: '14px',
                                                sm: '16px',
                                                md: '20px',
                                            },
                                            py: {
                                                xs: '14px',
                                                sm: '16px',
                                                md: '22px',
                                                lg: '24px',
                                            },
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '8px',
                                            transition: '0.3s ease',
                                        }}
                                    >
                                        {/* TITLE */}
                                        <Typography
                                            variant="heading12"
                                            component="h3"
                                            sx={{
                                                color: 'common.white',
                                                fontSize: {
                                                    xs: '15px',
                                                    sm: '16px',
                                                    md: '18px',
                                                },
                                                lineHeight: '150%',
                                            }}
                                        >
                                            {item.title}
                                        </Typography>

                                        {/* DESCRIPTION */}
                                        <Typography
                                            variant="body05"
                                            component="p"
                                            sx={{
                                                color: 'common.white',
                                                opacity: 0.8,
                                                fontSize: {
                                                    xs: '13px',
                                                    sm: '14px',
                                                    md: '15px',
                                                    lg: '16px',
                                                },
                                                lineHeight: '150%',
                                            }}
                                        >
                                            {item.description}
                                        </Typography>
                                    </Box>
                                ))}
                            </Box>
                        </Box>
                    </Box>

                    {/* RIGHT FORM */}
                    <Box
                        sx={{
                            width: '100%',
                            display: 'flex',
                            justifyContent: {
                                xs: 'center',
                                lg: 'flex-end',
                            },
                        }}
                        id="form"
                    >
                        <DynamicLeadForm
                            schema={schema}
                            Setwidth={{
                                xs: '100%',
                                sm: '500px',
                                md: '530px',
                                lg: '100%',
                                xl: '540px',
                            }}
                            showTitle={true}
                            boxShadow={true}
                            borderRadius={true}
                        />
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}