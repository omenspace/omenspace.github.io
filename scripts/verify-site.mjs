import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HTML_FILES = ['index.html', 'download.html', 'guide.html', 'legal.html'];
let failures = 0;

function assert(cond, msg) {
  if (!cond) {
    console.error('FAIL:', msg);
    failures++;
  }
}

// 1. Check required files exist
for (const f of [...HTML_FILES, 'sitemap.xml', 'robots.txt', 'assets/css/style.css', 'assets/js/main.js', 'assets/js/i18n.js', 'assets/js/boards-data.js', 'assets/js/release-data.js', 'assets/js/docs-data.js']) {
  assert(fs.existsSync(path.join(ROOT, f)), `Missing required file: ${f}`);
}

// 2. Check local asset references in HTML files
for (const htmlFile of HTML_FILES) {
  const html = fs.readFileSync(path.join(ROOT, htmlFile), 'utf8');
  const refs = [...html.matchAll(/(?:src|href)="([^"#?]+)(?:\?[^"#]*)?(?:#[^"]*)?"/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (/^(https?:|mailto:|data:)/.test(ref) || ref === '') continue;
    const target = path.join(ROOT, ref);
    assert(fs.existsSync(target), `${htmlFile}: broken local reference "${ref}"`);
  }
}

// 3. Check 5-language i18n parity
const i18nCtx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/js/i18n.js'), 'utf8'), i18nCtx);
const i18n = i18nCtx.window.OMEN_I18N || {};
const langs = Object.keys(i18n);
assert(langs.length === 5, `Expected 5 languages, found ${langs.join(',')}`);
const baseKeys = Object.keys(i18n.en || {}).sort();
for (const l of langs) {
  const keys = Object.keys(i18n[l] || {}).sort();
  const missing = baseKeys.filter((k) => !keys.includes(k));
  assert(missing.length === 0, `Language ${l} missing keys: ${missing.join(', ')}`);
}

// 4. Check boards-data.js, release-data.js, docs-data.js
const dataCtx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/js/boards-data.js'), 'utf8'), dataCtx);
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/js/release-data.js'), 'utf8'), dataCtx);
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/js/docs-data.js'), 'utf8'), dataCtx);
assert(dataCtx.window.OMEN_BOARDS && dataCtx.window.OMEN_BOARDS.modelCount > 0, 'boards-data.js empty');
assert(dataCtx.window.OMEN_RELEASE && dataCtx.window.OMEN_RELEASE.tag, 'release-data.js missing tag');
assert(Array.isArray(dataCtx.window.OMEN_DOCS) && dataCtx.window.OMEN_DOCS.length >= 9, 'docs-data.js incomplete');

if (failures > 0) {
  console.error(`Verification failed with ${failures} error(s).`);
  process.exit(1);
}
console.log(`Verification passed: ${HTML_FILES.length} pages, ${langs.length} languages (${baseKeys.length} keys), ${dataCtx.window.OMEN_BOARDS.modelCount} boards, ${dataCtx.window.OMEN_DOCS.length} docs.`);
