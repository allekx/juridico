/**
 * Falha o build se algum fonte .ts/.tsx/.js/.jsx nao for UTF-8 valido.
 * Evita o erro generico da Vercel: "stream did not contain valid UTF-8".
 */

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const SCAN_DIRS = ["src", "prisma", "scripts"];
const EXT = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"]);

async function walk(dir, out = []) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === "node_modules" || e.name === ".next") continue;
      await walk(full, out);
    } else if (EXT.has(path.extname(e.name))) {
      out.push(full);
    }
  }
  return out;
}

function isValidUtf8(buf) {
  try {
    new TextDecoder("utf-8", { fatal: true }).decode(buf);
    return true;
  } catch {
    return false;
  }
}

const files = [];
for (const d of SCAN_DIRS) {
  await walk(path.join(ROOT, d), files);
}

const bad = [];
for (const file of files) {
  const buf = await readFile(file);
  if (!isValidUtf8(buf)) {
    bad.push(path.relative(ROOT, file));
  }
}

if (bad.length > 0) {
  console.error("\n[verify-utf8] Arquivos com encoding invalido (use UTF-8 sem BOM):\n");
  for (const f of bad) console.error(`  - ${f}`);
  console.error(
    "\nDica: salve como UTF-8 no editor; evite copiar travessao/em-dash de Word;\n" +
      "em arquivos sensiveis prefira ASCII ou reescreva o arquivo inteiro.\n"
  );
  process.exit(1);
}

console.log(`[verify-utf8] OK (${files.length} arquivos)`);