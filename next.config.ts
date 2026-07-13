import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve raster images as AVIF first, WebP as fallback.
    // SVGs are served as-is (vectors don't benefit from re-encoding).
    formats: ["image/avif", "image/webp"],
    // Allow SVGs to pass through the image optimizer unmodified.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
};

export default nextConfig;
