// Todas las pruebas, en orden (t1b, t1c, …): npm test
// Solo un grupo o algunas:  node pruebas/todo.mjs t1c      node pruebas/todo.mjs t1b 5 6      node pruebas/todo.mjs t1c 2
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { RAIZ, cuenta, revisa } from './comun.mjs';
const args = process.argv.slice(2), grupos = args.filter(a => /^t\d/.test(a)), nums = args.filter(a => /^\d+$/.test(a)).map(Number), t0 = Date.now(), malas = [];
const lista = fs.readdirSync(path.join(RAIZ, 'pruebas')).map(f => f.match(/^(t\d\w*?)_(\d\d)_.*\.mjs$/)).filter(Boolean).filter(m => (!grupos.length || grupos.includes(m[1])) && (!nums.length || nums.includes(+m[2]))).sort((a, b) => a[0].localeCompare(b[0]));
for (const [f, g, n] of lista) {
  const m = await import(pathToFileURL(path.join(RAIZ, 'pruebas', f)).href), antes = cuenta.mal; console.log(`\n${g} · ${+n}. ${m.titulo}`);
  try { await m.default(); } catch (e) { revisa(false, 'la prueba se detuvo', e.stack); }
  if (cuenta.mal > antes) malas.push(g + ' ' + +n);
}
console.log(`\n${lista.length} archivos · ${cuenta.ok} bien, ${cuenta.mal} mal${malas.length ? ' (en ' + malas.join(', ') + ')' : ''} · ${((Date.now() - t0) / 1000).toFixed(0)} s`);
process.exit(cuenta.mal ? 1 : 0);
