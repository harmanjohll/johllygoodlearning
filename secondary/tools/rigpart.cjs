// Runs one part of rigtap.cjs: its opening, every nth section from the kth, and its close. A section starts at each call to go(), which
// opens a page afresh with a clean store, so sections never lean on each other. Helpers written along the way are lifted to the top.
const fs = require('fs'), path = require('path'), Module = require('module');
module.exports = (file, part) => {
  const [k, n] = part.split('/').map(Number), L = fs.readFileSync(file, 'utf8').split('\n');
  const end = L.findIndex((s) => s.startsWith("  ok('no console errors'"));
  const starts = L.map((s, i) => i).filter((i) => i < end && /^ {2}await go\(/.test(L[i]));
  if (!(k >= 1 && k <= n) || end < 0 || !starts.length) throw new Error('rigpart: cannot split ' + file);
  const helper = (s) => /^ {2}const \w+ = /.test(s) && !/^ {2}const \w+ = await /.test(s) && s.trimEnd().endsWith(';');
  const inside = L.slice(starts[0], end), lifted = inside.filter(helper);
  const body = starts.map((s, i) => L.slice(s, starts[i + 1] || end).filter((q) => !helper(q)).join('\n')).filter((_, i) => i % n === k - 1);
  const m = new Module(file, null); m.filename = file; m.paths = Module._nodeModulePaths(path.dirname(file));
  m._compile([...L.slice(0, starts[0]), ...lifted, ...body, ...L.slice(end)].join('\n'), file);
};
