// The Product Photo Prompt Formula — make.fun entry.
// Writes one reusable fill-in AI image prompt formula (template + filled
// example, under 120 words) to entry.txt in the output directory.
// No network. Output dir: $MAKEFUN_OUTPUT_DIR, else argv[2], else /output.
// The output directory is created only if missing; it is never deleted
// or recreated (it belongs to the grader).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "FORMULA (swap only [PRODUCT]): Studio e-commerce photo of [PRODUCT]. LIGHT: 45-degree softbox camera-left at 2:1, white bounce card right. BACKGROUND: seamless warm-white #F7F3EC, soft contact shadow under base. ANGLE: three-quarter, 30 degrees above, centred, fills 70% of square frame, headroom above. LENS: 85mm, f/8, ISO 100, surface detail tack-sharp. STYLE: true-to-life colour, matte catalogue, no props, hands, added text or blown highlights.",
  "EXAMPLE: Studio e-commerce photo of a matte sage-green ceramic mug, speckled glaze, unglazed foot ring, handle right, rim ellipse visible. Same locked LIGHT, BACKGROUND, ANGLE, LENS, STYLE; contact shadow under foot ring, sage colour exact.",
].join("\n");

// Gate guard: 1-780 characters and under 120 words, or fail loudly.
const words = entry.split(/\s+/).length;
if (entry.length < 1 || entry.length > 780 || words >= 120) {
  throw new Error(`entry out of gate: ${entry.length} chars, ${words} words`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.argv[2] || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} characters to ${join(outDir, "entry.txt")}`);
