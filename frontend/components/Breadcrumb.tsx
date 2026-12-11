// components/Breadcrumb.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Box, Container } from "@mui/material";

const labelOverrides: Record<string, string> = {
    "test-prep": "TestPrep",
    "ap": "AP",
    "gre": "GRE",
    "toefl": "TOEFL",
    "sat": "SAT",
    "pte": "PTE",
    "ielts": "IELTS",
    "gmat": "GMAT",

    "duolingo": "Duolingo",
    "centres": "Study Abroad Centre",
    "centre": "Study Abroad Centre",
    "Study Abroad Centre": "centres",
    "check-your-loan-eligibility": "Loan Calculator",
    "metaapply-amplify": "MetaApply Amplify",

    "study-in-uk": "Study in UK",
    "study-in-usa": "Study in USA",
    "study-in-uae": "Study in UAE",
};

// Pages whose real URL doesn't include their "logical" parent —
// inject one or more extra crumbs right before this segment.
const parentInjections: Record<string, { label: string; href: string }[]> = {
    "metaapply-amplify": [
        { label: "University Partner", href: "/university-partner" },
    ],
    "check-your-loan-eligibility": [
        { label: "MetaFinance", href: "/metafinance" },
    ],
};

const skipSegments = ["study-abroad-consultants"];

export default function Breadcrumb() {
    const pathname = usePathname();

    // Home page pe breadcrumb mat dikhao
    if (pathname === "/") return null;

    const segments = pathname.split("/").filter(Boolean).filter((seg) => !skipSegments.includes(seg));

    const smallWords = ["in", "of", "the", "and", "a", "an", "to", "for", "on", "at", "by"];

    const crumbs = segments.flatMap((seg, index) => {
        const href = "/" + segments.slice(0, index + 1).join("/");
        const isLast = index === segments.length - 1;
  
        const label = labelOverrides[seg] ?? seg
            .replace(/-/g, " ")
            .split(" ")
            .map((word, i) =>
                i === 0 || !smallWords.includes(word.toLowerCase())
                    ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
                    : word.toLowerCase()
            )
            .join(" ");

        const injected = parentInjections[seg] ?? [];
        const injectedCrumbs = injected.map((p) => ({
            label: p.label,
            href: p.href,
            isLast: false,
        }));

        return [...injectedCrumbs, { label, href, isLast }];
    });

    const allCrumbs = [
        { label: "Home", href: "/", isLast: false },
        ...crumbs,
    ];

    return (
        <Box
            component="section"
            sx={{
                pt: { xs: 3, md: 3 },
                px: { xs: 0, sm: 0, md: 0 },
            }}
        >
            <Container
                maxWidth="lg"
                sx={{
                    overflowX: "auto",
                    overflowY: "hidden",

                    scrollbarWidth: "none",

                    "&::-webkit-scrollbar": {
                        display: "none",
                    },
                }}
            >
                <ul className="breadcrumb-custom">
                    {allCrumbs.map((crumb, i) => (
                        <li key={i}>
                            <Link
                                href={crumb.href}
                                aria-current={
                                    crumb.isLast ? "page" : undefined
                                }
                                onClick={(e) => {
                                    if (crumb.isLast) {
                                        e.preventDefault();
                                    }
                                }}
                            >
                                {crumb.label}
                            </Link>

                        </li>
                    ))}
                </ul>
            </Container>
        </Box>
    );
}