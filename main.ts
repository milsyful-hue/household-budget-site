// HomeBudget hand-in (Node 22+, standard library only).
//
// The site is plain static files in app/ next to this file, plus the four
// real screenshots in screenshots/. This program hands them in: it copies
// both folders into the output directory and writes dossier.json there,
// the summary the judge reads, using the vendored make.fun library.
// vendor/makefun-frontend.ts must stay exactly as the kit shipped it —
// the scorer rebuilds the dossier with its own copy and compares bytes.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outDir, 'app'), { recursive: true });

const shotsDir = join(outDir, 'screenshots');
mkdirSync(shotsDir, { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), shotsDir, { recursive: true });
}

// Caps mirror the gate so a bad hand-in fails loudly here instead of
// silently at the scorer: at most 4 screenshots of 256 KiB, app/ at most
// 993 files and 16 MiB, dossier text at most 160 KiB.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);

const dossierStat = statSync(join(outDir, 'dossier.json'));
if (dossierStat.size === 0) throw new Error('dossier.json came out empty');
if (!existsSync(join(outDir, 'app', 'index.html'))) {
  throw new Error('app/index.html is missing from the output');
}
const shotFiles = readdirSync(shotsDir).filter((name) => !name.startsWith('.'));
if (shotFiles.length < 3 || shotFiles.length > 4) {
  throw new Error(`expected 3 or 4 screenshots, found ${shotFiles.length}`);
}
for (const name of shotFiles) {
  if (statSync(join(shotsDir, name)).size > 262144) {
    throw new Error(`screenshot ${name} is over the 256 KiB cap`);
  }
}
console.log(
  `handed in ${shotFiles.length} screenshots, dossier.json is ${dossierStat.size} bytes`,
);
