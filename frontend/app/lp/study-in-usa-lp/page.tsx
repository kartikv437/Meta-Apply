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
      "Study in USA – Top Universities, Scholarships &amp; Visa Help",

    metaDescription:
      "Apply to top US universities with complete support — admissions, scholarships, and visa assistance for Indian students.",

    canonicalURL:
      `${SITE_URL}/study-in-usa-lp/`,

    ogType: "article",

    ogTitle:
      "Study in USA – Top Universities, Scholarships &amp; Visa Help",

    ogDescription:
      "Apply to top US universities with complete support — admissions, scholarships, and visa assistance for Indian students.",

    ogURL:
      `${SITE_URL}/study-in-usa-lp/`,
      
  });
}

export default function StudyInUSAPage() {
  return (
    <>
    <HeadScripts scripts={headScripts} />
      <LpHeader />
      <LpHeroBanner
        headline="Want to Study in the USA?"
        headingLineHeight='96px'
        subheadline="Your one application can open doors to multiple top American universities."
        bgImage="/lp/study-in-usa/Study-in-the-USA-Banner.webp"
        girlImage="/lp/study-abroad-generic-lp/Banner-girl.webp"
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
          containerId: "lsq-portal-widget-e8896cdc-b6c8-11ef-b491-02eda0793197-bdb781a0-911c-4a8b-8ea1-31a58489ca5c",
          widgetId: "e8896cdc-b6c8-11ef-b491-02eda0793197",
          versionId: "bdb781a0-911c-4a8b-8ea1-31a58489ca5c",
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
          headingPink="USA?"
          tagline="The USA is where world-class education, innovation, and global exposure come together to create unmatched career opportunities."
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
              title: 'Quality Education',
              description: 'Apply to top USA universities offering world-class teaching and global academic excellence.',
            },
            {
              type: 'image',
              image: '/lp/study-in-uk-lp/Diverse-student-cities.webp',
              imageAlt: 'Global',
            },
            {
              type: 'text',
              title: 'Diverse Culture',
              description: 'Experience cultural diversity and connect with over a million international students worldwide.',
            },
            // Row 2 — text | image | text | image
            {
              type: 'text',
              title: 'Great ROI',
              description: 'Earn higher returns on your investment with graduates earning 40–60% more in their first year.',
            },
            {
              type: 'image',
              image: '/lp/study-in-uk-lp/High-ROI.webp',
              imageAlt: 'Graduate student',
            },
            {
              type: 'text',
              title: 'Global Recognition',
              description: 'Gain a globally respected degree that enhances your career and opens global opportunities.',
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
              description: 'Minimum 55–60% in relevant subjects (varies by university)',
            },
            {
              label: 'English Proficiency:',
              description: 'IELTS, TOEFL, Duolingo, or PTE accepted',
            },
            {
              label: 'Documents Required:',
              description: 'SOP, LORs, academic transcripts, financial proof, and a valid passport',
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
              quote: 'MetaApply IE made my dream of studying in the USA a reality. From shortlisting top universities to preparing my visa documents, their guidance was exceptional. I always felt supported and confident throughout the process.',
              name: 'Nisha Verma',
              designation: 'MSc Computer Science, New York',
              photo: '/lp/study-in-usa/Nisha-Verma-large.svg',
              cardBg: '#1E217A',
            },
            {
              id: 2,
              quote: 'With MetaApply IE, my entire USA admission journey was seamless. Their expert counsellors helped me choose the right MBA programme and ensured every step from application to visa was stress-free.',
              name: 'Arjun Mehta',
              designation: 'MBA, California',
              photo: '/lp/study-in-usa/Arjun-Mehta-large.svg',
              cardBg: '#FF3185',
            },
            {
              id: 3,
              quote: 'MetaApply IE turned my aspiration of studying in the USA into a smooth, exciting journey. From finding the right course to getting my offer letter, everything was handled with care and professionalism.',
              name: 'Priya Nair',
              designation: 'Business Management, Boston',
              photo: '/lp/study-in-usa/Priya-Nair-large.svg',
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