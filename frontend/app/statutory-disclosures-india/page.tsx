import HeroBanner from "@/components/banner/HeroBanner";
import Section from "@/components/common/Section";
import { Box, Button, Typography } from "@mui/material";
import { generateSEO } from '@/lib/seo';
import { getPageSEO } from '@/services/pageSeo';
import { fetchPageHeroBySlug } from "@/services/pageHero";

export async function generateMetadata() {
    const seo = await getPageSEO("statutory-disclosures-india");

    return generateSEO(seo);
}

export default async function StatutoryDisclosuresIndia() {
    const heroData = await fetchPageHeroBySlug("statutory-disclosures-india");

    return (
        <>
            <HeroBanner heroData={heroData} minHeight={{lg: 450}} pb={{xs: 10, md: 15, lg: 0}} pt={{xs: 10, md: 15, lg: 0}} titleFontSize={{
                xs: "34px",
                md: "42px",
                lg: "52px",
            }} />
            <Section spacing="md">
                <Typography variant="body05" component="p">
                    In compliance with applicable statutory requirements and Company policy, Mapply Education Private Limited is making its statutory documents available on the website. These documents are being published as per Company policy and applicable disclosure requirements.
                </Typography>
                <Box sx={{
                    display: 'flex',
                    alignItems: 'start',
                    gap: 2,
                    mt: 4,
                    flexDirection: { xs: 'column', sm: 'row' }
                }}>
                    <Button size="medium" variant="contained" href={`${process.env.NEXT_PUBLIC_STRAPI_URL}/uploads/Mapply_MGT_7_FY_2024_25_40567d4792.pdf`} target="_blank">
                        Annual Return - FY 2024-25
                    </Button>

                    <Button size="medium" variant="contained" href={`${process.env.NEXT_PUBLIC_STRAPI_URL}/uploads/MGT_7_Mapply_2025_26_2ce70cdba8.pdf`} target="_blank">
                        Annual Return - FY 2025-26
                    </Button>
                </Box>
            </Section>
        </>
    );
}