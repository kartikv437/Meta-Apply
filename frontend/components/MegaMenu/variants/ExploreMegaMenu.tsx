"use client";

import { Box, Typography } from "@mui/material";
import { Tab } from "@/types/megamenu";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { getServices } from "@/services/httpServices";
import EastIcon from "@mui/icons-material/East";

/* ---------------- COMPONENT ---------------- */

export default function ExploreMegaMenu({ tab, onNavigate }: { tab: Tab, onNavigate: () => void; }) {
  // "link"-type tabs (Universities, Career Counselling, Blogs, etc.) are
  // already fully handled by LeftTabs — it renders a real <a href> and
  // calls onNavigate() itself. Nothing to render or redirect here.
  if (tab?.type === "link") return null;

  // Only render UI for static
  if (tab?.type !== "static") return null;

  return <CalculatorCards onNavigate={onNavigate}/>;
}

/* ---------------- STATIC CARDS ---------------- */

function CalculatorCards({
  onNavigate,
}: {
  onNavigate: () => void;
}) {
  const cards = [
    {
      title: "Budget Calculator",
      desc: "Know the Real Cost Before You Go. A smart calculator to help you budget your entire study abroad journey.",
      link: "/cost-budget-calculator",
      icon: '/Header/budget_calc.svg'
    },
    {
      title: "Loan Calculator",
      desc: "Don’t Let Finances Hold You Back. See if you’re eligible for a loan and keep your study plans alive.",
      link: "/check-your-loan-eligibility",
      icon: "/Header/loan_calc.svg"
    },
    {
      title: "Visa Success Calculator",
      desc: "Know Your Visa Success Potential. An easy way to evaluate your approval likelihood and next steps.",
      link: "/visa-success-calculator",
      icon: "/Header/visa_calc.svg"
    },
  ];

  const [podcastData, setPodcastData] = useState<any>(null);
  useEffect(() => {
    const fetchData = async () => {
      const response = await getServices(
        "/podcast?populate[BannerPodcast][populate]=image&populate[LatestPodcast]=*&populate[youtubeHighlights]=*&populate[podcastCards][populate][tags]=*"
      );

      if (response?.isSuccess) {
        setPodcastData(response.data?.data);
      }
    };

    fetchData();
  }, []);


const getYoutubeThumbnail = (url: string,) => {
  try {
    const parsedUrl = new URL(url);

    const videoId = parsedUrl.searchParams.get("v");

    if (!videoId) {
      return "/images/placeholder.jpg";
    }

    return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  } catch {
    return "/images/placeholder.jpg";
  }
};
  return (
    <Box sx={{ padding: "16px 48px 0px 48px", width: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
      {/* Calculator Cards */}
      <Box
        display="grid"
        gridTemplateColumns={{ xs: "1fr", md: "1fr 1fr 1fr" }}
        gap={4}
      >
        {cards.map((card) => (
          <Link
            key={card.title}
            href={card.link}
            passHref
            style={{ display: "inline-block", width: "fit-content" }}
            onClick={onNavigate}
          >
            <Box sx={{ cursor: "pointer", display: "block", width: "auto" }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <Image src={card.icon} alt={card.title} width={32} height={32} />
                <Typography variant="heading14" fontWeight={600} color="text.primary" 
                  sx={{
                    "&:hover": {
                      textDecoration: "underline",
                    },
                  }}>
                  {card.title}
                </Typography>
              </Box>
              <Typography
                variant="body06"
                component="p"
                color="text.primary"
                mt={2}
                sx={{ maxWidth: "260px" }}
              >
                {card.desc}
              </Typography>
            </Box>
          </Link>
        ))}
      </Box>

      <Box>
        <Box
          sx={{
            mx: "-48px",
            background: "linear-gradient(86.25deg, #FEF4F8 0.69%, #F3F8FF 99.12%)",
            padding: "16px 48px 28px 48px",
            borderBottomLeftRadius: "inherit",
            borderBottomRightRadius: "inherit",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: "16px",
            }}
          >
            <Typography fontWeight={600} variant="heading14" component="h6" color="#031621">
              Our Recent Podcasts
            </Typography>

            <Link
              href="/podcast"
              passHref
              onClick={onNavigate}
              style={{ textDecoration: "none" }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  cursor: "pointer",
                }}
              >
                <Typography
                  variant="body06"
                  sx={{
                    fontWeight: 400,
                    color: "#031621",
                  }}
                >
                  Explore More
                </Typography>
                <EastIcon sx={{ fontSize: 12, color: "#031621" }} />
              </Box>
            </Link>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              gap: "14px",
            }}
          >
            {podcastData?.podcastCards?.slice(0, 3).map(
              (podcast:any) => {
                const thumbnail = getYoutubeThumbnail(podcast.url);
                const matchedCard = podcastData?.podcastCards?.find(
                  (card: { url: string; title: string }) =>
                    card.url === podcast.url ||
                    podcast.url.includes(
                      card.url.split("watch?v=")[1]?.split("&")[0] ?? ""
                    )
                );

                return (
                  <Link
                    key={podcast.id}
                    href={podcast.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    passHref
                    onClick={onNavigate}
                    style={{ textDecoration: "none", flex: 1 }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "15.27px",
                        padding: "15.27px",
                        borderRadius: "12.22px",
                        background: "#FFFFFF",
                        boxShadow:
                          "0px 3.05px 4.58px -1.53px rgba(16,24,40,0.03), 0px 9.16px 12.22px -3.05px rgba(16,24,40,0.08)",
                        cursor: "pointer",
                        height:"250px"
                      }}
                    >
                      <Box
                        sx={{
                          position: "relative",
                          width: "100%",
                          height: "161.91px",
                          borderRadius: "9.16px",
                          overflow: "hidden",
                          flexShrink: 0,
                        }}
                      >
                        <Image
                           src={thumbnail}
                          alt={podcast.title}
                          fill
                          style={{ objectFit: "cover" }}
                        />
                      </Box>

                      <Typography
                        fontWeight={600}
                        variant="heading15"
                        component="h6"
                        sx={{
                          color: "#031621",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {matchedCard?.title ??
                          podcastData?.LatestPodcast?.title ??
                          "Podcast Episode"}
                      </Typography>
                    </Box>
                  </Link>
                );
              }
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}