import { revisa, iguales } from './comun.mjs';
import { revisaTanda } from './tanda_comun.mjs';
export const titulo = 'Tanda 3 del catálogo: 31 vestidos (y el traje de baño)';

// las piezas que trae esta tanda (CATALOGO_FOTOS.md, «Vestido»)
export const TANDA3 = {
  vestido: ['vestidoHombros', 'vestidoSudadera', 'vestidoSirena', 'vestidoCampana', 'vestidoStrapless', 'vestidoCapa', 'vestidoSatinLargo', 'vestidoTrenzas', 'vestidoEncaje', 'vestidoEncajeCola', 'vestidoHolanEncaje', 'vestidoHalter', 'vestidoHolanes', 'vestidoFloralLargo', 'vestidoCanaleLargo', 'vestidoCuadrado', 'vestidoMono', 'vestidoVuelo', 'vestidoCuelloAlto', 'vestidoUnHombro', 'vestidoDrapeado', 'vestidoGlobo', 'vestidoCuelloGrande', 'vestidoTerciopelo', 'vestidoVerano', 'vestidoPlisado', 'vestidoTortuga', 'vestidoNudo', 'vestidoGasa', 'vestidoEspalda', 'trajeBano'],
};

export default async function () {
  const { BB } = await revisaTanda(TANDA3), C = BB.CATALOGO, E = BB.ELLA, V = BB.VESTIR, L = BB.L;
  revisa(TANDA3.vestido.length === 31, '31 vestidos nuevos, como dice el inventario');

  // cada detalle nuevo del dibujo se nota, en los 4 cuerpos
  const junta = v => { const K = E.util.capa(); for (const k of ['atras', 'cuerpo', 'mangas', 'frente']) if (v[k]) K.sobre(v[k]); return K; }, mal = [];
  const sin = (q, parte, k) => ({ ...q, [parte]: { ...q[parte], [k]: undefined } });
  const detalles = [['vestidoHalter', 'arriba', 'escote'], ['vestidoStrapless', 'arriba', 'escote'], ['vestidoCuelloAlto', 'arriba', 'hombrosFuera'], ['vestidoCuadrado', 'arriba', 'tela'], ['vestidoUnHombro', 'arriba', 'tela'], ['vestidoSirena', 'falda', 'forma'], ['vestidoHolanes', 'falda', 'niveles'], ['vestidoEncajeCola', 'falda', 'cola']];
  for (const cuerpo of Object.keys(BB.CUERPOS)) { const G = E.rig(cuerpo, 0, BB.APARIENCIA.prop); for (const [id, parte, k] of detalles) { const d = C[id]; if (iguales(junta(V.vestido(G, d.colores[0], d.q, {})), junta(V.vestido(G, d.colores[0], sin(d.q, parte, k), {})))) mal.push(`${id} (${k}) ${cuerpo}`); } }
  revisa(!mal.length, 'halter, sin tirantes, hombros recortados, terciopelo, fruncido, sirena, holanes en capas y cola alta-baja se ven', mal);

  // sirena: ajustada a la rodilla y abierta abajo; cola: más corta de un lado
  const G = E.rig('promedio', 0, BB.APARIENCIA.prop), ancho = (v, y) => { let n = 0; for (let x = 0; x < E.W; x++) if (v.cuerpo.hay(x, y)) n++; return n; }, sir = V.vestido(G, '#4a4257', C.vestidoSirena.q, {}), yR = Math.round(G.yRod + 2), yA = Math.round(G.yTob - 5);
  revisa(ancho(sir, yA) > ancho(sir, yR) + 3, 'la sirena se ciñe en la rodilla y se abre abajo', [ancho(sir, yR), ancho(sir, yA)]);
  const cola = V.vestido(G, '#fffaf5', C.vestidoEncajeCola.q, {}), bajo = x => { for (let y = E.H - 1; y > 0; y--) if (cola.cuerpo.hay(x, y)) return y; return 0; }, xs = []; for (let x = 0; x < E.W; x++) if (bajo(x) > G.yRod) xs.push(x);
  revisa(xs.length > 4 && bajo(xs[0] + 1) - bajo(xs[xs.length - 2]) >= 8, 'la cola alta-baja es más larga de un lado', [bajo(xs[0] + 1), bajo(xs[xs.length - 2])]);

  // el traje de baño deja ver la cintura; es un vestido: cambia blusa y pantalón, y deja lo de encima
  const tb = V.conjunto(G, C.trajeBano.colores[0], C.trajeBano.q, {}), yC = Math.round(G.yCint);
  revisa(!tb.cuerpo.hay(G.cc, yC) && tb.cubre.torso[1] < yC, 'el traje de baño de dos piezas deja la cintura al aire', tb.cubre.torso);
  const s = L.nueva({}, '', 5); L.poner(s, 'playera'); L.poner(s, 'jeans'); L.poner(s, 'cardigan', C.cardigan.colores[0]); L.poner(s, 'trajeBano', C.trajeBano.colores[0]);
  revisa(s.ropa.vestido && !s.ropa.base && !s.ropa.abajo && s.ropa.encima, 'ponerse el traje de baño quita blusa y pantalón y deja el cárdigan');

  // la capa básica se esconde solo debajo del traje de baño
  const nb = () => E.capasDe(L.vista(s)).capas.filter(k => k.id === 'basica').length, otros = Object.keys(C).filter(id => C[id].sinBasica);
  const conTraje = nb(); L.quitarse(s, 'vestido'); const sinTraje = nb(); L.poner(s, 'vestidoVerano', C.vestidoVerano.colores[0]); const conVestido = nb();
  revisa(conTraje === 0 && sinTraje === 2 && conVestido === 2 && otros.join() === 'trajeBano', 'la capa básica no se ve bajo el traje de baño y vuelve al quitárselo; con cualquier otra prenda sigue', [conTraje, sinTraje, conVestido, otros]);
}
