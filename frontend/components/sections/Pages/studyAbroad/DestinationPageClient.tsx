"use client";

import { useState } from "react";
import StudyAbroadContent from "./StudyAbroadContent";
import DestinationSections from "./DestinationSections";

type Props = {
  data: any;
  countryName: string;
  countrySlug?: string; // new prop
};

const hasContent = (value: string | null | undefined) =>
  !!(value?.split("\n").filter((s: string) => s.trim() !== "").length);

export default function DestinationPageClient({ data, countryName, countrySlug }: Props) {
  const [admissionTab, setAdmissionTab] = useState("documents");

  const hasEligibility  = hasContent(data?.eligibilityCriteria);
  const hasDocuments    = hasContent(data?.requiredDocuments);
  const hasVisa         = hasContent(data?.visaRequirements);
  const hasAdmission    = hasDocuments || hasVisa;
  const hasCost         = hasContent(data?.costOfStudyDescription);
  const hasScholarships = !!(data?.scholarshipCards?.length);
  const hasUniversities = !!(data?.topUniversities?.length) && !["study-in-poland", "study-in-guyana", "study-in-caribbean-islands"].includes(countrySlug ?? "");

  const sections = [
    { id: "life-in",       label: `Life in ${countryName}`,         show: true },
    { id: "why-study",     label: `Why Study in ${countryName}`,     show: true },
    { id: "benefits",      label: "Benefits",                        show: true },
    { id: "eligibility",   label: "Eligibility Criteria",            show: hasEligibility },
    { id: "documents",     label: "Required Documents",              show: hasDocuments },
    { id: "visa",          label: "Visa Requirements",               show: hasVisa },
    { id: "cost-of-study", label: `Cost of Study in ${countryName}`, show: hasCost },
    { id: "universities",  label: "Top Universities",                show: hasUniversities },
    { id: "scholarships",  label: "Scholarships",                    show: hasScholarships },
  ]
    .filter((s) => s.show)
    .map(({ id, label }) => ({ id, label }));

  return (
    <StudyAbroadContent setAdmissionTab={setAdmissionTab} sections={sections}>
      <DestinationSections
        data={data}
        countryName={countryName}
        admissionTab={admissionTab}
        setAdmissionTab={setAdmissionTab}
        hasEligibility={hasEligibility}
        hasAdmission={hasAdmission}
        hasCost={hasCost}
      />
    </StudyAbroadContent>
  );
}