// Removes the plain grey studio background from the portrait so it can sit on the dark hero.
// Flood-fills from the image edges through light, low-saturation pixels (the backdrop),
// then feathers the mask. Run with: node scripts/cutout-portrait.mjs
import sharp from "sharp";

const SRC = "src/assets/profileimg.png";
const OUT = "src/assets/portrait-cutout.png";

const { data, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;

const isBackdrop = (i) => {
  const r = data[i * 3];
  const g = data[i * 3 + 1];
  const b = data[i * 3 + 2];
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  return max - min < 22 && max > 120;
};

const bg = new Uint8Array(w * h);
const stack = [];
const push = (x, y) => {
  if (x < 0 || y < 0 || x >= w || y >= h) return;
  const i = y * w + x;
  if (bg[i] || !isBackdrop(i)) return;
  bg[i] = 1;
  stack.push(i);
};
for (let x = 0; x < w; x++) {
  push(x, 0);
  push(x, h - 1);
}
for (let y = 0; y < h; y++) {
  push(0, y);
  push(w - 1, y);
}
while (stack.length) {
  const i = stack.pop();
  const x = i % w;
  const y = (i - x) / w;
  push(x + 1, y);
  push(x - 1, y);
  push(x, y + 1);
  push(x, y - 1);
}

const alpha = Buffer.alloc(w * h);
for (let i = 0; i < w * h; i++) alpha[i] = bg[i] ? 0 : 255;

// Feather: blur the mask slightly, then tighten it so no grey halo remains.
const soft = await sharp(alpha, { raw: { width: w, height: h, channels: 1 } }).blur(1.6).linear(1.25, -50).extractChannel(0).raw().toBuffer();

await sharp(data, { raw: { width: w, height: h, channels: 3 } })
  .joinChannel(soft, { raw: { width: w, height: h, channels: 1 } })
  .png()
  .toFile(OUT);
console.log("wrote", OUT);
