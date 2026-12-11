import FAQSection from "@/components/sections/FAQSection";
import AboutSection from "@/components/sections/Pages/meet-misa/AboutSection";
import MisaBanner from "@/components/sections/Pages/meet-misa/Banner";
import GuidanceSection from "@/components/sections/Pages/meet-misa/GuidanceSection";
import NumbersSection from "@/components/sections/Pages/meet-misa/NumbersSection";
import SocialPlatformSection from "@/components/sections/Pages/meet-misa/SocialPlatformSection";
import StudyJourneyCTA from "@/components/sections/Pages/meet-misa/StudyJourneyCTA";
import WordsOfWisdomSection from "@/components/sections/Pages/meet-misa/WordsOfWisdomSection";
import { baseForm } from "@/config/forms/base.form";
import { generateSEO, SITE_URL } from "@/lib/seo";

export async function
generateMetadata() {

  return generateSEO({
    metaTitle:
      "MISA- MetaApply IE Official Mascot",

    metaDescription:
      "MISA- My International Study Advisor. Is your personalised study abroad advisor making your journey smooth and hassle-free.",

    canonicalURL:
      `${SITE_URL}/meet-misa`,

    ogType: "article",

    ogTitle:
      "MISA- MetaApply IE Official Mascot",

    ogDescription:
      "MISA- My International Study Advisor. Is your personalised study abroad advisor making your journey smooth and hassle-free.",

    ogURL:
      `${SITE_URL}/meet-misa`,
  });
}

export default function MeetMisa() {
  const MeetMisa = {
      ...baseForm,
  
      formId: "meet-misa",
  
      extraPayload: {
        mx_Program_Products: "Study Abroad",
        mx_Marketing_Pages: "meet-misa",
      },
    };

    return(
        <>
        <MisaBanner/>
        <AboutSection/>
        <GuidanceSection/>
        <NumbersSection/>
        <StudyJourneyCTA formSchema={MeetMisa}/>
        <WordsOfWisdomSection/>
        <FAQSection page="meet-misa" />
        <SocialPlatformSection/>
        </>
    )
}