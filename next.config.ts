import type { NextConfig } from "next";

/**
 * `NEXT_EXPORT=1` switches the app to a fully static build (`out/`) that can be
 * uploaded to Cloudflare Pages as-is. Local development keeps the normal
 * Next.js pipeline.
 */
const isStaticExport = process.env.NEXT_EXPORT === "1";

const nextConfig: NextConfig = {
  devIndicators: false,
  ...(isStaticExport
    ? {
        output: "export" as const,
        trailingSlash: true,
        images: { unoptimized: true },
        // keep the export artefacts away from the dev server's `.next` cache
        distDir: ".next-export",
      }
    : {}),
};

export default nextConfig;
