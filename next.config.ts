import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
  async redirects() {
    return [
      // La sección institucional pasó a ser la trayectoria personal.
      { source: "/el-espacio", destination: "/trayectoria", permanent: true },
    ];
  },
};

export default nextConfig;
