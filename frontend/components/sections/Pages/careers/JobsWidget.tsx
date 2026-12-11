"use client";

import { useEffect } from "react";
import styles from './Careers.module.css'
import { Box } from "@mui/material";
import SectionHeader from "@/components/common/SectionHeader";

declare global {
  interface Window {
    khConfig?: {
      identifier: string;
      domain: string;
      targetContainer: string;
    };
  }
}

const KEKA_IDENTIFIER = "84102c9f-0e00-4f1c-b89a-bf4769739fa9";
const KEKA_DOMAIN = "https://mapply.keka.com/careers/";
const KEKA_SCRIPT_SRC = `https://mapply.keka.com/careers/api/embedjobs/js/${KEKA_IDENTIFIER}`;

export default function JobsWidget() {
  useEffect(() => {
    window.khConfig = {
      identifier: KEKA_IDENTIFIER,
      domain: KEKA_DOMAIN,
      targetContainer: "#khembedjobs",
    };

    // Avoid injecting the script twice if this component remounts.
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${KEKA_SCRIPT_SRC}"]`
    );

    let script: HTMLScriptElement | null = null;
    if (!existing) {
      script = document.createElement("script");
      script.src = KEKA_SCRIPT_SRC;
      script.defer = true;
      document.body.appendChild(script);
    }

    return () => {
      // Leave the script in place; Keka's widget manages its own container.
    };
  }, []);

  return (
    <Box mt={8} component='section'>
      <SectionHeader title="Opportunities at" highlight="MetaApply" mb="0"/>
      <Box className={styles.opportunityListing} mt={4.5}>
        <Box id="khembedjobs"/>
      </Box>
    </Box>
  );
}