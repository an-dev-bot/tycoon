import { cargar, revisa, iguales } from './comun.mjs';
export const titulo = 'Atuendo al azar: un toque y se pone algo completo (peinado, zapatos, accesorios, capas, arriba y abajo o vestido)';

export default async function () {
  const BB = await cargar(), L = BB.L, C = BB.CATALOGO;
  const s = L.nueva({}, '', 9), animo = s.animo, vistos = new Set(), peinados = new Set(), mal = [];
  let capasExtra = 0;
  for (let i = 0; i < 60; i++) {
    const r = L.atuendoAzar(s); const v = L.vista(s), ids = Object.values(v.ropa).map(x => x.id);
    const ok = r.ok && v.ropa.pies && (v.ropa.vestido ? !v.ropa.base && !v.ropa.abajo : v.ropa.base && v.ropa.abajo) && ids.every(id => C[id] && C[id].cat !== 'pijama') && Object.values(v.ropa).every(x => C[x.id].colores.includes(x.color)) && BB.PEINADOS[v.pelo];
    if (!ok) mal.push(JSON.stringify(v.ropa));
    vistos.add(JSON.stringify(v.ropa)); peinados.add(v.pelo); capasExtra += Object.keys(v.ropa).length - (v.ropa.vestido ? 2 : 3);
    if (i < 12) BB.ELLA.figura(v);
  }
  revisa(!mal.length, 'cada atuendo trae zapatos y vestido o arriba y abajo, sin pijamas, en colores de cada prenda, con un peinado de verdad', mal.slice(0, 3));
  revisa(vistos.size >= 55 && peinados.size >= 15 && capasExtra > 60, 'sale distinto cada vez, con peinados variados y accesorios, joyas o capas encima', { atuendos: vistos.size, peinados: peinados.size, capasExtra });
  revisa(s.animo === animo, 'picarle muchas veces no sube el ánimo (no cuenta como estrenar)');
  const antes = JSON.stringify(L.vista(s)); L.atuendoAzar(s); revisa(JSON.stringify(L.vista(s)) !== antes, 'otro toque, otro atuendo');
  // también cambia el color del pelo y el de las uñas (manos y pies iguales)
  const cp = new Set(), cu = new Set(), fo = new Set(), di = new Set(), lz = new Set(); let unasMal = 0; const u = L.nueva({}, '', 4); L.unas(u, ['manos', 'pies'], { color: 'rosa', forma: 'almendra', largo: 'larga', acabado: 'mate', diseno: 'ninguno' });
  for (let i = 0; i < 40; i++) { L.atuendoAzar(u); cp.add(u.ap.colorPelo); lz.add(u.ap.luces); if (!BB.LUCES[u.ap.luces]) unasMal++; cu.add(u.unas.manos.color); fo.add(u.unas.manos.forma + u.unas.manos.largo + u.unas.manos.acabado); di.add(u.unas.manos.diseno); if (!BB.PELOS_COLOR[u.ap.colorPelo] || !BB.UNAS_COLOR[u.unas.manos.color] || JSON.stringify(u.unas.pies) !== JSON.stringify(u.unas.manos) || ['forma', 'largo', 'acabado', 'diseno'].some(k => !BB['UNAS_' + k.toUpperCase()][u.unas.manos[k]]) || u.ap.manos !== u.unas.manos) unasMal++; }
  revisa(!unasMal && cp.size >= 5 && cu.size >= 5 && fo.size >= 8 && di.size >= 3 && lz.size >= 5, 'también le cambia el color del pelo, las luces y las uñas (color, forma, largo, acabado y diseño)', { colores: cp.size, unas: cu.size, formas: fo.size, disenos: di.size, luces: lz.size, unasMal });
}
