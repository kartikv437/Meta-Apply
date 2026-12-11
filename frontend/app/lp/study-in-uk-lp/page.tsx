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
    src="https://www.facebook.com/tr?id=1145613383126292&ev=PageView&noscript=1"
    />`,
    noscriptTarget: "head" as const,
  },
];

export async function
generateMetadata() {

  return generateSEO({
    metaTitle:
      "Study in UK with Scholarships",

    metaDescription:
      "Discover your pathway to study in the UK. Explore scholarships, career opportunities, and global networking with experts of MetaApply IE.",

    canonicalURL:
      `${SITE_URL}/study-in-uk-lp/`,

    ogType: "article",

    ogTitle:
      "Study in UK with Scholarships",

    ogDescription:
      "Discover your pathway to study in the UK. Explore scholarships, career opportunities, and global networking with experts of MetaApply IE.",

    ogURL:
      `${SITE_URL}/study-in-uk-lp/`,
      
  });
}

export default function StudyInUKPage() {
  return (
    <>
    <HeadScripts scripts={headScripts} />
      <LpHeader />
      <LpHeroBanner
        headline="Want to Study in the UK?"
        headingLineHeight='96px'
        subheadline="Your one application can open doors to multiple top UK universities."
        bgImage="/lp/study-in-uk-lp/Banner-uk.webp"
        girlImage="/lp/study-in-uk-lp/Study-in-UK.webp"
        backgroundGirlSize='420px'
        cardLabel="UG & PG Programmes"
        bullets={[
          { label: 'Business & Management' },
          { label: 'Engineering & Technology' },
          { label: 'Computer Science & AI' },
          { label: 'Health & Allied Sciences' },
        ]}
        formTitle="Apply Now"
        lsqWidget={{
          containerId: "lsq-portal-widget-d95be8c1-b621-11ef-b491-02eda0793197-4a89821a-f477-4b9e-ad3a-e4a918774418",
          widgetId: "d95be8c1-b621-11ef-b491-02eda0793197",
          versionId: "4a89821a-f477-4b9e-ad3a-e4a918774418",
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
          headingPink="UK?"
          tagline="The UK offers more than world-class education; it gives you global exposure and a lifestyle that shapes future leaders."
          sectionId="WhyChooseEurope"
          showButton={true}
          buttonText="Start Your Application With Us"
          buttonUrl="#form-direct"
          items={[
            // Row 1 — image | text | image | text
            {
              type: 'image',
              image: '/lp/study-in-uk-lp/Post-study-work-visa.webp',
              imageAlt: 'Student with laptop',
            },
            {
              type: 'text',
              title: 'Post-Study Work Visa',
              description: 'Stay in the UK for two years after graduation to gain international experience.',
            },
            {
              type: 'image',
              image: '/lp/study-in-uk-lp/Global-recognition.webp',
              imageAlt: 'Global',
            },
            {
              type: 'text',
              title: 'Global Recognition',
              description: 'Earn a degree respected by employers and universities worldwide.',
            },
            // Row 2 — text | image | text | image
            {
              type: 'text',
              title: 'Diverse Student Cities',
              description: 'Live, learn, and grow in welcoming, multicultural environments.',
            },
            {
              type: 'image',
              image: '/lp/study-in-uk-lp/Diverse-student-cities.webp',
              imageAlt: 'Graduate student',
            },
            {
              type: 'text',
              title: 'High ROI Courses',
              description: 'Graduate sooner with shorter courses and faster career outcomes.',
            },
            {
              type: 'image',
              image: '/lp/study-in-uk-lp/High-ROI.webp',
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
              description: 'Minimum 55–60% in relevant subjects',
            },
            {
              label: 'English Proficiency:',
              description: 'IELTS, PTE, or TOEFL accepted',
            },
            {
              label: 'Documents Required:',
              description: 'SOP, LORs, transcripts, and valid passport',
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
              quote: 'MetaApply IE made my study abroad journey effortless. Their team guided me at every step from shortlisting top UK universities to perfecting my SOP. I felt confident knowing I was in expert hands.',
              name: 'Aarav Patel',
              designation: 'MSc Computer Science, UK',
              photo: '/lp/study-abroad-generic-lp/Aarav_Patel-large.svg',
              cardBg: '#1E217A',
            },
            {
              id: 2,
              quote: 'Getting into my dream university in London was smooth with MetaApply IE. The entire process, from application to visa, was quick and stress-free. Their transparency and timely updates made all the difference.',
              name: 'Simran Kaur',
              designation: 'MBA, London',
              photo: '/lp/study-abroad-generic-lp/Simran_Kaur-large.svg',
              cardBg: '#FF3185',
            },
            {
              id: 3,
              quote: 'MetaApply IE turned my UK study dream into reality. From choosing the right course to settling in, their support was genuine and reliable. I truly appreciate how they cared about my goals.',
              name: 'Rahul Menon',
              designation: 'Business Management, Manchester',
              photo: '/lp/study-abroad-generic-lp/Rahul_Menon-large.svg',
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