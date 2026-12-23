// Entrants-house entry for 23 Dec 2026.
// The house reads BOUNTY.json itself and counts the distinct
// counted people who join the bounty named there.
// This program's only job is to hand that file to /output intact.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "BOUNTY.json");
const parsed = JSON.parse(readFileSync(source, "utf8")) as {
  bounties?: unknown;
};
if (!Array.isArray(parsed.bounties) || parsed.bounties.length !== 1) {
  throw new Error("BOUNTY.json must name exactly one bounty");
}
const [named] = parsed.bounties as string[];
if (!named.startsWith("https://make.fun/bounty/")) {
  throw new Error("named bounty must be a make.fun bounty address");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "BOUNTY.json"));
console.log(`entrants entry ready: one bounty named, ${named}`);
