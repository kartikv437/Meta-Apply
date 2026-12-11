"use client";

import CustomSlider from "@/components/common/CustomSlider";
import Section from "@/components/common/Section";
import SectionHeader from "@/components/common/SectionHeader";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import { title } from "process";

const steps = [
  {
    title: "Profile\nAssessment",
    icon: "/premium-counselling/definition-search-book.svg",
    isLast: false,
  },
  {
    title: "University\nShortlisting",
    icon: "/premium-counselling/bank--institution-saving-bank-payment-finance.svg",
    isLast: false,
  },
  {
    title: "Documents\nAlignment",
    icon: "/premium-counselling/task-list--task-list-work.svg",
    isLast: false,
  },
  {
    title: "SOP, LOR, & \nResume Preparation",
    icon: "/premium-counselling/business-user-curriculum.svg",
    isLast: false,
  },
  {
    title: "Application\nSubmission Report",
    icon: "/premium-counselling/copy-paste--clipboard-copy-cut-paste.svg",
    isLast: false,
  },
  {
    title: "Offer Acceptance\nGuidance",
    icon: "/premium-counselling/check-square--check-form-validation-checkmark-success-add-addition-box-square-tick.svg",
    isLast: false,
  },
  {
    title: "Visa\nPreparation & \nMock Interview",
    icon: "/premium-counselling/group-meeting-call--group-meeting-call-work.svg",
    isLast: false,
  },

  {
    title: "Pre-Departure\nOrientation",
    icon: "/premium-counselling/airport-plane.svg",
    isLast: true,
  },
];

export default function CounsellingProcessSection() {
  
  return (
    <Section>

      {/* MAIN CARD */}
      <Box
        sx={{
          borderRadius: {xs: '20px',sm: "48px", lg: "60px"},
          position: "relative",
          background: "linear-gradient(251deg, #320B44, #8547A1)",
          p: {xs: "3.8em 2em 8em",md: "3em 2em 7em", lg: "3.8em 3em 7em", xl: "3.8em 6.5em 7em"},
          
        }}
      >
        {/* HEADING */}
        <Box
          sx={{
            textAlign: "center",
            position: "relative",
            // zIndex: 5,
          }}
        >

          <SectionHeader title="MetaApply Premium Counselling Process" color="#fff" mb="2px" />

          <Typography
            sx={{
              fontFamily: "var(--font-body)",
              lineHeight: {xs: "normal", md: "1.5"},
              fontSize: {xs: 16, md: 20},
              color: "#FFFFFF",
              mb: 6.5
            }}
          >
            Expertly crafting every step towards elite education.
          </Typography>
        </Box>

        {/* STEPS */}
        <Box
          sx={{
            position: "relative",
            // zIndex: 5,
          }}
        >
          {/* dashed line */}
          {/* <Box
            sx={{
              position: "absolute",
              top: "42px",
              left: "52px",
              right: "52px",
              borderTop: "1px dashed #ffffff82",
              // zIndex: -1,
              // display: { xs: "none", md: "block" },
            }}
          /> */}

          <CustomSlider
            data={steps}
            slidesPerView={8}
            spaceBetween={0}
            autoplay  
            showPagination={false}
            showArrows={false}
            disablePadding
            breakpoints={{
              0: {
                slidesPerView: 2,
                spaceBetween: 10,
              },
              600: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
              // 900: {
              //   slidesPerView: 5,
              //   spaceBetween: 20,
              // },
              900: {
                slidesPerView: 8,
                spaceBetween: 0,
              },
            }}
            
            renderItem={(step) => (
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  width: "100%",
                  position: "relative",
                  
                  ...(!step.isLast && {
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: {xs: '37px',md: '37px', lg: "42px"},
                      left: {xs: "80%",sm: "74%",md: "85%", lg: "81%"},
                      width: {xs: "49%",sm: "66%",md: "31%", lg: "38%"},
                      borderTop: "1px dashed #ffffff82",
                    },
                  }),

                }}
              >
                {/* Icon */}
                <Box
                  sx={{
                    width: {xs: 74, lg: 84},
                    height: {xs: 74, lg: 84},
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow:
                      "inset -26px -26px 18px -29px #c99cdd, inset 20px 20px 7px -23px #c99cdd3b",
                    position: "relative",

                    "&::before": {
                      content: '""',
                      position: "absolute",
                      inset: 0,
                      borderRadius: "50%",
                      background:
                        "linear-gradient(-45deg,#7c7c7c,#66666600 97%)",
                      opacity: 0.2,
                    },

                    "&::after": {
                      content: '""',
                      position: "absolute",
                      inset: 0,
                      borderRadius: "50%",
                      background:
                        "linear-gradient(-24deg,#66666600 0%,#722397 100%)",
                      opacity: 0.4,
                    },
                  }}
                >
                  <Box sx={{position: 'relative', zIndex: 1, height: {xs: 24, lg: 32}, width: {xs: 24, lg: 32}}}><img src={step.icon} alt={step.title}/></Box>
                </Box>

                <Typography
                  variant="heading14"
                  component='h6'
                  sx={{
                    mt: 2.5,
                    mb: 2,
                    color: "#fff",
                    textAlign: "center",
                    whiteSpace: "pre-line",
                    lineHeight: {xs: "20px",lg: "24px"},
                    fontSize: {xs: 14, md: 12, lg: 16},
                    fontWeight: 400,
                    // width: 130,
                  }}
                >
                  {step.title}
                </Typography>
              </Box>
            )}
          />
        </Box>

        {/* ONLY PURPLE GLASS PART BLUR */}
        {/* <Box
          sx={{
            bottom: "-35%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "860px",
            height: "420px",
            zIndex: 1,
            opacity: 0.95,
          }}
        >
          <Box
            sx={{
              position: "absolute",
              inset: 0,
            }}
          >
            <Image
              src="/premium-counselling/div.integ-graphic_orb-wrapper.svg"
              alt=""
              fill
              style={{
                objectFit: "contain",
              }}
            />
          </Box>
        </Box> */}

        <Box sx={{
          position: 'relative',
          width: 'max-content',
          margin: '0 auto',
          mt: {xs: -5, md: 0},

          "&::before" : {
            content: "''",
            position: 'absolute',
            background: 'url(https://metaapply-ci-prod.azurewebsites.net/wp-content/themes/metaapply/images/premiumCounselling/purple-disc.svg)',
            backgroundRepeat: 'no-repeat',
            height: {xs: 113,sm:168, md: 189},
            width: {xs: '110%',sm: 419, md: 600},
            left: {xs: '-4%',sm: '0', md: '-5%'},
            top: {xs:'61%', md: '54%'},
            transform: 'translateY(-33%)',
            backgroundSize: '100% auto',
            zIndex: 1,
            backdropFilter: 'blur(5px)',
          }
        }}>
          <img src="/premium-counselling/process-img.svg" alt="people" className="processPeople" style={{
            zIndex: 2,
            position: 'relative',
            margin: '0 auto -13em', 
            display: 'block',
          }}/>
          <img src="/premium-counselling/circle-graphic.svg" alt="people" className="processCircle" style={{
            position: 'absolute',
            width: '100%',
            left: '50%',
            bottom: '-44%',
            maxWidth: '92%',
            transform: 'translateX(-50%)',
            zIndex: 1
          }}/>
        </Box>
      </Box>

      {/* PEOPLE IMAGE */}
      {/* <Box
        sx={{
          position: "absolute",
          bottom: "-82px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "540px",
          height: "300px",
          zIndex: 6,
        }}
      >
        <Image
          src="/premium-counselling/process-img.svg"
          alt="counselling process"
          fill
          style={{
            objectFit: "contain",
          }}
        />
      </Box> */}
    </Section>
  );
}