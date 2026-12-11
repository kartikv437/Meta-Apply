import FeatureCardsSection from "@/components/sections/FeatureCardsSection";

const whyMetaApplyData = [
  {
    id: 1,
    title: "Expert Trainers",
    description:
      "Learn from mentors with 20+ years of experience preparing students for international exams.",
    icon: "/test-prep/Expert-trainers.svg",
  },
  {
    id: 2,
    title: "Personalised Learning Support",
    description:
      "Get 30+ hours of dedicated guidance throughout the preparation journey.",
    icon: "/test-prep/Personalised-learning-support.svg",
  },
  {
    id: 3,
    title: "Flexible Learning Options",
    description:
      "Online, offline, hybrid, and one-on-one teaching formats with weekend & weekday batches.",
    icon: "/test-prep/Flexible-learning-options.svg",
  },
  {
    id: 4,
    title: "Comprehensive Study Material",
    description:
      "Access official sample papers and structured resources to understand exam formats and strengthen preparation.",
    icon: "/test-prep/Comprehensive-study-materail.svg",
  },
  {
    id: 5,
    title: "Proven Preparation Strategies",
    description:
      "Benefit from proven exam techniques that help manage time, accuracy, and confidence during the exam.",
    icon: "/test-prep/Proven-prep-strategies.svg",
  },
  {
    id: 6,
    title: "Real Exam Simulation",
    description:
      "Access 100+ sample papers, mock tests, and practice drills for better preparation and improved performance.",
    icon: "/test-prep/Personalised-learning-support.svg",
  },
];

export default function WhyMetaApply() {
  return (
    <FeatureCardsSection
      title="Why"
      highlight="MetaApply TestPrep"
      items={whyMetaApplyData}
      background="none"
      sectionPadding={{
        xs: "60px",
        md: "80px",
      }}
    />
  );
}
