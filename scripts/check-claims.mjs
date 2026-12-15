// Fails when the docs mention APIs or claims that do not exist (spec 017 P8-01).
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const banned = [
  [/@zylora\.function\b/, "use @zylora.fn"],
  [/\bmemory_gb\b/, "memory_gb does not exist"],
  [/\bZyloraClient\b/, "the TypeScript class is Zylora"],
  [/zylora\.Client\b/, "the Python class is zylora.Zylora"],
  [/\bQuotaExceededError\b/, "use the error codes in guides/troubleshooting"],
  [/\bA10G\b/i, "A10G is not offered"],
  [/\bzylora (deploy|invoke|logs|login|config|init)\b/, "the CLI command is zy"],
  [/sub-?300\s?ms|< ?250\s?ms|VRAM snapshot/i, "unverified cold start claim"],
  [/ghcr\.io\/zylora-dev\/runner/, "runner image is not public"],
];

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* walk(path);
    else if (/\.(mdx?|tsx?)$/.test(name)) yield path;
  }
}

let problems = 0;
for (const file of walk("content")) {
  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((line, i) => {
    for (const [pattern, why] of banned) {
      if (pattern.test(line)) {
        console.error(`${file}:${i + 1}: ${why}: ${line.trim()}`);
        problems += 1;
      }
    }
  });
}
if (problems > 0) {
  console.error(`${problems} problem(s)`);
  process.exit(1);
}
console.log("docs claims check passed");
