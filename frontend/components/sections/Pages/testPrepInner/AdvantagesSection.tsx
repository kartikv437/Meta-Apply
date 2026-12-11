"use client";

import { FormSchema } from "@/components/forms/DynamicLeadForm";
import { useFormPopup } from "@/context/FormPopupContext";
import { Box, Typography, Button, Grid } from "@mui/material";
import Section from "@/components/common/Section";
import Image from "next/image";

type Props = {
  show?: boolean;
  data?: {
    title?: string;
    highlight?: string;
    list?: string;
    buttonText?: string;
    buttonUrl?: string;
  };
  formSchema: FormSchema;
};

export default function AdvantagesSection({ show, data, formSchema }: Props) {
  if (!show || !data) return null;

  const points =
    data.list?.split("\n").map((item) => item.replace("-", "").trim()) || [];

    const { openForm } = useFormPopup();

  return (
    <Section spacing="lg">
      <Box
        sx={{
          borderRadius: "20px",
          border: "1px solid transparent",
          background: `
            linear-gradient(#FCFCFD, #FCFCFD) padding-box,
            radial-gradient(circle at 20% 10%, #ff94c0, #ffe0d1, #a0a0fd) border-box
          `,
          boxShadow:
            "0px 10.8141px 16.2212px -3.24424px rgba(192, 192, 192, 0.1), 0px 4.32566px 6.48849px -4.32566px rgba(196, 196, 196, 0.1)",

          display: "flex",

          flexDirection: {
            xs: "column",
            md: "column",
            lg: "row",
          },

          position: "relative",
          overflow: "hidden",
          zIndex: 0,
          "&::before": {
            content: "''",
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            background: "linear-gradient(180deg, #FFE5C6, #FCFCFD)",

            height: {
              xs: "22%",
              sm: "24%",
              md: "26%",
              lg: "32%",
            },

            zIndex: -1,
          },
        }}
      >
        {/* LEFT */}
        <Box
          sx={{
            pl: {
              xs: 2.5,
              sm: 3,
              md: 5,
              lg: 7.5,
            },

            pr: {
              xs: 2.5,
              sm: 3,
              md: 5,
              lg: 2,
            },

            py: {
              xs: 3,
              sm: 4,
              md: 5,
              lg: 6,
            },

            width: "100%",
            zIndex: 1,
          }}
        >
          {/* TITLE */}
          <Typography
            variant="heading10"
            component="h3"
            fontWeight={600}
            mb={{
              xs: 3,
              md: 4,
              lg: 5,
            }}
          >
            <Box component="span" sx={{ color: "primary.main" }}>
              {data.highlight}
            </Box>{" "}
            {data.title}
          </Typography>

          {/* LIST */}
          <Grid
            container
            rowSpacing={2}
            columnSpacing={{
              xs: 1,
              sm: 2,
              md: 3,
            }}
            mb={{
              xs: 4,
              md: 5,
              lg: 6,
            }}
            sx={{
              maxWidth: {
                xs: "100%",
                md: "100%",
                lg: "90%",
              },
            }}
          >
            {points.map((point, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 6 }} key={index}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 1.5,
                  }}
                >
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: "#059600",
                      mt: "8px",
                      flexShrink: 0,
                    }}
                  />

                  <Typography
                    variant="body05"
                    component="p"
                    sx={{
                      lineHeight: {
                        xs: "24px",
                        sm: "26px",
                      },
                    }}
                  >
                    {point}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>

          {/* BUTTON */}
          <Button
            href={data.buttonUrl || "#"}
            variant="contained"
            size="large"
            onClick={() => openForm(formSchema)}
            sx={{
              width: {
                xs: "100%",
                sm: "auto",
              },
            }}
          >
            {data.buttonText}
          </Button>
        </Box>

        {/* RIGHT IMAGE */}
        <Box
          sx={{
            position: "relative",

            width: {
              xs: "100%",
              md: "100%",
              lg: "429px",
            },

            height: {
              xs: 220,
              sm: 260,
              md: 320,
              lg: 298.97,
            },

            alignSelf: {
              xs: "center",
              md: "center",
              lg: "end",
            },

            flexShrink: 0,
          }}
        >
          <Image
            src="/test-prep/Innerpages/books.svg"
            alt="advantage"
            fill
            style={{
              objectFit: "contain",
              objectPosition: "center",
            }}
          />
        </Box>
      </Box>
    </Section>
  );
}