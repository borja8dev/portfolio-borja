import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/Borja_Rodriguez_CV_2026.pdf",
        destination: "/Borja_Rodriguez_CV.pdf",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
