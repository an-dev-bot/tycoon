// Hoja de muestras: cada prenda puesta sobre ella, para revisar el dibujo a ojo antes de aprobar una tanda.
// Uso: node herramientas/muestras_ropa.mjs [desde_id[:hasta_id]] [cuerpo] [salida.png]
//   desde_id:hasta_id: el tramo del catálogo a mostrar (sin hasta, hasta el final); sin nada, todas.
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { RAIZ, guardar } from './png.mjs';
const { cargar } = await import(pathToFileURL(path.join(RAIZ, 'pruebas', 'comun.mjs')).href);
const BB = await cargar(), C = BB.CATALOGO, E = BB.ELLA;
const [desde, cuerpo = 'promedio', salida = path.join(RAIZ, 'capturas', 'muestras_ropa.png')] = process.argv.slice(2);
let ids = Object.keys(C); if (desde) { const [a, b] = desde.split(':'); ids = ids.slice(Math.max(0, ids.indexOf(a)), b ? ids.indexOf(b) + 1 : undefined); }
const x0 = 14, ancho = 52, cols = 8, filas = Math.ceil(ids.length / cols), hoja = new BB.Capa(cols * ancho, filas * E.H);
// lo de abajo se acompaña con un top y lo de arriba con un pantalón, como se vería de verdad
const con = id => { const d = C[id], r = { [d.capa]: { id, color: d.colores[0] } }; if (d.capa === 'base') r.abajo = { id: 'jeans', color: C.jeans.colores[0] }; if (d.capa === 'abajo') r.base = { id: 'topCanale', color: C.topCanale.colores[0] }; if (d.capa === 'encima') { r.base = { id: 'topCanale', color: C.topCanale.colores[1] }; r.abajo = { id: 'jeans', color: C.jeans.colores[0] }; } return r; };
ids.forEach((id, i) => { const f = E.figura({ ...BB.APARIENCIA, cuerpo, pelo: 'chongo', ropa: con(id), sinSombra: true }); hoja.sobre(f.recorte(x0, 0, ancho, E.H), (i % cols) * ancho, Math.floor(i / cols) * E.H); });
guardar(salida, hoja, 2, [250, 244, 247]);
console.log(ids.length + ' prendas → ' + salida);
