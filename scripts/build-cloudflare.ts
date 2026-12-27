import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';

const require = createRequire(import.meta.url);
const nextBin = require.resolve('next/dist/bin/next');
const build = spawnSync(process.execPath, [nextBin, 'build'], {
  stdio: 'inherit',
  env: {
    ...process.env,
    NEXT_STATIC_EXPORT: '1',
    NEXT_PUBLIC_QUOTE_FORMSPREE_ID: process.env.FORMSPREE_FORM_ID?.trim() ?? '',
  },
});

if (build.error) throw build.error;
process.exitCode = build.status ?? 1;
