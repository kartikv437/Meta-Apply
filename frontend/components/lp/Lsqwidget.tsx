"use client";

import { useEffect, useRef } from "react";
import Box from "@mui/material/Box";

export interface LsqWidgetConfig {
  containerId: string;
  widgetId: string;
  versionId: string;
}

export default function LsqWidget({ containerId, widgetId, versionId }: LsqWidgetConfig) {
  const containerRef = useRef<HTMLDivElement>(null);
  const injected = useRef(false);

  useEffect(() => {
    if (injected.current) return;
    if (!containerRef.current) return;
    injected.current = true;

    // Suppress LSQ's internal "Invalid base URL" — cosmetic console error only
    // Leads still submit and thank-you redirect works correctly
    const originalError = window.addEventListener;
    window.addEventListener("unhandledrejection", (e) => {
      if (e?.reason?.message?.includes("Invalid base URL")) {
        e.preventDefault(); // stops it showing in console
      }
    });

    const script = document.createElement("script");
    script.src = "https://portal-widgets.lsqportal.com/assets/bootstrap-widget.js";
    script.setAttribute("data-widget-id", widgetId);
    script.setAttribute("data-version-id", versionId);
    script.setAttribute("data-formjs", "https://forms.lsqportal.com/r21/js/lsq.form.js");
    script.setAttribute("data-URL", "https://portal-widgets.lsqportal.com");
    script.setAttribute("charset", "utf-8");

    script.onload = function (event) {
      // @ts-ignore
      if (window["___lsq-portal-widget-helpers___"]?.bootstrapLSQWidget) {
        // @ts-ignore
        window["___lsq-portal-widget-helpers___"].bootstrapLSQWidget(event);
      }
    };

    containerRef.current.appendChild(script);
  }, [widgetId, versionId]);

  return (
    <Box
      id={containerId}
      className="lsq-portal-widget lsq-form-widget"
      ref={containerRef}
    />
  );
}