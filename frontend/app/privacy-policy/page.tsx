import HeroBanner from "@/components/banner/HeroBanner";
import PrivacyPolicyContent from "@/components/sections/Pages/PrivacyPolicyContent";
import { generateSEO } from '@/lib/seo';
import { getPageSEO } from '@/services/pageSeo';
import { fetchPageHeroBySlug } from "@/services/pageHero";

export async function generateMetadata() {
  const seo = await getPageSEO("privacy-policy");

  return generateSEO(seo);
}

export default async function PrivacyPolicy() {
    const heroData = await fetchPageHeroBySlug("privacy-policy");
    return (
        <>
            <HeroBanner heroData={heroData} minHeight={{  lg: 450 }} size="medium"/>
            <PrivacyPolicyContent/>
        </>
    )
}