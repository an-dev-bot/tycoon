import fs from 'node:fs';
import path from 'node:path';
import { RAIZ, cargar, revisa } from './comun.mjs';
import { abrir } from './navegador.mjs';
export const titulo = 'Capas de ropa (por pixeles, en el navegador), ponerse, quitarse, looks y capa básica';
export default async function () {
  const BB = await cargar();
  const N = await abrir();
  try {
    await N.ir(); await N.js(fs.readFileSync(path.join(RAIZ, 'pruebas', 'revision_capas.js'), 'utf8') + ';1');
    const r = k => N.js(`REVISION.${k}()`);
    const p = await r('piel'); revisa(!p.length, Object.keys(BB.CATALOGO).length + ' piezas × 4 complexiones × 3 estaturas: la piel no atraviesa la tela', p.slice(0, 5));
    const px = await N.js("REVISION.piel({hombros:1,cintura:1,cadera:1,piernas:1}).concat(REVISION.piel({hombros:-1,cintura:-1,cadera:-1,piernas:-1}))"); revisa(!px.length, 'tampoco con las proporciones al límite', px.slice(0, 5));
    const c = await r('cruces'); revisa(!c.length, 'ninguna capa tapa mal a otra', c.slice(0, 5));
    const b = await r('basica'); revisa(!b.length, 'la capa básica está en todos los dibujos, sobre la piel y bajo la ropa', b.slice(0, 5));
    const q = await r('quitar'); revisa(!q.length, 'quitar el hoodie deja la base; se puede ir descalza o solo con calcetas', q);
    revisa(!N.errores.length, 'sin errores en la página', N.errores);
  } finally { await N.cierra(); }
  const L = BB.L, s = L.nueva({}, '', 4); for (const c of Object.keys(s.ropa)) L.quitarse(s, c);
  revisa(!Object.keys(s.ropa).length && !L.quitarse(s, 'basica').ok && !L.quitarse(s, 'piel').ok, 'se puede quitar toda la ropa, pero la capa básica no es una prenda que se pueda quitar');
  const caps = BB.ELLA.capasDe(L.vista(s)).capas.filter(c => c.id === 'basica'); revisa(caps.length === 2, 'sin ropa, la capa básica sigue puesta');
  const z = L.nueva({}, '', 5); revisa(z.closet.map(p => p.id).join() === 'hoodie,pants,chanclas' && Object.keys(z.ropa).length === 3, 'empieza con su hoodie, pants y chanclas puestos');
  L.poner(z, 'playera'); L.poner(z, 'vestidoFloral'); revisa(z.ropa.vestido && !z.ropa.base && !z.ropa.abajo && z.ropa.encima, 'el vestido cambia base y pantalón, y deja lo de encima');
  const c0 = BB.CATALOGO.jeans.colores, n0 = z.closet.length; L.poner(z, 'jeans', c0[0]); L.poner(z, 'jeans', c0[1]); L.poner(z, 'jeans', c0[0]); revisa(z.closet.length === n0 + 2 && L.vista(z).ropa.abajo.color === c0[0], 'cada color de una prenda es una pieza; volver a uno no repite');
  revisa(L.puesta(z, 'jeans') && !L.puesta(z, 'playera'), 'se sabe qué trae puesto');
  for (let i = 0; i < 14; i++) L.guardaLook(z, 'L' + i); revisa(z.looks.length === BB.ECO.looksMax, `hasta ${BB.ECO.looksMax} looks`); L.poner(z, 'vestidoNegro'); L.poneLook(z, 3); revisa(!z.ropa.vestido && !!z.ropa.abajo, 'un look guardado se vuelve a poner');
  L.guardaLook(z, 'Nuevo', 3); revisa(z.looks[3].nombre === 'Nuevo' && z.looks.length === BB.ECO.looksMax, 'y se puede reemplazar');
}
