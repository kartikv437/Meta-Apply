import SectionHeader from '@/components/common/SectionHeader';
import styles from './Careers.module.css'
import { Box, Typography } from '@mui/material';

export default function IntroSection() {
    return (
        <Box className={styles.outerWrap} component='section'>
            <SectionHeader title='Career growth' highlight='starts here!' mb='0' />
            <Typography variant='body03' mt={4.5} component='p' mb={2} sx={{ fontSize: { xs: 14, md: 18, lg: 20 }, lineHeight: {xs: '22px', md: '32px'} }}>
                At MetaApply, we aim to help study-abroad aspirants get the best
                possible education that best meets their aspirations. If you want to help simplify 
                the study abroad journey for students,
                you've come to the right place. Become a successful EdTech
                professional by joining our team. At MetaApply, we are a team of
                enthusiastic professionals committed to putting customers first, problem
                solving, innovation, integrity, and rewarding hard work. Join
                MetaApply and be a part of a vibrant company that is genuinely
                changing global education.
            </Typography>
        </Box>
    );
}