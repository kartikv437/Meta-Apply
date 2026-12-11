'use client';

import SectionHeader from '@/components/common/SectionHeader';
import { Box, Typography } from '@mui/material';

export default function IndiaLeftInfo() {


    return (
        <Box
            sx={{
                width: '100%',
                minWidth: 0,
            }}
        >
            <SectionHeader title="Achieve Your Global Education Dreams with the Best Study Abroad Consultants in India" />

            <Typography
                variant="body05"
                component="p"
                sx={{
                    color: 'text.secondary',
                    mt: 3,
                    display: 'block',
                    width: '100%',
                    minWidth: 0,
                    overflowWrap: 'break-word',
                    wordBreak: 'break-word',
                }}
            >
                Planning to study abroad from India? MetaApply helps students turn their international
                education goals into a clear and structured journey. From choosing the right destination
                and course to shortlisting universities, preparing applications and navigating student visa
                requirements, our experts provide personalised guidance based on your academic profile,
                career goals and preferences.
            </Typography>
            <Typography
                variant="body05"
                component="p"
                sx={{
                    color: 'text.secondary',
                    mt: 3,
                    display: 'block',
                    width: '100%',
                    minWidth: 0,
                    overflowWrap: 'break-word',
                    wordBreak: 'break-word',
                }}
            >
                Whether you are planning to study in the USA, UK, Canada, Ireland, Germany, Australia
                or another popular destination, get comprehensive study abroad counselling in India to
                make informed decisions at every stage of your application journey.
            </Typography>

        </Box>
    );
}