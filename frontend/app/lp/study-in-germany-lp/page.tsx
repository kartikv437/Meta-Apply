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
      "Study in Germany – Tuition-Free Education for all Students",

    metaDescription:
      "Apply to Germany top public universities offering tuition-free programs and global exposure. Get counselling &amp; visa support.",

    canonicalURL:
      `${SITE_URL}/study-in-germany-lp/`,

    ogType: "article",

    ogTitle:
      "Study in Germany – Tuition-Free Education for all Students",

    ogDescription:
      "Apply to Germany top public universities offering tuition-free programs and global exposure. Get counselling &amp; visa support.",

    ogURL:
      `${SITE_URL}/study-in-germany-lp/`,
      
  });
}

export default function StudyInGermanyPage() {
  return (
    <>
    <HeadScripts scripts={headScripts} />
      <LpHeader />
      <LpHeroBanner
        headline="Want to Study in Germany?"
        headingLineHeight='96px'
        subheadline="Your one application can open doors to multiple top German universities."
        bgImage="/lp/study-in-germany/Study-in-Germany-Banner.webp"
        girlImage="/lp/study-in-germany/Study-in-Germany.webp"
        backgroundGirlSize='420px'
        cardLabel="UG & PG Programmes"
        bullets={[
          { label: 'Engineering and Technology' },
          { label: 'Business and Management' },
          { label: 'Computer Science and IT' },
          { label: 'Health and Life Sciences' },
        ]}
        formTitle="Apply Now"
        lsqWidget={{
          containerId: "lsq-portal-widget-72bafaf1-b3a5-11ef-b491-02eda0793197-b09761f5-7559-4ecf-a5d1-0da41509df44",
          widgetId: "72bafaf1-b3a5-11ef-b491-02eda0793197",
          versionId: "b09761f5-7559-4ecf-a5d1-0da41509df44",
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
          headingPink="Germany?"
          tagline="Germany combines top-tier education with real-world innovation, empowering students to build impactful global careers."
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
              description: 'Study at top-ranked German universities known for academic excellence, cutting-edge research, and global recognition.',
            },
            {
              type: 'image',
              image: '/lp/study-in-france/Affordable-Tuition.webp',
              imageAlt: 'Global',
            },
            {
              type: 'text',
              title: 'Affordable Tuition',
              description: 'Enjoy high-quality education with low or no tuition fees at many public universities, making Germany one of the most cost-effective study destinations.',
            },
            // Row 2 — text | image | text | image
            {
              type: 'text',
              title: 'Strong Career Prospects',
              description: 'Gain international work experience and access to a thriving job market through post-study work opportunities and industry-linked programmes.',
            },
            {
              type: 'image',
              image: '/lp/study-in-uk-lp/Global-recognition.webp',
              imageAlt: 'Graduate student',
            },
            {
              type: 'text',
              title: 'English-Taught Programmes',
              description: 'Access globally recognised degrees taught in English, regardless of your background.',
            },
            {
              type: 'image',
              image: '/lp/study-in-uk-lp/Diverse-student-cities.webp',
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
              description: 'Minimum 55–60% in relevant subjects (varies by university)',
            },
            {
              label: 'English Proficiency:',
              description: 'IELTS, TOEFL, or PTE accepted; some universities also accept Medium of Instruction (MOI) certificates',
            },
            {
              label: 'Documents Required:',
              description: 'SOP, LORs, academic transcripts, passport copy, and proof of financial means (blocked account for visa)',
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
              quote: 'MetaApply IE made my journey to Germany effortless and rewarding. From guiding me through university shortlisting to preparing my visa file, their constant support made the entire process stress-free.',
              name: 'Karan Malhotra',
              designation: 'MSc Mechanical Engineering, Berlin',
              photo: '/lp/study-in-germany/Karan-Malhotra-large.svg',
              cardBg: '#1E217A',
            },
            {
              id: 2,
              quote: 'I always wanted to study in Germany but was unsure where to start. MetaApply IE helped me choose the right university, draft a strong SOP, and understand the blocked account process clearly. Their expert advice made all the difference.',
              name: 'Megha Rao',
              designation: 'MS Data Science, Munich',
              photo: '/lp/study-in-germany/Megha-Rao-large.svg',
              cardBg: '#FF3185',
            },
            {
              id: 3,
              quote: 'Studying in Germany felt like a big dream until MetaApply IE stepped in. They guided me at every stage from application deadlines to accommodation with genuine care and expertise. Today, I’m thriving in Hamburg.',
              name: 'Amit Bansal',
              designation: 'MBA, Hamburg',
              photo: '/lp/study-in-germany/Amit-Bansal-large.svg',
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