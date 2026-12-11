"use client";

import { Typography } from "@mui/material";
import Section from "@/components/common/Section";

/* ================= TYPES ================= */


/* ================= COMPONENT ================= */

export default function TNC() {

  return (
    <Section spacing="none" sx={{p: '10px 0'}}>
        <Typography variant="body05" component='p' sx={{color: '#A7A4A4', textAlign: 'right'}}>* T&C Apply</Typography>
    </Section>
  );
}
