import { revisa, iguales } from './comun.mjs';
import { revisaTanda } from './tanda_comun.mjs';
export const titulo = 'Tanda 8 del catálogo: 35 joyas (collares, aretes, pulseras, anillos y cadena de pie)';

// las piezas que trae esta tanda (CATALOGO_FOTOS.md, «Joyería»)
export const TANDA8 = {
  joyeria: ['collarCorazon', 'collarCapas', 'gargantilla', 'collarTrebol', 'collarMono', 'collarDijePerla', 'collarCuentas', 'collarCruz', 'collarLargo', 'collarRamitas', 'collarDijes', 'collarLuna', 'collarGrueso',
    'arracadas', 'arracadasChicas', 'aretesColgantes', 'broqueles', 'aretesFlor', 'aretesMono', 'aretesPompon', 'aretesCandelabro', 'piercingsOreja',
    'brazaletes', 'reloj', 'pulseraPerlas', 'pulseraTennis', 'pulseraDijes', 'brazaleteBrazo',
    'anilloMono', 'anilloFlor', 'anilloSolitario', 'anilloPerla', 'anilloFiligrana', 'anillosGruesos', 'cadenaPie'],
};

export default async function () {
  const { BB } = await revisaTanda(TANDA8), C = BB.CATALOGO, E = BB.ELLA, V = BB.VESTIR, K = BB.CERCA;
  const J = TANDA8.joyeria, capas = J.reduce((m, id) => ((m[C[id].capa] = (m[C[id].capa] || 0) + 1), m), {});
  revisa(J.length === 35 && capas.cuello === 13 && capas.orejas === 9 && capas.munecas === 6 && capas.manos === 6 && capas.piesAcc === 1, '35 joyas: 13 collares, 9 aretes, 6 pulseras, 6 anillos y la cadena de pie (el piercing de nariz ya se elige en la cara)', capas);
  revisa(Object.keys(C).filter(id => C[id].cat === 'joyeria' && !C[id].semana).length === 42 && BB.CATEGORIAS.joyeria, 'la joyería tiene su propia categoría en el clóset (las 35 y las 7 de antes)');

  // cada joya se ve distinta de las demás de su lugar, en los 4 cuerpos (no hay dos dibujos iguales)
  const o = { ...BB.APARIENCIA }, igual = [];
  for (const cuerpo of Object.keys(BB.CUERPOS)) {
    const G = E.rig(cuerpo, 0, o.prop), dib = id => V[C[id].dibujo](G, C[id].colores[0], C[id].q, o).cuerpo;
    const porCapa = {}; for (const id of Object.keys(C).filter(id => C[id].cat === 'joyeria')) (porCapa[C[id].capa] ||= []).push(id);
    for (const l of Object.values(porCapa)) for (let i = 0; i < l.length; i++) for (let k = i + 1; k < l.length; k++) if ((J.includes(l[i]) || J.includes(l[k])) && iguales(dib(l[i]), dib(l[k]))) igual.push(`${l[i]} = ${l[k]} ${cuerpo}`);
  }
  revisa(!igual.length, 'ninguna joya se dibuja igual que otra del mismo lugar', igual);

  // el brazalete de brazo va arriba del codo y bajo la manga larga
  const G = E.rig('promedio', 0, o.prop);
  const br = V.joya(G, C.brazaleteBrazo.colores[0], C.brazaleteBrazo.q, o).cuerpo; let yb = -1; for (let y = 0; y < br.h; y++) for (let x = 0; x < br.w; x++) if (br.hay(x, y)) yb = Math.max(yb, y);
  revisa(yb > G.yHom && yb < G.yCint, 'el brazalete de brazo va arriba del codo', [yb, G.yHom, G.yCint]);
  const larga = Object.keys(C).find(id => C[id].capa === 'base' && C[id].q.manga === 'larga'), fig = ropa => E.figura({ ...o, pelo: 'chongo', ropa });
  if (larga) revisa(iguales(fig({ base: { id: larga, color: C[larga].colores[0] } }), fig({ base: { id: larga, color: C[larga].colores[0] }, munecas: { id: 'brazaleteBrazo', color: C.brazaleteBrazo.colores[0] } })), `con manga larga (${larga}) el brazalete de brazo no se ve`);

  // de cerca: cada collar, arete y el piercing se ven como son
  const cara = ropa => K.cara({ ...o, pelo: 'chongo', ropa }), mal = [], ref = cara({});
  const cerca = J.filter(id => ['cuello', 'orejas'].includes(C[id].capa)), vistas = cerca.map(id => cara({ [C[id].capa]: { id, color: C[id].colores[0] } }));
  cerca.forEach((id, i) => { if (iguales(vistas[i], ref)) mal.push(id + ' no se ve'); for (let k = 0; k < i; k++) if (C[cerca[k]].capa === C[id].capa && iguales(vistas[i], vistas[k])) mal.push(id + ' = ' + cerca[k]); });
  revisa(!mal.length, `de cerca, los ${cerca.length} collares y aretes se ven y cada uno distinto`, mal);
}
