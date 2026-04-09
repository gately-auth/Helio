/**
 * build-template.mjs
 * Copies the Helio source project into create-helio/template/
 * Run from the helpcenter-standalone root: node create-helio/build-template.mjs
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const src = path.resolve(__dirname, '..');          // helpcenter-standalone/
const dest = path.resolve(__dirname, 'template');   // create-helio/template/

// Folders and files to exclude from the template
const EXCLUDE = new Set([
  'node_modules',
  'dist',
  '.git',
  '.wrangler',
  '.astro',
  '.vscode',
  'create-helio',   // don't nest ourselves
  'scripts',
  'package-lock.json',
  '.env',
  '.env.local',
]);

function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    if (EXCLUDE.has(entry.name)) continue;
    const srcPath = path.join(from, entry.name);
    const destPath = path.join(to, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      // Rename .gitignore → _gitignore so npm doesn't strip it
      const destName = entry.name === '.gitignore' ? '_gitignore' : entry.name;
      fs.copyFileSync(srcPath, path.join(to, destName));
    }
  }
}

// Clean and rebuild
if (fs.existsSync(dest)) fs.rmSync(dest, { recursive: true, force: true });
copyDir(src, dest);

// Count files
let count = 0;
function countFiles(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    e.isDirectory() ? countFiles(path.join(dir, e.name)) : count++;
  }
}
countFiles(dest);

console.log(`✅ Template built — ${count} files copied to create-helio/template/`);
