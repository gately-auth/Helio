#!/usr/bin/env node
import { execSync } from 'child_process';
import { cpSync, existsSync, mkdirSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import readline from 'readline';

const __dirname = dirname(fileURLToPath(import.meta.url));

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((res) => rl.question(q, res));

async function main() {
  console.log('\n🌟  Helio 1.1 — Next.js Documentation Template\n');

  const name = (await ask('Project name (helio-docs): ')).trim() || 'helio-docs';
  rl.close();

  const dest = resolve(process.cwd(), name);
  if (existsSync(dest)) {
    console.error(`\n❌  Directory "${name}" already exists.\n`);
    process.exit(1);
  }

  console.log(`\n📁  Creating project in ./${name}…`);
  mkdirSync(dest, { recursive: true });
  cpSync(resolve(__dirname, 'template'), dest, { recursive: true });

  console.log('📦  Installing dependencies…');
  execSync('npm install', { cwd: dest, stdio: 'inherit' });

  console.log(`
✅  Done! Your Helio 1.1 project is ready.

   cd ${name}
   npm run dev

Open http://localhost:3000 and start editing src/data/config.ts
`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
