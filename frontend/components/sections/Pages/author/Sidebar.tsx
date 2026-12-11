"use client";

import Link from "next/link";
import Image from "next/image";
import { Box, Typography } from "@mui/material";

type Props = {
  authors: any[];
  excludeAuthorId?: number;
};

const API = process.env.NEXT_PUBLIC_STRAPI_URL || "";

export default function AuthorsSidebar({
  authors,
  excludeAuthorId,
}: Props) {
  const HIDDEN_AUTHOR_DOCUMENT_IDS = [
    "yt1pgxo75a086jlhn6pc6fd7",
    "ub69lkb2hahchko52gcdb52f",
  ];

  const sidebarAuthors = authors.filter((author) => {
    return (
      author.id !== excludeAuthorId &&
      !HIDDEN_AUTHOR_DOCUMENT_IDS.includes(author.documentId)
    );
  });


  return (
    <Box
      sx={{
        position: {
          xs: "static",
          lg: "sticky",
        },

        top: 110,

        mt: {
          xs: 2,
          lg: 0,
        },
      }}
    >
      {/* Heading */}

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2,

          mb: {
            xs: 2,
            md: 3,
          },

          width: {
            xs: "100%",
            lg: "calc(100% - 18px)",
          },
        }}
      >
        <Typography
          variant="heading11"
          component='h5'
          sx={{
            fontWeight: 500,
            color: "text.heading",
            whiteSpace: "nowrap",
          }}
        >
          Authors
        </Typography>

        <Box
          sx={{
            flex: 1,
            height: "2px",
            bgcolor: "pink.400",
          }}
        />
      </Box>

      {/* Authors */}

      <Box
        sx={{
          height: {
            xs: "auto",
            lg: "calc(100vh - 180px)",
          },

          overflowY: {
            xs: "visible",
            lg: "auto",
          },

          mr: {
            xs: 0,
            lg: "18px",
          },

          scrollbarWidth: 'thin',

          scrollbarColor: "#9A98B1 transparent",


          "&::-webkit-scrollbar-thumb": {
            background: "#9A98B1",
            borderRadius: "50px",
          },

          "&::-webkit-scrollbar-track": {
            background: "transparent",
          },
        }}
      >
        {sidebarAuthors.map((author: any) => {
          const image =
            author?.image?.url ||
            author?.image?.formats?.thumbnail?.url ||
            "";

          return (
            <Link
              key={author.id}
              href={`/author/${author.name.split(" ").join("-").toLowerCase()}`}
              style={{
                textDecoration: "none",
                display: "block",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: {
                    xs: 1.5,
                    sm: 2,
                    lg: "14px",
                  },

                  py: {
                    xs: 2,
                    lg: "18px",
                  },

                  borderBottom: "1px solid",
                  borderColor: "#C3C3C3",
                  transition: ".25s",
                }}
              >
                {/* Image */}

                <Box
                  sx={{
                    width: {
                      xs: 55,
                      sm: 60,
                      lg: 65,
                    },

                    height: {
                      xs: 55,
                      sm: 60,
                      lg: 65,
                    },

                    position: "relative",
                    borderRadius: "50%",
                    overflow: "hidden",
                    flexShrink: 0,
                  }}
                >
                  {image && (
                    <Image
                      src={`${API}${image}`}
                      alt={author.name}
                      fill
                      sizes="65px"
                      style={{
                        objectFit: "cover",
                      }}
                    />
                  )}
                </Box>

                {/* Info */}

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    flex: 1,
                    minWidth: 0,
                  }}
                >
                  <Typography
                    className="authorName"
                    variant="heading12"
                    component='h6'
                    sx={{
                      fontWeight: 600,
                      color: "text.heading",
                      textTransform: "capitalize",
                      fontSize: { xs: 16, lg: 18, xl: 20 },

                      lineHeight: 'normal !important',
                      whiteSpace: "normal",
                      wordBreak: "break-word",

                      transition: ".25s",
                    }}
                  >
                    {author.name}
                  </Typography>

                  <Typography
                    variant="body04"
                    component='p'
                    sx={{
                      mt: "2px",
                      color: "#667085",
                      lineHeight: 'normal !important',
                      fontSize: { xs: 15, lg: 16, xl: 18 },
                    }}
                  >
                    {author.designation}
                  </Typography>
                </Box>
              </Box>
            </Link>
          );
        })}
      </Box>
    </Box>
  );
}