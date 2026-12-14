const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.join(__dirname, 'koleksi');
const dir = path.join(root, 'tema');
const read = p => fs.readFileSync(p, 'utf8');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html') && f !== 'index.html');
const index = read(path.join(dir,'index.html'));
assert.equal(files.length, 18);
for (const f of files) {
  const stem = path.basename(f, '.html');
  assert.ok(index.includes('"' + stem + '"'), stem);
  assert.ok(fs.existsSync(path.join(dir, 'thumb', stem + '.jpg')), stem);
  const html = read(path.join(dir, f));
  assert.match(html, /core\.js/);
  assert.match(html, /Inv\./);
}
for (const page of [path.join(root, 'index.html'), path.join(root, 'alat/tautan-tamu.html'),
  path.join(dir, 'index.html'), ...files.map(f => path.join(dir, f))]) {
  for (const match of read(page).matchAll(/\b(?:src|href)=["']([^"']+)["']/gi)) {
    const ref = match[1].split(/[?#]/)[0];
    if (!ref || /[:{}$<>+]/.test(ref)) continue;
    assert.ok(fs.existsSync(path.resolve(path.dirname(page),ref)), page + ' -> ' + ref);
  }
}
const fontUrls = [...read(path.join(dir,'fonts.css')).matchAll(/url\(([^)]*\.woff2)\)/g)];
assert.ok(fontUrls.length > 0);
for (const [,url] of fontUrls) assert.ok(fs.existsSync(path.join(dir,url)),url);
const notices = read(path.join(root, 'THIRD_PARTY_NOTICES.md'));
const licenses = [...notices.matchAll(/tema\/fonts\/LISENSI\/[\w.-]+\.txt/g)];
assert.equal(new Set(licenses.map(m=>m[0])).size,22);
for (const [notice] of licenses) assert.ok(read(path.join(root,notice)).length > 1000, notice);
console.log('PASS: 18 themes, thumbnails, local references, fonts and 22 license files');
