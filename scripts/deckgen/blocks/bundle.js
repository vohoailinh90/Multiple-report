// node scripts/deckgen/blocks/bundle.js <dir> <out-dir> [pages 1-5,9]
// Packs kit.js + prelude.js + pNN.js into send-1.js, send-2.js ... (each under the canvas_edit limits: 16,384 characters and
// 500 created nodes per call).
// 'PAGE' (in a page or in a prelude helper) becomes the page id canvas_create gives, in order: p_a .. p_z, p_aa .. p_az, p_ba ..
const fs = require('fs'), path = require('path');
const [dir, out, spec] = process.argv.slice(2);
if (!dir || !out) { console.error('usage: bundle.js <dir> <out-dir> [pages]'); process.exit(2); }
const LIMIT = 16000, NODES = 450;
const count = code => { let n = 0; new Function('create', 'update', code)(() => { n++; return 'x'; }, () => {}); return n; };
const pageId = n => { let s = ''; while (n > 0) { n--; s = String.fromCharCode(97 + n % 26) + s; n = Math.floor(n / 26); } return 'p_' + s; };
const want = spec && new Set(spec.split(',').flatMap(r => { const [a, b = a] = r.split('-').map(Number); return Array.from({ length: b - a + 1 }, (_, i) => a + i); }));
const read = f => fs.readFileSync(f, 'utf8').trim();
const head = 'let $PAGE;\n' + read(path.join(__dirname, 'kit.js')) + '\n' + read(path.join(dir, 'prelude.js')).split("'PAGE'").join('$PAGE') + '\n';
const parts = [[]]; let size = head.length, nodes = 0;
for (const f of fs.readdirSync(dir).filter(f => /^p\d+\.js$/.test(f)).sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)))) {
  const n = parseInt(f.slice(1)); if (want && !want.has(n)) continue;
  const code = `{$PAGE='${pageId(n)}';${read(path.join(dir, f)).split("'PAGE'").join(`'${pageId(n)}'`)}\n}\n`; // the newline keeps a closing // comment from hiding the brace
  if (head.length + code.length > LIMIT) { console.error(`${f}: too long for one call`); process.exit(1); }
  const made = count(head + code);
  if (made > NODES) { console.error(`${f}: ${made} nodes, too many for one call`); process.exit(1); }
  if (size + code.length > LIMIT || nodes + made > NODES) { parts.push([]); size = head.length; nodes = 0; }
  parts[parts.length - 1].push([n, code]); size += code.length; nodes += made;
}
fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) if (/^send-\d+\.js$/.test(f)) fs.unlinkSync(path.join(out, f));
parts.filter(p => p.length).forEach((p, i) => {
  const code = head + p.map(x => x[1]).join('');
  fs.writeFileSync(path.join(out, `send-${i + 1}.js`), code);
  console.log(`send-${i + 1}.js: pages ${p.map(x => x[0]).join(',')}, ${code.length} chars, ${count(code)} nodes`);
});
