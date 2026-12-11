import CentreTextHeroSection from '@/components/banner/CentreTextHeroSection';
import MediaCoverage from '@/components/sections/MediaCoverage';
import { generateSEO } from '@/lib/seo';
import { getPageSEO } from '@/services/pageSeo';
import { fetchPageHeroBySlug } from "@/services/pageHero";
import { getServices } from '@/services/httpServices';

export async function generateMetadata() {
  const seo = await getPageSEO("media-coverage");

  return generateSEO(seo);
}

export default async function MediaCoveragePage() {
    const heroData = await fetchPageHeroBySlug("media-coverage");
    
    const initialRes = await getServices("/media-coverages", {
      sort: ["published_date:desc", "id:desc"],
      pagination: {
        page: 1,
        pageSize: 20,
      },
    });
    
    const initialData = initialRes?.data?.data || [];
    const initialTotalPages = initialRes?.data?.meta?.pagination?.pageCount || 1;
    
    return (
        <>
            <CentreTextHeroSection heroData={heroData} minHeight={{ xs: 400, sm: 500, lg: 600 }}/>

            <MediaCoverage initialData={initialData} initialTotalPages={initialTotalPages} />
        </>
    );
}
