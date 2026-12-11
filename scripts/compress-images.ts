import sharp from "sharp";
import { readdir, stat, mkdir, writeFile } from "node:fs/promises";
import { join, relative, extname } from "node:path";

const PUBLIC_DIR = join(process.cwd(), "public");
const COMPRESSED_DIR = join(process.cwd(), ".compressed-images");

const IMAGE_EXTENSIONS = new Set([".png", ".jpg", ".jpeg"]);
const MAX_WIDTH = 1200;
const WEBP_QUALITY = 80;

async function collectImages(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectImages(full)));
    } else if (IMAGE_EXTENSIONS.has(extname(entry.name).toLowerCase())) {
      files.push(full);
    }
  }
  return files;
}

async function compressImage(src: string): Promise<{ src: string; dest: string; originalSize: number; compressedSize: number }> {
  const relPath = relative(PUBLIC_DIR, src);
  const destPath = join(COMPRESSED_DIR, relPath.replace(extname(relPath), ".webp"));
  const originalSize = (await stat(src)).size;

  await mkdir(join(COMPRESSED_DIR, relative(PUBLIC_DIR, join(src, ".."))), { recursive: true });

  const buffer = await sharp(src)
    .rotate()
    .resize({ width: MAX_WIDTH, withoutEnlargement: true, fit: "inside" })
    .webp({ quality: WEBP_QUALITY, effort: 6 })
    .toBuffer();

  await writeFile(destPath, buffer);

  return {
    src: relPath,
    dest: relative(COMPRESSED_DIR, destPath),
    originalSize,
    compressedSize: buffer.length,
  };
}

async function main() {
  console.log("Scanning public/ for images...");
  const images = await collectImages(PUBLIC_DIR);

  if (images.length === 0) {
    console.log("No images found to compress.");
    return;
  }

  console.log(`Found ${images.length} images. Compressing to WebP...`);
  await mkdir(COMPRESSED_DIR, { recursive: true });

  const results = await Promise.all(images.map(compressImage));

  let totalOriginal = 0;
  let totalCompressed = 0;

  for (const r of results) {
    const savings = ((1 - r.compressedSize / r.originalSize) * 100).toFixed(1);
    console.log(`  ${r.src} → ${r.dest} (${(r.originalSize / 1024).toFixed(0)}KB → ${(r.compressedSize / 1024).toFixed(0)}KB, -${savings}%)`);
    totalOriginal += r.originalSize;
    totalCompressed += r.compressedSize;
  }

  const totalSavings = ((1 - totalCompressed / totalOriginal) * 100).toFixed(1);
  console.log(`\nDone! ${results.length} images compressed.`);
  console.log(`Total: ${(totalOriginal / 1024).toFixed(0)}KB → ${(totalCompressed / 1024).toFixed(0)}KB (-${totalSavings}%)`);
  console.log(`Output: ${COMPRESSED_DIR}`);
}

main().catch(console.error);
