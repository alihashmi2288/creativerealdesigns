import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  allowedDevOrigins: [
    "**.run.app",
    "**.google.com",
    "**.googleusercontent.com",
    "**.cloudworkstations.dev",
    "127.0.0.1",
  ],
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.pravatar.cc",
      },
    ],
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  async redirects() {
    return [
      {
        source: "/services/website-design",
        destination: "/services/websites",
        permanent: true,
      },
      {
        source: "/services/website-development",
        destination: "/services/websites",
        permanent: true,
      },
      {
        source: "/services/mobile-app-design",
        destination: "/services/mobile-apps",
        permanent: true,
      },
      {
        source: "/services/mobile-app-development",
        destination: "/services/mobile-apps",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:all*(svg|jpg|png|webp|avif|mp4|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
