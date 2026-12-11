"use client";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { getServices } from "@/services/httpServices";
import "swiper/css";
import "swiper/css/pagination";

// ── Types ──────────────────────────────────────────────────────
type Partner = {
  id: number;
  logoUrl: string;
  alt: string;
};

// ── Helpers ────────────────────────────────────────────────────
const BASE_URL = process.env.NEXT_PUBLIC_STRAPI_URL ?? "";

const getImageUrl = (url?: string): string | null => {
  if (!url) return null;
  if (url.startsWith("http")) return url;
  return `${BASE_URL}${url.startsWith("/") ? url : `/${url}`}`;
};

// Groups flat array into pairs [top, bottom] for 2-row swiper
const groupIntoPairs = (arr: Partner[]): Partner[][] => {
  const pairs: Partner[][] = [];
  for (let i = 0; i < arr.length; i += 2) {
    pairs.push(arr.slice(i, i + 2));
  }
  return pairs;
};

// ── Main component ─────────────────────────────────────────────
export default function UniversityLogos() {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPartners = async () => {
      try {
        const res = await getServices("/partnered-universities", {
          populate: "logo",
          sort: ["order:asc"],
          pagination: { pageSize: 100 },
        });

        if (!res.isSuccess) return;

        const data = res.data?.data ?? [];

        const mapped = data
          .map((item: any) => {
            const logoUrl = getImageUrl(item?.logo?.url);
            if (!logoUrl) return null;
            return {
              id: item.id,
              logoUrl,
              alt:
                item?.logo?.alternativeText?.trim() ||
                item?.title ||
                "University logo",
            };
          })
          .filter(Boolean) as Partner[];

        setPartners(mapped);
      } catch (err) {
        console.error("UniversityLogos fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPartners();
  }, []);

  const pairs = groupIntoPairs(partners);

  return (
    <Box
      component="section"
      id="TopUniversities"
      sx={{
        py: { xs: "40px", md: 11.25 },
        px:{xs:2,sm:3,md:0}
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: "20px", md: "0" },
            flexDirection: { xs: "column", md: "row" },
          }}
        >
          {/* ── Left: cream title card ── */}
          <Box
            sx={{
              background: "linear-gradient(136deg, #FFF9E7 0, #FFFFFF 70%)",
              borderRadius: "20px",
              p: { xs: "20px 24px", md: "2.5em 2.13em" },
              flexShrink: 0,
              width: { xs: "100%", md: "30%" },
            }}
          >
            <Typography
              variant="heading08"
              component="h2"
              sx={{ display: "block", lineHeight: 1.3 }}
            >
              <Box
                component="span"
                sx={{ color: "primary.main", display: "block" }}
              >
                Top Universities
              </Box>
              You Can <br /> Enrol In
            </Typography>
          </Box>

          {/* ── Right: swiper ── */}
          <Box sx={{ flex: 1, minWidth: 0, width: { xs: "100%", md: "auto" } }}>
            {loading ? (
              // Skeleton while loading
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  gap: "16px",
                }}
              >
                {Array.from({ length: 8 }).map((_, i) => (
                  <Box
                    key={i}
                    sx={{
                      height: "72px",
                      borderRadius: "10px",
                      background: "#E5E7EB",
                      animation: "pulse 1.5s ease-in-out infinite",
                      "@keyframes pulse": {
                        "0%, 100%": { opacity: 1 },
                        "50%": { opacity: 0.5 },
                      },
                    }}
                  />
                ))}
              </Box>
            ) : (
              <Swiper
                modules={[Autoplay, Pagination]}
                loop={true}
                autoplay={{
                  delay: 2800,
                  disableOnInteraction: false,
                }}
                spaceBetween={20}
                pagination={false}
                breakpoints={{
                  0: { slidesPerView: 2, spaceBetween: 12 },
                  640: { slidesPerView: 3, spaceBetween: 16 },
                  900: { slidesPerView: 4, spaceBetween: 20 },
                }}
                style={{ paddingBottom: "32px" }}
              >
                {pairs.map((pair, i) => (
                  <SwiperSlide key={i}>
                    {/* 2 logos stacked — matches DevTools structure */}
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "16px",
                      }}
                    >
                      {pair.map((logo) => (
                        <Box
                          key={logo.id}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Box
                            sx={{
                              position: "relative",
                              width: "100%",
                              height: "88px",
                            }}
                          >
                            <Image
                              src={logo.logoUrl}
                              alt={logo.alt}
                              fill
                              loading="lazy"
                              style={{ objectFit: "contain" }}
                            />
                          </Box>
                        </Box>
                      ))}
                    </Box>
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
