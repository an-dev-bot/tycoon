import fs from 'node:fs';
import path from 'node:path';
import { RAIZ, revisa } from './comun.mjs';
import { revisaTanda } from './tanda_comun.mjs';
export const titulo = 'Tanda 1 del catálogo: 46 tops y prendas de abajo, familias de color y favoritos';

// las piezas que trae esta tanda (CATALOGO_FOTOS.md)
export const TANDA1 = {
  base: ['bralette', 'blusaGlobo', 'topUnHombro', 'playeraCaida', 'blusaCapa', 'topCruzado', 'camisa', 'topPunto', 'henley', 'topHombros', 'blusaDrapeada', 'blusaLino', 'tankDeportivo', 'braDeportivo', 'blusaCrochet', 'blusaV', 'blusaEncaje', 'blusaHolan', 'blusaFlores', 'franela', 'topCrochet', 'topJoya', 'polo'],
  abajo: ['palazzo', 'pantsAnchos', 'pantsPunto', 'shortAlgodon', 'shortCiclista', 'miniPunto', 'midiPunto', 'pantsRayas', 'pantsCuadros', 'miniEvase', 'plisadaLarga', 'pantsFelpa', 'shortPunto', 'shortEncaje', 'shortBorrega', 'pareo', 'faldaCrochet', 'pantalonGlobo', 'shortHolanes', 'shortOsitos', 'midiLisa', 'faldaGlobo', 'faldaFelpa'],
};

export default async function () {
  const { BB } = await revisaTanda(TANDA1), C = BB.CATALOGO, L = BB.L;
  revisa(TANDA1.base.length === 23 && TANDA1.abajo.length === 23, '23 tops y 23 prendas de abajo');

  /* ---------- familias de color (para el filtro) ---------- */
  const F = BB.FAMILIAS, fams = Object.keys(F);
  revisa(fams.length >= 8 && fams.every(f => F[f].nombre && F[f].en && BB.familia(F[f].muestra) === f), `${fams.length} familias de color con nombre en los dos idiomas y una muestra que cae en su propia familia`, fams.filter(f => BB.familia(F[f].muestra) !== f));
  const sinFam = []; for (const id in C) for (const c of C[id].colores) if (!F[BB.familia(c)]) sinFam.push(id + ' ' + c); revisa(!sinFam.length, 'cada color de todo el catálogo cae en una familia', sinFam);
  const conocidos = { '#ffffff': 'blanco', '#111111': 'negro', '#808080': 'gris', '#d0342c': 'rojo', '#2e5cb8': 'azul', '#3f8f4a': 'verde', '#f4b6c8': 'rosa', '#7b4bb0': 'morado', '#7a5230': 'cafe', '#f2d14b': 'amarillo', '#efe4cf': 'crema' };
  const malF = Object.entries(conocidos).filter(([c, f]) => BB.familia(c) !== f).map(([c, f]) => c + ' → ' + BB.familia(c) + ' (no ' + f + ')'); revisa(!malF.length, 'los colores de siempre caen en la familia que uno espera', malF);
  const usadas = new Set(); for (const id in C) for (const c of C[id].colores) usadas.add(BB.familia(c)); revisa(fams.every(f => usadas.has(f)), 'cada familia tiene prendas (ningún filtro sale vacío)', fams.filter(f => !usadas.has(f)));

  /* ---------- favoritos ---------- */
  const f = L.nueva({}, '', 4), h0 = f.hora, a = L.favorito(f, 'pareo'), b = L.favorito(f, 'henley');
  revisa(a.ok && a.fav && b.ok && f.favoritos.join() === 'pareo,henley' && f.hora === h0, 'marcar favoritos no gasta tiempo y guarda el orden');
  const c = L.favorito(f, 'pareo'); revisa(c.ok && !c.fav && f.favoritos.join() === 'henley', 'otro toque la quita de favoritos');
  revisa(!L.favorito(f, 'noExiste').ok && f.favoritos.join() === 'henley', 'una prenda que no existe no se puede marcar');
  const g = BB.G.abrir(BB.G.texto(f)); revisa(g && g.favoritos.join() === 'henley', 'los favoritos se guardan y se abren');
  const sin = L.nueva({}, '', 5); delete sin.favoritos; const g2 = BB.G.abrir(BB.G.texto(sin)); revisa(g2 && Array.isArray(g2.favoritos) && !g2.favoritos.length, 'una partida de antes (sin favoritos) abre con la lista vacía');
  const v1 = BB.G.abrir(fs.readFileSync(path.join(RAIZ, 'pruebas', 'partida_v2.json'), 'utf8')); revisa(v1 && Array.isArray(v1.favoritos), 'la partida guardada de la versión anterior también abre', v1 && v1.favoritos);
  const sucio = L.nueva({}, '', 6); sucio.favoritos = ['henley', 'henley', 'yaNoEsta', 'pareo']; const g3 = BB.G.abrir(BB.G.texto(sucio)); revisa(g3 && g3.favoritos.join() === 'henley,pareo', 'al abrir, quita repetidos y prendas que ya no existen', g3 && g3.favoritos);

  /* ---------- textos ---------- */
  const claves = ['ropa_buscar', 'ropa_favs', 'ropa_colores', 'ropa_fav_poner', 'ropa_fav_quitar', 'ropa_cuantas', 'ropa_una', 'ropa_nada', 'ropa_sin_favs'];
  const es = fs.readFileSync(path.join(RAIZ, 'datos', 'textos_es.js'), 'utf8'), en = fs.readFileSync(path.join(RAIZ, 'datos', 'textos_en.js'), 'utf8'), falta = claves.filter(k => !es.includes(k + ':') || !en.includes(k + ':'));
  revisa(!falta.length, 'los textos de búsqueda y favoritos están en español y en inglés', falta);
}
