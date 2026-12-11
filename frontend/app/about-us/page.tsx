import HeroBanner from "@/components/banner/HeroBanner";
import CoCeoSection from "@/components/sections/Pages/about-us/CoCeoSection";
import DrivesUsSection from "@/components/sections/Pages/about-us/DriveUsSection";
import GallerySection from "@/components/sections/Pages/about-us/GallerySection";
import GlobalJourneyCTA from "@/components/sections/GlobalJourneyCTA";
import OurStorySection from "@/components/sections/Pages/about-us/OurStorySection";
import ProgressSection from "@/components/sections/Pages/about-us/ProgressSection";
import StudyCentreSlider from "@/components/sections/StudyCentreSlider";
import { generateSEO } from '@/lib/seo';
import { getPageSEO } from '@/services/pageSeo';
import { baseForm } from "@/config/forms/base.form";
import { fetchPageHeroBySlug } from "@/services/pageHero";

export async function generateMetadata() {
  const seo = await getPageSEO("about-us");

  return generateSEO(seo);
}

export default async function AboutUs() {
    const heroData = await fetchPageHeroBySlug("about-us");

    const about = {
        ...baseForm,

        formId: "About Us",

        extraPayload: {
            mx_Program_Products: "Study Abroad",
            mx_Marketing_Pages: "about-us",
        },
    };

    return (
        <>
            <HeroBanner
                heroData={heroData}
                minHeight={{ xs: 400, sm: 400, lg: 627 }}
                disableSectionPadding
                hasPopupForm
                popupForm={about}
            />
            <OurStorySection />
            <CoCeoSection />
            <DrivesUsSection />
            <ProgressSection />
            <StudyCentreSlider buttonText="Book a Visit" sectionBackground="url('/study-abroad/Background-1.webp') center/cover no-repeat"/>
            <GallerySection/>
            <GlobalJourneyCTA popupForm={about}/>
        </>
    )
}