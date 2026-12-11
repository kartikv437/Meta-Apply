"use client";

import { useEffect } from "react";

/**
 * Drop this once in your layout or any parent component.
 * It intercepts ALL clicks on href="#form-direct" links globally,
 * prevents the default hash navigation (no URL change),
 * and smoothly scrolls to #form-direct with header offset.
 */
export default function FormDirectScrollHandler({
  headerOffset = 90, // match your fixed header height in px
}: {
  headerOffset?: number;
}) {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      // Walk up DOM to find the anchor — handles clicks on child elements (icons, spans)
      const anchor = target.closest("a[href='#form-direct']");
      if (!anchor) return;

      e.preventDefault(); // ✅ stops hash from appearing in URL

      const el = document.getElementById("form-direct");
      if (!el) return;

      const top =
        el.getBoundingClientRect().top + window.scrollY - headerOffset;

      window.scrollTo({ top, behavior: "smooth" });
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [headerOffset]);

  return null; // renders nothing
}