import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com", // Google avatars
      },
      {
        protocol: "https",
        hostname: "graph.facebook.com", // Facebook avatars
      },
      {
        protocol: "https",
        hostname: "platform-lookaside.fbsbx.com", // Facebook avatars fallback
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com", // Product mock images
      },
    ],
  },
};

export default nextConfig;