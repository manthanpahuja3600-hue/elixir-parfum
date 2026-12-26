import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  basePath: isProd ? "/elixir-parfum" : undefined,
  assetPrefix: isProd ? "/elixir-parfum" : undefined,
};

export default nextConfig;
