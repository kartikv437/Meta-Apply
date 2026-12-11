"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import CustomSlider from "../common/CustomSlider";

// ── Types ──────────────────────────────────────────────────────

export interface SliderLocation {
  id: number;
  city: string;
  address: string;
}

export interface LocationCardSliderProps {
  locations: SliderLocation[];
  cardBg?: string;
  cityColor?: string;
  addressColor?: string;
  sectionBg?: string;
  slidesPerView?: number;
}

// ── Card ──────────────────────────────────────────────────────

function LocationCard({
  city,
  address,
  cardBg,
  cityColor,
  addressColor,
}: SliderLocation & {
  cardBg: string;
  cityColor: string;
  addressColor: string;
}) {
  return (
    <Box
      sx={{
        background: cardBg,       
        borderRadius: "12.54px", 
        p: "0.8em 10px",          
        height: "100%",           
        display: "flex",
        flexDirection: "column",
        gap: "6px",                
        textAlign: "center",      
      }}
    >
      <Typography
        component="h4"
        sx={{
          fontWeight: 600,                  
          fontSize: "22px",                 
          pb: "6px",                        
          mb: "6px",                        
          color: cityColor,                 
          borderBottom: "1px solid #031621",
          fontFamily: "var(--font-heading)",
        }}
      >
        {city}
      </Typography>
      <Typography
        variant="body07"
        component="p"
        sx={{
          fontSize: "13px",      
          color: addressColor,   
          lineHeight: "normal",  
        }}
      >
        {address}
      </Typography>
    </Box>
  );
}

// ── Main ──────────────────────────────────────────────────────

export default function LocationCardSlider({
  locations,
  cardBg = "#a6ebe0",
  cityColor = "#031621",
  addressColor = "#031621",
  sectionBg = "#fff",
  slidesPerView = 5,
}: LocationCardSliderProps) {
  return (
    <Box
      sx={{
        background: sectionBg,                          
        pb: { xs: "24px", sm: "28px", md: 11 },        
        px: { xs: 2, sm: 3, md: 0 },                   
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            position: "relative",
            pt: { xs: "16px", sm: "24px", md: "56px" }, 
          }}
        >
          <CustomSlider
            data={locations}
            slidesPerView={slidesPerView}  
            spaceBetween={14}              
            showArrows={true}              
            ArrowBottom="100%"             
            showPagination={true}         
            ArrowSpacing="32px"            
            disablePadding                 
            loop={false}                   
            breakpoints={{
              0:    { slidesPerView: 1.3, spaceBetween: 12 }, 
              480:  { slidesPerView: 2.3, spaceBetween: 12 }, 
              768:  { slidesPerView: 3,   spaceBetween: 14 }, 
              1024: { slidesPerView: slidesPerView, spaceBetween: 14 }, 
            }}
            renderItem={(loc) => (
              <LocationCard
                {...loc}
                cardBg={cardBg}
                cityColor={cityColor}
                addressColor={addressColor}
              />
            )}
          />
        </Box>
      </Container>
    </Box>
  );
}