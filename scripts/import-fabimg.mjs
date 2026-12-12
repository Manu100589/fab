import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';

const SRC = 'C:/Users/pc/Documents/fabimg';
const OUT = 'c:/Users/pc/Documents/FAB/public/images/realisations';
const SCRATCH = 'C:/Users/pc/.gemini/antigravity/brain/d7e9a0f7-c686-41e5-aa28-af00920cb195/scratch';
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(SCRATCH, { recursive: true });

function walk(dir, group = 'Projet1') {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(walk(full, entry.name));
    } else if (/\.(jpg|jpeg|png|webp)$/i.test(entry.name)) {
      results.push({ full, name: entry.name, group });
    }
  }
  return results;
}

const files = walk(SRC);
const seen = new Set();
const unique = [];

for (const f of files) {
  const hash = crypto.createHash('md5').update(fs.readFileSync(f.full)).digest('hex');
  if (seen.has(hash)) {
    console.log('SKIP DUPLICATE:', f.full);
    continue;
  }
  seen.add(hash);
  unique.push(f);
}

const cols = 4;
const thumbW = 320;
const thumbH = 240;
const rows = Math.ceil(unique.length / cols);
const composites = [];

for (let i = 0; i < unique.length; i++) {
  const f = unique[i];
  const slug = `${f.group.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${String(i + 1).padStart(2, '0')}`;
  const outPath = path.join(OUT, `${slug}.webp`);
  const meta = await sharp(f.full).metadata();
  await sharp(f.full)
    .rotate()
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 84 })
    .toFile(outPath);
  const kb = Math.round(fs.statSync(outPath).size / 1024);
  console.log(`${slug}.webp | group: ${f.group} | orig: ${meta.width}x${meta.height} | webp: ${kb}KB`);

  const thumb = await sharp(f.full).rotate().resize(thumbW, thumbH, { fit: 'cover' }).toBuffer();
  const labelSvg = Buffer.from(
    `<svg width="${thumbW}" height="34"><rect width="100%" height="34" fill="rgba(11,18,56,0.86)"/><text x="10" y="22" font-family="sans-serif" font-size="16" font-weight="bold" fill="#F5B923">${slug}</text></svg>`
  );
  composites.push({ input: thumb, left: (i % cols) * thumbW, top: Math.floor(i / cols) * thumbH });
  composites.push({ input: labelSvg, left: (i % cols) * thumbW, top: Math.floor(i / cols) * thumbH });
}

const sheetPath = path.join(SCRATCH, 'fabimg-sheet.jpg');
await sharp({
  create: { width: cols * thumbW, height: rows * thumbH, channels: 3, background: { r: 11, g: 18, b: 56 } },
})
  .composite(composites)
  .jpeg({ quality: 86 })
  .toFile(sheetPath);

console.log('SHEET READY:', sheetPath, 'TOTAL UNIQUE:', unique.length);
