import { cargar, revisa, iguales } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
export const titulo = 'Tanda 15e del catálogo: los últimos 28 adornos (flores, Navidad, Halloween y sueltos)';

export const TANDA15E = ['libroAbierto', 'vinilos', 'fotoMesa', 'espejoMesa', 'floresSecas', 'floreroRamas', 'jarronAcanalado', 'floresNube',
  'copasChampana', 'candelabroCristal', 'lirios', 'hortensias', 'rosaNegra', 'petalosRosa', 'canastaFlores', 'decoNavidadCocina',
  'calcetasNavidad', 'copoNieve', 'arbolitoLuces', 'letreroTienda', 'perlasColgante', 'guirnaldaPino',
  'regalosEnvueltos', 'arbolitoFieltro', 'calabaza', 'figurasHalloween', 'globoPlumas', 'gloss'];

export default async function () {
  const BB = await cargar(), M = BB.MUEBLES, D = BB.DEPA, L = BB.L;
  revisa(TANDA15E.every(id => M[id] && BB.VISTAS[M[id].vista] && BB.LUGARES_MUEBLE[M[id].lugar] && D.DIBUJOS[id]), '28 adornos con su lugar y su dibujo', TANDA15E.filter(id => !M[id] || !D.DIBUJOS[id]));
  const malN = TANDA15E.filter(id => !/\S{3}/.test(M[id].nombre) || !/\S{3}/.test(M[id].en) || 'precio' in M[id] || DINERO.test(M[id].nombre + ' ' + M[id].en) || MARCAS.some(m => (M[id].nombre + ' ' + M[id].en).toLowerCase().includes(m)));
  const rep = k => Object.keys(M).filter((id, i, l) => l.findIndex(j => M[j][k].toLowerCase() === M[id][k].toLowerCase()) !== i);
  revisa(!malN.length && !rep('nombre').length && !rep('en').length, 'nombre en español e inglés, sin repetir, sin precio, marcas ni dinero', [...malN, ...rep('nombre'), ...rep('en')]);
  const casa = (id, m, extra = {}) => D.casa({ tipo: 'estudio', vista: M[id].vista, pared: 'crema', piso: 'miel', muebles: m, ...extra });
  const sin = TANDA15E.filter(id => iguales(casa(id, {}), casa(id, { [M[id].lugar]: id })) || iguales(casa(id, {}, { noche: true }), casa(id, { [M[id].lugar]: id }, { noche: true })) || D.mini(id).w < 4);
  revisa(!sin.length, 'cada uno se ve en su cuarto, de día y de noche, y tiene miniatura', sin);
  const igual = []; for (const a of TANDA15E) for (const j of Object.keys(M)) if (a !== j && M[j].lugar === M[a].lugar && iguales(casa(a, { [M[a].lugar]: a }), casa(a, { [M[j].lugar]: j }))) igual.push(a + ' = ' + j);
  revisa(!igual.length, 'ninguno se ve igual a otro de su lugar', igual);
  // ningún dibujo deja puntitos sueltos lejos de lo demás (un rect con coordenadas con decimales se corre)
  const sueltos = TANDA15E.filter(id => { const c = new BB.Capa(160, 192); D.DIBUJOS[id](c, {}); const px = []; for (let y = 0; y < 192; y++) for (let x = 0; x < 160; x++) if (c.hay(x, y)) px.push([x, y]); return px.some(([x, y]) => !px.some(([a, b]) => (a !== x || b !== y) && Math.abs(a - x) <= 12 && Math.abs(b - y) <= 12 && Math.abs(a - x) + Math.abs(b - y) > 0) ) || Math.max(...px.map(p => p[0])) - Math.min(...px.map(p => p[0])) > 60; });
  revisa(!sueltos.length, 'ningún dibujo deja puntitos sueltos', sueltos);
  const lum = (c, x0, y0) => { let s = 0; for (let y = y0 - 16; y < y0 + 16; y++) for (let x = x0 - 16; x < x0 + 16; x++) s += BB.lum(c.get(x, y)); return s; };
  const apag = TANDA15E.filter(id => M[id].luz).filter(id => { const [x, y] = M[id].luz, m = M[id].lugar === 'mesaCom' ? { mesaComedor: 'comedorMadera' } : {}; return lum(casa(id, { ...m, [M[id].lugar]: id }, { noche: true }), x + 20, y) <= lum(casa(id, m, { noche: true }), x + 20, y); });
  revisa(!apag.length && TANDA15E.filter(id => M[id].luz).length === 4, 'el copo, el arbolito de luces, la guirnalda y el candelabro alumbran de noche', apag);
  const s = L.nueva({}, '', 9), mal = TANDA15E.filter(id => { const r = L.ponerMueble(s, id); return !r.ok || s.casa.muebles[M[id].lugar] !== id; });
  revisa(!mal.length, 'cada uno se pone de un toque', mal);
}
