import HeroBanner from "@/components/banner/HeroBanner";
import ConnectWithUsSection from "@/components/sections/Pages/contact-us/ConnectWithUs";
import DownloadAppSection from "@/components/sections/Pages/contact-us/DownloadAppSection";
import GetInTouchSection from "@/components/sections/Pages/contact-us/GetInTouchSection";
import StudyCentreSlider from "@/components/sections/StudyCentreSlider";
import { generateSEO } from '@/lib/seo';
import { getPageSEO } from '@/services/pageSeo';
import { fetchPageHeroBySlug } from "@/services/pageHero";

export async function generateMetadata() {
  const seo = await getPageSEO("contact-us");

  return generateSEO(seo);
}

export default async function ContactUs() {
    const heroData = await fetchPageHeroBySlug("contact-us");
    return (
        <>
            <HeroBanner
                heroData={heroData}
                minHeight={{ xs: 400, sm: 400, lg: 450 }}
                disableSectionPadding
                rightMaxWidth={480}
                alignSelf="flex-end"
            />
            <GetInTouchSection />
            <ConnectWithUsSection />
            <StudyCentreSlider buttonText="Know More" title="Our" highlight="Presence" />
            <DownloadAppSection />
        </>
    )
}