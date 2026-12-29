import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },
  allowedDevOrigins: ["127.0.0.1"],
  async headers() {
    const llmsCache = {
      key: "Cache-Control",
      value: "public, max-age=300, s-maxage=7200, stale-while-revalidate=86400",
    };
    return [
      {
        source: "/llms.txt",
        headers: [llmsCache],
      },
      {
        source: "/llms-full.txt",
        headers: [llmsCache],
      },
    ];
  },
};

export default nextConfig;
