"use client";

import { Box, Container } from "@mui/material";
import { useState, useMemo, useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import LeftTabs from "./shared/LeftTabs";
import StudyMegaMenu from "./variants/StudyMegaMenu";
import TestPrepMegaMenu from "./variants/TestPrepMegaMenu";
import ExploreMegaMenu from "./variants/ExploreMegaMenu";
import { Tab } from "@/types/megamenu";
import PartnerMegaMenu from "./variants/PartnerWithUsMenu";


/* ---------------- TYPES ---------------- */

type MenuType = "study-abroad" | "testprep" | "explore" | "partner-with-us";

type MegaMenuProps = {
  open: boolean;
  type: MenuType | null;
  tabs: (Tab & {
    menu?: string;
    order?: number;
  })[];
  onNavigate: () => void;
};

/* ---------------- HELPERS ---------------- */

const normalizePath = (path: string) => path.replace(/\/+$/, "").toLowerCase();

/**
 * Each menu type derives its "Know More about X" tab-level link
 * differently (see each variant's own Link href). Keep that mapping here
 * so we can check "is this tab's own page currently open" without
 * duplicating URL-building logic across files.
 */
const tabLinkBuilders: Record<MenuType, (tab: Tab) => string | null> = {
  testprep: (tab) => (tab?.title ? `/test-prep/${tab.title.toLowerCase()}` : null),
  "study-abroad": (tab) => {
    if (!tab?.title) return null;
    const country = tab.title.replace(/^Study in\s+/i, "");
    const slug = country.toLowerCase().replace(/\s+/g, "-");
    return `/study-abroad-destination/study-in-${slug}`;
  },
  explore: () => null,        // fill in once we see ExploreMegaMenu's link pattern
  "partner-with-us": () => null, // fill in once we see PartnerMegaMenu's link pattern
};

function tabMatchesCurrentRoute(
  tab: Tab,
  type: MenuType,
  pathname: string,
  currentSearch: string | null
) {
  const normalizedPath = normalizePath(pathname);

  // 1. Direct tab-level "Know More" link match (e.g. /test-prep/ap)
  const tabLink = tabLinkBuilders[type]?.(tab);
  if (tabLink && normalizedPath.startsWith(normalizePath(tabLink))) {
    return true;
  }

  // 2. Section item match (courses/universities using ?search=)
  const sections = tab.sections ?? [];
  return sections.some((section) =>
    section.items?.some((item) => {
      if (!item?.url || !item?.label) return false;
      return (
        normalizedPath === normalizePath(item.url) &&
        currentSearch === item.label
      );
    })
  );
}

/* ---------------- COMPONENT ---------------- */

export default function MegaMenu({
  open,
  type,
  tabs,
  onNavigate,
}: MegaMenuProps) {
  const [value, setValue] = useState(0);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentSearch = searchParams.get("search");

  /* ---------------- FILTER TABS ---------------- */

  const filteredTabs = useMemo(() => {
    if (!tabs?.length || !type) return [];

    return tabs
      .filter((tab) => tab.menu === type)
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  }, [tabs, type]);

  const selectedTab = filteredTabs[value] ?? null;

  /* ---------------- SYNC ACTIVE TAB WITH CURRENT ROUTE ---------------- */

  useEffect(() => {
    if (!type || !filteredTabs.length) return;

    // Explore's tabs are mostly redirect-only ("link" type) — only the
    // "static" tab (Calculators) actually renders content here. So we
    // never route-match; we just default to the static tab every time.
    if (type === "explore") {
      const staticIndex = filteredTabs.findIndex((tab) => tab.type === "static");
      setValue(staticIndex !== -1 ? staticIndex : 0);
      return;
    }

    const matchedIndex = filteredTabs.findIndex((tab) =>
      tabMatchesCurrentRoute(tab, type, pathname, currentSearch)
    );

    setValue(matchedIndex !== -1 ? matchedIndex : 0);
  }, [type, filteredTabs, pathname, currentSearch]);

  /* ---------------- EARLY RETURN ---------------- */

  if (!open || !type || !filteredTabs.length) {
    return null;
  }

  /* ---------------- VARIANT MAP (SCALABLE) ---------------- */

  const variantMap = {
    "study-abroad": StudyMegaMenu,
    testprep: TestPrepMegaMenu,
    explore: ExploreMegaMenu,
    "partner-with-us": PartnerMegaMenu,
  } as const;

  const VariantComponent = variantMap[type];
  // console.log(tabs.length);

  /* ---------------- RENDER ---------------- */

  return (
    <Box
      sx={{
        position: "absolute",
        top: "100%",
        left: 0,
        width: "100%",
        bgcolor: "#fff",
        boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        borderRadius: "0 0 20px 20px",
        overflow: "hidden",
        zIndex: 10,
      }}
    >
      <Container maxWidth="xl" sx={{ p: "0 !important" }}>
        <Box display="flex" flexDirection={{ xs: "column", md: "row" }}>
          {/* LEFT TABS */}
          <LeftTabs
            tabs={filteredTabs}
            value={value}
            setValue={setValue}
            onNavigate={onNavigate}
          />

          {/* CONTENT */}
          <Box flex={1}>
            {selectedTab && (
              <VariantComponent tab={selectedTab} onNavigate={onNavigate} />
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}