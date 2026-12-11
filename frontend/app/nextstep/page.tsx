import FAQSection from "@/components/sections/FAQSection";
import AboutNextstep from "@/components/sections/Pages/nextstep/AboutNextstep";
import HelpsStudents from "@/components/sections/Pages/nextstep/HelpsStudents";
import HeroBanner from "@/components/sections/Pages/nextstep/HeroBanner";
import NextStepCTA from "@/components/sections/Pages/nextstep/NextstepCTA";
import NextstepSuccessStories from "@/components/sections/Pages/nextstep/NextstepSuccessStories";
import ProgramFormats from "@/components/sections/Pages/nextstep/ProgramFormat";
import WhatMakesNextStep from "@/components/sections/Pages/nextstep/UniqueNextstep";
import WhyNextStep from "@/components/sections/Pages/nextstep/WhyNextstep";
import TwoColumnFormSection from "@/components/sections/TwoColumnFormSection";
import { baseFields } from "@/config/forms/base.fields";
import { generateSEO, SITE_URL } from "@/lib/seo";

export async function
generateMetadata() {

  return generateSEO({
    metaTitle:
      "NextStep Career Readiness Program | MetaApply IE",

    metaDescription:
      "Bridge the campus-to-corporate gap with NextStep. Career readiness, placement training, and internship support for students &amp; institutions.",

    canonicalURL:
      `${SITE_URL}/nextstep`,

    ogType: "article",

    ogTitle:
      "NextStep Career Readiness Program | MetaApply IE",

    ogDescription:
      "Bridge the campus-to-corporate gap with NextStep. Career readiness, placement training, and internship support for students &amp; institutions.",

    ogURL:
      `${SITE_URL}/nextstep`,
  });
}

export default function NextStep() {
    const schema = {
        formId: "NextStep",
        fields: baseFields,
        extraPayload: {
            mx_Program_Products: "NextStep Counselling",
            mx_Marketing_Pages: "NextStep page"
        },
    };
    return(
        <>
            {/* Hero Section */}
            <HeroBanner />

            {/* About */}
            <TwoColumnFormSection formSchema={schema} formWidth={'84%'} alignEnd id="form">
                <AboutNextstep />
            </TwoColumnFormSection>

            {/* What make nextstep unique */}
            <WhatMakesNextStep/>

            {/* Why nextstep */}
            <WhyNextStep/>

            {/* Nextstep helps students */}
            <HelpsStudents/>

            {/* Program Format */}
            <ProgramFormats/>

            {/* Nextstep CTA */}
            <NextStepCTA/>

            {/* Success Story */}
            <NextstepSuccessStories/>

            {/* FAQs */}
            <FAQSection page="nextstep"/>
        </>
    )
}