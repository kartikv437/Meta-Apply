import LpHeader from '@/components/lp/LpNavbar'
import LpHeroBanner from '@/components/lp/LpHeroBanner'
import { baseForm } from '@/config/forms/base.form'
import StatsCounter from '@/components/lp/StatsCounter'
import FeatureCards from '@/components/lp/FeatureCards'
import UniversityLogos from '@/components/lp/UniversityLogos'
import LpCtaBanner from '@/components/lp/LpCtaBanner'
import TestimonialsSlider from '@/components/lp/TestimonialsSlider'
import PopularDestinations from '@/components/sections/PopularDestinations'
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
      s.parentNode.insertBefore(t,s)}(window,document,'script',
      'https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', '1597216617647219'); 
      fbq('track', 'PageView');`,
    noscript: `<img height="1" width="1" 
    src="https://www.facebook.com/tr?id=1597216617647219&ev=PageView
    &noscript=1"/>`,
    noscriptTarget: "head" as const,
  },
];

export async function
generateMetadata() {

  return generateSEO({
    metaTitle:
      "Study Abroad Made Easy with Personalised Counselling",

    metaDescription:
      "From applications to accommodation, MetaApply IE offers expert counselling, end-to-end support, and a wide university network.",

    canonicalURL:
      `${SITE_URL}/study-abroad-generic-lp/`,

    ogType: "article",

    ogTitle:
      "Study Abroad Made Easy with Personalised Counselling",

    ogDescription:
      "From applications to accommodation, MetaApply IE offers expert counselling, end-to-end support, and a wide university network.",

    ogURL:
      `${SITE_URL}/study-abroad-generic-lp/`,
      
  });
}

export default function StudyAbroadGenericPage() {
  return (
    
    <>
    <HeadScripts scripts={headScripts} />
      <LpHeader />
      <LpHeroBanner
        headline="Want to Study Abroad?"
        headingLineHeight='96px'
        subheadline="Your one application can open doors to multiple top worldwide universities."
        bgImage="/lp/study-abroad-generic-lp/generic-lp-bg.webp"
        girlImage="/lp/study-abroad-generic-lp/Banner-girl.webp"
        backgroundGirlSize='420px'
        showCardLabel={false}
        bullets={[
          { label: 'One-on-one Counseling' },
          { label: 'Free Visa Assistance' },
          { label: 'Education Loan Guidance' },
        ]}
        formTitle="Apply Now"
        formSchema={baseForm}
        lsqWidget={{
          containerId: "lsq-portal-widget-c51ad2ec-b3a1-11ef-b491-02eda0793197-a3e40fb0-44e2-41cf-9260-ee9f9bf0af48",
          widgetId: "c51ad2ec-b3a1-11ef-b491-02eda0793197",
          versionId: "a3e40fb0-44e2-41cf-9260-ee9f9bf0af48",
        }}
      />
      
      <StatsCounter/>

      <FeatureCards
        headingPlain="Why "
        headingPink="Choose Us?"
        tagline="Because we simplify your entire study abroad journey. From choosing the right university to securing your UK visa, everything is taken care of under one roof."
        columns={4}
        showButton={true}
        buttonText="Start Your Application With Us"
        buttonUrl="#form-direct"
        sectionId="WhyMetaApply"
        cards={[
          {
            icon: '/lp/study-in-europe/Enrol-to-top2-uni.svg',
            title: 'Enrol to Top \n2% Universities',
            description: 'Unlock opportunities to study at the world’s most prestigious and globally recognised institutions.',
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

        <PopularDestinations bg='#EAF6FF' hideButtons={true}/>

        <UniversityLogos/>


        <TestimonialsSlider
          headingPlain="Our "
          headingPink="Success Stories"
          sectionId="SuccessStories"
          bgColor='#EAF6FF'
          testimonials={[
            {
              id: 1,
              quote: 'MetaApply has truly transformed my study abroad journey. From the initial consultation to the final steps of my application, the team was there to guide and support me at every turn. Their detailed knowledge and personalised advice helped me navigate the complexities of international education with ease.',
              name: 'Rudra',
              designation: 'Student',
              photo: '/lp/study-abroad-generic-lp/Aarav_Patel-large.svg',
              cardBg: '#1E217A',
            },
            {
              id: 2,
              quote: 'Choosing MetaApply was the best decision I made for my study abroad plans. The team\'s professionalism and dedication were evident from the start. They provided comprehensive guidance on everything from selecting the right university to preparing for interviews and securing Studys.',
              name: 'Meenakshi',
              designation: 'Student',
              photo: '/lp/study-abroad-generic-lp/Simran_Kaur-large.svg',
              cardBg: '#FF3185',
            },
            {
              id: 3,
              quote: 'MetaApply made my dream of studying abroad a reality. From the moment I reached out to them, they provided exceptional support and guidance. The team was incredibly knowledgeable about different programs and institutions, helping me find the perfect match for my academic and career goals.',
              name: 'Lakshay',
              designation: 'Student',
              photo: '/lp/study-abroad-generic-lp/Rahul_Menon-large.svg',
              cardBg: '#1E217A',
            },
          ]}
        />

        <LpCtaBanner
          heading="Begin your Study Abroad Journey with Trusted Professionals Today!"
          buttonText="Connect Now"
          buttonUrl="#form-direct"
          // bgColor="#FF6F00"
          // buttonBgColor="#fff"
          // buttonTextColor="#FF6F00"
        />
    </>
  )
}