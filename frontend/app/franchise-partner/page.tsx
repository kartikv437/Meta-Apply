import HeroBanner from '@/components/banner/HeroBanner';
import CTASectionCommon from '@/components/sections/CTASectionCommon';
import FranchiseJourney from '@/components/sections/Pages/franchaise-partner/FranchiseJourney';
import FranchisePartnership from '@/components/sections/Pages/franchaise-partner/FranchisePartnership';
import IdealPartnerProfile from '@/components/sections/Pages/franchaise-partner/IdealPartnerProfile';
import WhyChooseFranchise from '@/components/sections/Pages/franchaise-partner/WhyChooseFranchise';
import PartneredUniversities from '@/components/sections/PartneredUniversities';
import { baseForm } from '@/config/forms/base.form';
import { generateSEO } from '@/lib/seo';
import { getPageSEO } from '@/services/pageSeo';
import { fetchPageHeroBySlug } from "@/services/pageHero";

export async function generateMetadata() {
  const seo = await getPageSEO("franchise-partner");

  return generateSEO(seo);
}

export default async function FranchisePartnerPage() {

  const heroData = await fetchPageHeroBySlug("franchise-partner");

  const FranchisePartner = {
    ...baseForm,

    formId: "Franchise Partner",

    extraPayload: {
      mx_Program_Products: "Franchise Partnership",
      mx_Marketing_Pages: "franchise Partner page",
    },
  };

  return (
    <>
      <HeroBanner heroData={heroData}
        isList={true}
        minHeight={{ xs: 650, sm: 600, lg: 720 }}
        disableSectionPadding
        hasPopupForm
        popupForm={FranchisePartner}
      />
      <FranchisePartnership />
      <WhyChooseFranchise />
      <FranchiseJourney />
      <IdealPartnerProfile />
      <PartneredUniversities />
      <CTASectionCommon
        title="Partner with MetaApply to bring global education closer to every student"
        buttonText="Become a Franchise Partner"
        image="/franchise-partner/CTA-img.svg"
        ImageWidth="620px"
        popupForm={FranchisePartner}
        componentSx={{
          pt: 0,
          mt: 0,
        }}
        sectionSx={{
          pb: "90px",
        }}
        contentSx={{
          maxWidth: "48%",
        }}
        imageSx={{
          right: -5,
          height: 620,
        }}
      />        </>
  );
}

