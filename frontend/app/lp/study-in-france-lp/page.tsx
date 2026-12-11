import LpHeader from '@/components/lp/LpNavbar'
import LpHeroBanner from '@/components/lp/LpHeroBanner'
import { generateSEO, SITE_URL } from "@/lib/seo";
import StatsCounter from '@/components/lp/StatsCounter'
import FeatureCards from '@/components/lp/FeatureCards'
import UniversityLogos from '@/components/lp/UniversityLogos'
import BentoGrid from '@/components/lp/BentoGrid'
import LpCtaBanner from '@/components/lp/LpCtaBanner'
import TestimonialsSlider from '@/components/lp/TestimonialsSlider'
import EntryRequirements from '@/components/lp/EntryRequirements'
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

  // Google Ads gtag - external src
  {
    src: "https://www.googletagmanager.com/gtag/js?id=AW-17602085341",
    async: true,
  },

  // Google Ads gtag - inline config
  {
    content: `window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'AW-17602085341');`,
  },

  // GTM iframe noscript → right after <body>
  {
    noscript: `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-5C5HKHWV"
      height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
    noscriptTarget: "bodyStart" as const, // ← goes after <body>
  },

  // Meta Pixel
  {
    content: `!function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '1145613383126292');
    fbq('track', 'PageView');
        fbq('track', 'Lead');`,
    noscript: `<img height="1" width="1" style="display:none"
    src="https://www.facebook.com/tr?id=1145613383126292&ev=PageView&noscript=1"
    />`,
    noscriptTarget: "head" as const,
  },
];

export async function
generateMetadata() {

  return generateSEO({
    metaTitle:
      "Study in France – World-Class Education &amp; Culture",

    metaDescription:
      "Study at top-ranked French universities. Learn about scholarships, visa process, and career opportunities in France.",

    canonicalURL:
      `${SITE_URL}/study-in-france-lp/`,

    ogType: "article",

    ogTitle:
      "Study in France – World-Class Education &amp; Culture",

    ogDescription:
      "Study at top-ranked French universities. Learn about scholarships, visa process, and career opportunities in France.",

    ogURL:
      `${SITE_URL}/study-in-france-lp/`,
      
  });
}

export default function StudyInFrancePage() {
  return (
    <>
    <HeadScripts scripts={headScripts} />
      <LpHeader />
      <LpHeroBanner
        headline="Want to Study in France?"
        headingLineHeight='96px'
        subheadline="Your one application can open doors to multiple top French universities."
        bgImage="/lp/study-in-france/Study-in-France-Banner.webp"
        girlImage="/lp/study-in-france/Study-in-france.webp"
        backgroundGirlSize='420px'
        cardLabel="UG & PG Programmes"
        bullets={[
          { label: 'Business and Management' },
          { label: 'Fashion and Luxury Management' },
          { label: 'Hospitality and Tourism' },
          { label: 'Arts and Design' },
        ]}
        formTitle="Apply Now"
        lsqWidget={{
          containerId: "lsq-portal-widget-8715b7d8-b6c8-11ef-b491-02eda0793197-a88a4224-e839-4660-9411-68444ffb53f7",
          widgetId: "8715b7d8-b6c8-11ef-b491-02eda0793197",
          versionId: "a88a4224-e839-4660-9411-68444ffb53f7",
        }}
      />
      
      <StatsCounter/>

      <FeatureCards
        headingPlain="Why Thousands of Students Trust "
        headingPink="MetaApply IE?"
        tagline="Because we simplify your entire study abroad journey. From choosing the right university to securing your European visa, everything is taken care of under one roof."
        columns={4}
        sectionId="WhyMetaApply"
        cards={[
          {
            icon: '/lp/study-in-europe/Enrol-to-top2-uni.svg',
            title: 'One Application, \nMultiple Universities',
            description: 'Your one application can open doors to Top 2% Universities with global recognition.',
          },
          {
            icon: '/lp/study-in-europe/Complete_Visa_Support.svg',
            title: 'End to End \nAdmission Support',
            description: 'From university applications to settling in after departure, we are with you throughout.',
          },
          {
            icon: '/lp/study-in-europe/Fast_Tracked_Applications.svg',
            title: 'Fast-Tracked \nApplications',
            description: 'Experience quicker reviews and faster responses from universities.',
          },
          {
            icon: '/lp/study-in-europe/Transparent_Guidance.svg',
            title: 'Transparent \nGuidance',
            description: 'No hidden fees, no false promises; just honest and reliable support at every step.',
          },
        ]}/>

        <BentoGrid
          headingPlain="Why Choose "
          headingPink="France?"
          tagline="Experience a perfect blend of culture, history, art, and luxury; all while pursuing world-class education in the heart of Europe."
          sectionId="WhyChooseEurope"
          showButton={true}
          buttonText="Start Your Application With Us"
          buttonUrl="#form-direct"
          items={[
            // Row 1 — image | text | image | text
            {
              type: 'image',
              image: '/lp/study-in-usa/Quality_Education.webp',
              imageAlt: 'Student with laptop',
            },
            {
              type: 'text',
              title: 'World-Class Education',
              description: 'Study at top-ranked universities and business schools known for academic excellence and global recognition.',
            },
            {
              type: 'image',
              image: '/lp/study-in-uk-lp/Diverse-student-cities.webp',
              imageAlt: 'Global',
            },
            {
              type: 'text',
              title: 'English-Taught Programmes',
              description: 'Access globally recognised degrees taught in English, regardless of your background.',
            },
            // Row 2 — text | image | text | image
            {
              type: 'text',
              title: 'Affordable Tuition',
              description: 'Access quality education at comparatively lower tuition fees with a wide range of scholarship opportunities.',
            },
            {
              type: 'image',
              image: '/lp/study-in-france/Affordable-Tuition.webp',
              imageAlt: 'Graduate student',
            },
            {
              type: 'text',
              title: 'Global Career Opportunities',
              description: 'Earn degrees that are valued worldwide and open doors to international career growth and networking.',
            },
            {
              type: 'image',
              image: '/lp/study-in-uk-lp/Global-recognition.webp',
              imageAlt: 'Student with money',
            },
          ]}
        />

        <UniversityLogos/>

        <EntryRequirements
          sectionId="EntryRequirements"
          image="/lp/study-in-europe/Entry-requirements.webp"
          requirements={[
            {
              label: 'Academic Qualifications:',
              description: 'Minimum 55–60% in relevant subjects (varies by institution)',
            },
            {
              label: 'English Proficiency:',
              description: 'IELTS, TOEFL, PTE, or Duolingo accepted; some universities may accept a Medium of Instruction (MOI) certificate',
            },
            {
              label: 'Documents Required:',
              description: 'SOP, LORs, academic transcripts, passport copy, and proof of financial means',
            },
          ]}
        />

        <TestimonialsSlider
          headingPlain="Our "
          headingPink="Success Stories"
          sectionId="SuccessStories"
          testimonials={[
            {
              id: 1,
              quote: 'MetaApply IE made my dream of studying in France come true. From shortlisting universities to preparing my visa, their team guided me with clarity and confidence every step of the way.',
              name: 'Ishita Deshmukh',
              designation: 'MSc Luxury Brand Management, Paris',
              photo: '/lp/study-in-france/Ishita-Deshmukh-large.svg',
              cardBg: '#1E217A',
            },
            {
              id: 2,
              quote: 'With MetaApply IE, the entire France admission process felt effortless. They helped me choose the right course, perfect my SOP, and secure my offer letter on time.',
              name: 'Rajat Tiwari',
              designation: 'MBA, Lyon',
              photo: '/lp/study-in-france/Rajat-Tiwari-large.svg',
              cardBg: '#FF3185',
            },
            {
              id: 3,
              quote: 'MetaApply IE turned my study abroad journey into a smooth, exciting experience. Their expert support helped me settle into France easily and start my degree with confidence.',
              name: 'Sneha Pillai',
              designation: 'MA Fashion and Design, Paris',
              photo: '/lp/study-in-france/Sneha-Pillai-large.svg',
              cardBg: '#1E217A',
            },
          ]}
        />

        <LpCtaBanner
          heading="Start Your Application Today with Us!"
          buttonText="Apply Now"
          buttonUrl="#form-direct"
          // bgColor="#FF6F00"
          // buttonBgColor="#fff"
          // buttonTextColor="#FF6F00"
        />
    </>
  )
}