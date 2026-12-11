import HeroBanner from '@/components/banner/HeroBanner';
import FAQSection from '@/components/sections/FAQSection';
import SuccessStories from '@/components/sections/SuccessStories';
import PartneredUniversities from '@/components/sections/PartneredUniversities';
import FeatureCardsSection from '@/components/sections/FeatureCardsSection';
import RecruitmentPartners from '@/components/sections/Pages/recruitment-partner/RecruitmentPartners';
import PartnerPortalSection from '@/components/sections/Pages/recruitment-partner/PartnerPortal';
import CTASectionCommon from '@/components/sections/CTASectionCommon';
import StudyAbroadJourney from '@/components/sections/Pages/recruitment-partner/StudyAbroadJourney';
import JoinNetworkCTA from '@/components/sections/Pages/recruitment-partner/JoinNetworkCTA';
import { generateSEO } from '@/lib/seo';
import { getPageSEO } from '@/services/pageSeo';
import { RecruitmentPartner } from '@/config/forms/recruitmentPartner.fields';
import { fetchPageHeroBySlug } from "@/services/pageHero";

export async function generateMetadata() {
    const seo = await getPageSEO("recruitment-partner");

    return generateSEO(seo);
}

const revenueData = [
    {
        id: 1,
        title: "High & Timely payouts",
        description:
            "Earn competitive commissions with a reliable, on-time payout structure that supports consistent business growth.",
        icon: "/recruitment-partner/TimelyPayout.svg",
    },

    {
        id: 2,
        title: "Easy-to-Use Partner Portal",
        description:
            "Manage leads, track applications and monitor commissions seamlessly through a single platform. No manual Excel tracking needed.",
        icon: "/recruitment-partner/PortalIcon.svg",
    },

    {
        id: 3,
        title: "End-to-End Admission Support",
        description:
            "From application, visas to post-arrival process, we handle all execution so you can focus on acquiring more students and growing revenue.",
        icon: "/recruitment-partner/support.svg",
    },

    {
        id: 4,
        title: "Complete Transparency & Control",
        description:
            "Track every student journey and commission in real time with full visibility and zero ambiguity.",
        icon: "/recruitment-partner/identifier.svg",
    },

    {
        id: 5,
        title: "One Application for Multiple Universities",
        description:
            "Maximise conversions by applying to multiple universities through a single application, saving time while increasing admit success rates.",
        icon: "/recruitment-partner/graduation.svg",
    },

    {
        id: 6,
        title: "Dedicated Relationship Manager",
        description:
            "Get a dedicated account manager to handle operations and provide ongoing support so you can scale without operational bottlenecks.",
        icon: "/recruitment-partner/relationship.svg",
    },
];


const journeySteps = [
    {
        id: 1,
        title: "Partner Onboarding, Portal Access & Training",
        icon: "/recruitment-partner/step-1.svg",
    },
    {
        id: 2,
        title: "You Submit Student Profiles & Requirements",
        icon: "/recruitment-partner/step-2.svg",
    },
    {
        id: 3,
        title: "We Handle University Applications & Offer Processing",
        icon: "/recruitment-partner/step-3.svg",
    },
    {
        id: 4,
        title: "We Provide Visa Assistance & Documentation Support",
        icon: "/recruitment-partner/step-4.svg",
    },
    {
        id: 5,
        title: "We Support Pre-Departure & Student Services",
        icon: "/recruitment-partner/step-5.svg",
    },
    {
        id: 6,
        title: "You Track Applications & Receive Commission Payouts",
        icon: "/recruitment-partner/step-6.svg",
    },
];
export default async function RecruitmentPartnerPage() {

    const heroData = await fetchPageHeroBySlug("recruitment-partner");

    return (
        <>
            <HeroBanner heroData={heroData} minHeight={{ xs: 400, sm: 500, lg: 600 }} size="medium" disableSectionPadding
                alignSelf="flex-end" hasPopupForm popupForm={RecruitmentPartner} />
            <FeatureCardsSection
                title="Why Partners Choose"
                highlight="MetaApply to Grow Revenue"
                items={revenueData}
                background={"none"}
            />
            <RecruitmentPartners highlightHeading={"Recruitment Partners"} journey={journeySteps} />
            <PartnerPortalSection />
            <JoinNetworkCTA formSchema={RecruitmentPartner} />
            <StudyAbroadJourney />
            <PartneredUniversities />
            <SuccessStories page="recruitment-partner" type="testimonial" />
            <FAQSection page="recruitment-partner" />
            <CTASectionCommon
                title="Higher commissions, on-time payouts & dedicated support - Become a MetaApply partner Today"
                buttonText="Join Our Network"
                image="/recruitment-partner/businessman-businesswoman.svg"
                ImageWidth="620px"
                popupForm={RecruitmentPartner}
                componentSx={{
                    pt: 0,
                    mt: 0,
                }}
                contentSx={{
                    maxWidth: {
                        lg: "calc(100% - 480px)",
                        xl: "64%",
                    },
                }}
                imageSx={{
                    right: -30,
                    height: 570,
                }}
            />
        </>
    );
}
