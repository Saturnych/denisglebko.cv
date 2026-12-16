#!/usr/bin/env node
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative, extname } from "node:path";
import { createBLAKE3 } from "hash-wasm";

const distDir = new URL("../dist/", import.meta.url).pathname;

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const CONTENT_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".pdf": "application/pdf",
};

const blake3 = await createBLAKE3();
const files = walk(distDir);
const manifest = {};
const inventory = [];

for (const file of files) {
  const buf = readFileSync(file);
  blake3.init();
  blake3.update(buf);
  const hash = blake3.digest("hex").slice(0, 32);
  const rel = "/" + relative(distDir, file).split("\\").join("/");
  manifest[rel] = { hash, size: buf.byteLength };
  inventory.push({
    path: rel,
    hash,
    size: buf.byteLength,
    contentType:
      CONTENT_TYPES[extname(file).toLowerCase()] || "application/octet-stream",
    file,
  });
}

const out = {
  manifest,
  inventory: inventory.map(({ path, hash, size, contentType, file }) => ({
    path,
    hash,
    size,
    contentType,
    file,
  })),
};

const outPath = process.argv[2] || "/tmp/cf-assets.json";
writeFileSync(outPath, JSON.stringify(out));
console.log(`Wrote ${inventory.length} assets → ${outPath}`);
