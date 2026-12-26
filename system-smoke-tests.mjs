import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import path from 'node:path';

const root = process.cwd();
const entries = await readdir(root, { withFileTypes: true });
assert.ok(entries.every(entry => !entry.isDirectory()), 'Project must have no subfolders.');
const jsFiles = entries.filter(entry => entry.isFile() && entry.name.endsWith('.js')).map(entry => path.join(root, entry.name));
for (const file of jsFiles) {
  const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
  assert.equal(result.status, 0, `${path.basename(file)} syntax error: ${result.stderr}`);
}
const jsonFiles = entries.filter(entry => entry.isFile() && entry.name.endsWith('.json')).map(entry => path.join(root, entry.name));
for (const file of jsonFiles) JSON.parse(await readFile(file, 'utf8'));
const html = await readFile(path.join(root, 'index.html'), 'utf8');
assert.match(html, /name="viewport"/);
assert.match(html, /id="navigation"/);
assert.match(html, /id="appContent"/);
assert.match(html, /src=["']app\.js["']/);
for (const page of ['dashboard','calendar','converter','holidays','events','time','settings']) {
  assert.match(html, new RegExp(`data-page="${page}"`), `Missing navigation entry: ${page}`);
}
assert.doesNotMatch(html, /data-page="(?:fasting|saints)"/);
const app = await readFile(path.join(root, 'app.js'), 'utf8');
assert.doesNotMatch(app, /renderFasting|renderSaints|data-go="(?:fasting|saints)/);
console.log(`System smoke tests passed: ${jsFiles.length} JavaScript files, ${jsonFiles.length} JSON files, flat root layout, HTML shell and seven active navigation entries.`);
