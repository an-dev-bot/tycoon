import { revisa, iguales } from './comun.mjs';
import { revisaTanda } from './tanda_comun.mjs';
export const titulo = 'Tanda 7 del catálogo: 29 bolsas (de mano, al hombro, cruzadas, en el puño y mochila)';

// las piezas que trae esta tanda (CATALOGO_FOTOS.md, «Bolsa»)
export const TANDA7 = {
  bolsa: ['bolsaHombro', 'toteGrande', 'bolsaAsaCorta', 'bolsaGamuza', 'bolsaCharms', 'clutch', 'baguette', 'bolsaLuna', 'toteFlores', 'bolsaCubeta', 'bolsaAsaPerlas', 'bolsaCrochet', 'bolsaBandolera', 'bolsaJacquard', 'cosmetiquera', 'bolsaPerlas', 'bolsaBurbuja', 'totePeludo', 'toteAcolchada', 'bolsaPanuelo', 'bolsaMetal', 'bolsaRedonda', 'bolsaFlores', 'bolsaAlas', 'bolsaSilla', 'cartera', 'bolsaNudo', 'bolsaCierre', 'mochila'],
};

export default async function () {
  const { BB } = await revisaTanda(TANDA7), C = BB.CATALOGO, E = BB.ELLA, V = BB.VESTIR, W = E.W;
  revisa(TANDA7.bolsa.length === 29, '29 bolsas nuevas, como dice el inventario');
  revisa(Object.keys(C).filter(id => C[id].cat === 'bolsa' && !C[id].semana).length === 30 && BB.CATEGORIAS.bolsa, 'las bolsas tienen su propia categoría en el clóset (las 29 y la acolchada de antes)');
  revisa(C.bolsa.colores.length === 6, 'la bolsa acolchada de antes trae los colores que pide la foto (beige y dorado)');

  // cada detalle se nota, en los 4 cuerpos, y nada se sale del cuadro
  const o = { ...BB.APARIENCIA }, mal = [], fuera = [], detalles = [['bolsaGamuza', 'tela'], ['bolsaCharms', 'adorno'], ['baguette', 'tela'], ['toteFlores', 'adorno'], ['bolsaCubeta', 'adorno'], ['bolsaCrochet', 'tela'], ['bolsaPerlas', 'tela'], ['totePeludo', 'tela'], ['bolsaPanuelo', 'adorno'], ['bolsaMetal', 'tela'], ['bolsaFlores', 'adorno'], ['cartera', 'adorno'], ['bolsaAsaCorta', 'tela']];
  const junta = v => { const K = E.util.capa(); for (const k of ['atras', 'cuerpo', 'correa']) if (v[k]) K.sobre(v[k]); return K; };
  for (const cuerpo of Object.keys(BB.CUERPOS)) for (const estatura of [-5, 0, 5]) {
    const G = E.rig(cuerpo, estatura, o.prop), dib = (id, q) => junta(V.bolso(G, C[id].colores[0], q, o));
    if (!estatura) for (const [id, k] of detalles) if (iguales(dib(id, C[id].q), dib(id, { ...C[id].q, [k]: undefined }))) mal.push(`${id} (${k}) ${cuerpo}`);
    for (const id of TANDA7.bolsa) { const K = dib(id, C[id].q); let lejos = false; for (let y = 0; y < K.h; y++) if (K.hay(0, y) || K.hay(W - 1, y)) lejos = true; if (lejos) fuera.push(`${id} ${cuerpo} ${estatura}`); }
  }
  revisa(!mal.length, 'la gamuza, los charms, el monograma, las flores, el cordón, el crochet, las perlas, lo peludo, el pañuelo, lo metálico y el cierre se ven', mal);
  revisa(!fuera.length, 'ninguna bolsa se sale del cuadro, en ningún cuerpo ni estatura', fuera.slice(0, 6));

  // cómo se cargan: la correa sube al hombro (cruzada: al hombro contrario) y la mochila va detrás del cuerpo
  const G = E.rig('promedio', 0, o.prop), arriba = v => { for (let y = 0; y < v.h; y++) for (let x = 0; x < W; x++) if (v.hay(x, y)) return [x, y]; return null; };
  const hombro = ['bolsaHombro', 'toteGrande', 'bolsaGamuza', 'baguette', 'bolsaBandolera', 'bolsaSilla'].filter(id => { const a = arriba(V.bolso(G, C[id].colores[0], C[id].q, o).correa); return !a || a[1] > G.yHom + 2; });
  revisa(!hombro.length, 'las bolsas de hombro y la bandolera llevan su correa hasta el hombro', hombro);
  const cr = arriba(V.bolso(G, C.bolsaBandolera.colores[0], C.bolsaBandolera.q, o).correa);
  revisa(cr && cr[0] < G.cc, 'la bandolera cruza el pecho hasta el otro hombro', cr);
  const fig = ropa => E.capasDe({ ...o, pelo: 'lacio', ropa }), mo = fig({ bolsa: { id: 'mochila', color: C.mochila.colores[0] } }).capas.map(k => k.id);
  revisa(mo.indexOf('bolsa') < mo.indexOf('piel') && mo.lastIndexOf('bolsa') < mo.indexOf('cabeza'), 'la mochila va detrás del cuerpo y sus tirantes bajo el pelo', mo);
  const ba = fig({ bolsa: { id: 'bolsaBandolera', color: C.bolsaBandolera.colores[0] } }).capas.map(k => k.id);
  revisa(ba.indexOf('bolsa') > ba.lastIndexOf('piel') - 1 && ba.indexOf('bolsa') < ba.indexOf('cabeza') && ba.lastIndexOf('bolsa') > ba.indexOf('pelo', ba.indexOf('cabeza')), 'la correa cruzada va sobre la ropa y bajo el pelo de enfrente; la bolsa, hasta enfrente', ba);
}
