import { build } from 'esbuild';
import { spawnSync } from 'node:child_process';
import { rm } from 'node:fs/promises';
const names = ['werewolf', 'relay', 'live', 'contact'];
const outfiles = names.map((name) => `tests/${name}.test.bundle.mjs`);
try {
  await build({
    entryPoints: names.map((name) => `tests/${name}.test.ts`),
    bundle: true,
    format: 'esm',
    platform: 'node',
    external: ['wrangler'],
    outdir: 'tests',
    outExtension: { '.js': '.bundle.mjs' },
  });
  const child = spawnSync(process.execPath, ['--test', ...outfiles], { stdio: 'inherit' });
  process.exitCode = child.status ?? 1;
} finally {
  for (const outfile of outfiles) await rm(outfile, { force: true });
}
