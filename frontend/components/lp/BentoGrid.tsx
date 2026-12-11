import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Image from "next/image";
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";

export interface BentoItem {
  type: "image" | "text";
  image?: string;
  imageAlt?: string;
  title?: string;
  description?: string;
}

export interface BentoGridProps {
  headingPlain: string;
  headingPink: string;
  tagline?: string;
  sectionId?: string;
  bgColor?: string;
  items: BentoItem[];
  showButton?: boolean;
  buttonText?: string;
  buttonUrl?: string;
  navyColor?: string;
}

export default function BentoGrid({
  headingPlain,
  headingPink,
  tagline,
  sectionId,
  bgColor = "#EAF6FF",
  items,
  showButton = true,
  buttonText = "Start Your Application With Us",
  buttonUrl = "#form-direct",
  navyColor = "#1E217A",
}: BentoGridProps) {
  // Group into [image, text] pairs — only if both exist and image src is valid
  const pairs: [BentoItem, BentoItem][] = [];
  for (let i = 0; i + 1 < items.length && pairs.length < 4; i += 2) {
    const a = items[i];
    const b = items[i + 1];
    if (!a || !b) continue;
    // Ensure the image tile has a valid src before pairing
    const imgItem = a.type === "image" ? a : b;
    const txtItem = a.type === "text" ? a : b;
    if (!imgItem.image) continue; // ← skip pair if image src is empty/undefined
    pairs.push([imgItem, txtItem]);
  }

  return (
    <Section spacing="lg" sx={{ background: bgColor, px:{xs:2,sm:3,md:0} }}>
      {/* ── Section heading ── */}
      <Box sx={{ mb: { xs: "24px", md: "32px" } }}>
        <SectionHeader title={headingPlain} highlight={headingPink} mb="3" />
        {tagline && (
          <Typography variant="body03" sx={{ lineHeight: "normal" }}>
            {tagline}
          </Typography>
        )}
      </Box>

      {/* ══════════════════════════════════════════
          md+  —  original flat 4-col grid (unchanged)
      ══════════════════════════════════════════ */}
      <Box
        sx={{
          display: { xs: "none", md: "grid" },
          gridTemplateColumns: "repeat(4, 1fr)",
          gridTemplateRows: "repeat(2, 283px)",
          overflow: "hidden",
        }}
      >
        {items.slice(0, 8).map((item, i) =>
          item.type === "image" ? (
            <Box key={i} sx={{ position: "relative", overflow: "hidden" }}>
              {item.image && ( // ← guard here too
                <Image
                  src={item.image}
                  alt={item.imageAlt ?? ""}
                  fill
                  style={{ objectFit: "cover" }}
                  loading="lazy"
                />
              )}
            </Box>
          ) : (
            <Box
              key={i}
              sx={{
                background: navyColor,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                p: "28px 24px",
                textAlign: "center",
              }}
            >
              <Typography
                component="h3"
                variant="heading12"
                sx={{ color: "#fff", mb: "14px", lineHeight: "normal !important" }}
              >
                {item.title}
              </Typography>
              {item.description && (
                <Typography variant="body05" sx={{ color: "#fff", lineHeight: "24px" }}>
                  {item.description}
                </Typography>
              )}
            </Box>
          ),
        )}
      </Box>

      {/* ══════════════════════════════════════════
          sm  —  2-col alternating (image|text / text|image)
      ══════════════════════════════════════════ */}
      <Box
        sx={{
          display: { xs: "none", sm: "grid", md: "none" },
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: {xs:"12px",sm:0},
        }}
      >
        {pairs.map(([imgItem, txtItem], pairIdx) => {
          const isEven = pairIdx % 2 === 0;
          const imageTile = (
            <Box
              key={`sm-img-${pairIdx}`}
              sx={{ position: "relative", height: "240px", overflow: "hidden" }}
            >
              <Image
                src={imgItem.image!} // safe — pairs loop already guards empty src
                alt={imgItem.imageAlt ?? ""}
                fill
                style={{ objectFit: "cover", objectPosition: "top center" }}
                loading="lazy"
              />
            </Box>
          );
          const textTile = (
            <Box
              key={`sm-txt-${pairIdx}`}
              sx={{
                background: navyColor,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                p: "28px 24px",
                textAlign: "center",
                minHeight: "180px",
              }}
            >
              <Typography
                component="h3"
                variant="heading12"
                sx={{ color: "#fff", mb: "14px", lineHeight: "normal !important" }}
              >
                {txtItem.title}
              </Typography>
              {txtItem.description && (
                <Typography variant="body05" sx={{ color: "#fff", lineHeight: "24px" }}>
                  {txtItem.description}
                </Typography>
              )}
            </Box>
          );
          // Even → image left, text right | Odd → text left, image right
          return isEven ? [imageTile, textTile] : [textTile, imageTile];
        })}
      </Box>

      {/* ══════════════════════════════════════════
          xs  —  1-col stacked cards (image → text)
      ══════════════════════════════════════════ */}
      <Box
        sx={{
          display: { xs: "flex", sm: "none" },
          flexDirection: "column",
          gap: "12px",
        }}
      >
        {pairs.map(([imgItem, txtItem], pairIdx) => (
          <Box key={pairIdx} sx={{ display: "flex", flexDirection: "column" }}>
            {/* aspectRatio keeps full image visible without cropping */}
            <Box
              sx={{
                position: "relative",
                width: "100%",
                aspectRatio: "4 / 3",
                overflow: "hidden",
              }}
            >
              <Image
                src={imgItem.image!} // safe — guarded in pairs loop
                alt={imgItem.imageAlt ?? ""}
                fill
                style={{ objectFit: "cover", objectPosition: "top center" }}
                loading="lazy"
              />
            </Box>
            <Box
              sx={{
                background: navyColor,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                p: "20px 16px",
                textAlign: "center",
              }}
            >
              <Typography
                component="h3"
                variant="heading12"
                sx={{ color: "#fff", mb: "14px", lineHeight: "normal !important" }}
              >
                {txtItem.title}
              </Typography>
              {txtItem.description && (
                <Typography variant="body05" sx={{ color: "#fff", lineHeight: "24px" }}>
                  {txtItem.description}
                </Typography>
              )}
            </Box>
          </Box>
        ))}
      </Box>

      {/* ── CTA Button ── */}
      {showButton && (
        <Box sx={{ textAlign: "center", mt: { xs: "32px", md: "40px" } }}>
          <Button
            component="a"
            href={buttonUrl}
            variant="contained"
            size="large"
            sx={{ fontSize: "16px", p: "20px 42px" }}
          >
            {buttonText}
          </Button>
        </Box>
      )}
    </Section>
  );
}