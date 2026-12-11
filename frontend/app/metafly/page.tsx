import FAQSection from '@/components/sections/FAQSection';
import ServingDestinations from '@/components/sections/ServicesPageDestinations';
import SuccessStories from '@/components/sections/SuccessStories';
import HeroBanner from '@/components/banner/HeroBanner';
import { baseFields } from '@/config/forms/base.fields';
import MetaFlyProcess from '@/components/sections/Pages/metafly/MetaFlyProcess';
import TwoColumnFormSection from '@/components/sections/TwoColumnFormSection';
import MetaFlyLeftInfo from '@/components/sections/Pages/metafly/MetaFlyLeftInfo';
import { generateSEO } from '@/lib/seo';
import { getPageSEO } from '@/services/pageSeo';
import { baseForm } from '@/config/forms/base.form';
import { fetchPageHeroBySlug } from "@/services/pageHero";
import TNC from '@/components/sections/tnc';

export async function generateMetadata() {
  const seo = await getPageSEO("metafly");

  return generateSEO(seo);
}

export default async function MetaFlyPage() {
  const heroData = await fetchPageHeroBySlug("metafly");

  const MetaflyForm = {
    ...baseForm,

    formId: `metafly`,

    extraPayload: {
      mx_Program_Products: "Study Abroad",
      mx_Marketing_Pages: "MetaFly page",
    },
  };

  return (
    <>
      {/* Hero Section */}
      <HeroBanner heroData={heroData} size="medium" hasPopupForm />

      {/* Process section  */}
      <MetaFlyProcess />

      {/* MetaFly Content Form Section */}
      <TwoColumnFormSection formSchema={MetaflyForm} formWidth={{xs:"100%",md:"84%"}} bgColor="#F7FBFF">
        <MetaFlyLeftInfo />
      </TwoColumnFormSection>

      {/* Services */}
      <ServingDestinations />

      {/* Success Story */}
      <SuccessStories page="metafly" type="testimonial" />

      {/* FAQs */}
      <FAQSection page="metafly" />

      <TNC/>

    </>
  );
}