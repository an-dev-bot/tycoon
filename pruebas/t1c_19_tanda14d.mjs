import { cargar, revisa, iguales } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
export const titulo = 'Tanda 14d del catálogo: dos cuartos nuevos, el vestidor y el comedor, con 15 muebles';

export const TANDA14D = { vestidor: ['closetEspejo', 'zapatera', 'bancaCapitonada', 'bancaCanales', 'bancaMadera', 'espejoCuerpo', 'espejoCuerpoMadera', 'carritoNiveles'],
  comedor: ['comedorMadera', 'mesaRedondaMantel', 'mesaCafe', 'islaBancos', 'islaPiedra', 'estufaHorno', 'hornoDoble'] };
const LUGARES = { vestidor: ['closet', 'zapatera', 'banca', 'espejoCuerpo', 'carrito'], comedor: ['mesaComedor', 'isla', 'estufa'] };

export default async function () {
  const BB = await cargar(), M = BB.MUEBLES, D = BB.DEPA, L = BB.L, TODOS = [...TANDA14D.vestidor, ...TANDA14D.comedor];
  const vs = Object.keys(BB.VISTAS);
  revisa(['vestidor', 'comedor'].every(v => BB.VISTAS[v] && BB.VISTAS[v].nombre && BB.VISTAS[v].en) && vs.length >= 7 && vs.indexOf('vestidor') === vs.indexOf('cuarto') + 1 && vs.indexOf('comedor') === vs.indexOf('sala') + 1, 'el depa tiene vestidor junto a la recámara y comedor junto a la sala', vs);
  revisa(Object.values(LUGARES).flat().every(k => BB.LUGARES_MUEBLE[k]), 'cada lugar nuevo tiene nombre');
  revisa(TODOS.every(id => M[id] && LUGARES[M[id].vista] && LUGARES[M[id].vista].includes(M[id].lugar) && D.DIBUJOS[id]), '15 muebles, cada uno en su cuarto, con su lugar y su dibujo', TODOS.filter(id => !M[id] || !D.DIBUJOS[id]));
  const malN = TODOS.filter(id => !/\S{3}/.test(M[id].nombre) || !/\S{3}/.test(M[id].en) || 'precio' in M[id] || DINERO.test(M[id].nombre + ' ' + M[id].en) || MARCAS.some(m => (M[id].nombre + ' ' + M[id].en).toLowerCase().includes(m)));
  const rep = k => Object.keys(M).filter((id, i, l) => l.findIndex(j => M[j][k].toLowerCase() === M[id][k].toLowerCase()) !== i);
  revisa(!malN.length && !rep('nombre').length && !rep('en').length, 'nombre en español e inglés, sin repetir, sin precio, marcas ni dinero', [...malN, ...rep('nombre'), ...rep('en')]);

  for (const vista of ['vestidor', 'comedor']) {
    const casa = (muebles, extra = {}) => D.casa({ tipo: 'estudio', vista, pared: 'crema', piso: 'miel', muebles, ...extra });
    revisa(!iguales(casa({}), casa({}, { vista: 'sala' })) && casa({}).hay(40, 120), `el ${vista} vacío ya tiene algo y se ve distinto a la sala`);
    const ids = TANDA14D[vista], sin = ids.filter(id => iguales(casa({}), casa({ [M[id].lugar]: id })) || iguales(casa({}, { noche: true }), casa({ [M[id].lugar]: id }, { noche: true })) || D.mini(id).w < 8);
    revisa(!sin.length, `cada mueble del ${vista} se ve, de día y de noche, y tiene miniatura`, sin);
    const igual = []; for (const lugar of LUGARES[vista]) { const xs = ids.filter(id => M[id].lugar === lugar), fs = xs.map(id => casa({ [lugar]: id })); for (let i = 0; i < xs.length; i++) for (let j = i + 1; j < xs.length; j++) if (iguales(fs[i], fs[j])) igual.push(xs[i] + ' = ' + xs[j]); }
    revisa(!igual.length, `en el ${vista} ninguno se ve igual a otro de su lugar`, igual);
    const todo = Object.fromEntries(ids.map(id => [M[id].lugar, id])), o = { vista, muebles: todo }, mv = D.movibles(o);
    const movibles = LUGARES[vista].filter(k => BB.ACOMODO[k]);
    revisa(movibles.every(k => mv.includes(k)) && movibles.every(k => { const p = D.pieza(k, o); return p && p.w >= 6 && p.h >= 6; }), `los muebles del ${vista} se pueden agarrar y acomodar`, mv);
  }
  revisa(D.movibles({ vista: 'comedor', muebles: {} }).includes('mesaComedor'), 'la mesa sencilla del comedor se puede mover aunque no haya puesto nada');

  const s = L.nueva({}, '', 9), mal = TODOS.filter(id => { const r = L.ponerMueble(s, id); return !r.ok || s.casa.muebles[M[id].lugar] !== id; });
  revisa(!mal.length && s.casa.muebles.banca === 'bancaMadera' && s.casa.muebles.isla === 'islaPiedra', 'cada uno se pone de un toque y reemplaza al de su lugar', mal);
  const r = L.acomodar(s, 'banca', -20, 6); revisa(r.ok && s.casa.pos.banca.join() === '-20,6', 'la banca se puede recorrer');
}
