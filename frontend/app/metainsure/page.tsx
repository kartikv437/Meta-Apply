import FAQSection from '@/components/sections/FAQSection';
import HeroBanner from '@/components/banner/HeroBanner';
import SuccessStories from '@/components/sections/SuccessStories';
import ServingDestinations from '@/components/sections/ServicesPageDestinations';
import MetaInsureLeftInfo from '@/components/sections/Pages/metainsure/MetaInsureLeftInfo';
import ContentSection from '@/components/sections/Pages/metainsure/ContentSection';
import TwoColumnFormSection from '@/components/sections/TwoColumnFormSection';
import InsuranceImportance from '@/components/sections/Pages/metainsure/InsuranceImportance';
import { generateSEO } from '@/lib/seo';
import { getPageSEO } from '@/services/pageSeo';
import { baseForm } from '@/config/forms/base.form';
import { fetchPageHeroBySlug } from "@/services/pageHero";
import TNC from '@/components/sections/tnc';

export async function generateMetadata() {
  const seo = await getPageSEO("metainsure");

  return generateSEO(seo);
}

export default async function MetaInsurePage() {
    const heroData = await fetchPageHeroBySlug("metainsure");

    const MetaInsureForm = {
        ...baseForm,
    
        formId: `metainsure`,
    
        extraPayload: {
          mx_Program_Products: "Study Abroad",
          mx_Marketing_Pages: "MetaInsure page",
        },
      };
    return (
        <>
            <HeroBanner heroData={heroData} size="medium"/>

            {/* Content section  */}
            <ContentSection />

            {/* Importance of Insurance  */}
            <InsuranceImportance />

            {/* TWO COLUMN SECTION */}
            <TwoColumnFormSection formSchema={MetaInsureForm} formWidth={{xs:"100%",md:'84%'}}>
                <MetaInsureLeftInfo />
            </TwoColumnFormSection>

            {/* Success Story */}
            <ServingDestinations bgColor="gray.50" />

            {/* Success Story */}
            <SuccessStories page="metainsure" type="testimonial" />

            <FAQSection page="metainsure" />

            <TNC/>
        </>
    );
}