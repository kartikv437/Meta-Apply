import { Box, Container } from "@mui/material";
import Breadcrumb from "@/components/Breadcrumb";
import Image from "next/image";
type Props = {
  left: React.ReactNode;
  right?: React.ReactNode;
  reverse?: boolean;
  backgroundImage?: string;
  minHeight?: number;
  overlay?: boolean;
  disableSectionPadding?: boolean;
  rightMaxWidth?: number | string;
  alignSelf?: string;
  width?: string;
  pb?:any;
  pt?:any;
};

export default function BaseBanner({
  left,
  right,
  reverse = false,
  backgroundImage,
  minHeight = 200,
  overlay = false,
  disableSectionPadding = false,
  rightMaxWidth,
  alignSelf,
  width,
  pb,
  pt
}: Props) {
  return (
    <>
      <Box
        component="section"
        sx={{
          position: "relative",
          pt: { xs: 0, lg: disableSectionPadding ? 0 : 9.5 },
          pb: { xs: 0, lg: disableSectionPadding ? 0 : 9.5 },
          minHeight,
          display: "flex",
          px: { sm: 3, md: 0 },
          overflow: "hidden",
        }}
        
      >
        {backgroundImage && (
          <Image
            src={backgroundImage}
            alt="Base Banner Background"
            fill
            priority
            fetchPriority="high"
            quality={70}
            sizes="100vw"
            style={{
              objectFit: "cover",
              objectPosition: "center",
              zIndex: 0,
            }}
          />
        )}

        {/* Overlay */}
        {overlay && (
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              background: 'url(/study-abroad/Inner-pages/shadow.webp)',
              zIndex: 1,
              left: 0,
              top: 0,
              backgroundRepeat: 'no-repeat',
              backgroundSize: 'auto 100%'
            }}
          />
        )}

        <Container sx={{ position: "relative", zIndex: 2 }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: {
                xs: "column",
                lg: reverse ? "row-reverse" : "row",
              },
              alignItems: "center",
              justifyContent: "space-between",
              gap: { xs: 4, md: 6, lg: 8 },
              height: "100%",
              width: "100%",
              pt: pt? pt:{ xs: 4, md: 6, lg: 0 },
               pb: pb? pb:{ xs: 4, md: 6, lg: 0 },
            }}
            className="bannerSectionn"
          >
            <Box
              flex={width ? "none" : 1}
              sx={{
                width: {
                  xs: "100%",
                  lg: width || "auto",
                },
                textAlign: {
                  xs: "left",
                  lg: "left",
                },
              }}
              className="bannerSectionnLeft"
            >
              {left}
            </Box>

            {right && (
              <Box
                sx={{
                  alignSelf: {
                    xs: "center",
                    lg: alignSelf,
                  },
                  textAlign: "center",
                  maxWidth: {
                    xs: "100%",
                    lg: rightMaxWidth || "100%",
                  },
                  width: {
                    xs: "100%",
                    lg: rightMaxWidth || "auto",
                  },
                  display: "flex",
                  justifyContent: "center",
                }}
                className="bannerSectionnright"
              >
                {right}
              </Box>
            )}
          </Box>
        </Container>
      </Box>
      <Breadcrumb />
    </>
  );
}
