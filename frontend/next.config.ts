import type { NextConfig } from "next";

const STRAPI_HOSTNAME = "strapi-backend.azurewebsites.net";

const nextConfig: NextConfig = {
compress: false,          // ← add here (top-level). Stops Next.js gzipping; lets AFD be the sole compressor
  images: {
    unoptimized: true,
    imageSizes: [16, 32, 48, 64, 96, 128, 192, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: STRAPI_HOSTNAME,
        pathname: "/uploads/**",
      },
      {
        protocol: "http",
        hostname: STRAPI_HOSTNAME,
        pathname: "/uploads/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "1337",
        pathname: "/uploads/**",
      },
    ],
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy:
      "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
