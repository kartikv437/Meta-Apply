"use client";

import {
  Box,
  Typography,
  Skeleton,
  Alert,
  Button,
} from "@mui/material";
import Image from "next/image";
import { useEffect, useState } from "react";
import { getServices } from "@/services/httpServices";
import CustomSlider from "@/components/common/CustomSlider";
import SectionHeader from "../common/SectionHeader";
import Section from "../common/Section";
import CheckIcon from "@mui/icons-material/Check";
import { useFormPopup } from "@/context/FormPopupContext";
import { countryGuideFields } from "@/config/forms/countryGuide.form";

/* ================= TYPES ================= */

type Destination = {
  id: number;
  title: string;
  imageUrl: string;
  tag?: string;
  tagColor?: string;
  popularCourses?: string;
  studentCities?: string;
  countryGuideLink?: string;
  exploreMoreLink?: string;
  universityNumber?: string;
};

type Props = {
  bg?: string;
  tagline?: string;
  disablePadding?: boolean;
  hideButtons?: boolean;
};

/* ================= CONFIG ================= */

const BASE_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

if (!BASE_URL) {
  throw new Error("Missing API URL");
}


/* ================= HELPERS ================= */

const getImageUrl = (url?: string): string | null => {
  if (!url) return null;
  if (url.startsWith("http")) return url;
  return `${BASE_URL}${url.startsWith("/") ? url : `/${url}`}`;
};

const mapDestination = (item: any): Destination => ({
  id: item.id,
  title: item.title,
  imageUrl: getImageUrl(item?.image?.url) || "/default-destination.jpg",
  tag: item.tag,
  tagColor: item.tagColor,
  popularCourses: item.popularCourses,
  studentCities: item.studentCities,
  countryGuideLink: item.countryGuideLink
    ? `${BASE_URL}${item.countryGuideLink}`
    : "",
  exploreMoreLink: item.exploreMoreLink,
  universityNumber: item.universityNumber,
});

/* ================= COMPONENT ================= */

export default function PopularDestinations({
  bg,
  tagline,
  disablePadding,
  hideButtons = false,
}: Props) {
  const [data, setData] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const backgroundValue = bg?.startsWith("/")
    ? `url(${bg}) center/cover no-repeat`
    : bg;

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const res = await getServices(
          "/popular-destinations?" +
          "fields[0]=title" +
          "&fields[1]=tag" +
          "&fields[2]=tagColor" +
          "&fields[3]=popularCourses" +
          "&fields[4]=studentCities" +
          "&fields[5]=countryGuideLink" +
          "&fields[6]=exploreMoreLink" +
          "&fields[7]=universityNumber" +
          "&populate[image][fields][0]=url" +
          "&sort[0]=order:asc" +
          "&pagination[page]=1" +
          `&pagination[pageSize]=${100}`
        );

        if (!res.isSuccess) {
          throw new Error(
            typeof res.message === "string"
              ? res.message
              : res.message?.message || "Failed to fetch"
          );
        }

        setData((res.data?.data || []).map(mapDestination));
      } catch (err: any) {
        setError(err?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const { openForm } = useFormPopup();

  return (
    <Section
      spacing="lg"
      sx={{
        background: backgroundValue,
        ...(disablePadding && { py: 0 }),
        px: { xs: 0, sm: 0, md: 0 },
      }}
    >
      <SectionHeader
        title="Popular"
        highlight="Destinations"
        tagline={tagline}
      />

      <Box>
        {error && <Alert severity="error">{error}</Alert>}

        {loading && (
          <Box sx={{ display: "flex", gap: 2 }}>
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} variant="rounded" width="100%" height={300} />
            ))}
          </Box>
        )}

        {!loading && !error && (
          <CustomSlider
            data={data}
            autoplay={true}
            loop={true}
            spaceBetween={0}
            slidesPerView={3}
            renderItem={(item) => (
              <Box
                sx={{
                  borderRadius: 3,
                  overflow: "hidden",
                  boxShadow: `0px 8.19px 18.43px 0px #A1A1A11A, 0px 137.23px 55.3px 0px #A1A1A103`,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  backgroundColor: "common.white",
                }}
              >
                <Box sx={{ position: "relative" }}>
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    width={400}
                    height={220}
                    sizes="(max-width: 768px) 100vw, 400px"
                    style={{ width: "100%", height: "auto" }}
                  />

                  {item.tag && (
                    <Box
                      sx={{
                        position: "absolute",
                        top: 15,
                        left: 12,
                        px: { xs: 1.2, md: 1.9 },
                        py: { xs: 0.4, md: 0.7 },
                        borderRadius: 2,
                        color: "common.white",
                        background: item.tagColor || "#000",
                        border: `1px solid #fff`,
                      }}
                    >
                      <Typography
                        variant="heading15"
                        fontWeight={500}
                        sx={{ fontSize: { xs: 12, md: 14 } }}
                      >
                        {item.tag}
                      </Typography>
                    </Box>
                  )}
                </Box>

                <Box
                  sx={{
                    px: 2,
                    pt: 2,
                    pb: 3.8,
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <Box>
                    <Typography
                      mb={1}
                      variant="heading11"
                      component="h5"
                      color="navyBlue.500"
                      sx={{ fontSize: { xs: 20, md: 20, lg: 22, xl: 24 } }}
                    >
                      {item.title}
                    </Typography>

                    <Typography
                      mb={1}
                      variant="body03"
                      component="p"
                      color="text.secondary"
                    >
                      <Typography
                        variant="body02"
                        component="span"
                        fontWeight={600}
                        sx={{ fontSize: { xs: 20, md: 20, lg: 22, xl: 24 } }}
                      >
                        {item.universityNumber}+
                      </Typography>{" "}
                      Universities
                    </Typography>

                    <Box sx={{ display: "flex", gap: 1.2 }} mb={1.75}>
                      <CheckIcon sx={{ color: "navyBlue.500", fontSize: 20 }} />
                      <Typography
                        variant="body05"
                        mb={0}
                        color="text.secondary"
                        component="p"
                        sx={{ fontSize: { xs: 14, lg: 16 } }}
                      >
                        Popular Courses:{" "}
                        <span style={{ fontWeight: 600 }}>
                          {item.popularCourses}
                        </span>
                      </Typography>
                    </Box>

                    <Box sx={{ display: "flex", gap: 1.2 }}>
                      <CheckIcon sx={{ color: "navyBlue.500", fontSize: 20 }} />
                      <Typography
                        variant="body05"
                        mb={0}
                        color="text.secondary"
                        component="p"
                        sx={{ fontSize: { xs: 14, lg: 16 } }}
                      >
                        Student Friendly Cities -{" "}
                        <span style={{ fontWeight: 600 }}>
                          {item.studentCities}
                        </span>
                      </Typography>
                    </Box>
                  </Box>

                  {!hideButtons && (
                    <Box
                      sx={{
                        display: "flex",
                        gap: { xs: 1.5, xl: 2 },
                        justifyContent: "center",
                        flexDirection: { xs: "row", md: "column", lg: "row" },
                      }}
                      mt={5}
                    >
                      {item.countryGuideLink && (
                        <Button
                          variant="contained"
                          size="medium"
                          onClick={() => {
                            const countrySlug = item.title
                              .replace(/^study in\s+/i, "")
                              .toLowerCase()
                              .replace(/\s+/g, "-");

                            openForm({
                              ...countryGuideFields,
                              formId: `country-guide-${item.id}`,
                              pdfUrl: item.countryGuideLink,
                              extraPayload: {
                                mx_Program_Products: "Study Abroad",
                                mx_Marketing_Pages: "study-abroad-destination",
                                mx_Marketing_Sub_Pages: `study-in-${countrySlug}-brochure`,
                              },
                            });
                          }}
                          sx={{
                            fontWeight: 500,
                            padding: {
                              xs: "12px 12px",
                              lg: "16px 20px",
                              xl: "16px 30px",
                            },
                          }}
                        >
                          <Image
                            src="/Home/download_arrow.svg"
                            height={16}
                            width={16}
                            alt="Download"
                            style={{ marginRight: "6px" }}
                          />
                          Country Guide
                        </Button>
                      )}

                      <Button
                        variant="outlined"
                        size="medium"
                        component="a"
                        href={item.exploreMoreLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{
                          fontWeight: 500,
                          width: !item.countryGuideLink ? "100%" : "auto",
                          padding: {
                            xs: "12px 12px",
                            lg: "16px 20px",
                            xl: "16px 30px",
                          },
                        }}
                      >
                        Explore More
                      </Button>
                    </Box>
                  )}
                </Box>
              </Box>
            )}
          />
        )}
      </Box>
    </Section>
  );
}