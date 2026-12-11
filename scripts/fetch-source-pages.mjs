// Fetch all English pages from newsiteradar.app and save raw HTML as research evidence.
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const ORIGIN = "https://newsiteradar.app";
const OUT_DIR = path.resolve("docs/research/newsiteradar/html");
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";

function toFileName(url) {
  const rel = url.replace(`${ORIGIN}/`, "").replace(/\/$/, "") || "home";
  return `${rel.replaceAll("/", "__").replaceAll("%20", "_")}.html`;
}

async function fetchWithRetry(url, attempts = 3) {
  for (let i = 0; i < attempts; i += 1) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": UA } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.text();
    } catch (err) {
      if (i === attempts - 1) throw err;
      await new Promise((r) => setTimeout(r, 400 * (i + 1)));
    }
  }
}

const sitemap = await fetchWithRetry(`${ORIGIN}/sitemap.xml`);
const urls = [...sitemap.matchAll(/<loc>(https:\/\/newsiteradar\.app\/en\/[^<]*)<\/loc>/g)]
  .map((m) => m[1])
  .filter((u, i, a) => a.indexOf(u) === i)
  .sort();

await mkdir(OUT_DIR, { recursive: true });
await writeFile(path.resolve("docs/research/newsiteradar/en-urls.txt"), `${urls.join("\n")}\n`);

console.log(`Fetching ${urls.length} English pages...`);
let done = 0;
let failed = 0;
const queue = [...urls];

async function worker() {
  while (queue.length) {
    const url = queue.shift();
    if (!url) return;
    try {
      const html = await fetchWithRetry(url);
      await writeFile(path.join(OUT_DIR, toFileName(url)), html);
      done += 1;
    } catch (err) {
      failed += 1;
      console.error(`FAIL ${url}: ${err.message}`);
    }
  }
}

await Promise.all(Array.from({ length: 8 }, () => worker()));
console.log(`Done: ${done} fetched, ${failed} failed, ${urls.length} total.`);
