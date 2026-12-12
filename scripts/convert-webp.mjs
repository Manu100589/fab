import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const ARTIFACT_DIR = 'C:/Users/pc/.gemini/antigravity/brain/d7e9a0f7-c686-41e5-aa28-af00920cb195';
const RAW_DIR = 'c:/Users/pc/Documents/FAB/raw-images';
const OUT_DIR = 'c:/Users/pc/Documents/FAB/public/images';

fs.mkdirSync(OUT_DIR, { recursive: true });

const MAPPING = [
  { src: path.join(ARTIFACT_DIR, 'hero_site_1797047807825.jpg'), out: 'hero-site.webp', width: 1920 },
  { src: path.join(ARTIFACT_DIR, 'about_engineer_1797047839272.jpg'), out: 'about-engineer.webp', width: 1200 },
  { src: path.join(ARTIFACT_DIR, 'cta_architecture_1797047855633.jpg'), out: 'cta-architecture.webp', width: 1920 },
  { src: path.join(ARTIFACT_DIR, 'exp_consultation_1797047807624.jpg'), out: 'exp-consultation.webp', width: 1000 },
  { src: path.join(ARTIFACT_DIR, 'exp_structural_1797047838786.jpg'), out: 'exp-structural.webp', width: 1000 },
  { src: path.join(ARTIFACT_DIR, 'exp_geotechnical_1797047850321.jpg'), out: 'exp-geotechnical.webp', width: 1000 },
  { src: path.join(ARTIFACT_DIR, 'exp_plans_1797047861185.jpg'), out: 'exp-plans.webp', width: 1000 },
  { src: path.join(RAW_DIR, 'exp-electrical.jpg'), out: 'exp-electrical.webp', width: 1000 },
  { src: path.join(RAW_DIR, 'exp-plumbing.jpg'), out: 'exp-plumbing.webp', width: 1000 },
  { src: path.join(RAW_DIR, 'exp-forage.jpg'), out: 'exp-forage.webp', width: 1000 },
  { src: path.join(RAW_DIR, 'exp-genie-civil.jpg'), out: 'exp-genie-civil.webp', width: 1000 },
  { src: path.join(ARTIFACT_DIR, 'real_residential_1797047827591.jpg'), out: 'real-residential.webp', width: 1400 },
  { src: path.join(ARTIFACT_DIR, 'real_commercial_1797047842826.jpg'), out: 'real-commercial.webp', width: 1400 },
  { src: path.join(ARTIFACT_DIR, 'real_civil_1797047855182.jpg'), out: 'real-civil.webp', width: 1400 },
  { src: path.join(ARTIFACT_DIR, 'real_geotech_1797047926571.jpg'), out: 'real-geotech.webp', width: 1400 },
  { src: path.join(ARTIFACT_DIR, 'real_chantier_1797047954727.jpg'), out: 'real-chantier.webp', width: 1400 },
];

for (const item of MAPPING) {
  const dest = path.join(OUT_DIR, item.out);
  await sharp(item.src)
    .resize({ width: item.width, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(dest);
  const sizeKb = Math.round(fs.statSync(dest).size / 1024);
  console.log(`Converted ${item.out} (${sizeKb} KB)`);
}

console.log('All 16 WebP images generated successfully.');
