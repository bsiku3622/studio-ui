#!/usr/bin/env node
// Build docs API — mirrors docs/ to workspace/app/public/docs/api/.
//
// Catalog convention: if a .md file has a sibling directory with the same
// basename (e.g. `atoms.md` + `atoms/`), the output catalog is the source
// content followed by all children concatenated. The individual child files
// remain reachable at their nested paths for targeted lookup.
//
// URL scheme (when deployed):
//   /docs/api/{path}.md          → raw markdown (catalogs include children)
//   /docs/api/{path}/{name}.md   → individual nested file

import { readFile, writeFile, mkdir, readdir, copyFile, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "../..");
const DOCS_SRC = path.join(REPO_ROOT, "docs");
const API_OUT = path.join(REPO_ROOT, "workspace/app/public/docs/api");

async function listDir(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  const dirs = [];
  for (const e of entries) {
    if (e.name.startsWith(".")) continue;
    if (e.isDirectory()) dirs.push(e.name);
    else if (e.isFile() && e.name.endsWith(".md")) files.push(e.name);
  }
  files.sort();
  dirs.sort();
  return { files, dirs };
}

async function bundleDirectory(dir, urlPrefix) {
  const { files, dirs } = await listDir(dir);
  const parts = [];

  for (const name of files) {
    const raw = await readFile(path.join(dir, name), "utf-8");
    parts.push(`<!-- ${urlPrefix}/${name} -->\n\n${raw.trim()}`);
  }
  for (const subName of dirs) {
    const subDir = path.join(dir, subName);
    const subUrl = `${urlPrefix}/${subName}`;
    const subContent = await bundleDirectory(subDir, subUrl);
    if (subContent) parts.push(subContent);
  }

  return parts.length > 0 ? parts.join("\n\n---\n\n") : "";
}

async function processDir(srcDir, outDir, urlPrefix) {
  await mkdir(outDir, { recursive: true });
  const { files, dirs } = await listDir(srcDir);
  const dirSet = new Set(dirs);

  for (const name of files) {
    const base = name.replace(/\.md$/, "");
    const srcPath = path.join(srcDir, name);
    const outPath = path.join(outDir, name);
    const raw = await readFile(srcPath, "utf-8");

    if (dirSet.has(base)) {
      const siblingDir = path.join(srcDir, base);
      const childUrlPrefix = `${urlPrefix}/${base}`;
      const childBundle = await bundleDirectory(siblingDir, childUrlPrefix);
      const merged =
        raw.trim() +
        "\n\n---\n\n" +
        `<!-- Below: all documents under ${childUrlPrefix}/ inlined for full context. -->\n\n` +
        childBundle +
        "\n";
      await writeFile(outPath, merged);
    } else {
      await writeFile(outPath, raw);
    }
  }

  for (const subName of dirs) {
    await processDir(
      path.join(srcDir, subName),
      path.join(outDir, subName),
      `${urlPrefix}/${subName}`,
    );
  }
}

async function main() {
  if (!existsSync(DOCS_SRC)) {
    console.error(`docs source not found: ${DOCS_SRC}`);
    process.exit(1);
  }
  if (existsSync(API_OUT)) await rm(API_OUT, { recursive: true });
  await mkdir(API_OUT, { recursive: true });

  await processDir(DOCS_SRC, API_OUT, "/docs/api");

  const llmsSrc = path.join(REPO_ROOT, "llms.txt");
  if (existsSync(llmsSrc)) {
    await copyFile(llmsSrc, path.join(API_OUT, "llms.txt"));
    await copyFile(llmsSrc, path.join(REPO_ROOT, "workspace/app/public/llms.txt"));
  }

  let total = 0;
  async function count(dir) {
    const entries = await readdir(dir, { withFileTypes: true });
    for (const e of entries) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) await count(full);
      else if (e.isFile()) total++;
    }
  }
  await count(API_OUT);

  console.log(`docs API built → ${path.relative(REPO_ROOT, API_OUT)}`);
  console.log(`  total files emitted: ${total}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
