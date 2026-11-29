import { revisa, iguales } from './comun.mjs';
import { revisaTanda } from './tanda_comun.mjs';
export const titulo = 'Tanda 4 del catálogo: 13 pijamas (pantalones, shorts, conjuntos, playera para dormir y bata)';

// las piezas que trae esta tanda (CATALOGO_FOTOS.md, «Pijama»)
export const TANDA4 = {
  pijama: ['pantsPijamaCuadros', 'shortPijamaRayas', 'pantsPolar', 'pantsPijamaAncho', 'playeraDormir', 'bataSatin', 'pijamaPolarCuadros', 'pijamaEncaje', 'pijamaFlores', 'pijamaCamiShort', 'pijamaCamiPants', 'pijamaCapucha', 'pijamaKimono'],
};

export default async function () {
  const { BB } = await revisaTanda(TANDA4), C = BB.CATALOGO, E = BB.ELLA, V = BB.VESTIR, L = BB.L;
  revisa(TANDA4.pijama.length === 13, '13 pijamas nuevas, como dice el inventario');
  const capas = TANDA4.pijama.reduce((m, id) => ((m[C[id].capa] = (m[C[id].capa] || 0) + 1), m), {});
  revisa(capas.abajo === 4 && capas.base === 1 && capas.encima === 1 && capas.vestido === 7, 'cuatro van abajo, la playera de base, la bata encima y siete son conjuntos', capas);

  // la cinta de la bata y del kimono se nota, en los 4 cuerpos
  const junta = v => { const K = E.util.capa(); for (const k of ['atras', 'cuerpo', 'mangas', 'frente']) if (v[k]) K.sobre(v[k]); return K; }, mal = [];
  for (const cuerpo of Object.keys(BB.CUERPOS)) {
    const G = E.rig(cuerpo, 0, BB.APARIENCIA.prop);
    const bata = C.bataSatin; if (iguales(junta(V.arriba(G, bata.colores[0], bata.q, {})), junta(V.arriba(G, bata.colores[0], { ...bata.q, cinta: 0 }, {})))) mal.push('bata ' + cuerpo);
    const k = C.pijamaKimono; if (iguales(junta(V.conjunto(G, k.colores[0], k.q, {})), junta(V.conjunto(G, k.colores[0], { ...k.q, arriba: { ...k.q.arriba, cinta: 0 } }, {})))) mal.push('kimono ' + cuerpo);
    // la bata llega a la rodilla
    const b = V.arriba(G, bata.colores[0], bata.q, {}); if (b.hem < G.yRod - 6) mal.push('bata corta ' + cuerpo);
  }
  revisa(!mal.length, 'la bata y el kimono traen su cinta amarrada, y la bata llega a la rodilla', mal);

  // no repiten lo que ya había: se ven distintas de los pants y la pijama parecidos
  const G = E.rig('promedio', 0, BB.APARIENCIA.prop), dib = (id, c) => junta(V[C[id].dibujo](G, c, C[id].q, {}));
  const pares = [['pantsPijamaCuadros', 'pantsCuadros'], ['pantsPolar', 'pantsFelpa'], ['pijamaCapucha', 'pijamaOsitos'], ['pijamaPolarCuadros', 'pijamaCuadros']], igual = pares.filter(([a, b]) => C[b] && iguales(dib(a, '#e05a6a'), dib(b, '#e05a6a')));
  revisa(!igual.length, 'el pantalón de vichy, el polar, la de capucha y la de borrega se ven distintos de lo que ya había', igual);

  // la playera para dormir es larga: tapa la cadera; la bata va encima del pijama
  const pl = V.arriba(G, C.playeraDormir.colores[0], C.playeraDormir.q, {});
  revisa(pl.hem > G.yEntre, 'la playera para dormir es extragrande: baja más allá de la cadera', [pl.hem, G.yEntre]);
  const s = L.nueva({}, '', 5); L.poner(s, 'pijamaFlores', C.pijamaFlores.colores[0]); L.poner(s, 'bataSatin', C.bataSatin.colores[0]);
  const vi = L.vista(s).ropa; revisa(vi.vestido?.id === 'pijamaFlores' && vi.encima?.id === 'bataSatin', 'la bata se pone encima de la pijama sin quitarla');
}
