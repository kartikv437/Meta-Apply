"use client";

import { Box, Typography, Divider } from "@mui/material";
import SectionColumn from "../shared/SectionColumn";
import { Tab } from "@/types/megamenu";
import Link from "next/link";
import ChevronRight from "@mui/icons-material/ChevronRight";
import EastIcon from "@mui/icons-material/East";
import Image from "next/image";

/* ---------------- COMPONENT ---------------- */

export default function TestPrepMegaMenu({ tab, onNavigate }: { tab: Tab, onNavigate: () => void; }) {
  if (!tab) return null;

  const exam = tab?.title || "IELTS";

  {/* Variables for section columns */ }
  const sections = tab.sections ?? [];
  const visibleSections = sections.slice(0, 2);
  const lastIndex = visibleSections.length - 1;

  if (!visibleSections.length) {
    return (
      <Typography variant="body2" color="text.secondary">
        No data available
      </Typography>
    );
  }

  function RightSidebar({
    onNavigate,
  }: {
    onNavigate: () => void;
  }) {
    return (
      <Box>
        <TopCards onNavigate={onNavigate}/>
        <Products onNavigate={onNavigate}/>
      </Box>
    );
  }

  function TopCards({
    onNavigate,
  }: {
    onNavigate: () => void;
  }) {
    return (
      <Box display="flex" gap={2} mb={4.5} sx={{ flexDirection: "column" }}>
        <SidebarCard
          title="Career Counselling"
          gradient="linear-gradient(142.25deg, rgba(255, 255, 255, 0.7) 16.4%, rgba(255, 186, 217, 0.7) 90.28%)"
          imageUrl="/Header/career_counselling.svg"
          textGradient="linear-gradient(93.48deg, #F72D7B 13.69%, #D80027 100.07%)"
          href="https://metaapplycareercounselling.io/"
          target="_blank"
          onNavigate={onNavigate}
        />
        {/* <SidebarCard
          title="NextStep"
          gradient="linear-gradient(142.25deg, rgba(255, 255, 255, 0.7) 16.4%, rgba(255, 186, 217, 0.7) 90.28%)"
          imageUrl="/Header/next_step.svg"
          textGradient="linear-gradient(93.48deg, #F72D7B 13.69%, #D80027 100.07%)"
          href="/nextstep"
          onNavigate={onNavigate}
        /> */}
      </Box>
    );
  }

  function SidebarCard({
  title,
  gradient,
  imageUrl,
  textGradient,
  href,
  target,
  onNavigate
}: {
  title: string;
  gradient: string;
  imageUrl: string;
  textGradient: string;
  href: string;
  target?: string;
  onNavigate: () => void;
}) {
  return (
    <Link href={href} style={{ textDecoration: "none" }} target={target} onClick={onNavigate}>
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "16px 16px 0 16px",
          gap: 2,
          borderRadius: "12px",
          background: gradient,
          cursor: "pointer",
          transition: "0.2s",
          boxShadow: "0px 16px 32px -8px rgba(192, 192, 192, 0.2)",
          "&:hover": {
            transform: "translateY(-2px)",
          },
          color: "text.primary"
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: 0.2 }}>
          <Typography fontWeight={600} variant="heading15" component="h6"
            sx={{
              background: textGradient,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
            {title}
          </Typography>
          <Typography variant="body07">Discover the right career path with expert guidance, psychometric assessments, and personalised
            one-on-one counselling.</Typography>

        </Box>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <Typography variant="body07" sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            Know More <EastIcon sx={{ fontSize: 12 }} />
          </Typography>
          <Image
            src={imageUrl}
            alt={title}
            width={99}
            height={137}
            style={{
              objectFit: "fill",
              width: "auto",
              height: "137px",
            }}
          />
        </Box>
      </Box>
    </Link>

  );
}
  
  
  function Products({
    onNavigate,
  }: {
    onNavigate: () => void;
  }) {
    return (
      <>
        <Box display="grid" gridTemplateColumns="1fr" gap={2}>
            <SidebarItem  onNavigate={onNavigate}/>
        </Box>
      </>
    );
  }


function SidebarItem({
  onNavigate,
}: {
  onNavigate: () => void;
}) {
  return (
    <Link
        href="https://testprepcourses.metaapply.io/"
        target="_blank"
        style={{ textDecoration: "none" }}
        onClick={onNavigate}
      >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          p: "14px 16px 14px 12px",
          borderRadius: "12px",
          background: "#2E3185",
        }}
      >
        <Box>
          <Typography
            variant="body06"
            sx={{
              color: "#FFF",
              mb: 1,
              lineHeight: "18px",
              fontWeight: 600
            }}
          >
            Explore MetaApply Products
          </Typography>
          <br/>

          <Typography
            variant="body07"
            sx={{
              color: "#FFF",
              lineHeight: "16px",
            }}
          >
          From language proficiency exams to elite counselling and medical packages, explore the wide range of products.
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "15px",
          }}
        >
          <Typography
            variant="body07"
            sx={{
              color: "#FFF",
              lineHeight: "20px",
            }}
          >
            Explore Now
          </Typography>

          <EastIcon
            sx={{
              color: "#FFF",
              fontSize: "10px",
            }}
          />
        </Box>
      </Box>
    </Link>
  );
}
  return (
    // <Box sx={{ padding: "25px 0 0 32px", height: "100%", display: "flex", flexDirection: "column" }}>
    //   <Box mb={2}>
    //     <Link href={`/test-prep/${exam.toLowerCase()}`} onClick={onNavigate}>
    //       <Typography
    //         variant="heading15"
    //         sx={{
    //           color: "primary.main",
    //           fontWeight: 500,
    //           cursor: "pointer",
    //           display: "inline-flex",
    //           alignItems: "center",
    //           gap: 1,
    //         }}
    //       >
    //         Know More About {exam} <ChevronRight fontSize="small" sx={{ marginLeft: 3 }} />
    //       </Typography>
    //     </Link>
    //   </Box>

    //   <Divider sx={{ mb: 2.5 }} />

    <Box
      display="grid"
      gridTemplateColumns={{
        xs: "1fr",
        md: "2fr 1fr",
        lg: "minmax(0,1fr) minmax(220px, 436px)",
      }}
      sx={{ height: "100%" }}
    >
      {/* LEFT CONTENT */}
      <Box sx={{ padding: "25px 0 25px 32px", minWidth: 0 }}>
        {/* Heading */}
        <Box mb={2}>
          <Link
            href={`/test-prep/${exam.toLowerCase()}`}
            onClick={onNavigate}
          >
            <Typography
              variant="heading15"
              sx={{
                color: "primary.main",
                fontWeight: 500,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              Know More About {exam}
              <ChevronRight
                fontSize="small"
                sx={{ marginLeft: 3 }}
              />
            </Typography>
          </Link>
        </Box>

        <Divider sx={{ mb: 2.5 }} />

        {/* Sections */}
        <Box
          display="grid"
          gridTemplateColumns={{
            xs: "1fr",
            sm: "1fr 1fr",
          }}
          gap={3}
          px={2}
        >
          {visibleSections.map((section) => (
            <SectionColumn
              key={section.id}
              section={section}
              onNavigate={onNavigate}
            />
          ))}
        </Box>
      </Box>

      {/* RIGHT SIDEBAR */}
      <Box
        sx={{
          display: {
            xs: "none",
            md: "block",
          },
          background:
            "linear-gradient(336.23deg, rgba(255, 242, 247, 0.8) 12.41%, rgba(240, 247, 255, 0.8) 92.4%)",
          px: 4,
          py: 4,
        }}
      >
        <RightSidebar onNavigate={onNavigate} />
      </Box>
    </Box>

    // </Box>

  );
}

function NextStepCard({
  onNavigate,
}: {
  onNavigate: () => void;
}) {
  return (
    <Box
      sx={{
        borderRadius: "0 0 16px 24px",
        pl: 2,
        pt: 2.5,
        background: "linear-gradient(311.71deg, #FFC9CA 7.96%, #FFDFEB 61.1%, #FFE5E6 95.44%)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "start",
      }}
    >
      <Box>
        <Typography fontWeight={600} mb={1} variant="heading15" component="h6" sx={{
          background: "linear-gradient(90deg, #FF3185, #D80027)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}>
          NextStep
        </Typography>

        <Typography variant="body07" component="p" color="text.secondary" mb={1} sx={{ fontFamily: "var(--font-heading)", color: "#505050" }}>
          Bridge the Gap Between Learning and Earning.A guided path for students to become industry-ready with confidence.
        </Typography>

        <Link href="/nextstep" onClick={onNavigate}>
          <Typography
            variant="body07"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              cursor: "pointer",
              color: "text.primary",
            }}
          >
            Know More <EastIcon sx={{ fontSize: 14 }} />
          </Typography>
        </Link>
      </Box>

      <Image
        src="/Header/nextstep.svg"
        alt="students"
        width={186}
        height={164}
        style={{ marginTop: "auto" }}
      />
    </Box>
  );
}