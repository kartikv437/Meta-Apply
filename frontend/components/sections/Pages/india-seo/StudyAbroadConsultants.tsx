import Link from "next/link";
import SectionHeader from "@/components/common/SectionHeader";
import { Box, Typography } from "@mui/material";
import Section from "@/components/common/Section";
import { getServices } from "@/services/httpServices";

interface CityLink {
    city: string;
    citySlug: string;
}

async function fetchAllCityLinks(): Promise<CityLink[]> {
    const query =
        `fields[0]=city` +
        `&fields[1]=citySlug` +
        `&pagination[pageSize]=100`;

    const res = await getServices(`/seo-pages?${query}`);

    if (!res?.isSuccess) return [];

    const entries = res.data?.data ?? [];

    return entries
        .map((entry: any) => {
            const attrs = entry.attributes ?? entry;
            return {
                city: attrs.city,
                citySlug: attrs.citySlug,
            };
        })
        .filter((c: CityLink) => c.city && c.citySlug);
}

const MAX_COLS = 5;

export default async function StudyAbroadConsultants() {
    const cities = await fetchAllCityLinks();

    if (cities.length === 0) return null;

    // 1 city -> 1 column (100%), 2 -> 2 cols (50% each), ... capped at 5 (20% each).
    // 6+ cities wrap to a new row using the same column template, so the next
    // row starts aligned under the first, rather than centering leftover cells.
    const cols = Math.min(cities.length, MAX_COLS);

    return (
        <Section spacing="none">
            <SectionHeader
                title="Across India"
                highlight="Study Abroad Consultants"
                highlightPosition="start"
            />


            <Typography
                variant="body03"
                component="p"
                sx={{
                    color: "text.secondary",
                    mb: 2,
                    fontSize: { xs: 14, sm: 16, md: 18, lg: 20 },
                }}
            >
                Students across India can access personalised study abroad
                counselling through MetaApply&apos;s dedicated city-level
                services. Whether you are looking for study abroad consultants
                in Noida, Delhi, Bengaluru, Hyderabad, Jaipur, Kolkata or Pune,
                explore the relevant local page to learn more about the study
                abroad support available in your city.
            </Typography>

            <Box
                component="nav"
                aria-label="Study abroad consultants by city"
                sx={{ width: "100%", overflowX: "auto" }}
            >
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: `repeat(${cols}, 1fr)`,
                        },
                        minWidth: {
                            xs: cols >= 3 ? "700px" : "auto",
                            md: "900px",
                            lg: "100%",
                        },
                        border: "1px solid",
                        borderColor: "rgb(187 187 187 / 50%)",
                        borderRadius: 1,
                        overflow: "hidden",
                        background: '#FCF8FF'
                    }}
                >
                    {cities.map((city, i) => {
                        const isLastInRowDesktop = (i + 1) % cols === 0;
                        const totalRows = Math.ceil(cities.length / cols);
                        const currentRow = Math.floor(i / cols);
                        const isLastRowDesktop =
                            currentRow === totalRows - 1;
                        const isLastMobile = i === cities.length - 1;

                        return (
                            <Link
                                key={city.citySlug}
                                href={`/india/${city.citySlug}/study-abroad-consultants`}
                                style={{ textDecoration: "none" }}
                            >
                                <Box
                                    sx={{
                                        p: 2,
                                        textAlign: "center",
                                        borderBottom: {
                                            xs: isLastMobile
                                                ? "none"
                                                : "1px solid rgb(187 187 187 / 50%)",
                                            sm: isLastRowDesktop
                                                ? "none"
                                                : "1px solid rgb(187 187 187 / 50%)",
                                        },
                                        borderRight: '1px solid rgb(187 187 187 / 50%)',
                                        height: '100%',
                                        borderColor:
                                            "rgb(187 187 187 / 50%)",
                                        backgroundColor: "#FCF8FF",
                                        transition:
                                            "background-color 0.2s ease",
                                        "&:hover": {
                                            backgroundColor: "#FADCEF",
                                        },
                                    }}
                                >
                                    <Typography
                                        variant="body04"
                                        component="span"
                                        sx={{
                                            color: "text.secondary",
                                            fontSize: {
                                                xs: 14,
                                                sm: 16,
                                                md: 18,
                                                lg: 18,
                                            },
                                            lineHeight: "normal !important",
                                        }}
                                    >
                                        Study Abroad Consultants in{" "}
                                        {city.city}
                                    </Typography>
                                </Box>
                            </Link>
                        );
                    })}
                </Box>
            </Box>
        </Section>
    );
}