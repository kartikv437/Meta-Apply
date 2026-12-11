import { Box, Typography } from "@mui/material";
import Image from "next/image";

type Props = {
  content: string;
};

export default function CheckListContent({ content }: Props) {
  const raw = content || "";

  const segments = raw
    .split(/(<[^>]+>.*?<\/[^>]+>)/g)
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <>
      {segments.map((segment, segIndex) => {
        if (/^<[^>]+>.*<\/[^>]+>$/.test(segment)) {
          return (
            <Box
              key={`html-${segIndex}`}
              sx={{ color: "#554E4E", mb: 2 }}
              dangerouslySetInnerHTML={{ __html: segment }}
            />
          );
        }

        const lines = segment
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean);

        return lines.map((block, index) => {
          const checklistMatch = block.match(/^\*\*(.+?)\*\*\s*-\s*(.+)$/);

          if (checklistMatch) {
            const [, title, description] = checklistMatch;

            return (
              <Box
                key={`${segIndex}-${index}`}
                display="flex"
                alignItems="flex-start"
                mb={2}
                sx={{ minWidth: 0 }}
              >
                <Box
                  sx={{
                    width: 20,
                    height: 20,
                    position: "relative",
                    mr: 1.5,
                    mt: "4px",
                    flexShrink: 0,
                  }}
                >
                  <Image
                    src="/green-circle-check.svg"
                    alt="check"
                    fill
                    style={{ objectFit: "contain" }}
                  />
                </Box>

                <Typography
                  variant="body05"
                  component="p"
                  sx={{
                    color: "#554E4E",
                    minWidth: 0,
                    overflowWrap: "anywhere",
                  }}
                >
                  <Typography
                    component="strong"
                    variant="body05"
                    sx={{ color: "text.secondary", fontWeight: 600 }}
                  >
                    {title}
                  </Typography>{" "}
                  - {description}
                </Typography>
              </Box>
            );
          }

          const plainListMatch = block.match(/^-\s+(.+)$/);

          if (plainListMatch) {
            const [, text] = plainListMatch;

            return (
              <Box
                key={`${segIndex}-${index}`}
                display="flex"
                alignItems="flex-start"
                mb={2}
                sx={{ minWidth: 0 }}
              >
                <Box
                  sx={{
                    width: 20,
                    height: 20,
                    position: "relative",
                    mr: 1.5,
                    mt: "4px",
                    flexShrink: 0,
                  }}
                >
                  <Image
                    src="/green-circle-check.svg"
                    alt="check"
                    fill
                    style={{ objectFit: "contain" }}
                  />
                </Box>

                <Typography
                  variant="body05"
                  component="p"
                  sx={{
                    color: "#554E4E",
                    minWidth: 0,
                    overflowWrap: "anywhere",
                  }}
                >
                  {text}
                </Typography>
              </Box>
            );
          }

          const isHeadingOnly = /^\*\*(.+?)\*\*$/.test(block);
          if (isHeadingOnly) {
            const heading = block.replace(/^\*\*(.+?)\*\*$/, "$1");
            return (
              <Typography
                key={`${segIndex}-${index}`}
                variant="heading14"
                component="h4"
                sx={{ color: "text.primary", mb: 1.5 }}
              >
                {heading}
              </Typography>
            );
          }

          return (
            <Typography
              key={`${segIndex}-${index}`}
              variant="body05"
              component="p"
              sx={{ color: "#554E4E", mb: 2, overflowWrap: "anywhere" }}
            >
              {block}
            </Typography>
          );
        });
      })}
    </>
  );
}
