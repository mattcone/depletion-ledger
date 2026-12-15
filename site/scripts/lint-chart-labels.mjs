#!/usr/bin/env node
// lint-chart-labels.mjs — tooltip-hygiene gate (added 2026-12-14).
//
// The invariant (user directive, Dec 14): chart HOVER LABELS render PRICE + a
// short SOURCE label (`tip`) only. The per-day `note` field is data-only
// provenance and must never be referenced in page code — rendering it leaked
// stale commentary into hover (the diesel chart's "Nth straight decline" streak
// counts, which read as nonsense weeks after the streak had moved on). And no
// `tip` may carry ephemeral running state, because a tip is a permanent per-point
// label and goes stale the moment the state moves on.
//
// Two checks, scoped to the WHOLE site source (not just one file), so the
// invariant can't be evaded by editing a different page or data file:
//   A. No `.note` property access in any page/source code under src/
//      (*.astro, *.ts, *.js, *.mjs). The `...note` italic-style-constant spread
//      is exempt — detected via a negative lookbehind so a dot-preceded ".note"
//      never matches.
//   B. No `tip` value (TS `tip: "..."` in code, JSON `"tip": "..."` in any
//      src/**/*.json) contains streak / running-state language ("straight
//      decline", "consecutive rises", "N days in a row").
//
// Exit 0 = clean; 1 = violation (prints the offending lines). Wired into
// scripts/deploy.sh as a pre-flight gate, so a violation refuses the deploy.
// Run standalone: node scripts/lint-chart-labels.mjs
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(root, "src");
const rel = (p) => p.slice(root.length + 1);

// Collect source files (*.astro/*.ts/*.js/*.mjs under src/) and JSON data files
// (*.json anywhere under src/).
const codeFiles = [];
const jsonFiles = [];
(function walk(dir) {
  for (const ent of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, ent.name);
    if (ent.isDirectory()) { walk(p); continue; }
    if (/\.(astro|ts|js|mjs)$/.test(ent.name)) codeFiles.push(p);
    else if (ent.name.endsWith(".json")) jsonFiles.push(p);
  }
})(SRC);

let fail = 0;

// --- Check A: no `.note` property access in any page/source code ---
// `(?<!\.)` excludes the `...note` style spread (whose ".note" is dot-preceded).
const NOTE_ACCESS = /(?<!\.)\.note\b/g;
for (const f of codeFiles) {
  readFileSync(f, "utf8").split("\n").forEach((line, i) => {
    NOTE_ACCESS.lastIndex = 0;
    if (NOTE_ACCESS.test(line)) {
      console.error(
        `A: ${rel(f)}:${i + 1}: code references a data \`.note\`. Tooltips must render` +
          ` \`tip\` only — the note field is data-only provenance (tooltip-hygiene rule,` +
          ` Dec 14):\n    ${line.trim()}`,
      );
      fail = 1;
    }
  });
}

// --- Check B: no ephemeral streak / running-state language in any `tip` ---
// Handles escaped quotes inside the value. TS-style in code, JSON-style in data.
const TIP_RES = [/tip:\s*"((?:[^"\\]|\\.)*)"/g, /"tip"\s*:\s*"((?:[^"\\]|\\.)*)"/g];
const EPHEMERAL = /\b(straight|consecutive)\b.*\b(rise|rises|fall|falls|decline|declines|drop|drops|gain|gains|loss|losses)\b|\bdays in a row\b/i;
for (const f of [...codeFiles, ...jsonFiles]) {
  const text = readFileSync(f, "utf8");
  for (const re of TIP_RES) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(text))) {
      if (EPHEMERAL.test(m[1])) {
        console.error(
          `B: ${rel(f)}: a \`tip\` carries ephemeral streak/running-state language` +
            ` ("${m[1]}"). A tip is a permanent per-point label and goes stale. Use a` +
            ` stable source label; streak facts belong in the per-pass stats sub-line` +
            ` and the log.`,
        );
        fail = 1;
      }
    }
  }
}

if (fail) {
  console.error(
    "\nTooltip-hygiene lint FAILED. Tooltips = price + short source tip; `note` = provenance only,\n" +
      "never rendered. Fix the above (see references/charts.md) and re-run. The deploy was NOT run.",
  );
  process.exit(1);
}
console.log(
  `tooltip-hygiene lint: PASS (${codeFiles.length} source files scanned for .note access; ` +
    `${codeFiles.length + jsonFiles.length} files scanned for ephemeral tips)`,
);
process.exit(0);
