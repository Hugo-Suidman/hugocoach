import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // TEMPORARY: short shareable link to the free Reflection Booklet PDF
  async redirects() {
    return [
      {
        source: "/reflection",
        destination: "/downloads/Hugo_Suidman_Reflection_Booklet_2026.pdf",
        permanent: false,
      },
      {
        // old file name, kept so links shared before the rename still work
        source: "/downloads/Reflection-Booklet-2026-2027.pdf",
        destination: "/downloads/Hugo_Suidman_Reflection_Booklet_2026.pdf",
        permanent: false,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "1337",
      },
    ],
  },
};

export default nextConfig;
