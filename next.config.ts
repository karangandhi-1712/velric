import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/velric",
  images: { unoptimized: true },
};

export default nextConfig;
