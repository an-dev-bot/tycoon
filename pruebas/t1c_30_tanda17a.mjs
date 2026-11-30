import { cargar, revisa, iguales } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
export const titulo = 'Tanda 17a del catálogo: 16 fachadas para su casa en el mapa de la ciudad';

export const TANDA17A = ['parisino', 'torreVidrio', 'castillo', 'penthouse', 'piedraFaroles', 'loftVidrio', 'angostas', 'modernaJardin', 'azulejo', 'puertaDorada', 'escalerasLuz', 'cabanaVidrio', 'chaletMontana', 'villaLago', 'chaletEsqui', 'casaPlaya'];

export default async function () {
  const BB = await cargar(); await import('../arte/ciudad.js');
  const F = BB.FACHADAS, C = BB.CIUDAD, L = BB.L;
  revisa(F.depa && TANDA17A.every(id => F[id] && C.FACHADA[id]) && Object.keys(F).length === 17, '16 fachadas nuevas con su dibujo, y la casita rosa de siempre', TANDA17A.filter(id => !F[id] || !C.FACHADA[id]));
  const malN = Object.keys(F).filter(id => { const t = F[id].nombre + ' ' + F[id].en; return !/\S{3}/.test(F[id].nombre) || !/\S{3}/.test(F[id].en) || 'precio' in F[id] || DINERO.test(t) || MARCAS.some(m => t.toLowerCase().includes(m)); });
  const rep = k => Object.keys(F).filter((id, i, l) => l.findIndex(j => F[j][k].toLowerCase() === F[id][k].toLowerCase()) !== i);
  revisa(!malN.length && !rep('nombre').length && !rep('en').length, 'nombre en español e inglés, sin repetir, sin precio, marcas ni dinero', [...malN, ...rep('nombre'), ...rep('en')]);
  const mapa = (f, noche) => C.mapa({ noche, fachada: f });
  revisa(iguales(mapa(undefined), mapa('depa')) && iguales(mapa(undefined, true), mapa('depa', true)), 'sin elegir, la casa se ve como siempre');
  const igual = TANDA17A.filter(id => iguales(mapa(id), mapa('depa')) || Object.keys(F).some(j => j !== id && iguales(mapa(id), mapa(j))));
  revisa(!igual.length, 'cada fachada cambia el mapa y es distinta de las demás', igual);
  // solo cambia la casa: el resto del mapa (los otros lugares) queda igual
  const fuera = TANDA17A.filter(id => { const a = mapa(id), b = mapa('depa'); for (let y = 0; y < 200; y++) for (let x = 0; x < 160; x++) if (a.get(x, y) !== b.get(x, y) && (x > 56 || y > 76)) return true; return false; });
  revisa(!fuera.length, 'cada fachada se queda en su lugar del mapa (x hasta 56, y hasta 76)', fuera);
  // de noche se prenden ventanas
  const luz = BB.col('#ffe2a0'), prendidas = id => { const m = mapa(id, true); let n = 0; for (let y = 0; y < 77; y++) for (let x = 0; x < 57; x++) if (m.get(x, y) === luz) n++; return n; };
  const oscuras = TANDA17A.filter(id => prendidas(id) < 20);
  revisa(!oscuras.length, 'de noche cada casa tiene ventanas prendidas', oscuras);
  revisa(TANDA17A.every(id => C.fachada(id).w === 54), 'cada una tiene su miniatura');
  const s = L.nueva({}, '', 9), mal = TANDA17A.filter(id => !L.pintar(s, 'fachada', id).ok || s.casa.fachada !== id);
  revisa(!mal.length && s.casa.fachadas.length === 16 && !L.pintar(s, 'fachada', 'nada').ok, 'se elige de un toque', mal);
  revisa(BB.TEXTOS.es.fachada_n && BB.TEXTOS.en.fachada_n, 'textos en los dos idiomas');
}
