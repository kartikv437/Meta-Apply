"use client";

import { Box, Typography, Link as MuiLink } from "@mui/material";
import NextLink from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Section } from "@/types/megamenu";

/* ---------------- COMPONENT ---------------- */

export default function SectionColumn({ section, onNavigate }: { section: Section, onNavigate: () => void; }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentSearch = searchParams.get("search");

  if (!section) return null;

  return (
    <Box>
      {/* TITLE */}
      <Typography
        variant="heading14"
        component="h6"
        mb={2}
        sx={{ color: "text.primary" }}
      >
        {section.title}
      </Typography>

      {/* ITEMS */}
      <Box display="flex" flexDirection="column" gap={1}>
        {section.items?.map((item) => {
          if (!item?.label) return null;

          const href = item.url ?? "";
          const finalHref = href
            ? `${href}${href.includes("?") ? "&" : "?"}search=${encodeURIComponent(item.label)}`
            : "";

          // ACTIVE CHECK
          const normalizePath = (path: string) =>
            path.replace(/\/+$/, "").toLowerCase();

          const isActive =
            href &&
            normalizePath(pathname) === normalizePath(href) &&
            currentSearch === item.label;

          return (
            <MuiLink
              key={item.id}
              component={NextLink}
              href={finalHref}
              onClick={onNavigate}
              underline="none"
              sx={{
                color: isActive ? "primary.main" : "text.primary",
                cursor: href ? "pointer" : "default",
                transition: "0.2s",
                display: "flex",
                alignItems: "center",
                gap: 1,

                width: { xs: "max-content", lg: "unset", xl: "max-content" },
                // textDecoration: isActive ? "underline" : "none",

              }}
            >
              <Typography variant="heading15" fontWeight={400} sx={{
                "&:hover": {
                  color: "primary.main",
                  textDecoration: "underline",
                }, textDecoration: isActive ? "underline" : "none",
              }}>
                {item.label}
              </Typography>

              {item.tag && (
                <Box
                  component="div"
                  sx={{
                    color: "#0065FF",
                    backgroundColor: "#DFF2FF",
                    border: '1px solid #009ED6',
                    borderRadius: "12px",
                    px: 0.7,
                    py: 0.35,
                    display: 'flex',
                    flexShrink: 0,
                  }}
                >
                  <Typography sx={{
                    background: "linear-gradient(90deg, #02823E 0%, #007ADD 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    display: "inline-block",
                    fontSize: '8px',
                    fontWeight: 700,
                    fontFamily: 'var(--font-heading)',
                    textDecoration: 'none'
                  }}>{item.tag}</Typography>
                </Box>
              )}
            </MuiLink>
          );
        })}
      </Box>
    </Box>
  );
}