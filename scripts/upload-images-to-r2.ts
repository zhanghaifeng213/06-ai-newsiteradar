import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { readdir, stat, readFile } from "node:fs/promises";
import { join, relative, extname } from "node:path";

const COMPRESSED_DIR = join(process.cwd(), ".compressed-images");
const R2_BUCKET_PREFIX = "images";

const CONTENT_TYPES: Record<string, string> = {
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
};

function getR2Client() {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const accessKeyId = process.env.R2_ACCESS_KEY_ID;
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;

  if (!accountId || !accessKeyId || !secretAccessKey) {
    throw new Error(
      "Missing env vars: CLOUDFLARE_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY\n" +
      "Create an R2 API token in Cloudflare dashboard."
    );
  }

  return new S3Client({
    region: "auto",
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    credentials: { accessKeyId, secretAccessKey },
  });
}

async function collectFiles(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectFiles(full)));
    } else {
      files.push(full);
    }
  }
  return files;
}

async function uploadFile(client: S3Client, filePath: string): Promise<void> {
  const relPath = relative(COMPRESSED_DIR, filePath);
  const key = `${R2_BUCKET_PREFIX}/${relPath}`;
  const ext = extname(filePath).toLowerCase();
  const contentType = CONTENT_TYPES[ext] || "application/octet-stream";
  const body = await readFile(filePath);

  await client.send(
    new PutObjectCommand({
      Bucket: process.env.R2_BUCKET_NAME || "newsiteradar-images",
      Key: key,
      Body: body,
      ContentType: contentType,
      CacheControl: "public, max-age=31536000, immutable",
    })
  );

  const size = (await stat(filePath)).size;
  console.log(`  Uploaded ${key} (${(size / 1024).toFixed(0)}KB)`);
}

async function main() {
  const client = getR2Client();

  console.log("Scanning compressed images...");
  const files = await collectFiles(COMPRESSED_DIR);

  if (files.length === 0) {
    console.log("No files found. Run 'npm run images:compress' first.");
    return;
  }

  console.log(`Uploading ${files.length} files to R2...`);

  for (const file of files) {
    await uploadFile(client, file);
  }

  console.log(`\nDone! ${files.length} files uploaded to R2.`);
}

main().catch(console.error);
