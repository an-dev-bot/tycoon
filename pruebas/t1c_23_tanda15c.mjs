import { cargar, revisa, iguales } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
export const titulo = 'Tanda 15c del catálogo: lugares nuevos para adornos (techo, rincón, pared y mesa de la sala, mesa del comedor) con 31 adornos';

export const TANDA15C = ['candilCristal', 'lamparaGeometrica', 'lamparasVidrio', 'lamparaEsfera', 'lamparaRatan', 'lamparaDomo', 'lamparaConica', 'lamparaTambor', 'lamparaGlobos', 'techoNube',
  'lamparaPie', 'lamparaPapel', 'lamparaPieGlobo', 'arbolNavidad', 'canastaRegalo', 'relojPared', 'monosPared', 'coronaNavidad', 'guirnaldaRosas',
  'librosApilados', 'revista', 'floreroRosas', 'bowlDecorativo', 'tocadiscos', 'cajaChocolates', 'floreroFlores', 'floreroTulipanes', 'copasVino', 'platoPostre', 'tazaTetera', 'ramoEnvuelto'];

export default async function () {
  const BB = await cargar(), M = BB.MUEBLES, D = BB.DEPA, L = BB.L;
  revisa(['techo', 'pisoSala', 'paredSala', 'mesaSala', 'mesaCom'].every(k => BB.LUGARES_MUEBLE[k]) && TANDA15C.every(id => M[id] && BB.LUGARES_MUEBLE[M[id].lugar] && D.DIBUJOS[id]), '5 lugares nuevos y 31 adornos con su lugar y su dibujo', TANDA15C.filter(id => !M[id] || !D.DIBUJOS[id]));
  const malN = TANDA15C.filter(id => !/\S{3}/.test(M[id].nombre) || !/\S{3}/.test(M[id].en) || 'precio' in M[id] || DINERO.test(M[id].nombre + ' ' + M[id].en) || MARCAS.some(m => (M[id].nombre + ' ' + M[id].en).toLowerCase().includes(m)));
  const rep = k => Object.keys(M).filter((id, i, l) => l.findIndex(j => M[j][k].toLowerCase() === M[id][k].toLowerCase()) !== i);
  revisa(!malN.length && !rep('nombre').length && !rep('en').length, 'nombre en español e inglés, sin repetir, sin precio, marcas ni dinero', [...malN, ...rep('nombre'), ...rep('en')]);
  const vistaDe = id => M[id].vista === 'todas' ? 'sala' : M[id].vista;
  const casa = (id, m, extra = {}) => D.casa({ tipo: 'estudio', vista: vistaDe(id), pared: 'crema', piso: 'miel', muebles: m, ...extra });
  const sin = TANDA15C.filter(id => iguales(casa(id, {}), casa(id, { [M[id].lugar]: id })) || iguales(casa(id, {}, { noche: true }), casa(id, { [M[id].lugar]: id }, { noche: true })) || D.mini(id).w < 6);
  revisa(!sin.length, 'cada uno se ve en su cuarto, de día y de noche, y tiene miniatura', sin);
  const igual = []; for (const a of TANDA15C) for (const j of TANDA15C) if (a < j && M[j].lugar === M[a].lugar && iguales(casa(a, { [M[a].lugar]: a }), casa(a, { [M[j].lugar]: j }))) igual.push(a + ' = ' + j);
  revisa(!igual.length, 'ninguno se ve igual a otro de su lugar', igual);
  // las lámparas de techo van en todos los cuartos, en lugar del foco, y cuelgan del techo aunque haya pared de más
  const noTecho = TANDA15C.filter(id => M[id].lugar === 'techo').filter(id => Object.keys(BB.VISTAS).some(v => iguales(D.casa({ vista: v, muebles: {} }), D.casa({ vista: v, muebles: { techo: id } }))));
  revisa(!noTecho.length, 'las lámparas de techo se ven en todos los cuartos', noTecho);
  const alto = D.casa({ vista: 'sala', muebles: { techo: 'lamparaConica' }, arriba: 20 });
  revisa(alto.get(84, 46) !== D.casa({ vista: 'sala', muebles: {}, arriba: 20 }).get(84, 46) && alto.get(80, 1) === alto.get(80, 30), 'la lámpara cuelga del techo aunque la pared sea más alta');
  // lo de la mesa sube o baja con la mesa, y sin mesa sale una mesita sencilla
  const base = D.casa({ vista: 'sala', muebles: { mesaSala: 'floreroRosas' } }), vacia = D.casa({ vista: 'sala', muebles: {} });
  revisa(!iguales(base, vacia) && base.hay(78, 155), 'sin mesa de centro, lo de la mesa sale sobre una mesita sencilla');
  const mv = D.movibles({ vista: 'sala', muebles: { mesaCentro: 'otomana', mesaSala: 'tocadiscos', pisoSala: 'lamparaPie', paredSala: 'relojPared' } });
  revisa(['mesaCentro', 'mesaSala', 'pisoSala', 'paredSala'].every(k => mv.includes(k)) && D.movibles({ vista: 'comedor', muebles: { mesaCom: 'copasVino' } }).includes('mesaCom'), 'los adornos de la sala y del comedor se pueden acomodar', mv);
  const o1 = { vista: 'sala', muebles: { mesaCentro: 'mesaCentroMarmol', mesaSala: 'librosApilados' } }, o2 = { ...o1, pos: { mesaCentro: [10, 6] } };
  const p1 = D.pieza('mesaSala', o1), p2 = D.pieza('mesaSala', o2);
  revisa(p2.x - p1.x === 10 && p2.y - p1.y === 6, 'al mover la mesa de centro, lo de encima se mueve con ella');
  // de noche alumbran las lámparas de techo y las de pie
  const lum = (c, x0, y0) => { let s = 0; for (let y = y0 - 16; y < y0 + 16; y++) for (let x = x0 - 16; x < x0 + 16; x++) s += BB.lum(c.get(x, y)); return s; };
  const apag = ['lamparaPie', 'lamparaPapel', 'lamparaPieGlobo', 'arbolNavidad'].filter(id => { const [x, y] = M[id].luz; return lum(casa(id, { pisoSala: id }, { noche: true }), x - 20, y) <= lum(casa(id, {}, { noche: true }), x - 20, y); });
  revisa(!apag.length, 'las lámparas de pie y el árbol alumbran de noche', apag);
  const s = L.nueva({}, '', 9), mal = TANDA15C.filter(id => { const r = L.ponerMueble(s, id); return !r.ok || s.casa.muebles[M[id].lugar] !== id; });
  revisa(!mal.length, 'cada uno se pone de un toque', mal);
}
