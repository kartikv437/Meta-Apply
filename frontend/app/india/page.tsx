import HeroBanner from "@/components/banner/HeroBanner";
import TwoColumnFormSection from "@/components/sections/TwoColumnFormSection";
import { fetchPageHeroBySlug } from "@/services/pageHero";
import IndiaLeftInfo from "@/components/sections/Pages/india-seo/IndiaLeftInfo";
import WhyChooseMetaapply from "@/components/sections/Pages/india-seo/whyChooseMetaapply";
import PopularDestinations from "@/components/sections/PopularDestinations";
import StudyAbroadConsultants from "@/components/sections/Pages/india-seo/StudyAbroadConsultants";
import WhyStudyAbroad from "@/components/sections/Pages/india-seo/WhyStudyAbroad";
import PopularCourses from "@/components/sections/Pages/india-seo/PopularCourses";
import StudyCentreSlider from "@/components/sections/StudyCentreSlider";
import CTASection from "@/components/sections/CTASection";
import FAQSection from "@/components/sections/FAQSection";
import { baseForm } from "@/config/forms/base.form";
import { Typography, Container } from "@mui/material";
import { generateSEO } from '@/lib/seo';
import { getPageSEO } from '@/services/pageSeo';

export async function generateMetadata() {
  const seo = await getPageSEO("india");

  return generateSEO(seo);
}


export default async function BlogsPage() {
    const heroData = await fetchPageHeroBySlug("india");

    const SeoPageForm = {
    ...baseForm,

    formId: `SEOPage`,


    extraPayload: {
        mx_Program_Products: "Study Abroad",
        mx_Marketing_Pages: "India Consultants",
    },
};

    return (
        <>
            <HeroBanner
                heroData={heroData}
                minHeight={{ xs: 400, sm: 400, lg: 450 }}
                disableSectionPadding
                rightMaxWidth={420}
                alignSelf="flex-end"
                pb="0"
            />
            <TwoColumnFormSection formSchema={SeoPageForm} formWidth={{ xs: "100%", md: '84%' }}>
                <IndiaLeftInfo />
            </TwoColumnFormSection>
            <WhyChooseMetaapply />
            <PopularDestinations />
            <StudyAbroadConsultants />
            <WhyStudyAbroad />
            <PopularCourses />
            <StudyCentreSlider buttonText="Know More" title="Our" highlight="Study Abroad Centres" />
            <CTASection title="Ready to Start Your Study Abroad Journey?" btnText="Book Your Counselling Today" titleWidth={{ xs: "100%", md: 650 }} btnUrl='#form' />
            <FAQSection page="india" disableTopPadding />
            <Container maxWidth="lg">
                <Typography
                    variant="body05"
                    sx={{
                        display: "flex",
                        justifyContent: "flex-end",
                        width: "100%",
                        mb: 2,
                    }}
                >
                    T&C Apply*
                </Typography>
            </Container>
        </>
    );
}