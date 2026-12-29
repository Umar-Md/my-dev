import type { NextConfig } from "next";
const staticExport = process.env.NEXT_OUTPUT === "export";
const config: NextConfig = {
  output: staticExport ? "export" : undefined,
  trailingSlash: staticExport,
  basePath: process.env.NEXT_BASE_PATH || undefined,
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: { optimizePackageImports: ["lucide-react"] },
};
export default config;
