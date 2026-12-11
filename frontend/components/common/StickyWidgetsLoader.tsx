"use client";

import dynamic from "next/dynamic";

const StickyWidgets = dynamic(() => import("@/components/common/StickyWidgets"), {
  ssr: false,
});

export default StickyWidgets;