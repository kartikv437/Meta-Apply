import Image from "next/image";
import styles from "./Careers.module.css";
import { Box, Typography } from "@mui/material";
import SectionHeader from "@/components/common/SectionHeader";

const stats = [
    {
        icon: "/careers/business-women.png",
        alt: "business women",
        value: "51%",
        label: "Women in Our Workforce",
    },
    {
        icon: "/careers/global.png",
        alt: "Global",
        value: "1200+",
        label: "Global Team Members",
    },
    {
        icon: "/careers/coronavirus.png",
        alt: "Community",
        value: "75000+",
        label: "Global Community",
    },
];

export default function StrengthSection() {
    return (
        <Box component='section'>
            <SectionHeader title="Our" highlight="Strengths" mb="0" />
            <Box className={styles.whiteOuterLayer} mt={4.5}>
                {stats.map((stat) => (
                    <Box className={styles.wrappWhite} key={stat.label}>
                        <Box sx={{ height: {xs: 60, md: 100}, width: {xs: 60, md: 100}, position: 'relative', margin: '0 auto' }}>
                            <Image src={stat.icon} alt={stat.alt} fill style={{ objectFit: 'contain', objectPosition: 'center' }} />
                        </Box>

                        <Typography variant="body05" component='h6' fontWeight={800} mt={2} sx={{fontSize: {xs: 14, md: 16}}}>{stat.value}</Typography>
                        <Typography variant="body05" component='p' fontWeight={600}sx={{fontSize: {xs: 14, md: 16}}}>{stat.label}</Typography>
                    </Box>
                ))}
            </Box>
        </Box>
    );
}