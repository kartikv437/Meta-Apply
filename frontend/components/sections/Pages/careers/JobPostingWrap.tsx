import Section from "@/components/common/Section";
import IntroSection from "./Introsection";
import JobsWidget from "./JobsWidget";
import CtasectionCareers from "./CtasectionCareers";

export default function JobPostingWrap() {
  return (
    <Section spacing="md" component='div' sx={{
        background: 'linear-gradient(180deg, #E5E6FF, transparent)',
        borderRadius: '20px',
        mt: '24px'
    }}>
        <IntroSection/>
        <JobsWidget/>
        <CtasectionCareers/>
    </Section>
  );
}