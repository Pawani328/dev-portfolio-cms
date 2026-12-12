import type { NextConfig } from "next";
import { adminPath } from "./src/lib/admin-path";

const nextConfig: NextConfig = {
  reactCompiler: true,
  outputFileTracingIncludes: {
    "/*": ["./data/*.json", "./public/**/*"],
  },
  async rewrites() {
    if (adminPath === "/admin") return [];
    return [
      { source: adminPath, destination: "/admin" },
      { source: `${adminPath}/:path*`, destination: "/admin/:path*" },
    ];
  },
};

export default nextConfig;
