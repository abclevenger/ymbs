#!/usr/bin/env node
/**
 * Generates the responsive hero image variants.
 *
 * WHY THIS EXISTS
 * ---------------
 * The homepage hero background is the mobile LCP element. The current asset is
 * a 2048x1536 JPEG that weighs 547,555 bytes. On a throttled mobile profile
 * (1.6 Mbps / 750 kbps / 150 ms RTT, 4x CPU) that single file takes ~5.3s to
 * transfer, which puts LCP at 5.7-5.9s no matter what the JavaScript does.
 *
 * The CDN ignores every resize/format parameter (?width=, ?w=, ?format=webp,
 * ?quality= all return the identical 547,555-byte JPEG), so the bytes have to
 * be reduced before upload.
 *
 * This script produces three WebP variants from the original photograph. It
 * does not alter composition, crop or colour — only resolution and compression.
 *
 * USAGE
 *   node scripts/optimize-hero-image.mjs [--out dist-hero]
 *
 * Requires ImageMagick (`convert`) or `sharp` to be available.
 *
 * AFTER RUNNING
 *   Upload the three files to the same media library that hosts the original
 *   (assets.cdn.filesafe.space / location Qox9LgP4rnP1Zvis428l), then set the
 *   URLs in src/lib/heroImage.ts. See
 *   docs/website-transformation/HERO-IMAGE-PIPELINE.md for the full procedure.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, statSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

export const HERO_SOURCE_URL =
  "https://assets.cdn.filesafe.space/Qox9LgP4rnP1Zvis428l/media/68aa1b19aca9cd247f98e5e1.jpeg";

/**
 * Target variants. `maxBytes` is the hard ceiling; quality is walked down from
 * `startQuality` until the encoded file fits, so visual quality stays as high
 * as the budget allows rather than being fixed blindly.
 */
export const HERO_VARIANTS = [
  { name: "desktop", width: 1600, maxBytes: 120 * 1024, startQuality: 82 },
  { name: "tablet", width: 1024, maxBytes: 80 * 1024, startQuality: 80 },
  { name: "mobile", width: 768, maxBytes: 50 * 1024, startQuality: 78 },
];

const outDir = resolve(
  process.cwd(),
  process.argv.includes("--out")
    ? process.argv[process.argv.indexOf("--out") + 1]
    : "dist-hero",
);

function hasConvert() {
  try {
    execFileSync("convert", ["-version"], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

async function main() {
  mkdirSync(outDir, { recursive: true });

  const sourcePath = resolve(outDir, "hero-source.jpeg");
  if (!existsSync(sourcePath)) {
    const res = await fetch(HERO_SOURCE_URL);
    if (!res.ok) throw new Error(`source download failed: ${res.status}`);
    writeFileSync(sourcePath, Buffer.from(await res.arrayBuffer()));
  }
  console.log(`source: ${statSync(sourcePath).size} bytes`);

  if (!hasConvert()) {
    console.error(
      "\nImageMagick `convert` not found. Install it, or encode the variants\n" +
        "manually with the widths/byte ceilings listed in HERO_VARIANTS.\n",
    );
    process.exit(1);
  }

  for (const variant of HERO_VARIANTS) {
    let quality = variant.startQuality;
    let outPath = resolve(outDir, `hero-${variant.name}.webp`);
    let size = Infinity;

    while (quality >= 40) {
      execFileSync("convert", [
        sourcePath,
        "-resize",
        `${variant.width}x>`,
        "-strip",
        "-quality",
        String(quality),
        outPath,
      ]);
      size = statSync(outPath).size;
      if (size <= variant.maxBytes) break;
      quality -= 4;
    }

    const ok = size <= variant.maxBytes;
    console.log(
      `${variant.name.padEnd(8)} ${String(variant.width).padStart(5)}w  ` +
        `q=${String(quality).padStart(2)}  ${String(size).padStart(7)} bytes  ` +
        `${ok ? "OK" : "OVER BUDGET"} (ceiling ${variant.maxBytes})`,
    );
  }

  console.log(`\nWrote variants to ${outDir}`);
  console.log("Next: upload them, then set the URLs in src/lib/heroImage.ts");
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
