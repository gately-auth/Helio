#!/usr/bin/env node

/**
 * create-helio
 * Scaffolds a new Helio help center project.
 * Usage: npm create helio@latest [project-name]
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import prompts from 'prompts';
import kleur from 'kleur';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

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
      fs.copyFileSync(srcPath, destPath);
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
  log(kleur.bold().white('  ◆ Helio') + kleur.gray(' — Help Center & Documentation Template'));
  log('');

  // Project name from CLI arg or prompt
  let projectName = process.argv[2];

  if (!projectName) {
    const response = await prompts({
      type: 'text',
      name: 'projectName',
      message: 'Project name:',
      initial: 'my-docs',
      validate: v => v.trim().length > 0 || 'Project name is required',
    }, { onCancel: () => process.exit(0) });
    projectName = response.projectName;
  }

  projectName = projectName.trim();
  const targetDir = path.resolve(process.cwd(), projectName);

  // Check target directory
  if (!isEmptyDir(targetDir)) {
    const { overwrite } = await prompts({
      type: 'confirm',
      name: 'overwrite',
      message: `Directory "${projectName}" is not empty. Continue anyway?`,
      initial: false,
    }, { onCancel: () => process.exit(0) });
    if (!overwrite) {
      warn('Cancelled.');
      process.exit(0);
    }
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
    ],
    initial: 0,
  }, { onCancel: () => process.exit(0) });

  // Install dependencies?
  const { install } = await prompts({
    type: 'confirm',
    name: 'install',
    message: 'Install dependencies now?',
    initial: true,
  }, { onCancel: () => process.exit(0) });

  log('');
  info(`Scaffolding into ${kleur.white(targetDir)}`);

  // Copy template
  const templateDir = path.join(__dirname, 'template');
  copyDir(templateDir, targetDir);
  success('Template copied');

  // Update package.json name
  const pkgPath = path.join(targetDir, 'package.json');
  if (fs.existsSync(pkgPath)) {
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
    pkg.name = projectName.toLowerCase().replace(/\s+/g, '-');
    fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
    success('package.json updated');
  }

  // Rename _gitignore → .gitignore (npm strips .gitignore from published packages)
  const gitignoreSrc = path.join(targetDir, '_gitignore');
  const gitignoreDest = path.join(targetDir, '.gitignore');
  if (fs.existsSync(gitignoreSrc)) {
    fs.renameSync(gitignoreSrc, gitignoreDest);
  }

  // Install
  if (install) {
    info(`Running ${pkgManager} install...`);
    try {
      execSync(`${pkgManager} install`, { cwd: targetDir, stdio: 'inherit' });
      success('Dependencies installed');
    } catch {
      warn('Install failed — run it manually.');
    }
  }

  // Done
  log('');
  log(kleur.bold().green('  ✔ Helio project created!'));
  log('');
  log(kleur.gray('  Next steps:'));
  log('');
  if (!install) {
    log(`    ${kleur.cyan(`cd ${projectName}`)}`);
    log(`    ${kleur.cyan(`${pkgManager} install`)}`);
  } else {
    log(`    ${kleur.cyan(`cd ${projectName}`)}`);
  }
  log(`    ${kleur.cyan(`${pkgManager} run dev`)}`);
  log('');
  log(kleur.gray('  Then open ') + kleur.white('http://localhost:4321') + kleur.gray(' and start editing ') + kleur.white('src/data/config.ts'));
  log('');
  log(kleur.gray('  Docs: ') + kleur.white('https://usegately.com/docs'));
  log('');
}

main().catch(err => {
  error(err.message);
  process.exit(1);
});
