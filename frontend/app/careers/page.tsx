import HeroBanner from "@/components/banner/HeroBanner";
import JobPostingWrap from "@/components/sections/Pages/careers/JobPostingWrap";
import StrengthConnectWrap from "@/components/sections/Pages/careers/StrengthConnectWrap";
import Testimonials from "@/components/sections/Pages/careers/Testimonials";
import { fetchPageHeroBySlug } from "@/services/pageHero";
import { generateSEO } from '@/lib/seo';
import { getPageSEO } from '@/services/pageSeo';
import { Box } from "@mui/material";
import styles from "../../components/sections/Pages/careers/Careers.module.css";

export async function generateMetadata() {
  const seo = await getPageSEO("careers");

  return generateSEO(seo);
}

export default async function Careers() {
    const heroData = await fetchPageHeroBySlug("careers");
    return (
        <Box className={styles.CareerBanner}>
            <HeroBanner heroData={heroData} minHeight={450} size="medium" alignSelf="end" rightMaxWidth={480} disableSectionPadding  />

            <JobPostingWrap />

            <Testimonials />

            <StrengthConnectWrap/>

        </Box>
    )
}