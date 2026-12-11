"use client"

import { Box, Typography } from "@mui/material";
import InfoCards from "./InfoCards";
import StudyDescription from "./StudyDescription";
import NumberCards from "../../NumberCards";
import EligibilityCriteria from "./EligibilityCriteria";
import CostOfStudy from "./CostOfStudy";
import AdmissionChecklist from "./AdmissionChecklist";

type Props = {
  data: any;
  countryName: string;
  admissionTab: string;
  setAdmissionTab: (tab: string) => void;
  hasEligibility: boolean;
  hasAdmission: boolean;
  hasCost: boolean;
};

export default function DestinationSections({
  data,
  countryName,
  admissionTab,
  setAdmissionTab,
  hasEligibility,
  hasAdmission,
  hasCost,
}: Props) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 7.5, minWidth: 0 }}>
      <Box id="life-in">
        <InfoCards data={data} />
      </Box>

      <Box
        sx={{
        background: "linear-gradient(274.23deg, #FFFDF8 3.81%, #FFFFFF 91.32%)",
          p: "32px 0px",
        }}
      >
        <Box id="why-study" mb={5} sx={{px: '10px'}}>
          <StudyDescription data={data} countryName={countryName} />
        </Box>

        <Box id="benefits">
          <Typography
            variant="heading09"
            component="h3"
            pb={1.5}
            sx={{px: '10px'}}
          >
            Why{" "}
            <Box component="span" sx={{ color: "primary.main" }}>
              Benefits
            </Box>
          </Typography>
          <NumberCards
            cards={data.benefits}
            disableSectionPadding
            gridTemplateColumns={{
              xs: "1fr",
              sm: "repeat(2, minmax(0, 1fr))",
              lg: "repeat(3, minmax(0, 1fr))",
            }}
            numberFontSize={40}
            gap="20px"
          />
        </Box>
      </Box>

      {hasEligibility && (
      <Box id="eligibility">
        <EligibilityCriteria data={data}/>
      </Box>
      )}

      {hasAdmission && (
      <Box id="admission-checklist">
        <AdmissionChecklist
          data={data}
          activeTab={admissionTab}
          setActiveTab={setAdmissionTab}
        />
      </Box>
      )}

      {hasCost && (
      <Box id="cost-of-study">
        <CostOfStudy data={data} countryName={countryName}/>
      </Box>
      )}

      <Typography variant="body05" component='p'mt={{xs:-6,md:-2}} sx={{fontStyle: 'italic'}}><Box component='span' sx={{fontWeight: '600'}}>Please Note:</Box> All information is sourced from web and the data may vary—kindly refer to official or government websites for the most accurate details.</Typography>
    </Box>
  );
}
