import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'C:/Users/pc/Documents/fabimg/SEQ';
const OUT = 'c:/Users/pc/Documents/FAB/public/images/hero-seq';
fs.mkdirSync(OUT, { recursive: true });

const files = fs
  .readdirSync(SRC)
  .filter((f) => /\.jpe?g$/i.test(f))
  .sort();

let totalBytes = 0;

// Convert in parallel batches of 10 for speed
for (let i = 0; i < files.length; i += 10) {
  const batch = files.slice(i, i + 10);
  await Promise.all(
    batch.map(async (file, offset) => {
      const idx = i + offset + 1;
      const outName = `frame-${String(idx).padStart(3, '0')}.webp`;
      const dest = path.join(OUT, outName);
      await sharp(path.join(SRC, file))
        .resize({ width: 1280, withoutEnlargement: true })
        .webp({ quality: 76 })
        .toFile(dest);
      totalBytes += fs.statSync(dest).size;
    })
  );
}

console.log(
  `Converted ${files.length} frames to WebP (${(totalBytes / (1024 * 1024)).toFixed(2)} MB total).`
);
