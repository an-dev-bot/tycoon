import { cargar, revisa, iguales } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
export const titulo = 'Tanda 14b del catálogo: la sala (cuarto nuevo) con 28 muebles: sofás, mesas de centro, sillones, chimeneas y libreros';

export const TANDA14B = ['sofaModular', 'sofaTela', 'sofaCurvo', 'sofaTerciopelo', 'sofaCanales', 'sofaCama', 'mesaCentroMarmol', 'mesaCentroMadera', 'mesaCentroVidrio', 'otomana', 'mesaRedondaBaja',
  'sillonAcolchado', 'sillonBoucle', 'sillonNido', 'sillonCanales', 'sillaDorada', 'sillaColgante', 'chimeneaMarmol', 'chimeneaElectrica', 'chimeneaColgante',
  'libreroAbierto', 'aparadorTV', 'vitrinaLuz', 'piano', 'vitrinaVidrio', 'libreroCubos', 'repisaEscalera', 'consolaMarmol'];
const LUGARES = ['sofa', 'mesaCentro', 'sillon', 'chimenea', 'rincon'];

export default async function () {
  const BB = await cargar(), M = BB.MUEBLES, D = BB.DEPA, L = BB.L;
  revisa(BB.VISTAS.sala && BB.VISTAS.sala.nombre && BB.VISTAS.sala.en && Object.keys(BB.VISTAS).indexOf('sala') > 0 && LUGARES.every(k => BB.LUGARES_MUEBLE[k] && BB.ACOMODO[k]), 'el depa tiene sala, junto a la recámara, con 5 lugares para muebles');
  revisa(TANDA14B.every(id => M[id] && M[id].vista === 'sala' && LUGARES.includes(M[id].lugar) && D.DIBUJOS[id]), '28 muebles de sala, cada uno con su lugar y su dibujo', TANDA14B.filter(id => !M[id] || !D.DIBUJOS[id]));
  const malN = TANDA14B.filter(id => !/\S{3}/.test(M[id].nombre) || !/\S{3}/.test(M[id].en) || 'precio' in M[id] || DINERO.test(M[id].nombre + ' ' + M[id].en) || MARCAS.some(m => (M[id].nombre + ' ' + M[id].en).toLowerCase().includes(m)));
  const rep = k => Object.keys(M).filter((id, i, l) => l.findIndex(j => M[j][k].toLowerCase() === M[id][k].toLowerCase()) !== i);
  revisa(!malN.length && !rep('nombre').length && !rep('en').length, 'nombre en español e inglés, sin repetir, sin precio, marcas ni dinero', [...malN, ...rep('nombre'), ...rep('en')]);

  const casa = (muebles, extra = {}) => D.casa({ tipo: 'estudio', vista: 'sala', pared: 'crema', piso: 'miel', muebles, ...extra });
  revisa(!iguales(casa({}), D.casa({ tipo: 'estudio', vista: 'cuarto', pared: 'crema', piso: 'miel', muebles: {} })), 'la sala vacía ya tiene su sofá sencillo y su ventana');
  const sin = TANDA14B.filter(id => iguales(casa({}), casa({ [M[id].lugar]: id })) || iguales(casa({}, { noche: true }), casa({ [M[id].lugar]: id }, { noche: true })) || D.mini(id).w < 8);
  revisa(!sin.length, 'cada uno se ve en la sala, de día y de noche, y tiene miniatura', sin);
  const igual = []; for (const lugar of LUGARES) { const ids = TANDA14B.filter(id => M[id].lugar === lugar), fs = ids.map(id => casa({ [lugar]: id })); for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) if (iguales(fs[i], fs[j])) igual.push(ids[i] + ' = ' + ids[j]); }
  revisa(!igual.length, 'ninguno se ve igual a otro de su lugar', igual);
  // de noche, la pared alrededor (lo que no tapa el mueble) queda más clara que sin él
  const malLuz = TANDA14B.filter(id => M[id].luz).filter(id => { const [x, y] = M[id].luz, m = { [M[id].lugar]: id }, d0 = casa({}), d1 = casa(m), n0 = casa({}, { noche: true }), n1 = casa(m, { noche: true }); let a = 0, b = 0; for (let j = -24; j <= 24; j++) for (let i = -24; i <= 24; i++) if (d0.get(x + i, y + j) === d1.get(x + i, y + j)) { a += BB.lum(n0.get(x + i, y + j)); b += BB.lum(n1.get(x + i, y + j)); } return b <= a; });
  revisa(!malLuz.length, 'las chimeneas y la vitrina alumbran de noche', malLuz);

  // todo junto se dibuja, se acomoda y se arrastra
  const todo = { sofa: 'sofaModular', mesaCentro: 'otomana', sillon: 'sillaColgante', chimenea: 'chimeneaMarmol', rincon: 'piano' }, o = { vista: 'sala', muebles: todo };
  const mv = D.movibles(o);
  revisa(LUGARES.every(k => mv.includes(k)) && D.movibles({ vista: 'sala', muebles: {} }).join() === 'sofa', 'los 5 lugares se pueden acomodar (y el sofá sencillo aunque no haya puesto nada)', mv);
  const malP = LUGARES.filter(k => { const p = D.pieza(k, o); return !p || p.w < 6 || p.h < 6; });
  revisa(!malP.length, 'cada mueble de la sala se puede agarrar para moverlo', malP);

  // se ponen desde el primer día y se cambian por otro del mismo lugar
  const s = L.nueva({}, '', 9), mal = [];
  for (const id of TANDA14B) { const r = L.ponerMueble(s, id); if (!r.ok || s.casa.muebles[M[id].lugar] !== id) mal.push(id); }
  revisa(!mal.length && s.casa.muebles.sofa === 'sofaCama' && s.casa.muebles.rincon === 'consolaMarmol', 'cada uno se pone de un toque y reemplaza al de su lugar', mal);
  const r = L.acomodar(s, 'sofa', -20, 6); revisa(r.ok && s.casa.pos.sofa.join() === '-20,6', 'el sofá se puede recorrer');
}
