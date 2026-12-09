// Converts source images in src/assets into optimized WebP files in public/assets.
// Run with: npm run images
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const jobs = [
  // Background-free portrait made by scripts/cutout-portrait.mjs
  { src: "src/assets/portrait-cutout.png", out: "public/assets/portrait-cutout", widths: [560, 1000] },
  ...["shopping", "taskflow"].map((n) => ({
    src: `src/assets/projects/${n}.png`,
    out: `public/assets/projects/${n}`,
    widths: [640, 1200],
  })),
];

await mkdir("public/assets/projects", { recursive: true });
for (const job of jobs) {
  for (const w of job.widths) {
    const file = `${job.out}-${w}.webp`;
    await sharp(job.src).resize({ width: w, withoutEnlargement: true }).webp({ quality: 80, alphaQuality: 90 }).toFile(file);
    console.log("wrote", file);
  }
}
