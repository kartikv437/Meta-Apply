import CounterSection from "@/components/sections/CounterSection";
import HeroBanner from "@/components/banner/HeroBanner";
import Section from "@/components/common/Section";
import StepperForm from "@/components/sections/home/StepperForm/StepperForm";
import { generateSEO } from "@/lib/seo";
import { getPageSEO } from "@/services/pageSeo";
import { fetchPageHeroBySlug } from "@/services/pageHero";
import UniversitySlider from "@/components/sections/home/UniversitySlider/UniversitySlider";
import dynamic from "next/dynamic";
import Skeleton from "@mui/material/Skeleton";
import { Box } from "@mui/material";

const ProductsSection = dynamic(
  () => import("@/components/sections/home/OurProducts"),
  { loading: () => <Skeleton variant="rounded" height={400} sx={{ my: 4 }} /> }
);

const PartneredUniversities = dynamic(
  () => import("@/components/sections/PartneredUniversities"),
  { loading: () => <Skeleton variant="rounded" height={500} sx={{ my: 4 }} /> }
);

const CityExpertsSection = dynamic(
  () => import("@/components/sections/CityExpertsSection"),
  { loading: () => <Skeleton variant="rounded" height={400} sx={{ my: 4 }} /> }
);

const GlobalReachSection = dynamic(
  () => import("@/components/sections/Pages/metaapply-amplify/GlobalReachSection"),
  { loading: () => <Skeleton variant="rounded" height={500} sx={{ my: 4 }} /> }
);

const SuccessStories = dynamic(
  () => import("@/components/sections/SuccessStories"),
  { loading: () => <Skeleton variant="rounded" height={450} sx={{ my: 4 }} /> }
);

const PlanYourJourney = dynamic(
  () => import("@/components/sections/home/PlanYourJourney"),
  { loading: () => <Skeleton variant="rounded" height={400} sx={{ my: 4 }} /> }
);

const PopularDestinations = dynamic(
  () => import("@/components/sections/PopularDestinations"),
  { loading: () => <Skeleton variant="rounded" height={450} sx={{ my: 4 }} /> }
);

const EventsOffers = dynamic(
  () => import("@/components/sections/home/EventsOffers"),
  { loading: () => <Skeleton variant="rounded" height={400} sx={{ my: 4 }} /> }
);

const ServicesSection = dynamic(
  () => import("@/components/sections/ServicesSection"),
  { loading: () => <Skeleton variant="rounded" height={400} sx={{ my: 4 }} /> }
);

const HomeRecruitmentPartner = dynamic(
  () => import("@/components/sections/home/HomeRecruitmentPartner"),
  { loading: () => <Skeleton variant="rounded" height={400} sx={{ my: 4 }} /> }
);

const FAQSection = dynamic(
  () => import("@/components/sections/FAQSection"),
  { loading: () => <Skeleton variant="rounded" height={400} sx={{ my: 4 }} /> }
);

export async function generateMetadata() {
  const seo = await getPageSEO("home");
  return generateSEO(seo);
}

export default async function Home() {
  const heroData = await fetchPageHeroBySlug("home");

  return (
    <>
      {/* Hero Section — eager, LCP-critical */}
      <HeroBanner
        heroData={heroData}
        size="large"
        minHeight={{ xs: 400, sm: 600, lg: 680 }}
        leftExtra={<StepperForm />}
      />

      {/* Key statistics — eager */}
      <Section spacing="lg" sx={{ p: "0 !important" }}>
        <CounterSection />
      </Section>

      {/* First visible partner/university content — eager */}
      <UniversitySlider />

      {/* Everything below — lazy-loaded */}
      <ProductsSection />

      <PartneredUniversities isHome />

      <CityExpertsSection />

      <GlobalReachSection />

      <SuccessStories page="home" type="video" />

      <PlanYourJourney />

      <PopularDestinations />

      <EventsOffers />

      <ServicesSection />

      <HomeRecruitmentPartner />

      <FAQSection page="home" />
    </>
  );
}