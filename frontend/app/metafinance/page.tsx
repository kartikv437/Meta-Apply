import HeroBanner from '@/components/banner/HeroBanner';
import FAQSection from '@/components/sections/FAQSection';
import SuccessStories from '@/components/sections/SuccessStories';
import TwoColumnFormSection from '@/components/sections/TwoColumnFormSection';
import MetaFinanceLeftInfo from '@/components/sections/Pages/metafinance/MetaFinanceLeftInfo';
import MetaFinanceProcess from '@/components/sections/Pages/metafinance/MetaFinanceProcess';
import PopularDestinations from '@/components/sections/PopularDestinations';
import MetaFinanceImportance from '@/components/sections/Pages/metafinance/MetaFinanceImportance';
import ContentSection from '@/components/sections/Pages/metafinance/ContentSection';
import EligibleRequirement from '@/components/sections/Pages/metafinance/EligibleRequirement';
import BankingPartners from '@/components/sections/Pages/metafinance/BankingPartners';
import { metafinanceForm } from '@/config/forms/metafinance.fields';
import { generateSEO } from '@/lib/seo';
import { getPageSEO } from '@/services/pageSeo';
import { fetchPageHeroBySlug } from "@/services/pageHero";
import TNC from '@/components/sections/tnc';

export async function generateMetadata() {
  const seo = await getPageSEO("metafinance");

  return generateSEO(seo);
}


export default async function MetaFinancePage() {
 
    const heroData = await fetchPageHeroBySlug("metafinance");

    return (
        <>
            <HeroBanner heroData={heroData} size="medium"/>

            {/* Importance of Metafinance  */}
            <MetaFinanceImportance />

            {/* Banking Partners */}
            <BankingPartners />

            {/* Eligible Requirement */}
            <EligibleRequirement />

            {/* Loan Calculator */}
            <ContentSection />

            {/* TWO COLUMN SECTION */}
            <TwoColumnFormSection formSchema={metafinanceForm} formWidth={{xs:"100%",md:'84%'}}>
                <MetaFinanceLeftInfo />
            </TwoColumnFormSection>

            {/* PROCESS */}
            <MetaFinanceProcess />

            {/* Popular Destination section */}
            <PopularDestinations bg="/study-abroad/Background-1.webp" />

            {/* Success Story */}
            <SuccessStories page="metafinance" type="testimonial" />

            <FAQSection page="metafinance" />

            <TNC/>
        </>
    );
}