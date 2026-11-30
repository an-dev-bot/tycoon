import { cargar, revisa, iguales } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
export const titulo = 'Tanda 18 del catálogo: 5 piezas sueltas (computadora, teclado y mouse, posavasos, bandeja de desayuno y charola de baño)';

export const TANDA18 = ['computadora', 'tecladoMouse', 'posavasos', 'bandejaDesayuno', 'charolaBano'];

export default async function () {
  const BB = await cargar(), M = BB.MUEBLES, D = BB.DEPA, L = BB.L;
  revisa(TANDA18.every(id => M[id] && BB.VISTAS[M[id].vista] && BB.LUGARES_MUEBLE[M[id].lugar] && D.DIBUJOS[id]), '5 piezas con su lugar y su dibujo', TANDA18.filter(id => !M[id] || !D.DIBUJOS[id]));
  const malN = TANDA18.filter(id => !/\S{3}/.test(M[id].nombre) || !/\S{3}/.test(M[id].en) || 'precio' in M[id] || DINERO.test(M[id].nombre + ' ' + M[id].en) || MARCAS.some(m => (M[id].nombre + ' ' + M[id].en).toLowerCase().includes(m)));
  const rep = k => Object.keys(M).filter((id, i, l) => l.findIndex(j => M[j][k].toLowerCase() === M[id][k].toLowerCase()) !== i);
  revisa(!malN.length && !rep('nombre').length && !rep('en').length, 'nombre en español e inglés, sin repetir, sin precio, marcas ni dinero', [...malN, ...rep('nombre'), ...rep('en')]);
  const casa = (id, m, extra = {}) => D.casa({ tipo: 'estudio', vista: M[id].vista, pared: 'crema', piso: 'miel', muebles: m, ...extra });
  const sin = TANDA18.filter(id => iguales(casa(id, {}), casa(id, { [M[id].lugar]: id })) || iguales(casa(id, {}, { noche: true }), casa(id, { [M[id].lugar]: id }, { noche: true })) || D.mini(id).w < 4);
  revisa(!sin.length, 'cada uno se ve en su cuarto, de día y de noche, y tiene miniatura', sin);
  const igual = []; for (const a of TANDA18) for (const j of Object.keys(M)) if (a !== j && M[j].lugar === M[a].lugar && iguales(casa(a, { [M[a].lugar]: a }), casa(a, { [M[j].lugar]: j }))) igual.push(a + ' = ' + j);
  revisa(!igual.length, 'ninguno se ve igual a otro de su lugar', igual);
  // ningún dibujo deja puntitos sueltos lejos de lo demás (un rect con coordenadas con decimales se corre)
  const sueltos = TANDA18.filter(id => { const c = new BB.Capa(160, 192); D.DIBUJOS[id](c, {}); const px = []; for (let y = 0; y < 192; y++) for (let x = 0; x < 160; x++) if (c.hay(x, y)) px.push([x, y]); return px.some(([x, y]) => !px.some(([a, b]) => (a !== x || b !== y) && Math.abs(a - x) <= 12 && Math.abs(b - y) <= 12 && Math.abs(a - x) + Math.abs(b - y) > 0) ) || Math.max(...px.map(p => p[0])) - Math.min(...px.map(p => p[0])) > 60; });
  revisa(!sueltos.length, 'ningún dibujo deja puntitos sueltos', sueltos);
  const s = L.nueva({}, '', 9), mal = TANDA18.filter(id => { const r = L.ponerMueble(s, id); return !r.ok || s.casa.muebles[M[id].lugar] !== id; });
  revisa(!mal.length, 'cada uno se pone de un toque', mal);
}
