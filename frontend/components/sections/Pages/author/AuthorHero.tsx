"use client";

import Image from "next/image";
import Link from "next/link";

import {
  Avatar,
  Box,
  Chip,
  Container,
  Typography,
} from "@mui/material";

const API = process.env.NEXT_PUBLIC_STRAPI_URL || "";

type Props = {
  author: any;
  articlesCount: number;
};

export default function AuthorHero({
  author,
  articlesCount,
}: Props) {
  const image =
    author?.image?.url ||
    author?.image?.formats?.large?.url ||
    author?.image?.formats?.medium?.url ||
    "";

  return (
    <Box
      sx={{
        bgcolor: "#FFF3F7",
        py: {
          xs: 4,
          md: 6,
        },
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            bgcolor: "#fff",
            borderRadius: {
              xs: "18px",
              md: "24px",
            },
            boxShadow: "0px 8px 28px rgba(0,0,0,.06)",

            px: {
              xs: 3,
              sm: 5,
              md: 5,
              lg: "72px",
            },

            py: {
              xs: 4,
              sm: 5,
              md: "22px",
            },

            display: "flex",

            flexDirection: {
              xs: "column",
              md: "row",
            },

            alignItems: {
              xs: "center",
              md: "center",
            },

            gap: {
              xs: 5,
              sm: 6,
              md: 4,
            },
          }}
        >
          {/* IMAGE */}

          <Avatar
            sx={{
              width: {
                xs: 250,
                sm: 300,
                md: 250,
                lg: 300
              },

              height: {
                xs: 250,
                sm: 300,
                md: 250,
                lg: 300
              },

              position: "relative",

              flexShrink: 0,

              borderRadius: "50%",
            }}
          >
            {image && (
              <Image
                src={`${API}${image}`}
                alt={author.name}
                fill
                sizes="300px"
                style={{
                  objectFit: "cover",
                }}
              />
            )}
          </Avatar>

          {/* CONTENT */}

          <Box
            sx={{
              flex: 1,
              width: "100%",
            }}
          >
            {/* Name + Chip */}

            <Box
              sx={{
                display: "flex",

                flexDirection: {
                  xs: "column",
                  sm: "row",
                },

                justifyContent: "space-between",

                alignItems: {
                  xs: "flex-start",
                  sm: "center",
                },

                gap: { xs: 0, md: 2 },
              }}
            >
              <Box
                sx={{
                  flex: 1,
                  minWidth: 0,
                }}
              >
                <Typography
                  variant="heading07"
                  component='h1'
                  sx={{
                    fontWeight: 500,
                    lineHeight: 1.15,

                    fontSize: {
                      xs: "28px",
                      md: "30px",
                      lg: "40px",
                    },
                  }}
                >
                  {author.name}
                </Typography>

                {author.designation && (
                  <Typography
                    variant="body05"
                    component='p'
                    sx={{
                      mt: {xs: 0.5, lg: 1},
                      color: "#F3185B",
                      display: "block",
                      fontSize: {xs: 14, md: 14, lg: 16}
                    }}
                  >
                    {author.designation}
                  </Typography>
                )}
              </Box>

              <Chip
                label={`${articlesCount} Articles`}
                sx={{
                  bgcolor: "#CDE5FF",
                  color: "#031621",
                  fontWeight: 600,
                  borderRadius: "8px",

                  flexShrink: 0,

                  mt: {
                    xs: 2,
                    sm: 0,
                    md: "4px",
                  },

                  alignSelf: {
                    xs: "flex-start",
                    sm: "center",
                  },
                  fontSize: {xs: 12, md: 14},
                }}
              />
            </Box>

            {/* Divider */}

            <Box
              sx={{
                borderBottom: "1px solid #031621",
                mt: 2,
                mb: 3,
              }}
            />
            {/* Description */}

            {author.description && (
              <Typography
                variant="body05"
                component='p'
                sx={{
                  color: "#505050",
                  lineHeight: {
                    xs: "24px",
                    md: "24px",
                    lg: "24px",
                  },
                  fontSize: {xs: 14, md: 14, lg: 16},
                  whiteSpace: "pre-line",
                  textAlign: "left",
                }}
              >
                {author.description}
              </Typography>
            )}

            {/* LinkedIn */}

            {author.LinkedinUrl && (
              <Box
                sx={{
                  mt: {xs: 3, lg: 4},
                  display: "flex",
                  justifyContent: "flex-start",
                }}
              >
                <Link
                  href={author.LinkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <Image
                    src="/Linkedin.svg"
                    alt="LinkedIn"
                    width={36}
                    height={36}
                  />

                  <Typography
                    variant="body05"
                    sx={{
                      color: "#031621",
                      fontWeight: 400,
                    }}
                  >
                    LinkedIn
                  </Typography>
                </Link>
              </Box>
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}