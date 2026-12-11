"use client";

import { Box, Button, Container, Typography } from "@mui/material";
import SectionHeader from "../common/SectionHeader";
import CustomSlider from "../common/CustomSlider";
import Image from "next/image";

type Props = {
  disablePadding?: boolean;
};

const processSteps = [
  { number: "1", title: "Counselling\nSession" },
  { number: "2", title: "Course & Destination\nSelection" },
  { number: "3", title: "College\nShortlisting" },
  { number: "4", title: "Test Preparation\nMentorship" },
  { number: "5", title: "Offers &\nScholarships" },
  { number: "6", title: "VISA\nAssistance" },
  { number: "7", title: "Pre-departure\nOrientation" },
];

export default function MetaapplyProcess({
  disablePadding = false,
}: Props) {
  const destinationInset = { px: { xs: 2, sm: 3, md: 0 } }

  return (
    <Box
      component="section"
      sx={{ pt: disablePadding ? "0" : { xs: 8, md: 11.25 } }}
    >
      <Container>
        <Box sx={destinationInset}>
          <SectionHeader
            title="Process of"
            highlight="MetaApply"
            tagline="Your international future, simplified into 7 easy steps"
          />
        </Box>
      </Container>


      <Box
        sx={{
          display: { xs: "block", lg: "none" },
          mt: 4,
        }}
      >
        <Container>
          <CustomSlider
            data={processSteps}
            slidesPerView={1.8}
            spaceBetween={0}
            disablePadding
            showPagination={true}
            showArrows={false}
            breakpoints={{
              0: {
                slidesPerView: 1.8,
              },
              400: {
                slidesPerView: 2,
              },
              600: {
                slidesPerView: 3.5,
              },
              900: {
                slidesPerView: 4.5,
              },
            }}
            renderItem={(item: any) => (
              <Box
                textAlign="center"
                position="relative"
                sx={{
                  overflow: "visible",
                  display: "flex",
                  flexDirection: "column",
                  pt: Number(item.number) % 2 === 0 ? "64px" : "0",
                }}
              >
                <Box
                  sx={{
                    mb: Number(item.number) % 2 !== 0 ? 3 : 0,
                    mt: Number(item.number) % 2 === 0 ? 3 : 0,
                    order: Number(item.number) % 2 === 0 ? 1 : -1,
                  }}
                >
                  <Box display="flex" alignItems="flex-start" sx={{ pl: "16px" }}>
                    <Typography
                      component="h3"
                      variant="heading07"
                      fontWeight={700}
                      sx={{
                        color: "primary.main",
                        mr: 0.5,
                        lineHeight: "40px !important",
                      }}
                    >
                      {item.number}
                    </Typography>

                    <Typography
                      component="p"
                      variant="body05"
                      fontWeight={700}
                      sx={{
                        color: "#2e318c",
                        textAlign: "left",
                        lineHeight: "19px",
                        mt: 0.2,
                        whiteSpace: "pre-line",
                      }}
                    >
                      {item.title}
                    </Typography>
                  </Box>
                </Box>

                {/* Ribbon */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    pl: "16px",
                    width: "max-content",
                  }}
                >
                  {Array.from({
                    length:
                      item.number === processSteps.length.toString()
                        ? 1
                        : 4,
                  }).map((_, i) => (
                    <Box
                      key={i}
                      sx={{
                        height: "97px",
                        width: "58px",
                        position: "relative",
                        ml: i !== 0 ? "-10px" : 0,
                      }}
                    >
                      <Image
                        src={
                          i === 0
                            ? "/study-abroad/dark-pink-vector.png"
                            : "/study-abroad/light-pink-vector.png"
                        }
                        alt="chevron"
                        fill
                        style={{
                          objectFit: "contain",
                        }}
                      />
                    </Box>
                  ))}
                </Box>
              </Box>
            )}
          />
        </Container>
      </Box>

      <Box
        sx={{
          minHeight: { xs: 500, lg: 776 },
          background: "url(/study-abroad/Process.webp)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          position: "relative",
          pb: 3,
          display: { xs: "none", lg: "flex" },
          alignItems: "end",
          "&::before": {
            content: '""',
            position: "absolute",
            background:
              "linear-gradient(176.99deg, rgba(242, 246, 250, 0) 2.46%, rgba(242, 246, 250, 0) 26.56%, rgba(242, 246, 250, 0.5) 44.04%, #FFFFFF 65.9%)",
            width: "100%",
            height: "83%",
            bottom: 0,
            left: 0,
          },
        }}
      >
        <Container disableGutters>
          <CustomSlider
            data={processSteps}
            slidesPerView={7}
            spaceBetween={0}
            disablePadding
            breakpoints={{
              0: { slidesPerView: 1 },
              600: { slidesPerView: 2 },
              900: { slidesPerView: 3 },
              1200: { slidesPerView: 7 },
            }}
            renderItem={(item: any) => (
              <Box
                key={item.id}
                textAlign="center"
                position="relative"
                sx={{
                  overflow: "visible",
                  display: "flex",
                  flexDirection: "column",
                  pt: Number(item.number) % 2 === 0 ? "64px" : "0",
                }}
              >
                {/* text */}
                <Box
                  sx={{
                    mb: Number(item.number) % 2 !== 0 ? 3 : 0,
                    mt: Number(item.number) % 2 === 0 ? 3 : 0,
                    order: Number(item.number) % 2 === 0 ? 1 : -1,
                  }}
                >
                  <Box display="flex" alignItems="flex-start">
                    <Typography
                      component="h3"
                      variant="heading07"
                      fontWeight={700}
                      sx={{
                        color: "primary.main",
                        mr: 0.5,
                        lineHeight: "40px !important",
                      }}
                    >
                      {item.number}
                    </Typography>

                    <Typography
                      component="p"
                      variant="body05"
                      fontWeight={700}
                      sx={{
                        color: "#2e318c",
                        textAlign: "left",
                        lineHeight: "19px",
                        mt: 0.2,
                        whiteSpace: "pre-line",
                      }}
                    >
                      {item.title}
                    </Typography>
                  </Box>
                </Box>

                {/* ribbon */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    pl: "0",
                    width: "100%",
                    overflow: "visible",
                  }}
                >
                  {Array.from({
                    length:
                      item.number === processSteps.length.toString() ? 1 : 4,
                  }).map((_, i) => (
                    <Box
                      key={i}
                      sx={{
                        height: "97px",
                        width: "58px",
                        position: "relative",
                        ml: i !== 0 ? "-10px" : 0,
                      }}
                    >
                      <Image
                        key={i}
                        src={
                          i === 0
                            ? "/study-abroad/dark-pink-vector.png"
                            : "/study-abroad/light-pink-vector.png"
                        }
                        alt="chevron"
                        fill
                        style={{ objectFit: "contain" }}
                      />
                    </Box>
                  ))}
                </Box>
              </Box>
            )}
          />
        </Container>
      </Box>
      {/* <Container>
        <Box mt={3} sx={{ textAlign: "center" }}>
          <Button variant="contained" size="large">
            Book a FREE Demo Now
          </Button>
        </Box>
      </Container> */}
    </Box>
  );
}
