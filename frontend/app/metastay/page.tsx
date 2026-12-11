import HeroBanner from '@/components/banner/HeroBanner';
import TwoColumnFormSection from '@/components/sections/TwoColumnFormSection';
import FAQSection from '@/components/sections/FAQSection';
import ComfortConvenience from '@/components/sections/Pages/metastay/ComfortConvenience';
import MetaStayLeftInfo from '@/components/sections/Pages/metastay/MetaStayLeftInfo';
import MetaStayProcess from '@/components/sections/Pages/metastay/MetaStayProcess';
import SuccessStories from '@/components/sections/SuccessStories';
import AccomodationDestination from '@/components/sections/Pages/metastay/AccomodationDestination';
import AccommodationOptions from '@/components/sections/Pages/metastay/AccomodationOptions';
import { metastayForm } from "@/config/forms/metastay.fields";
import { generateSEO } from '@/lib/seo';
import { getPageSEO } from '@/services/pageSeo';
import { fetchPageHeroBySlug } from "@/services/pageHero";
import TNC from '@/components/sections/tnc';

export async function generateMetadata() {
  const seo = await getPageSEO("metastay");

  return generateSEO(seo);
}

export default async function MetaStayPage() {
  const heroData = await fetchPageHeroBySlug("metastay");

  return (
    <>
      {/* HERO */}
      <HeroBanner
        heroData={heroData}
        size='medium'
        
      />

      {/* PROCESS */}
      <MetaStayProcess />

      {/* Accomodation Destination */}
      <AccomodationDestination />

      {/* TWO COLUMN SECTION */}
      <TwoColumnFormSection formSchema={metastayForm} formWidth={{xs:"100%",md:'84%'}}>
        <MetaStayLeftInfo />
      </TwoColumnFormSection>

      {/* Accomodation Optinons */}
      <AccommodationOptions />

      <ComfortConvenience />

      {/* SUCCESS STORIES */}
      <SuccessStories page="metastay" type="testimonial" />

      {/* FAQ */}
      <FAQSection page="metastay" />
      
      <TNC/>
    </>
  );
}