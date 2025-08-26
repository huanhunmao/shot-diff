
import fs from 'fs';
import path from 'path';

export function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

export function writeJSON(p, data) {
  fs.writeFileSync(p, JSON.stringify(data, null, 2), 'utf8');
}

export function readJSON(p, def = null) {
  try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return def; }
}

export function fileExists(p) {
  try { fs.accessSync(p); return true; } catch { return false; }
}

export function listPng(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter(f => f.endsWith('.png'));
}

export function resolveShotsDir(cwd) {
  const shots = path.join(cwd, 'shots');
  ensureDir(shots);
  ['baseline', 'current', 'diff', 'tmp'].forEach(d => ensureDir(path.join(shots, d)));
  return shots;
}
