import { revisa, iguales } from './comun.mjs';
import { revisaTanda } from './tanda_comun.mjs';
export const titulo = 'Tanda 2 del catálogo: 39 suéteres, cárdigans, chamarras y abrigos';

// las piezas que trae esta tanda (CATALOGO_FOTOS.md, «Capa encima»)
export const TANDA2 = {
  encima: ['sueterOversized', 'sueterV', 'sueterTortuga', 'sudaderaCaida', 'hoodieBorrega', 'cardigan', 'cardiganCalado', 'sueterDoblado', 'sueterRayas', 'sueterCalado', 'cardiganPeludo', 'sueterAcanalado', 'sueterBufanda', 'cardiganTrenzas', 'chamarraCuero', 'abrigoPeludo', 'sudaderaMonos', 'sueterVarsity', 'sueterLetras', 'sueterCruzado', 'sueterPeplum', 'cardiganLazos', 'cardiganBallet', 'camisaLino', 'sueterCampana', 'sueterLargo', 'sueterBotones', 'sueterEspalda', 'cardiganPerla', 'cardiganPeplum', 'bolero', 'cardiganLargo', 'abrigoCampana', 'blazerTweed', 'kimono', 'chaquetaSuave', 'chamarraCanale', 'chamarraPuffer', 'chamarraCorta'],
};

export default async function () {
  const { BB } = await revisaTanda(TANDA2), C = BB.CATALOGO, E = BB.ELLA, V = BB.VESTIR;
  revisa(TANDA2.encima.length === 39, '39 piezas de encima, como dice el inventario');

  // cada detalle nuevo del dibujo se nota (comparado con la misma prenda sin él), en los 4 cuerpos
  const junta = v => { const L = E.util.capa(); for (const k of ['atras', 'cuerpo', 'mangas', 'frente']) if (v[k]) L.sobre(v[k]); return L; };
  const detalles = [['sueterCalado', 'tela'], ['chamarraCuero', 'tela'], ['blazerTweed', 'tela'], ['chamarraPuffer', 'tela'], ['abrigoPeludo', 'tela'], ['cardiganPerla', 'adorno'], ['chamarraCanale', 'adorno'], ['sueterBufanda', 'bufanda'], ['hoodieBorrega', 'pompones'], ['cardiganCalado', 'lazo'], ['cardiganBallet', 'lazoLado'], ['sueterEspalda', 'monoAtras'], ['sueterVarsity', 'franjas'], ['sueterPeplum', 'peplum']], mal = [];
  for (const cuerpo of Object.keys(BB.CUERPOS)) { const G = E.rig(cuerpo, 0, BB.APARIENCIA.prop); for (const [id, k] of detalles) { const d = C[id], con = junta(V[d.dibujo](G, d.colores[0], d.q, {})), sin = junta(V[d.dibujo](G, d.colores[0], { ...d.q, [k]: undefined }, {})); if (iguales(con, sin)) mal.push(`${id} (${k}) ${cuerpo}`); } }
  revisa(!mal.length, 'los tejidos (calado, cuero, tweed, acolchado, pelaje), botones de flor, cierre, bufanda, pompones, lazos, listón de terciopelo, franjas y peplum se ven', mal);

  // el bolero es lo más corto; el abrigo peludo y el cárdigan largo, lo más largo
  const G = E.rig('promedio', 0, BB.APARIENCIA.prop), hem = id => V.arriba(G, C[id].colores[0], C[id].q, {}).hem;
  revisa(hem('bolero') < hem('cardiganBallet') && hem('cardiganBallet') < hem('cardigan') && hem('cardigan') < hem('sueterLargo') && hem('sueterLargo') < hem('cardiganLargo'), 'los largos van del bolero al abrigo', ['bolero', 'cardiganBallet', 'cardigan', 'sueterLargo', 'cardiganLargo'].map(hem));

  // peplum: ceñido en la cintura y con vuelo abajo
  const ancho = (q, y) => { const L = V.arriba(G, '#f7ecd9', q, {}).cuerpo; let n = 0; for (let x = 0; x < E.W; x++) if (L.hay(x, y)) n++; return n; }, qp = C.sueterPeplum.q, yC = Math.round(G.yCint), yH = hem('sueterPeplum') - 2;
  revisa(ancho(qp, yC) <= ancho({ ...qp, peplum: undefined }, yC) && ancho(qp, yH) > ancho({ ...qp, vuelo: 0 }, yH) + 2, 'el peplum ciñe la cintura y abre abajo', [ancho(qp, yC), ancho({ ...qp, peplum: undefined }, yC), ancho(qp, yH), ancho({ ...qp, vuelo: 0 }, yH)]);

  // 'contraste': el número y las franjas se leen sobre tela clara y sobre tela oscura
  const tiene = (id, color, hex) => { const v = V.arriba(G, color, C[id].q, {}), k = BB.col(hex); return junta(v).d.some(c => c === k); };
  revisa(tiene('sueterVarsity', '#4a4257', '#fff6ea') && tiene('sueterVarsity', '#f7ecd9', '#4d5a86') && !tiene('sueterVarsity', '#f7ecd9', '#fff6ea'), 'el número del varsity es crema sobre negro y marino sobre crema');

  // los abiertos dejan ver lo de abajo al centro; los cerrados lo tapan
  const centro = id => { const v = V.arriba(G, C[id].colores[0], C[id].q, {}); return v.cuerpo.hay(G.cc, Math.round(G.yCint)); }, abiertos = TANDA2.encima.filter(id => C[id].q.abierto);
  revisa(abiertos.length >= 12 && abiertos.every(id => !centro(id)) && TANDA2.encima.filter(id => !C[id].q.abierto && !['bolero', 'cardiganBallet', 'sueterLetras', 'sueterCampana'].includes(id)).every(centro), `los ${abiertos.length} abiertos (cárdigans, chamarras, blazer, kimono…) dejan ver la blusa; los demás la tapan`, abiertos.filter(centro));
}
