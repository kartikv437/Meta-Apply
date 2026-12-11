import type { Schema, Struct } from '@strapi/strapi';

export interface CitySeoPageServiceCard extends Struct.ComponentSchema {
  collectionName: 'components_city_seo_page_service_cards';
  info: {
    displayName: 'service-card';
  };
  attributes: {
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface CommonAdvantagesSection extends Struct.ComponentSchema {
  collectionName: 'components_common_advantages_sections';
  info: {
    displayName: 'advantagesSection';
  };
  attributes: {
    buttonText: Schema.Attribute.String;
    buttonUrl: Schema.Attribute.String;
    highlight: Schema.Attribute.String;
    list: Schema.Attribute.RichText;
    title: Schema.Attribute.String;
  };
}

export interface CommonCoursePlanFeature extends Struct.ComponentSchema {
  collectionName: 'components_common_course_plan_features';
  info: {
    displayName: 'course-plan-feature';
  };
  attributes: {
    text: Schema.Attribute.Text;
  };
}

export interface CommonCourses extends Struct.ComponentSchema {
  collectionName: 'components_common_courses';
  info: {
    displayName: 'courses';
  };
  attributes: {
    title: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface CommonFaculty extends Struct.ComponentSchema {
  collectionName: 'components_common_faculties';
  info: {
    displayName: 'faculty';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface CommonHighlightItem extends Struct.ComponentSchema {
  collectionName: 'components_common_highlight_items';
  info: {
    displayName: 'highlight-item';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    order: Schema.Attribute.Integer;
    text: Schema.Attribute.String;
  };
}

export interface CommonJourney extends Struct.ComponentSchema {
  collectionName: 'components_common_journeys';
  info: {
    displayName: 'journey';
  };
  attributes: {
    title: Schema.Attribute.String;
  };
}

export interface CommonPricingPlan extends Struct.ComponentSchema {
  collectionName: 'components_common_pricing_plans';
  info: {
    displayName: 'pricing-plan';
  };
  attributes: {
    buttonURL: Schema.Attribute.Text;
    cardColor: Schema.Attribute.String;
    discountText: Schema.Attribute.String;
    Features: Schema.Attribute.Component<'common.course-plan-feature', true>;
    oldPrice: Schema.Attribute.String;
    price: Schema.Attribute.String;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface CommonScholarshipCard extends Struct.ComponentSchema {
  collectionName: 'components_common_scholarship_cards';
  info: {
    displayName: 'Scholarship Card';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface CommonTestprepSlide extends Struct.ComponentSchema {
  collectionName: 'components_common_testprep_slides';
  info: {
    displayName: 'testprep-slide';
  };
  attributes: {
    buttonUrl: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    pointers: Schema.Attribute.RichText;
    title: Schema.Attribute.String;
  };
}

export interface ExperienceCentreGallerySection extends Struct.ComponentSchema {
  collectionName: 'components_experience_centre_gallery_sections';
  info: {
    displayName: 'gallery-section';
  };
  attributes: {
    image1: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    image2: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    image3: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    image4: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    image5: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    image6: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface ExperienceCentreHeadMessage extends Struct.ComponentSchema {
  collectionName: 'components_experience_centre_head_messages';
  info: {
    displayName: 'head-message';
  };
  attributes: {
    centreHeadDesignation: Schema.Attribute.Text;
    centreHeadImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    centreHeadName: Schema.Attribute.String;
    description: Schema.Attribute.RichText;
    show_section: Schema.Attribute.Boolean;
  };
}

export interface FaqFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_faq_faq_items';
  info: {
    displayName: 'FAQ Item';
  };
  attributes: {
    answer: Schema.Attribute.Text;
    faq_id: Schema.Attribute.String;
    question: Schema.Attribute.String;
  };
}

export interface FooterDestinationsDestinations extends Struct.ComponentSchema {
  collectionName: 'components_footer_destinations_destinations';
  info: {
    displayName: 'Destinations';
  };
  attributes: {
    items: Schema.Attribute.Component<'footer.destination-item', true>;
    title: Schema.Attribute.String;
  };
}

export interface FooterDestinationItem extends Struct.ComponentSchema {
  collectionName: 'components_footer_destination_items';
  info: {
    displayName: 'destination-item';
  };
  attributes: {
    name: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface FooterFooterLink extends Struct.ComponentSchema {
  collectionName: 'components_footer_footer_links';
  info: {
    displayName: 'footer-link';
  };
  attributes: {
    name: Schema.Attribute.String;
    target: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface FooterFooterSection extends Struct.ComponentSchema {
  collectionName: 'components_footer_footer_sections';
  info: {
    displayName: 'footer-section';
  };
  attributes: {
    key: Schema.Attribute.String;
    links: Schema.Attribute.Component<'footer.footer-link', true>;
    title: Schema.Attribute.String;
  };
}

export interface MenuItem extends Struct.ComponentSchema {
  collectionName: 'components_menu_items';
  info: {
    displayName: 'Item';
  };
  attributes: {
    label: Schema.Attribute.String;
    order: Schema.Attribute.Integer;
    tag: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface MenuSection extends Struct.ComponentSchema {
  collectionName: 'components_menu_sections';
  info: {
    displayName: 'Section';
  };
  attributes: {
    items: Schema.Attribute.Component<'menu.item', true>;
    title: Schema.Attribute.String;
  };
}

export interface PodcastBannerPodcast extends Struct.ComponentSchema {
  collectionName: 'components_podcast_banner_podcasts';
  info: {
    displayName: 'Banner Podcast';
  };
  attributes: {
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    url: Schema.Attribute.String;
  };
}

export interface PodcastLatestPodcast extends Struct.ComponentSchema {
  collectionName: 'components_podcast_latest_podcasts';
  info: {
    displayName: 'Latest Podcast';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    title: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface PodcastPodcastCard extends Struct.ComponentSchema {
  collectionName: 'components_podcast_podcast_cards';
  info: {
    displayName: 'Podcast Card';
  };
  attributes: {
    description: Schema.Attribute.RichText;
    podcastDate: Schema.Attribute.Date;
    tags: Schema.Attribute.Component<'shared.podcast-tag', true>;
    title: Schema.Attribute.String;
    url: Schema.Attribute.Text;
  };
}

export interface PodcastYoutubeHighlight extends Struct.ComponentSchema {
  collectionName: 'components_podcast_youtube_highlights';
  info: {
    displayName: 'Youtube Highlight';
  };
  attributes: {
    url: Schema.Attribute.String;
  };
}

export interface SharedBenefitItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_benefit_items';
  info: {
    displayName: 'benefit-item';
  };
  attributes: {
    cardDescription: Schema.Attribute.Text;
    cardTitle: Schema.Attribute.String;
    number: Schema.Attribute.String;
  };
}

export interface SharedFeature extends Struct.ComponentSchema {
  collectionName: 'components_shared_features';
  info: {
    displayName: 'Feature';
  };
  attributes: {
    title: Schema.Attribute.String;
  };
}

export interface SharedHeroBanner extends Struct.ComponentSchema {
  collectionName: 'components_shared_hero_banners';
  info: {
    displayName: 'hero-banner';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    ctaTarget: Schema.Attribute.Enumeration<['_blank', '_self']>;
    ctaText: Schema.Attribute.String;
    ctaUrl: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    highlight: Schema.Attribute.String;
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    overlay: Schema.Attribute.Boolean;
    rightImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    showLogo: Schema.Attribute.Boolean;
    textColor: Schema.Attribute.Enumeration<['light', 'dark']>;
    title: Schema.Attribute.String;
  };
}

export interface SharedPodcastTag extends Struct.ComponentSchema {
  collectionName: 'components_shared_podcast_tags';
  info: {
    displayName: 'PodcastTag';
  };
  attributes: {
    name: Schema.Attribute.String;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    displayName: 'seo';
  };
  attributes: {
    canonicalURL: Schema.Attribute.String;
    focusKeyphrase: Schema.Attribute.String;
    metaDescription: Schema.Attribute.Text;
    metaTitle: Schema.Attribute.String;
    ogDescription: Schema.Attribute.Text;
    ogImage: Schema.Attribute.Media<'images'>;
    ogSiteName: Schema.Attribute.String;
    ogTitle: Schema.Attribute.String;
    ogType: Schema.Attribute.String;
    ogURL: Schema.Attribute.String;
    robotsFollow: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    robotsIndex: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    schema: Schema.Attribute.JSON;
    twitterCard: Schema.Attribute.String;
    twitterSite: Schema.Attribute.String;
  };
}

export interface SharedTestPrepHero extends Struct.ComponentSchema {
  collectionName: 'components_shared_test_prep_heroes';
  info: {
    displayName: 'TestPrep-hero';
  };
  attributes: {
    brochureUrl: Schema.Attribute.String;
    enrolURL: Schema.Attribute.String;
    offer: Schema.Attribute.Boolean;
    offerText: Schema.Attribute.String;
    offerTime: Schema.Attribute.String;
    pointers: Schema.Attribute.RichText;
    rightImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    tagline: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedTestimonial extends Struct.ComponentSchema {
  collectionName: 'components_shared_testimonials';
  info: {
    displayName: 'Testimonial';
  };
  attributes: {
    avatar: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    designation: Schema.Attribute.String;
    name: Schema.Attribute.String;
    rating: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 5;
          min: 1;
        },
        number
      >;
    text: Schema.Attribute.Blocks;
  };
}

export interface SharedUniversitySlide extends Struct.ComponentSchema {
  collectionName: 'components_shared_university_slides';
  info: {
    displayName: 'University Slide';
  };
  attributes: {
    applyNowUrl: Schema.Attribute.String;
    backgroundColor: Schema.Attribute.String;
    backgroundImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    backgroundType: Schema.Attribute.Enumeration<['color', 'image']>;
    badgeClass: Schema.Attribute.String;
    badgeTitle: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    leftImage: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    openInNewTab: Schema.Attribute.Boolean;
    order: Schema.Attribute.String;
    textColor: Schema.Attribute.String;
    title: Schema.Attribute.Text;
  };
}

export interface SuccessStoryTestimonialStory extends Struct.ComponentSchema {
  collectionName: 'components_success_story_testimonial_stories';
  info: {
    displayName: 'testimonialStory';
  };
  attributes: {
    backgroundColor: Schema.Attribute.String;
  };
}

export interface SuccessStoryVideoStory extends Struct.ComponentSchema {
  collectionName: 'components_success_story_video_stories';
  info: {
    displayName: 'videoStory';
  };
  attributes: {
    thumbnail: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    videoUrl: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface UniversityLogoItemTopUniversities
  extends Struct.ComponentSchema {
  collectionName: 'components_university_logo_item_top_universities';
  info: {
    displayName: 'topUniversities';
  };
  attributes: {
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    name: Schema.Attribute.String;
    priority: Schema.Attribute.Integer;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'city-seo-page.service-card': CitySeoPageServiceCard;
      'common.advantages-section': CommonAdvantagesSection;
      'common.course-plan-feature': CommonCoursePlanFeature;
      'common.courses': CommonCourses;
      'common.faculty': CommonFaculty;
      'common.highlight-item': CommonHighlightItem;
      'common.journey': CommonJourney;
      'common.pricing-plan': CommonPricingPlan;
      'common.scholarship-card': CommonScholarshipCard;
      'common.testprep-slide': CommonTestprepSlide;
      'experience-centre.gallery-section': ExperienceCentreGallerySection;
      'experience-centre.head-message': ExperienceCentreHeadMessage;
      'faq.faq-item': FaqFaqItem;
      'footer-destinations.destinations': FooterDestinationsDestinations;
      'footer.destination-item': FooterDestinationItem;
      'footer.footer-link': FooterFooterLink;
      'footer.footer-section': FooterFooterSection;
      'menu.item': MenuItem;
      'menu.section': MenuSection;
      'podcast.banner-podcast': PodcastBannerPodcast;
      'podcast.latest-podcast': PodcastLatestPodcast;
      'podcast.podcast-card': PodcastPodcastCard;
      'podcast.youtube-highlight': PodcastYoutubeHighlight;
      'shared.benefit-item': SharedBenefitItem;
      'shared.feature': SharedFeature;
      'shared.hero-banner': SharedHeroBanner;
      'shared.podcast-tag': SharedPodcastTag;
      'shared.seo': SharedSeo;
      'shared.test-prep-hero': SharedTestPrepHero;
      'shared.testimonial': SharedTestimonial;
      'shared.university-slide': SharedUniversitySlide;
      'success-story.testimonial-story': SuccessStoryTestimonialStory;
      'success-story.video-story': SuccessStoryVideoStory;
      'university-logo-item.top-universities': UniversityLogoItemTopUniversities;
    }
  }
}
