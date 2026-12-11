import HeroBanner from "@/components/banner/HeroBanner";
import TermsConditionsContent from "@/components/sections/Pages/TermsConditionsContent";
import { generateSEO } from '@/lib/seo';
import { getPageSEO } from '@/services/pageSeo';
import { fetchPageHeroBySlug } from "@/services/pageHero";

export async function generateMetadata() {
  const seo = await getPageSEO("terms-conditions");

  return generateSEO(seo);
}

export default async function PrivacyPolicy() {
    const heroData = await fetchPageHeroBySlug("terms-conditions");
    return (
        <>
            <HeroBanner heroData={heroData} minHeight={{  lg: 450 }} size="medium"/>
            <TermsConditionsContent/>
        </>
    )
}