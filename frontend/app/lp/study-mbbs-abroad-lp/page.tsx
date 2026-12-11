import LpHeader from '@/components/lp/LpNavbar'
import LpHeroBanner from '@/components/lp/LpHeroBanner'
import { generateSEO, SITE_URL } from "@/lib/seo";
import FeatureCards from '@/components/lp/FeatureCards'
import LpCtaBanner from '@/components/lp/LpCtaBanner'
import TestimonialsSlider from '@/components/lp/TestimonialsSlider'
import MBBSUniversityLogos from '@/components/lp/MbbsUniversityLogos'
import MBBSComparisonSection from '@/components/lp/MBBSComparisonSection'
import TopDestinationsSection from '@/components/lp/TopdestinationssectionMBBS'
import HeadScripts from '../HeadScripts'

const headScripts = [
  // GTM
  {
    content: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
      new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
      j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
      'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer','GTM-5C5HKHWV');`,
  },

  // GTM iframe noscript → right after <body>
  {
    noscript: `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-5C5HKHWV"
      height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
    noscriptTarget: "bodyStart" as const, // ← goes after <body>
  },

];

export async function
generateMetadata() {

  return generateSEO({
    metaTitle:
      "Study MBBS abroad at affordable destinations",

    metaDescription:
      "Cleared NEET but still no seat? Get admission in an international university. Study MBBS abroad, here are your affordable options.",

    canonicalURL:
      `${SITE_URL}/study-mbbs-abroad-lp/`,

    ogType: "article",

    ogTitle:
      "Study MBBS abroad at affordable destinations",

    ogDescription:
      "Cleared NEET but still no seat? Get admission in an international university. Study MBBS abroad, here are your affordable options.",

    ogURL:
      `${SITE_URL}/study-mbbs-abroad-lp/`,
      
  });
}

export default function studyMBBSAbroadPage() {
  return (
    <>
    <HeadScripts scripts={headScripts} />
      <LpHeader secondLogo="/lp/Be-a-Doctor.svg" secondLogoHref="#" secondLogoHeight={45} secondLogoWidth={130}/>
      <LpHeroBanner
        sectionPadding="4em 0 8em"
        headline="Study"
        headingFont='display00'
        headingHighlightColor='#009E4F'
        headingWeight='500'
        headingHighlight1='MBBS'
        hasLetterSpacing='-2px'
        headline2='Abroad'
        subheadline="Your gateway to globally recognised universities, established for over 30 years"
        bgImage="/lp/mbbs/study-mbbs-banner.webp"
        girlImage='/lp/mbbs/Mbbs-Girl_1.webp'
        backgroundGirlSize='420px'
        showCardLabel={false}
        showTnC={true}
        bullets={[
          { label: '6-Year MBBS under ₹20 Lakhs *' },
          { label: 'Transparent fee structure' },
          { label: 'English-taught programmes' },
          { label: 'Feb/Mar and Sept/Oct Intakes' },
        ]}
        verifiedColor='#fff'
        verifiedTextColor='#fff'
        verfiedBgColor='linear-gradient(103.77deg, #3EA6F3 3.13%, #1A7ADF 59.62%)'
        verifiedBorderColor='transparent'
        verifiedBorderRadius='20px'
        formTitle="Apply Now"
        showTextShadow={false}
        textColor='#044B94'
        subtextColor="#000000"
        lsqWidget={{
          containerId: "lsq-portal-widget-56b168b9-50c0-11f0-8ecd-02eda0793197-56b1ab38-50c0-11f0-8ecd-02eda0793197",
          widgetId: "56b168b9-50c0-11f0-8ecd-02eda0793197",
          versionId: "56b1ab38-50c0-11f0-8ecd-02eda0793197",
        }}
      />
      
      <TopDestinationsSection/>

      <FeatureCards
        headingPlain="For Study MBBS Abroad Needs"
        headingPink="MetaApply IE: Your One-Stop Solution"
        highlightPosition='start'
        tagline="Because we simplify your entire study abroad journey. From choosing the right university to securing your visa, everything is taken care of under one roof."
        columns={3}
        showButton={false}
        sectionId="WhyMetaApply"
        cards={[
          {
            icon: '/lp/mbbs/1-Application-Explore-universities_logo.svg',
            title: 'With 1 application, Explore \n100+ MBBS Universities',
            description: 'Your one application can open doors to multiple top Universities with global recognition.',
          },
          {
            icon: '/lp/mbbs/Customised-study-plan_logo.svg',
            title: 'Customised \nStudy Plan',
            description: 'Tailor-made study plan as per your goals and preferences.',
          },
          {
            icon: '/lp/mbbs/Document-legalisation_logo.svg',
            title: 'Document \nLegalisation',
            description: 'Ensuring your documents are legally valid to use worldwide.',
          },
          {
            icon: '/lp/mbbs/VISA-Approval_logo.svg',
            title: 'End to End \nAdmission Support',
            description: 'From university applications to settling in after departure, we are with you throughout.',
          },
          {
            icon: '/lp/mbbs/Flight-booking_logo.svg',
            title: 'Flight \nBooking',
            description: 'Assistance with booking affordable, convenient flights to your destination.',
          },
          {
            icon: '/lp/mbbs/Pre-departure-orientation_logo.svg',
            title: 'Pre-departure \nOrientation',
            description: 'Preparing you for future adventures in an unknown country.',
          },
        ]}/>

        <MBBSComparisonSection thirdColTitle="MBBS Abroad"/>

        <MBBSUniversityLogos slidesPerView={4}/>

        <TestimonialsSlider
          headingPlain="Our "
          headingPink="Success Stories"
          sectionId="SuccessStories"
          bgColor='#EAF6FF'
          testimonials={[
            {
              id: 1,
              quote: 'MetaApply made my dream of studying medicine abroad a reality. They helped me choose ALTE University and guided me through every step, from entrance exam prep to visa approval. The counsellors even reviewed my personal statement and gave me interview tips. I’m now in Georgia, living my dream, thanks to MetaApply!"',
              name: 'Zeeshan Khan',
              designation: 'Medical Doctor',
              photo: '/lp/mbbs/Zeeshan-MBBS-large.svg',
              cardBg: 'linear-gradient(225deg, #27F6DB 0%, #3FB98C 27%, #0085D6 72%, #0081D0 100%)',
            },
            {
              id: 2,
              quote: 'I chose Tambov State University, Russia, because I wanted a globally recognised medical degree without burning years waiting or spending a fortune. MetaApply has made admission process simple, and I got all the support I needed right from documentation to visa guidance.',
              name: 'Kanishk',
              designation: 'MBBS',
              photo: '/lp/mbbs/Kanishka-MBBS-large.svg',
              cardBg: 'linear-gradient(225deg, #27F6DB 0%, #3FB98C 27%, #0085D6 72%, #0081D0 100%)',
            },
            {
              id: 3,
              quote: 'The best part about MetaApply is that they have made my journey super easy. From choosing the right college to admission process to visa MetaApply experts have helped me throughout my journey. Thanks to MetaApply soon I will be studying MBBS without wasting my year.',
              name: 'Pranay Beniwal',
              designation: 'MBBS',
              photo: '/lp/mbbs/Pranay-MBBS-large.svg',
              cardBg: 'linear-gradient(225deg, #27F6DB 0%, #3FB98C 27%, #0085D6 72%, #0081D0 100%)',
            },
          ]}
        />

        <LpCtaBanner
          heading="Start Your Application Today with Us!"
          buttonText="Apply Now"
          buttonUrl="#form-direct"
          bgColor="linear-gradient(64deg, #064F92 0%, #1B8ACB 100%)"
          buttonBgColor="#fff"
          buttonTextColor="#FF3185"
        />
    </>
  )
}