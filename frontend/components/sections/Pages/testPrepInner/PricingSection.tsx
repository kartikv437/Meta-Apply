"use client";

import { useState } from "react";
import { Box, Typography, Button, Container } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import Collapse from "@mui/material/Collapse";
import CheckIcon from "@mui/icons-material/Check";

import { PricingPlan } from "@/types/testPrep";
import Section from "@/components/common/Section";
import SectionHeader from "@/components/common/SectionHeader";

type Props = {
  plans: PricingPlan[];
};

function PricingCard({ plan, index }: { plan: PricingPlan; index: number }) {
  const [expanded, setExpanded] = useState(false);

  const cardStyles = [
    {
      backgroundImage: "/test-prep/Innerpages/Essential.svg",
      titleColor: "#27A5A5",
    },
    {
      backgroundImage: "/test-prep/Innerpages/Premium.svg",
      titleColor: "#3068BC",
    },
    {
      backgroundImage: "/test-prep/Innerpages/Comprehensive.svg",
      titleColor: "#E99D1F",
    },
  ];

  const style = cardStyles[index] || cardStyles[0];

  return (
    <Box
      sx={{
        backgroundColor: "common.white",
        borderRadius: "20px",
        overflow: "hidden",
        boxShadow: "0px 13.72px 54.89px 0px #D5D5D540",
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          backgroundImage: `url(${style.backgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          px: 4.5,
          py: 1.5,
          minHeight: "100px",
          display: "flex",
          alignItems: "center",
        }}
      >
        <Typography
          component="h3"
          variant="heading09"
          sx={{
            color: style.titleColor,
            letterSpacing: "-2%",
          }}
        >
          {plan.title}
        </Typography>
      </Box>

      {/* Content */}
      <Box
        sx={{
          px: 4.5,
          py: 3,
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Subtitle */}
        <Typography
          variant="body05"
          component="p"
          mb={4}
          sx={{
            color: "text.secondary",
            lineHeight: "120%",
          }}
        >
          {plan.subtitle}
        </Typography>

        {/* Price */}
        <Box sx={{ display: "flex", alignItems: "end" }}>
          <Typography
            variant="heading07"
            component="h4"
            sx={{
              lineHeight: "120%",
              fontWeight: 700,
            }}
          >
            {plan.price}
          </Typography>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Typography
              variant="heading14"
              component="p"
              fontWeight={400}
              sx={{
                color: "gray.700",
                pb: "2px",
                pl: "2px",
              }}
            >
              +GST{" "}
              <Box
                component="span"
                sx={{ textDecoration: "line-through", pl: "4px" }}
              >
                {plan.oldPrice}
              </Box>
            </Typography>

            <Typography
              variant="heading14"
              component="p"
              sx={{
                color: "#FF1B0E",
                fontWeight: 64,
              }}
            >
              {plan.discountText}
            </Typography>
          </Box>
        </Box>

        <Box
          my={2.5}
          sx={{
            border: "1px solid",
            borderImageSource:
              "linear-gradient(90deg, rgba(245,245,245,0.7) 0%, #FF80B4 45.36%, rgba(245,245,245,0.7) 100%)",
            borderImageSlice: 1,
          }}
        ></Box>

        {/* Curriculum */}
        <Typography
          variant="body03"
          component="p"
          sx={{
            mb: 1.5,
            fontWeight: 600,
          }}
        >
          Curriculum
        </Typography>

        <Box sx={{ flex: 1 }}>
          {plan.Features.slice(0, 5).map((feature) => (
            <Box
              key={feature.id}
              sx={{
                display: "flex",
                alignItems: "flex-start",
                gap: 1,
                mb: 1.2,
              }}
            >
              <CheckIcon
                sx={{
                  color: "#02823E",
                  fontSize: 18,
                  mt: "2px",
                }}
              />

              <Typography
                variant="body05"
                component="p"
                sx={{
                  color: "text.secondary",
                  lineHeight: "120%",
                }}
              >
                {feature.text}
              </Typography>
            </Box>
          ))}

          <Collapse in={expanded} timeout={400}>
            {plan.Features.slice(5).map((feature) => (
              <Box
                key={feature.id}
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 1,
                  mb: 1.2,
                }}
              >
                <CheckIcon
                  sx={{
                    color: "#02823E",
                    fontSize: 18,
                    mt: "2px",
                  }}
                />

                <Typography
                  variant="body05"
                  component="p"
                  sx={{
                    color: "text.secondary",
                    lineHeight: "120%",
                  }}
                >
                  {feature.text}
                </Typography>
              </Box>
            ))}
          </Collapse>
        </Box>

        {/* More Details */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "end",
            mt: 2,
            gap: 3,
          }}
        >
          {plan.Features.length > 5 && (
            <Box
              onClick={() => setExpanded(!expanded)}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.5,
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              <Typography>
                {expanded ? "−" : "+"}{" "}
              </Typography>

              <Typography
                variant="heading15"
                component='p'
                sx={{
                    fontSize: '12px',
                  textDecoration: "underline",
                  textUnderlineOffset: "4px",
                  whiteSpace: "nowrap",
                }}
              >
                {expanded ? "Less Details" : "More Details"}
              </Typography>
            </Box>
          )}

          <Button
            variant="contained"
            size="medium"
            href={plan.buttonURL}
            sx={{
              minWidth: "160px",
            }}
          >
            Buy Now
          </Button>
        </Box>

        {/* </Button> */}
      </Box>
    </Box>
  );
}

export default function PricingSection({ plans }: Props) {
  return (
    <Section spacing="lg">
        <SectionHeader title="Choose Your" highlight="Preference"/>

        <Box
          sx={{
            display: "grid",
            gap: 3,
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(3, 1fr)",
            },
          }}
        >
          {plans.map((plan, index) => (
            <PricingCard key={plan.id} plan={plan} index={index} />
          ))}
        </Box>
    </Section>
  );
}
