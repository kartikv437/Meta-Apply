import EventsPageSection from "@/components/sections/Pages/events/EventsPageSection";
import HeroBanner from "@/components/banner/HeroBanner";
import { generateSEO } from '@/lib/seo';
import { getPageSEO } from '@/services/pageSeo';
import { fetchPageHeroBySlug } from "@/services/pageHero";

export async function generateMetadata() {
  const seo = await getPageSEO("events");

  return generateSEO(seo);
}

const EventsPage = async () => {
  const heroData = await fetchPageHeroBySlug("events");
  return (
    <>
      <HeroBanner
        heroData={heroData}
        minHeight={{ xs: 400, sm: 400, lg: 450 }}
        size="medium"
        disableSectionPadding
        rightMaxWidth={480}
        alignSelf="flex-end"
      />

      <EventsPageSection />
    </>
  );
};

export default EventsPage;
