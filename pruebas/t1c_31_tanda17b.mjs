import { cargar, revisa, iguales } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
export const titulo = 'Tanda 17b del catálogo: la ciudad nevada con luces, el paseo con farolas y terraza, y la tarde de lluvia';

export default async function () {
  const BB = await cargar(); await import('../arte/ciudad.js');
  const A = BB.AMBIENTES, C = BB.CIUDAD, L = BB.L, NUEVOS = ['nevada', 'farolas', 'lluvia'];
  revisa(A.normal && NUEVOS.every(id => A[id]) && Object.keys(A).length === 4, '3 ambientes nuevos y la ciudad de siempre');
  const malN = Object.keys(A).filter(id => { const t = A[id].nombre + ' ' + A[id].en; return !/\S{3}/.test(A[id].nombre) || !/\S{3}/.test(A[id].en) || DINERO.test(t) || MARCAS.some(m => t.toLowerCase().includes(m)); });
  revisa(!malN.length, 'nombre en español e inglés, sin marcas ni dinero', malN);
  const mapa = (a, noche, f) => C.mapa({ noche, ambiente: a, fachada: f });
  revisa(iguales(mapa(undefined), mapa('normal')) && iguales(mapa(undefined, true), mapa('normal', true)), 'sin elegir se ve la ciudad de siempre');
  const igual = []; for (const n of [false, true]) for (const a of NUEVOS) for (const b of ['normal', ...NUEVOS]) if (a !== b && iguales(mapa(a, n), mapa(b, n))) igual.push(a + '=' + b + (n ? ' de noche' : ''));
  revisa(!igual.length, 'cada ambiente se ve distinto, de día y de noche', igual);
  // se pueden juntar con cualquier fachada
  revisa(NUEVOS.every(a => !iguales(mapa(a, false, 'castillo'), mapa(a, false))), 'cada ambiente se junta con la fachada de su casa');
  // la ciudad nevada sí tiene nieve en el pasto y las farolas alumbran de noche
  const cuenta = (m, c, y0 = 60) => { let n = 0; const k = BB.col(c); for (let y = y0; y < 200; y++) for (let x = 0; x < 160; x++) if (m.get(x, y) === k) n++; return n; };
  revisa(cuenta(mapa('nevada'), '#f2f4fa') > 3000 && cuenta(mapa('normal'), '#f2f4fa') === 0, 'la ciudad nevada tiene el pasto cubierto de nieve');
  revisa(cuenta(mapa('farolas', true), '#fff3b0', 0) > cuenta(mapa('normal', true), '#fff3b0', 0), 'las farolas alumbran de noche');
  const s = L.nueva({}, '', 9), mal = NUEVOS.filter(id => !L.pintar(s, 'ambiente', id).ok || s.casa.ambiente !== id);
  revisa(!mal.length && !L.pintar(s, 'ambiente', 'nada').ok, 'se elige de un toque', mal);
}
