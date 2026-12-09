// Lightweight checks that need no dependencies: syntax of the app script, manifest/icon integrity, SW shell list.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";

let failed = false;
const fail = (m) => { console.error("FAIL:", m); failed = true; };

for (const f of ["public/assets/js/app.js", "public/assets/js/features.js"]) { try { execFileSync(process.execPath, ["--check", f], { stdio: "pipe" }); } catch (e) { fail(f + " syntax: " + e.stderr); } }

const manifest = JSON.parse(readFileSync("public/manifest.webmanifest", "utf8"));
for (const icon of [...manifest.icons, ...manifest.shortcuts.flatMap((s) => s.icons || [])]) {
  if (!existsSync("public/" + icon.src)) fail("manifest icon missing: " + icon.src);
}
const sw = readFileSync("public/service-worker.js", "utf8");
for (const [, file] of sw.matchAll(/"\.\/(assets\/[^"]+|manifest\.webmanifest)"/g)) {
  if (!existsSync("public/" + file)) fail("service worker shell file missing: " + file);
}
const app = readFileSync("public/assets/js/app.js", "utf8");
const routes = [...app.matchAll(/\["([a-z]+)","[^"]+","[^"]+","[^"]+"\]/g)].map((m) => m[1]);
if (routes.length < 10) fail("route table not found");
const featureRoutes = readdirSync("src/features").flatMap((f) => [...readFileSync("src/features/" + f, "utf8").matchAll(/^page\("([a-z]+)"/gm)].map((m) => m[1]));
routes.push(...featureRoutes);
const html = readFileSync("index.html", "utf8");
for (const [, r] of html.matchAll(/href="#\/([a-z]+)/g)) if (!routes.includes(r) && r !== "reader") fail("index.html links to unknown route: " + r);

if (failed) process.exit(1);
console.log("OK: syntax, manifest, service-worker shell and route links verified.");
