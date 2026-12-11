import { notFound } from "next/navigation";
import { fetchSeoPageBySlug } from "@/services/seoDynamicPages";
import { generateSEO } from "@/lib/seo";
import HeroBanner from "@/components/banner/HeroBanner";
import LeftFormSection from "@/components/sections/Pages/seo-dynamic-pages/LeftFormSection";
import { baseForm } from "@/config/forms/base.form";
import Process from "@/components/sections/Pages/seo-dynamic-pages/Process";
import ServicesSection from "@/components/sections/Pages/seo-dynamic-pages/ServicesSection";
import PopularDestinations from "@/components/sections/PopularDestinations";
import InfoSectionsGroup from "@/components/sections/Pages/seo-dynamic-pages/InfoSectionsGroup";
import CTASection from "@/components/sections/CTASection";
import FAQSection from "@/components/sections/FAQSection";
import { Container, Typography } from "@mui/material";

type Props = {
    params: Promise<{
        city: string;
    }>;
};


export async function generateMetadata({ params }: Props) {
    const { city } = await params;

    const seoPage = await fetchSeoPageBySlug(city);

    return generateSEO(seoPage?.seo);
}

export default async function StudyAbroadCityPage({ params }: Props) {
    const { city } = await params;

    const seoPage = await fetchSeoPageBySlug(city);

    if (!seoPage) {
        notFound();
    }

    const SeoInnerPageForm = {
        ...baseForm,

        formId: `SEOPage`,


        extraPayload: {
            mx_Program_Products: "Study Abroad",
            mx_Marketing_Pages: "India Consultants",
            mx_Marketing_Sub_Pages: `${city} Consultants`,
        },
    };

    const schema = (seoPage.seo as any)?.schema;

    return (
        <>
            {schema && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(schema),
                    }}
                />
            )}


            <HeroBanner
                heroData={seoPage.hero}
                minHeight={{ xs: 400, sm: 400, lg: 500 }}
                disableSectionPadding
                size="large"
                rightMaxWidth={400}
                alignSelf="flex-end"
                pb="0"
            />

            <LeftFormSection formSchema={SeoInnerPageForm} aboutHeading={seoPage.aboutHeading} aboutDescription={seoPage.aboutDescription} />

            <Process whyChooseHeadingHighlight={seoPage.whyChooseHeadingHighlight} whyChooseBody={seoPage.whyChooseBody} />

            <ServicesSection
                city={seoPage.city}
                services={seoPage.services}
            />

            <PopularDestinations disablePadding />

            <InfoSectionsGroup
                city={seoPage.city}
                coursesContent={seoPage.coursesContent}
                scholarshipsContent={seoPage.scholarshipsContent}
                visaContent={seoPage.visaContent}
                sectorsContent={seoPage.sectorsContent}
            />

            <CTASection title=" MetaApply - your trusted Study Abroad Consultants in Noida." btnText="Book Your Counselling Today" titleWidth={{ xs: '100%', md: '40%', lg: '60%' }} btnUrl="#form" />

            <FAQSection page={city} disableTopPadding />

            <Container>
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