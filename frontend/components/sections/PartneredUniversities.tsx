"use client";

import { Box, Container, Typography, Skeleton, Alert } from "@mui/material";
import CustomSlider from "@/components/common/CustomSlider";
import SectionHeader from "@/components/common/SectionHeader";
import Section from "@/components/common/Section";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { getServices } from "@/services/httpServices";

/* ================= TYPES ================= */

type Partner = {
  id: number;
  logoUrl: string;
  alt: string;
};

type Props = {
  bg?: string;
  pt?: object;
  pb?: object;
  isHome?: boolean;
};

type StrapiImage = {
  url?: string;
  alternativeText?: string | null;
};

type StrapiPartneredUniversity = {
  id: number;
  logo?: StrapiImage | null;
};

/* ================= CONFIG ================= */

const BASE_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

if (!BASE_URL) {
  throw new Error("Missing API URL");
}

const INITIAL_PAGE_SIZE = 30;
const REMAINING_PAGE_SIZE = 100;

/* ================= HELPERS ================= */

const getImageUrl = (url?: string): string | null => {
  if (!url) return null;

  if (url.startsWith("http")) return url;

  return `${BASE_URL}${url.startsWith("/") ? url : `/${url}`}`;
};

const mapPartners = (data: StrapiPartneredUniversity[]): Partner[] =>
  data
    .map((item) => {
      const logoUrl = getImageUrl(item?.logo?.url);
      if (!logoUrl) return null;
      return {
        id: item.id,
        logoUrl,
        alt: item?.logo?.alternativeText?.trim() || "Partner university logo",
      };
    })
    .filter(Boolean) as Partner[];

const groupPartnersForRows = (arr: Partner[], rows = 3) => {
  const cols = Math.ceil(arr.length / rows);

  const matrix: (Partner | null)[][] = Array.from({ length: rows }, () =>
    Array(cols).fill(null)
  );

  arr.forEach((item, index) => {
    const row = Math.floor(index / cols);
    const col = index % cols;
    matrix[row][col] = item;
  });

  return Array.from({ length: cols }, (_, colIndex) =>
    Array.from({ length: rows }, (_, rowIndex) => matrix[rowIndex][colIndex])
  );
};

const extractErrorMessage = (err: unknown): string => {
  if (typeof err === "string") return err;
  if (err instanceof Error) return err.message;
  if (
    err &&
    typeof err === "object" &&
    "message" in err &&
    typeof (err as any).message === "object" &&
    (err as any).message &&
    "message" in (err as any).message &&
    typeof (err as any).message.message === "string"
  ) {
    return (err as any).message.message;
  }
  return "Something went wrong";
};

/* ================= COMPONENT ================= */

export default function PartneredUniversities({
  bg = "#fff",
  pt = { xs: 4, md: 5 },
  pb = { xs: 4, md: 11.25 },
  isHome = false,
}: Props) {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const fetchedRestRef = useRef(false); // guards against double-fetching the remainder

  const backgroundValue = bg?.startsWith("/")
    ? `url(${bg}) center/cover no-repeat`
    : bg;


  useEffect(() => {
    const fetchInitial = async () => {
      try {
        setLoading(true);

        const res = await getServices("/partnered-universities", {
          populate: "logo",
          sort: ["order:asc"],
          pagination: { page: 1, pageSize: INITIAL_PAGE_SIZE },
        });

        if (!res.isSuccess) {
          const msg =
            typeof res.message === "string"
              ? res.message
              : res.message?.message || "Failed to fetch";
          throw new Error(msg);
        }

        const data = res.data?.data || [];
        setPartners(mapPartners(data));
      } catch (err: unknown) {
        setError(extractErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    fetchInitial();
  }, []);
  
  useEffect(() => {
    if (loading || error || fetchedRestRef.current) return;
    if (partners.length < INITIAL_PAGE_SIZE) return;

    fetchedRestRef.current = true;

    const fetchRemaining = async () => {
      try {
        const res = await getServices("/partnered-universities", {
          populate: "logo",
          sort: ["order:asc"],
          pagination: { page: 2, pageSize: REMAINING_PAGE_SIZE },
        });

        if (!res.isSuccess) return; 

        const data = res.data?.data || [];
        const rest = mapPartners(data);

        if (rest.length > 0) {
          setPartners((prev) => {
            const existingIds = new Set(prev.map((p) => p.id));
            const deduped = rest.filter((p) => !existingIds.has(p.id));
            return [...prev, ...deduped];
          });
        }
      } catch {
      }
    };

    const idleId =
      typeof window !== "undefined" && "requestIdleCallback" in window
        ? (window as any).requestIdleCallback(fetchRemaining, { timeout: 2000 })
        : setTimeout(fetchRemaining, 300);

    return () => {
      if (typeof window !== "undefined" && "cancelIdleCallback" in window) {
        (window as any).cancelIdleCallback(idleId);
      } else {
        clearTimeout(idleId as unknown as number);
      }
    };
  }, [loading, error, partners.length]);

  const groupedPartners = groupPartnersForRows(partners, 3);

  const sliderContent = (
    <>
      {error && <Alert severity="error">{error}</Alert>}

      {loading && (
        <Box
          display="grid"
          gridTemplateColumns={{
            xs: "repeat(2,1fr)",
            sm: "repeat(3,1fr)",
            md: "repeat(5,1fr)",
          }}
          gap={3}
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} variant="rounded" height={400} />
          ))}
        </Box>
      )}

      {!loading && !error && partners.length === 0 && (
        <Typography textAlign="center">No partners available</Typography>
      )}

      {!loading && !error && partners.length > 0 && (
        <CustomSlider
          data={groupedPartners}
          autoplay={true}
          loop={true}
          slidesPerView={5}
          spaceBetween={8}
          showPagination={false}
          breakpoints={{
            0: { slidesPerView: 1 },
            600: { slidesPerView: 2 },
            900: { slidesPerView: 3 },
            1200: { slidesPerView: 5 },
          }}
          renderItem={(group: (Partner | null)[]) => (
            <Box
              sx={{
                display: "grid",
                gridTemplateRows: "repeat(3, 1fr)",
                gap: 2,
                height: "100%",
              }}
            >
              {group.map((item, idx) =>
                item ? (
                  <Box
                    key={item.id}
                    sx={{
                      minHeight: 90,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: "12px",
                      backgroundColor: "#fff",
                      boxShadow: "0px 4px 30px 0px #CCCCCC4D",
                      px: 2,
                    }}
                  >
                    <Box
                      sx={{
                        height: "100%",
                        width: "100%",
                        position: "relative",
                      }}
                    >
                      <Image
                        src={item.logoUrl}
                        alt={item.alt}
                        fill
                        sizes="(min-width: 1200px) 173px, (min-width: 900px) 30vw, (min-width: 600px) 45vw, calc(100vw - 64px)"
                        style={{
                          objectFit: "contain",
                        }}
                      />
                    </Box>
                  </Box>
                ) : (
                  <Box key={idx} />
                )
              )}
            </Box>
          )}
        />
      )}
    </>
  );

  return isHome ? (
    <Box
      sx={{
        pt,
        pb,
        backgroundColor: bg,
        px: {
          xs: 2,
          sm: 3,
          md: 0,
        },
      }}
      component="section"
    >
      <Container maxWidth="xl" sx={{ position: "relative" }}>
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            pl: 3,
            pr: 5,
            py: 1.5,
            borderRadius: "16px",
            background:
              "linear-gradient(94.85deg, #FEE9A4 0.85%, #FAFAFA 112.11%)",
            mb: 6,
          }}
        >
          <Typography variant="heading07" component="h2" fontWeight={600}>
            Our Exclusive{" "}
            <Box component="span" sx={{ color: "primary.main" }}>
              Partnered Universities
            </Box>
          </Typography>
        </Box>

        {sliderContent}
      </Container>
    </Box>
  ) : (
    <Section spacing="lg" sx={{ background: backgroundValue }}>
      <SectionHeader
        title="Our Exclusive"
        highlight="Partnered Universities"
      />
      {sliderContent}
    </Section>
  );
}
