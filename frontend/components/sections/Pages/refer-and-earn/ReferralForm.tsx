'use client';

import { Box, Typography } from '@mui/material';
import DynamicLeadForm from '@/components/forms/DynamicLeadForm';
import { ReferAndEarn } from '@/config/forms/referAndEarn.fields';

export default function ReferralForm() {
    return (
        <Box
            sx={{
                backgroundColor: '#ffffff',
                borderRadius: '24px',
                px: {
                    xs: 3,
                    md: 4,
                },
                py: {
                    xs: 4,
                    md: 5,
                },
            }}
        >
            <Typography
                sx={{
                    textAlign: 'center',
                    fontFamily: 'Open Sans',
                    fontWeight: 700,
                    fontSize: {
                        xs: '30px',
                        md: '32px',
                    },
                    lineHeight: '31px',
                    color: '#2E318C',
                    mb: 4,
                }}
            >
                <Box
                    component="span"
                    sx={{
                        color: '#FF3185',
                    }}
                >
                    Share
                </Box>{' '}
                Your Referral
            </Typography>

            <DynamicLeadForm
                key={ReferAndEarn.formId}
                schema={ReferAndEarn}
                showTitle={false}
                Setwidth={{
                    xs: '100%',
                    sm: '100%',
                    md: '100%',
                    lg: '100%',
                }}
                borderRadius={false}
                boxShadow={false}
                gridLayout
            />
        </Box>
    );
}