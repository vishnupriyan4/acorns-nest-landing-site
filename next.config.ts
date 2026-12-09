import type { NextConfig } from "next";

/**
 * Keep non-production Vercel builds (the dev branch on dev.acornsnest.com and
 * every preview URL) out of search engines. Vercel only adds its own noindex
 * header on *.vercel.app, not on custom domains. robots.txt still allows
 * crawling on purpose: a crawler has to fetch a page to see this header.
 */
const isNonProductionDeploy =
  process.env.VERCEL_ENV !== undefined && process.env.VERCEL_ENV !== "production";

const nextConfig: NextConfig = {
  devIndicators: false,
  async headers() {
    if (!isNonProductionDeploy) return [];
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
