import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  async redirects() {
    // Stara /povracaj-akcize/ stranica je spojena sa početnom; usluga više ne pokriva
    // poljoprivredu ni prevoz putnika.
    return ["povracaj-akcize", "poljoprivreda", "prevoz-putnika"].flatMap((slug) => [
      { source: `/${slug}`, destination: "/", permanent: true },
      { source: `/${slug}/`, destination: "/", permanent: true },
      { source: `/${slug}/index.html`, destination: "/", permanent: true },
    ]);
  },
};

export default nextConfig;
