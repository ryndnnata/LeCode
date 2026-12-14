import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
  experimental: {
    serverActions: {
      // Impor soal dari Excel mengirim banyak baris sekaligus.
      bodySizeLimit: "8mb",
    },
  },
  // Sanity Studio menggunakan styled-components, pastikan di-transpile dengan benar.
  transpilePackages: ["next-sanity", "sanity", "@sanity/vision"],
};

export default nextConfig;
