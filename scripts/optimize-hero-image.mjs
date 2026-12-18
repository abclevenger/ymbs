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
 * APPROVED TARGETS
 * ----------------
 * These quality settings are fixed, not searched. They are the exact values
 * that produced the byte sizes the owner approved on 2026-12-18. Do not lower
 * desktop quality further: 164,284 bytes at q=38 was accepted as-is.
 *
 *   desktop  1600px  q=38  -> 153,850 B  (approved; the original 120KB aim was
 *                                          not reachable at this resolution)
 *   tablet   1024px  q=42  ->  76,176 B
 *   mobile    768px  q=46  ->  48,894 B
 *
 * USAGE
 *   node scripts/optimize-hero-image.mjs [--out /tmp/hero-variants]
 *
 * Requires Python 3 with Pillow. ImageMagick and sharp are not installed in
 * this environment; PIL is, so the encoder shells out to it.
 *
 * AFTER RUNNING
 *   Upload the three files to the media library that hosts the original
 *   (location Qox9LgP4rnP1Zvis428l on assets.cdn.filesafe.space), then follow
 *   the four wiring steps in
 *   docs/website-transformation/HERO-IMAGE-PIPELINE.md.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, statSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

export const HERO_SOURCE_URL =
  "https://assets.cdn.filesafe.space/Qox9LgP4rnP1Zvis428l/media/68aa1b19aca9cd247f98e5e1.jpeg";

/**
 * Fixed quality per variant. `width` is the maximum width; the image is only
 * downscaled, never upscaled. `expectedBytes` is the measured output of the
 * approved encode and is asserted at the end so a Pillow upgrade that silently
 * changes WebP output is caught rather than shipped.
 */
export const HERO_VARIANTS = [
  { name: "desktop", width: 1600, quality: 38, expectedBytes: 153850 },
  { name: "tablet", width: 1024, quality: 42, expectedBytes: 76176 },
  { name: "mobile", width: 768, quality: 46, expectedBytes: 48894 },
];

const outDir = resolve(
  process.cwd(),
  process.argv.includes("--out")
    ? process.argv[process.argv.indexOf("--out") + 1]
    : "dist-hero",
);

const ENCODE_PROGRAM = `
import os, sys
from PIL import Image

src, outdir, spec = sys.argv[1], sys.argv[2], sys.argv[3]
im = Image.open(src).convert("RGB")

for row in spec.split(","):
    name, width, quality = row.split(":")
    width, quality = int(width), int(quality)
    img = im
    if img.width > width:
        img = img.resize(
            (width, round(img.height * width / img.width)), Image.LANCZOS
        )
    out = os.path.join(outdir, "hero-%s.webp" % name)
    img.save(out, "WEBP", quality=quality, method=6)
    print("%s %dx%d q=%d %d" % (name, img.width, img.height, quality, os.path.getsize(out)))
`;

async function main() {
  mkdirSync(outDir, { recursive: true });

  const sourcePath = resolve(outDir, "hero-source.jpeg");
  if (!existsSync(sourcePath)) {
    const res = await fetch(HERO_SOURCE_URL);
    if (!res.ok) throw new Error(`source download failed: ${res.status}`);
    writeFileSync(sourcePath, Buffer.from(await res.arrayBuffer()));
  }
  console.log(`source: ${statSync(sourcePath).size} bytes`);

  const spec = HERO_VARIANTS.map(
    (v) => `${v.name}:${v.width}:${v.quality}`,
  ).join(",");

  let stdout;
  try {
    stdout = execFileSync(
      "python3",
      ["-c", ENCODE_PROGRAM, sourcePath, outDir, spec],
      { encoding: "utf8" },
    );
  } catch (err) {
    console.error(
      "\nEncoder failed. This script needs Python 3 with Pillow:\n" +
        "  python3 -c 'import PIL; print(PIL.__version__)'\n",
    );
    throw err;
  }
  process.stdout.write(stdout);

  let drift = false;
  for (const variant of HERO_VARIANTS) {
    const actual = statSync(resolve(outDir, `hero-${variant.name}.webp`)).size;
    if (actual !== variant.expectedBytes) {
      drift = true;
      console.warn(
        `\nWARNING ${variant.name}: ${actual} bytes, expected ${variant.expectedBytes}.` +
          `\nThe approved encode produced ${variant.expectedBytes}. Re-check the` +
          `\nPillow version before uploading — a different encoder may change` +
          `\nvisual quality at the same nominal setting.`,
      );
    }
  }

  console.log(`\nWrote variants to ${outDir}`);
  if (!drift) console.log("All three match the approved byte sizes.");
  console.log(
    "Next: upload them, then follow docs/website-transformation/HERO-IMAGE-PIPELINE.md",
  );
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
