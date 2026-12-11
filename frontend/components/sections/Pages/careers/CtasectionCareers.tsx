import { Box, Button, Typography } from '@mui/material';
import styles from './Careers.module.css'
import SectionHeader from '@/components/common/SectionHeader';

export default function CtasectionCareers() {
  return (
    <Box className={styles.callToAction} component='section' mt={6}>
      <SectionHeader title='Bringing our global network to you' color='#fff' mb='0' />
      <Button href='/contact-us' variant='contained' size='large' sx={{
        mt: 1,
        background: '#fff !important',
        color: '#ff3185',
        fontSize: 18
      }}>
        Connect with us today</Button>
    </Box>
  );
}