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
      "Study in Spain – Affordable Universities &amp; Vibrant Student Life",

    metaDescription:
      "Study in Spain’s best universities. Enjoy a great education, culture, and scholarships for international students.",

    canonicalURL:
      `${SITE_URL}/study-in-spain-lp/`,

    ogType: "article",

    ogTitle:
      "Study in Spain – Affordable Universities &amp; Vibrant Student Life",

    ogDescription:
      "Study in Spain’s best universities. Enjoy a great education, culture, and scholarships for international students.",

    ogURL:
      `${SITE_URL}/study-in-spain-lp/`,
      
  });
}

export default function StudyInSpainPage() {
  return (
    <>
    <HeadScripts scripts={headScripts} />
      <LpHeader />
      <LpHeroBanner
        headline="Want to Study in Spain?"
        headingLineHeight='96px'
        subheadline="Your one application can open doors to multiple top Spanish universities."
        bgImage="/lp/study-in-spain/Study-in-Spain-Banner.webp"
        girlImage="/lp/study-in-spain/Study-in-spain.webp"
        backgroundGirlSize='420px'
        cardLabel="UG & PG Programmes"
        bullets={[
          { label: 'Business and Management' },
          { label: 'Hospitality and Tourism' },
          { label: 'Engineering and Technology' },
          { label: 'Arts and Humanities' },
        ]}
        formTitle="Apply Now"
        lsqWidget={{
          containerId: "lsq-portal-widget-ff212e35-b61e-11ef-b491-02eda0793197-9a7740ab-a03c-4435-90b3-13e8c93d1c19",
          widgetId: "ff212e35-b61e-11ef-b491-02eda0793197",
          versionId: "9a7740ab-a03c-4435-90b3-13e8c93d1c19",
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
          headingPink="Spain?"
          tagline="Spain offers quality education in a vibrant, multicultural setting where learning meets lifestyle and global opportunities await."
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
              description: 'Study at top Spanish universities known for academic excellence, innovation, and globally recognised degrees.',
            },
            
            {
              type: 'image',
              image: '/lp/study-in-uk-lp/Diverse-student-cities.webp',
              imageAlt: 'Student with money',
            },
            {
              type: 'text',
              title: 'English-Taught Programmes',
              description: 'Access globally recognised degrees taught in English, regardless of your background.',
            },
            
            
            
            // Row 2 — text | image | text | image
            
            
            {
              type: 'text',
              title: 'Affordable Education',
              description: 'Enjoy high-quality education at a lower cost compared to many other European countries, ensuring great value for money.',
            },
            {
              type: 'image',
              image: '/lp/study-in-france/Affordable-Tuition.webp',
              imageAlt: 'Global',
            },
            
            {
              type: 'text',
              title: 'Global Opportunities',
              description: 'Gain a competitive edge with degrees respected worldwide and strong career prospects across Europe and beyond.',
            },
            {
              type: 'image',
              image: '/lp/study-in-uk-lp/Global-recognition.webp',
              imageAlt: 'Graduate student',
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
              quote: 'MetaApply IE made my dream of studying in Spain come true. Their team guided me through university selection and visa documentation with incredible patience. Today, I’m pursuing my Master’s in Barcelona and couldn’t be happier with my choice.',
              name: 'Ananya Sharma',
              designation: 'MSc International Business, Barcelona',
              photo: '/lp/study-in-spain/Ananya-Sharma-large.svg',
              cardBg: '#1E217A',
            },
            {
              id: 2,
              quote: 'I was unsure about studying in Spain until MetaApply IE simplified everything. From helping me apply to top universities to preparing for my visa interview, their support was outstanding. Spain now feels like a second home.',
              name: 'Rohit Iyer',
              designation: 'BBA, Madrid',
              photo: '/lp/study-in-spain/Rohit-Iyer-large.svg',
              cardBg: '#FF3185',
            },
            {
              id: 3,
              quote: 'Choosing Spain for my higher studies was the best decision, thanks to MetaApply IE. They helped me shortlist affordable universities, perfect my SOP, and secure admission on time. I’m now living my dream in Valencia.',
              name: 'Sanya Kapoor',
              designation: 'MA Hospitality Management, Valencia',
              photo: '/lp/study-in-spain/Sanya-Kapoor-large.svg',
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