import { readFileSync } from 'node:fs';
import { cargar, revisa, iguales } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
export const titulo = 'Tanda 14e del catálogo: los muebles que faltaban (pufs, sillas, escritorio, repisas, mesitas, espejos de arco, librero bajo, reformer y tablero)';

export const TANDA14E = ['pufTerciopelo', 'pufPiel', 'pufTejido', 'pufGigante', 'pufPiedras', 'taburetesCubo', 'camaMascota',
  'sillaEscritorio', 'sillaPeluda', 'sillaConchaCrema', 'sillaRejilla', 'sillaAcrilico', 'banquitoTerciopelo', 'escritorioRosa',
  'repisaMadera', 'repisaOscura', 'repisaLuz', 'mesitaOndulada', 'mesaVidrioMetal', 'sillonCuero', 'mesitaLaptop', 'libreroBajo',
  'espejoArcoPlata', 'espejoArcoNegro', 'reformer', 'tableroPerforado'];

export default async function () {
  const BB = await cargar(), M = BB.MUEBLES, D = BB.DEPA, L = BB.L;
  // ningún id se escribe dos veces (el segundo pisaría al primero sin avisar)
  const dobles = (f, re) => { const ids = [...readFileSync(new URL('../' + f, import.meta.url), 'utf8').matchAll(re)].map(m => m[1]); return ids.filter((x, i) => ids.indexOf(x) !== i && x !== 'pone'); };
  const dd = [...dobles('datos/muebles.js', /^    (\w+): M\(/gm), ...dobles('arte/depa.js', /^    (\w+)\(L[,)]/gm)];
  revisa(!dd.length, 'ningún mueble ni dibujo está repetido', dd);
  revisa(TANDA14E.every(id => M[id] && BB.VISTAS[M[id].vista] && BB.LUGARES_MUEBLE[M[id].lugar] && D.DIBUJOS[id]), '26 muebles, cada uno con su cuarto, su lugar y su dibujo', TANDA14E.filter(id => !M[id] || !D.DIBUJOS[id]));
  const malN = TANDA14E.filter(id => !/\S{3}/.test(M[id].nombre) || !/\S{3}/.test(M[id].en) || 'precio' in M[id] || DINERO.test(M[id].nombre + ' ' + M[id].en) || MARCAS.some(m => (M[id].nombre + ' ' + M[id].en).toLowerCase().includes(m)));
  const rep = k => Object.keys(M).filter((id, i, l) => l.findIndex(j => M[j][k].toLowerCase() === M[id][k].toLowerCase()) !== i);
  revisa(!malN.length && !rep('nombre').length && !rep('en').length, 'nombre en español e inglés, sin repetir, sin precio, marcas ni dinero', [...malN, ...rep('nombre'), ...rep('en')]);

  const casa = (id, extra = {}) => D.casa({ tipo: 'estudio', vista: M[id].vista, pared: 'crema', piso: 'miel', muebles: id ? { [M[id].lugar]: id } : {}, ...extra });
  const vacia = (id, extra = {}) => D.casa({ tipo: 'estudio', vista: M[id].vista, pared: 'crema', piso: 'miel', muebles: {}, ...extra });
  const sin = TANDA14E.filter(id => iguales(vacia(id), casa(id)) || iguales(vacia(id, { noche: true }), casa(id, { noche: true })) || D.mini(id).w < 8);
  revisa(!sin.length, 'cada uno se ve en su cuarto, de día y de noche, y tiene miniatura', sin);
  const igual = []; for (let i = 0; i < TANDA14E.length; i++) for (const j of Object.keys(M)) { const a = TANDA14E[i]; if (j !== a && M[j].lugar === M[a].lugar && M[j].vista === M[a].vista && D.DIBUJOS[j] && iguales(casa(a), casa(j))) igual.push(a + ' = ' + j); }
  revisa(!igual.length, 'ninguno se ve igual a otro de su lugar', igual);
  // la sillas y el escritorio nuevos se dibujan con su propio dibujo, no con el de siempre
  revisa(!iguales(casa('sillaRejilla'), casa('sillaEscritorio')) && !iguales(casa('escritorioRosa'), D.casa({ vista: 'cocina', pared: 'crema', piso: 'miel', muebles: { escritorio: 'escritorio' } })), 'cada silla y el escritorio rosa usan su propio dibujo');
  // las repisas iluminadas alumbran la pared de noche
  const [x, y] = M.repisaLuz.luz, n0 = vacia('repisaLuz', { noche: true }), n1 = casa('repisaLuz', { noche: true }), d0 = vacia('repisaLuz'), d1 = casa('repisaLuz'); let a = 0, b = 0;
  for (let j = -24; j <= 24; j++) for (let i = -24; i <= 24; i++) if (d0.get(x + i, y + j) === d1.get(x + i, y + j)) { a += BB.lum(n0.get(x + i, y + j)); b += BB.lum(n1.get(x + i, y + j)); }
  revisa(b > a, 'las repisas iluminadas alumbran de noche');
  // el reformer y el tablero tienen lugar propio en el vestidor y se acomodan
  const o = { vista: 'vestidor', muebles: { ejercicio: 'reformer', tablero: 'tableroPerforado' } }, mv = D.movibles(o);
  revisa(['ejercicio', 'tablero'].every(k => BB.ACOMODO[k] && mv.includes(k) && D.pieza(k, o).w > 10), 'el reformer y el tablero se pueden agarrar y acomodar', mv);

  const s = L.nueva({}, '', 9), mal = TANDA14E.filter(id => { const r = L.ponerMueble(s, id); return !r.ok || s.casa.muebles[M[id].lugar] !== id; });
  revisa(!mal.length, 'cada uno se pone de un toque', mal);
}
