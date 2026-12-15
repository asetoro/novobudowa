import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

/**
 * Static build for Cloudflare Pages.
 * Produces `out/` (HTML + assets) which is what `wrangler pages deploy` uploads.
 *
 * `next.config.ts` keeps the export build in `.next-export` so the dev server
 * cache is not overwritten. Copy it to `out/` after a successful build.
 */
process.env.NEXT_EXPORT = "1";

const npx = process.platform === "win32" ? "npx.cmd" : "npx";
const child = spawn(npx, ["next", "build"], {
  stdio: "inherit",
  env: process.env,
  shell: process.platform === "win32",
});

child.on("exit", (code) => {
  if (code !== 0) {
    process.exit(code ?? 1);
  }

  const exportDir = path.resolve(".next-export");
  const outDir = path.resolve("out");

  if (!fs.existsSync(exportDir)) {
    console.error(`Static export directory not found: ${exportDir}`);
    process.exit(1);
  }

  fs.rmSync(outDir, { recursive: true, force: true });
  fs.cpSync(exportDir, outDir, { recursive: true });
  console.log("Copied static export to out/");
  process.exit(0);
});
