import { cargar, revisa } from './comun.mjs';
export const titulo = 'Pies y manos con más detalle: dedos separados y uñas que se ven, también con calzado abierto';

export default async function () {
  const BB = await cargar(), C = BB.CATALOGO, E = BB.ELLA, ROJO = BB.col('#d23a4e'), u = { color: 'rojo' };
  const abiertos = Object.keys(C).filter(id => C[id].capa === 'pies' && ['sandalia', 'chanclas'].includes(C[id].dibujo));
  revisa(abiertos.length >= 4, `${abiertos.length} calzados abiertos en el catálogo (chanclas, sandalias, slides, mules…)`, abiertos);

  // cuenta las uñas pintadas que se ven en cada pie y en cada mano
  const cuenta = (cuerpo, pies) => {
    const ropa = { base: { id: 'cami', color: '#ffffff' } }; if (pies) ropa.pies = { id: pies, color: C[pies].colores[0] };
    const o = { ...BB.APARIENCIA, cuerpo, pies: u, manos: u, ropa, sinSombra: true }, G = E.rig(cuerpo, 0, o.prop), f = E.figura(o), mitad = (G.aI + G.aD) / 2, n = { pieI: 0, pieD: 0, manos: 0 };
    for (let y = 0; y < E.H; y++) for (let x = 0; x < E.W; x++) if (f.d[y * E.W + x] === ROJO) { if (y >= E.SUELO - 8) n[x < mitad ? 'pieI' : 'pieD']++; else n.manos++; }
    return n;
  };
  const mal = [], malManos = [];
  for (const cuerpo of Object.keys(BB.CUERPOS)) {
    for (const pies of [null, ...abiertos]) { const n = cuenta(cuerpo, pies); if (n.pieI < 4 || n.pieD < 2) mal.push(`${pies || 'descalza'} ${cuerpo}: ${n.pieI}+${n.pieD}`); }
    const n = cuenta(cuerpo, null); if (n.manos < 5) malManos.push(`${cuerpo}: ${n.manos}`);
  }
  revisa(!mal.length, `las uñas de los pies se ven descalza y con los ${abiertos.length} calzados abiertos, en los 4 cuerpos (al menos 4 pixeles en el pie de frente y 2 en el de lado)`, mal);
  revisa(!malManos.length, 'las uñas de las manos se ven: el pulgar y una en cada dedo que se ve', malManos);

  // los dedos van separados: hay sombra entre el dedo gordo y el segundo
  const G = E.rig('promedio', 0, BB.APARIENCIA.prop), sk = BB.PIELES[BB.APARIENCIA.piel], pie = E.piernas(G, { h: '#fff', l: BB.col(sk.l), b: BB.col(sk.b), s: BB.col(sk.s), d: BB.col(sk.d), o: BB.col(sk.o) }, { ...BB.APARIENCIA, pies: u });
  const x = Math.round(G.aI), y = E.SUELO - 1, gordo = pie.d[y * E.W + x], hueco = pie.d[y * E.W + x - 1];
  revisa(gordo && hueco && gordo !== hueco, 'entre el dedo gordo y el segundo hay una sombrita');

  // un calzado cerrado no deja ver las uñas
  const cerrado = Object.keys(C).find(id => C[id].capa === 'pies' && C[id].dibujo === 'zapato');
  if (cerrado) { const n = cuenta('promedio', cerrado); revisa(n.pieI + n.pieD === 0, `con calzado cerrado (${cerrado}) no se ven las uñas`, n); }
}
