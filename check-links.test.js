// Every local file and anchor used by the pages and stylesheets must exist.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

const files = fs.readdirSync(__dirname, { recursive: true }).filter((file) => !/^(\.git|node_modules)/.test(file));
const read = (file) => fs.readFileSync(path.join(__dirname, file), 'utf8');
const matches = (text, pattern) => [...text.matchAll(pattern)].map((match) => match[1]);
const isExternal = (target) => /^([a-z]+:|\/\/|#?$)/i.test(target);
const exists = (from, target) => {
  const file = decodeURIComponent(target.split(/[?#]/)[0]);
  return fs.existsSync(path.join(__dirname, file.startsWith('/') ? '.' : path.dirname(from), file));
};

for (const page of files.filter((file) => file.endsWith('.html'))) {
  test(`${page}: links, pictures and scripts exist`, () => {
    const html = read(page).replace(/<!--[\s\S]*?-->/g, '');
    const ids = new Set(matches(html, /\bid="([^"]+)"/g));
    for (const target of matches(html, /\b(?:href|src)="([^"]+)"/g).filter((value) => !isExternal(value))) {
      if (target.startsWith('#')) assert.ok(ids.has(target.slice(1)), target);
      else assert.ok(exists(page, target), target);
    }
  });
}

test('stylesheets use files that exist', () => {
  for (const sheet of files.filter((file) => file.endsWith('.css'))) {
    const css = read(sheet).replace(/\/\*[\s\S]*?\*\//g, '');
    for (const target of matches(css, /url\(\s*['"]?([^'")]+)/g).filter((value) => !isExternal(value))) {
      assert.ok(exists(sheet, target), `${sheet}: ${target}`);
    }
  }
});
