import { revisa, iguales } from './comun.mjs';
import { revisaTanda } from './tanda_comun.mjs';
export const titulo = 'Tanda 6 del catálogo: 10 piernas (calcetas y medias)';

// las piezas que trae esta tanda (CATALOGO_FOTOS.md, «Piernas»)
export const TANDA6 = {
  piernas: ['calcetasBasicas', 'calcetasCorazones', 'calcetasListon', 'calcetasGrip', 'calcetasTul', 'calcetasFiguras', 'mediasTejidas', 'mediasRed', 'mediasEncaje', 'mediasMuslo'],
};

export default async function () {
  const { BB } = await revisaTanda(TANDA6), C = BB.CATALOGO, E = BB.ELLA, V = BB.VESTIR;
  revisa(TANDA6.piernas.length === 10, '10 piezas de piernas nuevas, como dice el inventario');
  const capas = TANDA6.piernas.reduce((m, id) => ((m[C[id].capa] = (m[C[id].capa] || 0) + 1), m), {});
  revisa(capas.calcetas === 6 && capas.medias === 4, 'seis calcetas y cuatro medias', capas);

  // cada detalle nuevo del dibujo se nota, en los 4 cuerpos
  const o = { ...BB.APARIENCIA }, mal = [], detalles = [['calcetasListon', 'lazoLado'], ['calcetasTul', 'tul'], ['calcetasFiguras', 'figura'], ['mediasTejidas', 'patron'], ['mediasRed', 'patron'], ['mediasMuslo', 'muslo']];
  for (const cuerpo of Object.keys(BB.CUERPOS)) {
    const G = E.rig(cuerpo, 0, o.prop), dib = (id, q) => V[C[id].dibujo](G, C[id].colores[0], q, o).cuerpo;
    for (const [id, k] of detalles) if (iguales(dib(id, C[id].q), dib(id, { ...C[id].q, [k]: undefined }))) mal.push(`${id} (${k}) ${cuerpo}`);
  }
  revisa(!mal.length, 'listón atrás, tul, osito, trenza, red y medias al muslo se ven', mal);

  // lo transparente deja ver su piel: cambia con el tono de piel (y por eso no se guarda dibujado)
  const G = E.rig('promedio', 0, o.prop), conPiel = id => V[C[id].dibujo](G, C[id].colores[0], C[id].q, { ...o, piel: 'clara' }).cuerpo, conOtra = id => V[C[id].dibujo](G, C[id].colores[0], C[id].q, { ...o, piel: 'morena' }).cuerpo;
  const trans = ['calcetasTul', 'mediasRed', 'mediasEncaje', 'mediasMuslo'], opacos = trans.filter(id => iguales(conPiel(id), conOtra(id)) || !C[id].piel);
  revisa(!opacos.length, 'el tul, la red y el encaje dejan ver el tono de piel de ella', opacos);

  // las medias al muslo empiezan arriba de la rodilla; las demás desde la cadera
  const mu = V.medias(G, C.mediasMuslo.colores[0], C.mediasMuslo.q, o), en = V.medias(G, C.mediasEncaje.colores[0], C.mediasEncaje.q, o);
  revisa(mu.cubre.piernas[0] > G.yEntre + 8 && mu.cubre.piernas[0] < G.yRod && en.cubre.piernas[0] <= G.yEntre + 1, 'las medias al muslo llegan a medio muslo, con su holán y moño', [mu.cubre.piernas, en.cubre.piernas, G.yEntre, G.yRod]);
}
