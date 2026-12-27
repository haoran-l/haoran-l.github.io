// Refresh the published static references without changing page or PDF URLs.
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const check = process.argv.includes("--check");
const read = file => readFileSync(file, "utf8").replace(/\r\n/g, "\n");
const versions = new Map();

function refresh(file, references) {
  const path = join(root, file);
  const before = read(path);
  const after = before.replace(references, (_, prefix, asset) => {
    const target = resolve(dirname(path), asset);
    if (!versions.has(target)) {
      versions.set(target, createHash("sha256").update(read(target)).digest("hex").slice(0, 12));
    }
    return prefix + asset + "?v=" + versions.get(target);
  });
  if (before === after) return;
  if (check) {
    console.error("Stale asset references:", file);
    process.exitCode = 1;
  } else {
    writeFileSync(path, after);
    console.log("Versioned", file);
  }
}

// Update dependencies before fingerprinting the viewer module that imports them.
refresh("assets/js/cv.js", /(")(\.\/pdfjs\/[\w.-]+\.js)(?:\?v=[\w.-]+)?(?=")/g);
for (const folder of ["", "hikes", "zh"]) {
  for (const file of readdirSync(join(root, folder))) {
    if (!file.endsWith(".html")) continue;
    refresh(join(folder, file), /((?:src|href)=")((?:\.\.\/)?assets\/(?:css|js)\/[\w.-]+\.(?:css|js))(?:\?v=[\w.-]+)?(?=")/g);
  }
}
