import Link from "next/link";
import Image from "next/image";
import { Box, Chip, Typography } from "@mui/material";

import { PodcastCardType } from "@/types/podcast";

type Props = {
  podcast: PodcastCardType;
  tagsHide?: boolean;
};

const getYoutubeThumbnail = (url: string,) => {
  try {
    const parsedUrl = new URL(url);

    const videoId = parsedUrl.searchParams.get("v");

    if (!videoId) {
      return "/images/placeholder.jpg";
    }

    return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  } catch {
    return "/images/placeholder.jpg";
  }
};

export default function PodcastCard({ podcast, tagsHide }: Props) {
  const thumbnail = getYoutubeThumbnail(podcast.url);

  return (
    <Link
      href={podcast.url}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        textDecoration: "none",
        color: "inherit",
        height: '100%'
      }}
    >
      <Box
        sx={{
          border: "1px solid #222466",
          borderRadius: "12px",
          overflow: "hidden",
          backgroundColor: "common.white",
          height: "100%",
          transition: "0.3s ease",
          display: "flex",
          flexDirection: "column",
          "&:hover": {
            transform: "scale(1.02)",
          },
        }}
      >
        <Box
          sx={{
            position: "relative",
            width: "100%",
            aspectRatio: "16 / 9",
          }}
        >
          <Image
            src={thumbnail}
            alt={podcast.title}
            fill
            style={{
              objectFit: "cover",
            }}
          />
        </Box>

        <Box sx={{ p: "20px 15px 15px", height: "100%", display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <Box>
            <Typography
              variant="heading12"
              component="h6"
              fontWeight={700}
              sx={{
                lineHeight: "26px",
                mb: "4px",
              }}
            >
              {podcast.title}
            </Typography>

            <Typography
              variant="body06"
              component="p"
              sx={{
                color: "primary.main",
                fontSize: "11px",
                lineHeight: "24px",
                fontWeight: 700,
                mb: 1.2,
              }}
            >
              Published on{" "}
              {new Date(podcast.podcastDate).toLocaleDateString("en-GB")}
            </Typography>

            <Typography
              variant="body06"
              component="p"
              sx={{
                fontSize: "11px",
                lineHeight: "normal",
              }}
            >
              {podcast.description}
            </Typography>
          </Box>

          {!tagsHide && podcast.tags?.length > 0 && (
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: 'center',
                gap: '5px',
                mt: 2,
                pt: 2,
                borderTop: "1px solid #ccc",
              }}
            >
              {podcast.tags.map((tag, index) => {
                const tagStyles = [
                    {
                        backgroundColor: "#ECFDF5",
                        border: "1px solid #10B981",
                    },
                    {
                        backgroundColor: "#FFFBEB",
                        border: "1px solid #F59E0B",
                    },
                    {
                        backgroundColor: "#FFE5F0",
                        border: "1px solid #FF7FB3",
                    },
                ];

                const currentStyle =
                    tagStyles[index % tagStyles.length];

                return (
                    <Typography
                        key={index}
                        variant="body08"
                        component="div"
                        sx={{
                            fontSize: "9px",
                            textTransform: "capitalize",
                            padding: "4px 6px",
                            borderRadius: "3px",
                            ...currentStyle,
                        }}
                    >
                        {tag.name}
                    </Typography>
                );
            })}
            </Box>
          )}
        </Box>
      </Box>
    </Link>
  );
}
