import LpHeader from '@/components/lp/LpNavbar'
import LpHeroBanner from '@/components/lp/LpHeroBanner'
import StatsCounter from '@/components/lp/StatsCounter'
import FeatureCards from '@/components/lp/FeatureCards'
import UniversityLogos from '@/components/lp/UniversityLogos'
import BentoGrid from '@/components/lp/BentoGrid'
import LpCtaBanner from '@/components/lp/LpCtaBanner'
import TestimonialsSlider from '@/components/lp/TestimonialsSlider'
import EntryRequirements from '@/components/lp/EntryRequirements'
import { generateSEO, SITE_URL } from "@/lib/seo";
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
      src="https://www.facebook.com/tr?id=1145613383126292&ev=PageView&noscript=1" />`,
    noscriptTarget: "head" as const,
  },
];

export async function
generateMetadata() {

  return generateSEO({
    metaTitle:
      "Study in Europe – Explore Top Universities &amp; Courses",

    metaDescription:
      "Discover leading European universities, affordable tuition, and career-focused programs. Apply with expert guidance today.",

    canonicalURL:
      `${SITE_URL}/study-in-europe-lp/`,

    ogType: "article",

    ogTitle:
      "Study in Europe – Explore Top Universities &amp; Courses",

    ogDescription:
      "Discover leading European universities, affordable tuition, and career-focused programs. Apply with expert guidance today.",

    ogURL:
      `${SITE_URL}/study-in-europe-lp/`,
      
  });
}

export default function StudyInEuropePage() {
  return (
    <>
    <HeadScripts scripts={headScripts} />
      <LpHeader />
      <LpHeroBanner
        headline="Want to Study in Europe?"
        headingLineHeight='96px'
        subheadline="Your one application can open doors to multiple top European universities."
        bgImage="/lp/study-in-europe/Study-in-Europe-Banner.webp"
        girlImage="/lp/study-in-europe/Study-in-europe-img.svg"
        cardLabel="UG & PG Programmes"
        bullets={[
          { label: 'Business & Management' },
          { label: 'Engineering & Technology' },
          { label: 'Hospitality and Tourism' },
          { label: 'Arts and Design' },
        ]}
        formTitle="Apply Now"
        lsqWidget={{
          containerId: "lsq-portal-widget-7e414e25-b3a3-11ef-b491-02eda0793197-5a210692-da15-4452-8a01-5ef6d27d0295",
          widgetId: "7e414e25-b3a3-11ef-b491-02eda0793197",
          versionId: "5a210692-da15-4452-8a01-5ef6d27d0295",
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
          headingPink="Europe?"
          tagline="Experience world-class education, cultural diversity, and limitless opportunities across some of the most dynamic countries in the world."
          sectionId="WhyChooseEurope"
          showButton={true}
          buttonText="Start Your Application With Us"
          buttonUrl="#form-direct"
          items={[
            // Row 1 — image | text | image | text
            {
              type: 'image',
              image: '/lp/study-in-europe/Top-ranked-Universities.webp',
              imageAlt: 'Student with backpack',
            },
            {
              type: 'text',
              title: 'Top-ranked Universities',
              description: 'Study at globally recognised institutions offering world-class education.',
            },
            {
              type: 'image',
              image: '/lp/study-in-europe/Post-study-Work-Opportunities.webp',
              imageAlt: 'Student with laptop',
            },
            {
              type: 'text',
              title: 'Post-study Work Opportunities',
              description: 'Gain work experience in the Europe through STEM extensions.',
            },
            // Row 2 — text | image | text | image
            {
              type: 'text',
              title: 'English-Taught Programmes',
              description: 'Access globally recognised degrees taught in English, regardless of your background.',
            },
            {
              type: 'image',
              image: '/lp/study-in-europe/Scholarship-Opportunities.webp',
              imageAlt: 'Graduate student',
            },
            {
              type: 'text',
              title: 'Affordable Tuition Fees',
              description: 'Enjoy flexible study options and strong career returns on your investment.',
            },
            {
              type: 'image',
              image: '/lp/study-in-europe/Affordable-Tuition-Fees.webp',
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
              description: 'Minimum 55–60% in relevant subjects (varies by country and university)',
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
              quote: 'I was confused with so many study options across Europe, but MetaApply IE made everything clear. Their expert guidance helped me secure admission to my dream university in France.',
              name: 'Aditi Sharma',
              designation: 'MSc International Business, France',
              photo: '/lp/study-in-europe/Aditi-Sharma-large.svg',
              cardBg: '#1E217A',
            },
            {
              id: 2,
              quote: 'MetaApply IE helped me explore top universities across Europe and find the perfect fit in Germany. The process was quick, transparent, and completely stress-free.',
              name: 'Nikhil Gupta',
              designation: 'MSc Engineering Management, Germany',
              photo: '/lp/study-in-europe/Nikhil-Gupta-large.svg',
              cardBg: '#FF3185',
            },
            {
              id: 3,
              quote: 'Studying in Europe felt overwhelming at first, but MetaApply IE simplified it all. From applications to visa, they made my journey to Spain effortless.',
              name: 'Rhea Menon',
              designation: 'MA Hospitality and Tourism, Spain',
              photo: '/lp/study-in-europe/Rhea-Menon-large.svg',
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