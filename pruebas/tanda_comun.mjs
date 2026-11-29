// Lo que cada tanda del catálogo (t1c) debe cumplir: nombres en los dos idiomas, colores, ninguna marca,
// que se vea en todos los cuerpos sin que asome la piel, y que la capa básica siga intacta.
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { RAIZ, cargar, iguales, revisa } from './comun.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';

export async function revisaTanda(tanda) {
  const BB = await cargar(), C = BB.CATALOGO, L = BB.L, E = BB.ELLA, nuevas = Object.values(tanda).flat(), n = nuevas.length;
  const faltan = nuevas.filter(id => !C[id] || !tanda[C[id].cat]?.includes(id));
  revisa(new Set(nuevas).size === n && !faltan.length, `${n} piezas nuevas, cada una en su categoría (${Object.entries(tanda).map(([k, l]) => l.length + ' ' + k).join(', ')})`, faltan);
  const malD = []; for (const id of nuevas) { const d = C[id]; if (!d) continue; if (!/\S{3}/.test(d.nombre) || !/\S{3}/.test(d.en)) malD.push(id + ' nombre'); if (d.colores.length < 3 || d.colores.length > 6 || new Set(d.colores).size !== d.colores.length || d.colores.some(c => !/^#[0-9a-f]{6}$/.test(c))) malD.push(id + ' colores'); if (!BB.VESTIR[d.dibujo]) malD.push(id + ' dibujo'); }
  revisa(!malD.length, 'cada una tiene nombre en español y en inglés, dibujo, y de 3 a 6 colores distintos', malD);
  const rep = k => { const v = {}; for (const id in C) (v[C[id][k].toLowerCase()] ||= []).push(id); return Object.values(v).filter(l => l.length > 1 && l.some(id => nuevas.includes(id))); };
  revisa(!rep('nombre').length && !rep('en').length, 'ningún nombre se repite con otra prenda (en ningún idioma)', [...rep('nombre'), ...rep('en')]);
  const marca = nuevas.filter(id => C[id] && MARCAS.some(m => new RegExp('(^|[^a-záéíóúñ])' + m.replace(/[&.]/g, '\\$&') + '([^a-záéíóúñ]|$)').test((C[id].nombre + ' ' + C[id].en).toLowerCase())));
  revisa(!marca.length, 'ningún nombre usa una marca real', marca);
  const sinFam = []; for (const id of nuevas) for (const c of C[id].colores) if (!BB.FAMILIAS[BB.familia(c)]) sinFam.push(id + ' ' + c); revisa(!sinFam.length, 'cada color cae en una familia del filtro', sinFam);
  // se ve puesta en las 4 complexiones y las 3 estaturas
  const base = { ...BB.APARIENCIA, pelo: 'chongo', ropa: {} }, noSe = [];
  for (const cuerpo of Object.keys(BB.CUERPOS)) for (const estatura of [-5, 0, 5]) { const o = { ...base, cuerpo, estatura }, ref = E.figura(o); for (const id of nuevas) if (iguales(ref, E.figura({ ...o, ropa: { [C[id].capa]: { id, color: C[id].colores[0] } } }))) noSe.push(`${id} ${cuerpo} ${estatura}`); }
  revisa(!noSe.length, 'cada una se ve puesta en las 4 complexiones y las 3 estaturas', noSe.slice(0, 8));
  const col = []; for (const id of nuevas) { const o = c => E.figura({ ...base, ropa: { [C[id].capa]: { id, color: c } } }); if (iguales(o(C[id].colores[0]), o(C[id].colores[1]))) col.push(id); } revisa(!col.length, 'cada color cambia el dibujo', col);
  await import(pathToFileURL(path.join(RAIZ, 'pruebas', 'revision_capas.js')).href);
  const piel = REVISION.piel(null, nuevas); revisa(!piel.length, `${n} × 4 complexiones × 3 estaturas: la piel no se asoma por la tela`, piel.slice(0, 6));
  const lim = REVISION.piel({ hombros: 1, cintura: 1, cadera: 1, piernas: 1 }, nuevas).concat(REVISION.piel({ hombros: -1, cintura: -1, cadera: -1, piernas: -1 }, nuevas)); revisa(!lim.length, 'tampoco con las proporciones al límite', lim.slice(0, 6));
  const cr = REVISION.cruces(nuevas); revisa(!cr.length, 'combinadas con el resto del catálogo, ninguna capa asoma donde no debe', cr.slice(0, 6));
  const bas = REVISION.basica(nuevas); revisa(!bas.length, 'la capa básica sigue intacta bajo cada una', bas.slice(0, 6));
  const s = L.nueva({}, '', 3), h = s.hora, np = []; for (const id of nuevas) for (const c of C[id].colores) { const r = L.poner(s, id, c), v = L.vista(s); if (!r.ok || v.ropa[C[id].capa]?.color !== c || E.capasDe(v).capas.filter(k => k.id === 'basica').length !== (C[id].sinBasica ? 0 : 2)) np.push(id + ' ' + c); }
  revisa(!np.length && s.hora === h, 'todas se ponen en cada color desde el primer día, sin gastar tiempo, y la básica sigue puesta', np);
  const mini = nuevas.filter(id => { const m = BB.miniatura(id, C[id].colores[0]); return !(m.w > 3 && m.h > 2); }); revisa(!mini.length, 'cada una tiene su miniatura para la lista', mini);
  return { BB, nuevas };
}
