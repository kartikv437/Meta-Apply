import HeroBanner from "@/components/banner/HeroBanner";
import DynamicLeadForm from "@/components/forms/DynamicLeadForm";
import FAQSection from "@/components/sections/FAQSection";
import AboutNoic from "@/components/sections/Pages/noic-academy/AboutNoic";
import AdmissionProcess from "@/components/sections/Pages/noic-academy/AdmissionProcess";
import OSSDMethods from "@/components/sections/Pages/noic-academy/OssdMethods";
import { baseFields } from "@/config/forms/base.fields";
import Box from "@mui/material/Box";
import { generateSEO } from '@/lib/seo';
import { getPageSEO } from '@/services/pageSeo';
import { baseForm } from "@/config/forms/base.form";
import { fetchPageHeroBySlug } from "@/services/pageHero";


export async function generateMetadata() {
  const seo = await getPageSEO("noic-academy");

  return generateSEO(seo);
}

export default async function NoicAcademy() {
 
    const heroData = await fetchPageHeroBySlug("noic-academy");

    const Noic = {
        ...baseForm,
    
        formId: "NOIC",
    
        extraPayload: {
          mx_Program_Products: "NOIC",
          mx_Marketing_Pages: "K12 NOIC page",
        },
      };

    return (
        <>
            <Box
                sx={{
                    "& section": {
                        backgroundColor: "#222466 !important",
                        backgroundBlendMode: "overlay",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    },
                }}
            >
                <HeroBanner
                    heroData={heroData}
                    minHeight={{ xs: 400, sm: 400, lg: 450 }}
                    size="medium"
                    rightMaxWidth={580}
                    alignSelf="flex-end"
                    rightComponent={
                        <DynamicLeadForm
                            schema={Noic}
                            Setwidth={'84%'}
                    
                        />
                    }

                />
            </Box>
            <AboutNoic />
            <OSSDMethods />
            <AdmissionProcess />
            <FAQSection page="noic" />
        </>
    )
}