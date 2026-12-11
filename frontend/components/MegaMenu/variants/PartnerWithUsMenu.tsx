"use client"
import { useRouter } from "next/navigation";
import { Tab } from "@/types/megamenu";
import { Box, Typography } from "@mui/material";
import Link from "next/link";
import Image from "next/image";


export default function PartnerMegaMenu({ tab, onNavigate }: { tab: Tab, onNavigate: () => void; }) {
  
    if (tab?.type !== "dynamic") return null;

    return <PartnershipCards onNavigate={onNavigate} />;
}

function PartnershipCards({
    onNavigate,
}: {
    onNavigate: () => void;
}) {

    const cards = [
        {
            title: "University Partner",
            desc: "Expand your global student recruitment reach.",
            link: "/university-partner",
            icon: '/Header/university_partner.svg'
        },
        {
            title: "MetaApply Amplify",
            desc: "MetaApply's Premium University Growth Ecosystem",
            link: "/metaapply-amplify",
            icon: "/Header/metaapply_amplify.svg"
        },
        {
            title: "Recruitment Partner",
            desc: "Place more students with leading global universities.",
            link: "/recruitment-partner",
            icon: "/Header/recruitment_partner.svg"
        },
        {
            title: "Franchise Partner",
            desc: "Build a successful study abroad business with MetaApply.",
            link: "/franchise-partner",
            icon: "/Header/franchise_partner.svg"
        },
        {
            title: "NextStep Partner",
            desc: "Empower your students with career readiness, interships and placement support.",
            link: "/nextstep",
            icon: "/Header/Nextstep-header.svg"
        },
    ];
    return (
        <Box
            sx={{ padding: "25px 32px", width: "100%" }}
            display="grid"
            gridTemplateColumns={{
                xs: "1fr",
                md: "1fr 1fr 1fr",
            }}
            gap={4}
        >
            {cards.map((card) => (
                <Link key={card.title} href={card.link} passHref style={{ display: "inline-block", width: "fit-content", }} onClick={onNavigate}>
                    <Box
                        sx={{
                            cursor: "pointer",
                            display: "block",
                            width: "auto"
                        }}
                    >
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

                        <Typography variant="body06" component="p" color="text.primary" mt={2} sx={{ maxWidth: "260px" }}>
                            {card.desc}
                        </Typography>
                    </Box>
                </Link>
            ))}
        </Box>
    )
}