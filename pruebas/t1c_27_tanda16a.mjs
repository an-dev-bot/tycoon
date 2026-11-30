import { cargar, revisa, iguales } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
export const titulo = 'Tanda 16a del catálogo: 16 paredes, 10 pisos y 6 vistas por la ventana para los cuartos';

export const PAREDES16 = ['molduras', 'tapizFlores', 'tapizRayas', 'listones', 'panelOscuro', 'lambrin', 'piedra', 'estuco', 'concreto', 'marmol', 'troncos', 'negra', 'vino', 'azulMarino', 'verdeMenta', 'rosaNube'];
export const PISOS16 = ['espiga', 'parquet', 'oscura', 'marmolBlanco', 'marmolNegro', 'octagonal', 'barro', 'concretoPiso', 'alfombra', 'piedraPiso'];
export const VENTANAS16 = ['rascacielos', 'nieve', 'montana', 'lluvia', 'mar', 'jardin'];

export default async function () {
  const BB = await cargar(), D = BB.DEPA, L = BB.L;
  const grupos = [['pared', BB.PAREDES, PAREDES16], ['piso', BB.PISOS, PISOS16], ['ventana', BB.VENTANAS, VENTANAS16]];
  revisa(grupos.every(([, X, l]) => l.every(id => X[id])) && BB.VENTANAS.ciudad, '16 paredes, 10 pisos y 6 ventanas nuevas (y la ciudad de siempre)', grupos.flatMap(([, X, l]) => l.filter(id => !X[id])));
  const malN = [], rep = [];
  for (const [, X] of grupos) {
    for (const id in X) { const t = X[id].nombre + ' ' + X[id].en; if (!/\S{3}/.test(X[id].nombre) || !/\S{3}/.test(X[id].en) || 'precio' in X[id] || DINERO.test(t) || MARCAS.some(m => t.toLowerCase().includes(m))) malN.push(id); }
    for (const k of ['nombre', 'en']) Object.keys(X).forEach((id, i, l) => { if (l.findIndex(j => X[j][k].toLowerCase() === X[id][k].toLowerCase()) !== i) rep.push(id); });
  }
  revisa(!malN.length && !rep.length, 'nombre en español e inglés, sin repetir, sin precio, marcas ni dinero', [...malN, ...rep]);
  const casa = o => D.casa({ tipo: 'estudio', vista: 'cuarto', pared: 'crema', piso: 'miel', muebles: {}, ...o });
  // cada pared y cada piso se ve distinto de todos los demás, en la recámara y en las pantallas altas
  const dif = (que, X, l, vista) => l.filter(id => Object.keys(X).some(j => j !== id && iguales(casa({ vista, [que]: id }), casa({ vista, [que]: j }))));
  const igual = [...dif('pared', BB.PAREDES, PAREDES16, 'cuarto'), ...dif('piso', BB.PISOS, PISOS16, 'cuarto'), ...dif('ventana', BB.VENTANAS, VENTANAS16, 'cuarto'), ...dif('ventana', BB.VENTANAS, VENTANAS16, 'sala')];
  revisa(!igual.length, 'cada pared, piso y ventana se ve distinto de los demás (también en la sala)', igual);
  const nocheIg = VENTANAS16.filter(id => iguales(casa({ ventana: id }), casa({ ventana: id, noche: true })) || iguales(casa({ ventana: id, noche: true }), casa({ ventana: 'ciudad', noche: true })));
  revisa(!nocheIg.length, 'cada ventana tiene su vista de noche', nocheIg);
  // en pantallas altas el dibujo sigue hasta arriba y hasta abajo sin huecos
  const hueco = [...PAREDES16.map(p => ['pared', p]), ...PISOS16.map(p => ['piso', p])].filter(([q, id]) => { const c = casa({ [q]: id, arriba: 40, abajo: 30 }); for (let y = 0; y < c.h; y++) for (const x of [0, 80, 159]) if (!c.hay(x, y)) return true; return false; });
  revisa(!hueco.length, 'en pantallas altas no quedan huecos', hueco.map(x => x[1]));
  // el baño usa los pisos de loseta; con los de madera sigue con su piso blanco
  const loseta = ['marmolBlanco', 'marmolNegro', 'octagonal', 'barro', 'concretoPiso', 'piedraPiso'], bano = p => casa({ vista: 'bano', piso: p });
  revisa(loseta.every(p => !iguales(bano(p), bano('blanco'))) && ['espiga', 'parquet', 'oscura', 'alfombra'].every(p => iguales(bano(p), bano('blanco'))), 'el baño toma los pisos de loseta y deja los de madera');
  // se eligen de un toque, se guardan en la foto, y una partida vieja (sin ventana) sigue igual
  const s = L.nueva({}, '', 9), mal = grupos.flatMap(([q, , l]) => l.filter(id => !L.pintar(s, q, id).ok || s.casa[q] !== id));
  revisa(!mal.length && s.casa.ventanas.length === VENTANAS16.length && !L.pintar(s, 'ventana', 'nada').ok && !L.pintar(s, 'techo', 'molduras').ok, 'se elige cada una de un toque (y lo que no existe no)', mal);
  L.pintar(s, 'ventana', 'mar'); s.lugar = 'casa';
  revisa(L.foto(s).foto.casa.ventana === 'mar', 'la foto guarda la vista de la ventana');
  revisa(iguales(casa({}), casa({ ventana: 'ciudad' })) && iguales(casa({ vista: 'sala' }), casa({ vista: 'sala', ventana: 'ciudad' })), 'sin ventana elegida se ve la ciudad de siempre');
  revisa(BB.ICONOS.ventana && BB.TEXTOS.es.deco_ventana && BB.TEXTOS.en.deco_ventana, 'la pestaña Ventana tiene su icono y su nombre en los dos idiomas');
}
