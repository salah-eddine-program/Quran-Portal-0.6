// Single source of truth: public/ (assets, manifest, service worker) and index.html.
// Copies them to every place the project ships them, or verifies they are in sync.
//   node scripts/sync-assets.mjs          -> write copies
//   node scripts/sync-assets.mjs --check  -> exit 1 if any copy has drifted
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const check = process.argv.includes("--check");
const root = resolve(".");
const norm = (buf) => Buffer.from(buf.toString("latin1").replace(/\r\n/g, "\n"), "latin1");
const isText = (f) => /\.(css|js|svg|webmanifest|html|mjs|json)$/.test(f);

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const jobs = [];
const add = (from, to) => jobs.push([resolve(root, from), resolve(root, to)]);
for (const file of walk(resolve(root, "public/assets"))) {
  const rel = file.slice(resolve(root, "public").length + 1);
  for (const target of ["", "HTML-Portable/", "out/"]) {
    if (target === "out/" && !existsSync(resolve(root, "out"))) continue;
    add("public/" + rel, target + rel);
  }
}
for (const name of ["manifest.webmanifest", "service-worker.js"]) {
  for (const target of ["", "HTML-Portable/", "out/"]) {
    if (target === "out/" && !existsSync(resolve(root, "out"))) continue;
    add("public/" + name, target + name);
  }
}
add("index.html", "HTML-Portable/index.html");

const globalsCss = Buffer.from(readFileSync(resolve(root, "public/assets/css/styles.css"), "utf8").replace(/\r\n/g, "\n") + "\n" + readFileSync(resolve(root, "public/assets/css/features.css"), "utf8").replace(/\r\n/g, "\n"));
let drift = 0, written = 0;
for (const [from, to] of jobs) {
  const src = readFileSync(from);
  const dst = existsSync(to) ? readFileSync(to) : null;
  const same = dst && (isText(from) ? norm(src).equals(norm(dst)) : src.equals(dst));
  if (same) continue;
  if (check) { drift++; console.error("out of sync:", to.slice(root.length + 1)); continue; }
  mkdirSync(dirname(to), { recursive: true });
  writeFileSync(to, src);
  written++;
}
if (check) {
  if (drift) { console.error(`${drift} file(s) drifted. Run: npm run sync`); process.exit(1); }
  const g = resolve(root, "src/app/globals.css");
  if (!existsSync(g) || !norm(readFileSync(g)).equals(globalsCss)) { console.error("out of sync: src/app/globals.css"); process.exit(1); }
  console.log(`All ${jobs.length + 1} copies are in sync with public/.`);
} else {
  writeFileSync(resolve(root, "src/app/globals.css"), globalsCss);
  console.log(`Synced ${written} file(s); ${jobs.length - written} already up to date.`);
}
