#!/usr/bin/env node

/**
 * create-neobank
 * Scaffolds a new NeoBank AI-powered mobile banking app.
 * Usage: npm create neobank@latest [project-name]
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import prompts from 'prompts';
import kleur from 'kleur';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

main().catch(err => {
  error(err.message);
  process.exit(1);
});

// ─── Helpers ─────────────────────────────────────────────────────────────────

function log(msg) { console.log(msg); }
function success(msg) { console.log(kleur.green('  ✔ ') + msg); }
function info(msg) { console.log(kleur.cyan('  → ') + msg); }
function warn(msg) { console.log(kleur.yellow('  ! ') + msg); }
function error(msg) { console.error(kleur.red('  ✖ ') + msg); }

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      // Rename _gitignore → .gitignore, _npmrc → .npmrc (npm strips dotfiles)
      const destName = entry.name.startsWith('_') ? '.' + entry.name.slice(1) : entry.name;
      fs.copyFileSync(srcPath, path.join(dest, destName));
    }
  }
}

function isEmptyDir(dir) {
  if (!fs.existsSync(dir)) return true;
  const files = fs.readdirSync(dir).filter(f => f !== '.git');
  return files.length === 0;
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  log('');
  log(kleur.bold().white('  ◆ NeoBank') + kleur.gray(' — AI-Powered Mobile Banking App Template'));
  log(kleur.gray('    Expo · Cloudflare D1 · Workers AI'));
  log('');

  // Project name from CLI arg or prompt
  let projectName = process.argv[2];

  if (!projectName) {
    const response = await prompts({
      type: 'text',
      name: 'projectName',
      message: 'Project name:',
      initial: 'my-bank-app',
      validate: v => v.trim().length > 0 || 'Project name is required',
    }, { onCancel: () => process.exit(0) });
    projectName = response.projectName;
  }

  projectName = projectName.trim();
  const targetDir = path.resolve(process.cwd(), projectName);

  if (!isEmptyDir(targetDir)) {
    warn(`Directory "${projectName}" already exists and is not empty.`);
    const { overwrite } = await prompts({
      type: 'confirm',
      name: 'overwrite',
      message: 'Continue anyway?',
      initial: false,
    }, { onCancel: () => process.exit(0) });
    if (!overwrite) process.exit(0);
  }

  // Package manager
  const { pkgManager } = await prompts({
    type: 'select',
    name: 'pkgManager',
    message: 'Package manager:',
    choices: [
      { title: 'npm', value: 'npm' },
      { title: 'pnpm', value: 'pnpm' },
      { title: 'yarn', value: 'yarn' },
      { title: 'bun', value: 'bun' },
    ],
    initial: 0,
  }, { onCancel: () => process.exit(0) });

  // Auto-install
  const { install } = await prompts({
    type: 'confirm',
    name: 'install',
    message: `Install dependencies with ${pkgManager}?`,
    initial: true,
  }, { onCancel: () => process.exit(0) });

  log('');
  info('Scaffolding project...');

  // Copy template
  const templateDir = path.join(__dirname, 'template');
  copyDir(templateDir, targetDir);

  // Update package.json name
  const pkgPath = path.join(targetDir, 'app', 'package.json');
  if (fs.existsSync(pkgPath)) {
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
    pkg.name = projectName;
    fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
  }

  // Update worker package.json name
  const workerPkgPath = path.join(targetDir, 'worker', 'package.json');
  if (fs.existsSync(workerPkgPath)) {
    const pkg = JSON.parse(fs.readFileSync(workerPkgPath, 'utf8'));
    pkg.name = `${projectName}-worker`;
    fs.writeFileSync(workerPkgPath, JSON.stringify(pkg, null, 2) + '\n');
  }

  success('Project scaffolded!');

  // Install dependencies
  if (install) {
    info('Installing app dependencies...');
    try {
      const installCmd = pkgManager === 'npm'
        ? 'npm install --legacy-peer-deps'
        : pkgManager === 'yarn'
        ? 'yarn install'
        : `${pkgManager} install`;
      execSync(installCmd, { cwd: path.join(targetDir, 'app'), stdio: 'inherit' });
      success('App dependencies installed!');

      info('Installing worker dependencies...');
      execSync(installCmd.replace('--legacy-peer-deps', ''), {
        cwd: path.join(targetDir, 'worker'),
        stdio: 'inherit'
      });
      success('Worker dependencies installed!');
    } catch {
      warn('Dependency install failed. Run it manually.');
    }
  }

  // Done
  log('');
  log(kleur.bold().green('  ✔ NeoBank project ready!'));
  log('');
  log(kleur.bold('  Next steps:'));
  log('');
  log(kleur.gray('  1. Set up Cloudflare D1:'));
  log(`     ${kleur.cyan(`cd ${projectName}/worker`)}`);
  log(`     ${kleur.cyan('wrangler d1 create neobank-db')}`);
  log(`     ${kleur.cyan('wrangler d1 execute neobank-db --file=./schema.sql')}`);
  log('');
  log(kleur.gray('  2. Start the Worker:'));
  log(`     ${kleur.cyan('wrangler dev')}`);
  log('');
  log(kleur.gray('  3. Start the Expo app:'));
  log(`     ${kleur.cyan(`cd ../${projectName}/app`)}`);
  log(`     ${kleur.cyan('npx expo start')}`);
  log('');
  log(kleur.gray('  Docs: https://usegately.com/neobank'));
  log('');
}
