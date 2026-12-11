import HeroBanner from "@/components/banner/HeroBanner";
import PaymentTermsContent from "@/components/sections/Pages/PaymentTermsContent";
import { generateSEO } from '@/lib/seo';
import { getPageSEO } from '@/services/pageSeo';
import { fetchPageHeroBySlug } from "@/services/pageHero";

export async function generateMetadata() {
  const seo = await getPageSEO("payment-refund-policy");

  return generateSEO(seo);
}

export default async function PrivacyPolicy() {
    const heroData = await fetchPageHeroBySlug("payment-refund-policy");
    return (
        <>
            <HeroBanner heroData={heroData} minHeight={{  lg: 450 }} size="medium"/>
            <PaymentTermsContent/>
        </>
    )
}