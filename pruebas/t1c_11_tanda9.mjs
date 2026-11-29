import { revisa, iguales } from './comun.mjs';
import { revisaTanda } from './tanda_comun.mjs';
export const titulo = 'Tanda 9 del catálogo: 29 accesorios (pelo, lentes, gorros, bufandas, cinturón, audífonos, guantes y más)';

// las piezas que trae esta tanda (CATALOGO_FOTOS.md, «Accesorio»)
export const TANDA9 = {
  accesorio: ['scrunchie', 'monoChico', 'florPelo', 'diadema', 'pinzaMono', 'pinzasMariposa', 'pasador', 'miniPinzas', 'diademaToalla', 'pasadoresPedreria', 'antifaz', 'lentesSol', 'lentesCorazon', 'gorroBucket', 'sombreroSol', 'gorroPeludo',
    'bufandaTejida', 'bufandaPeluda', 'estola', 'panueloCuello', 'gafete', 'fundaTelefono', 'paraguas', 'cinturon', 'audifonos', 'orejeras', 'audifonosCable', 'guantes', 'ligaMuneca'],
};

export default async function () {
  const { BB } = await revisaTanda(TANDA9), C = BB.CATALOGO, E = BB.ELLA, o = { ...BB.APARIENCIA };
  revisa(TANDA9.accesorio.length === 29, '29 accesorios nuevos, como dice el inventario');
  const capas = n => E.capasDe({ ...o, pelo: 'lacio', ropa: n }).capas.map(k => k.id), R = id => ({ [C[id].capa]: { id, color: C[id].colores[0] } });

  // cada capa nueva va en su lugar
  const bu = capas({ ...R('bufandaTejida'), encima: { id: Object.keys(C).find(i => C[i].capa === 'encima'), color: '#ffffff' } });
  revisa(bu.indexOf('bufanda') > bu.indexOf('encima') && bu.indexOf('bufanda') < bu.indexOf('cabeza'), 'la bufanda va sobre la chamarra y bajo la barbilla', bu);
  const ci = capas({ ...R('cinturon'), base: { id: 'topCanale', color: '#ffffff' }, abajo: { id: 'jeans', color: '#8fadd0' }, encima: { id: Object.keys(C).find(i => C[i].capa === 'encima'), color: '#ffffff' } });
  revisa(ci.indexOf('cintura') > ci.indexOf('base') && ci.indexOf('cintura') > ci.indexOf('abajo') && ci.indexOf('cintura') < ci.lastIndexOf('encima'), 'el cinturón va sobre la blusa y el pantalón, bajo la chamarra', ci);
  const gu = capas(R('guantes')); revisa(gu.indexOf('guantes') > gu.lastIndexOf('piel'), 'los guantes tapan las manos', gu);
  const au = capas(R('audifonos')); revisa(au.lastIndexOf('orejas') > au.lastIndexOf('pelo'), 'la diadema de los audífonos va sobre el pelo', au);

  // el scrunchie va donde está la liga del peinado, o en la muñeca si el pelo va suelto
  const G = E.rig('promedio', 0, o.prop), sc = pelo => BB.VESTIR.acc(G, C.scrunchie.colores[0], C.scrunchie.q, { ...o, pelo }).cuerpo, alto = L => { for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (L.hay(x, y)) return y; };
  revisa(alto(sc('chongo')) < G.y0 && alto(sc('lacio')) > G.yCint && C.scrunchie.piel, 'el scrunchie va en el chongo, y con el pelo suelto, en la muñeca', [alto(sc('chongo')), alto(sc('lacio'))]);

  // de cerca: los lentes de sol, los de corazón, el antifaz, las diademas y los audífonos se ven como son
  const K = BB.CERCA.cara, cara = n => K({ ...o, pelo: 'chongo', ropa: n }), mal = [];
  for (const g of [['lentesSol', 'lentes'], ['lentesCorazon', 'lentesSol'], ['antifaz', 'lentes'], ['diadema', null], ['diademaToalla', 'diadema'], ['audifonos', null], ['orejeras', 'audifonos'], ['audifonosCable', 'aretes']]) {
    const a = cara(R(g[0])); if (iguales(a, cara({}))) mal.push(g[0] + ' no se ve'); if (g[1] && iguales(a, cara(R(g[1])))) mal.push(g[0] + ' = ' + g[1]);
  }
  revisa(!mal.length, 'de cerca, los lentes, el antifaz, las diademas y los audífonos se ven como son', mal);
}
