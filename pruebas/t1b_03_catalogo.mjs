import fs from 'node:fs';
import path from 'node:path';
import { RAIZ, archivos, cargar, iguales, revisa } from './comun.mjs';
export const titulo = 'Todo el catálogo, abierto desde el primer día';
export const MARCAS = 'nike,adidas,gucci,prada,chanel,dior,zara,shein,h&m,uniqlo,levis,ugg,crocs,converse,vans,puma,supreme,lululemon,skims,brandy,aritzia,hermes,hermès,louis vuitton,balenciaga,versace,fendi,burberry,tiffany,cartier,rolex,sephora,ulta,rhode,fenty,maybelline,mac cosmetics,nars,glossier,rare beauty,ikea,target,walmart,costco,amazon,etsy,depop,starbucks,instagram,tiktok,facebook,whatsapp,iphone,apple,google,disney,hello kitty,sanrio,miffy,jellycat,barbie,pokemon,uber,airbnb,doordash,mcdonald,oreo,coca'.split(',');
export default async function () {
  const BB = await cargar(), L = BB.L, mal = [], cats = {}, C = BB.CATALOGO;
  for (const id in C) { const d = C[id]; cats[d.cat] = (cats[d.cat] || 0) + 1; if (!d.nombre || !d.en) mal.push(id + ' nombre'); if ('precio' in d || 'tiendas' in d) mal.push(id + ' tiene precio o tienda'); if (!d.capa) mal.push(id + ' capa'); if (!BB.VESTIR[d.dibujo]) mal.push(id + ' dibujo'); if (d.colores.length < 3 || d.colores.length > 6 || new Set(d.colores).size !== d.colores.length) mal.push(id + ' colores ' + d.colores.length); if (!BB.CATEGORIAS[d.cat]) mal.push(id + ' cat'); }
  revisa(!mal.length, 'cada pieza tiene nombre (es/en), capa, dibujo y 3 a 6 colores, y ningún precio', mal);
  // el catálogo crece por tandas (t1c): aquí basta con que no se haya perdido ninguna categoría de las de antes
  const antes = { base: 8, encima: 12, abajo: 10, vestido: 4, pijama: 4, piernas: 8, calzado: 12, bolsa: 1, joyeria: 7, accesorio: 4 };
  revisa(Object.keys(C).length >= 70 && Object.keys(antes).every(k => cats[k] >= antes[k]), 'al menos las 70 piezas de antes: 8, 12, 10, 4, 4, 8, 12, 1 bolsa, 7 joyas y 4 accesorios', cats);
  const base = { ...BB.APARIENCIA, pelo: 'chongo', ropa: {} }, ref = BB.ELLA.figura(base), refC = BB.CERCA.cara(base), refM = BB.CERCA.manos(base), refP = BB.CERCA.pies(base), no = [], col = [];
  for (const id in C) { const con = c => ({ ...base, ropa: { [C[id].capa]: { id, color: c } } }), dib = o => [BB.ELLA.figura(o), BB.CERCA.cara(o), BB.CERCA.manos(o), BB.CERCA.pies(o)], a = dib(con(C[id].colores[0])); if ([ref, refC, refM, refP].every((r, i) => iguales(r, a[i]))) no.push(id); const b = dib(con(C[id].colores[1])); if (a.every((r, i) => iguales(r, b[i]))) col.push(id); const m = BB.miniatura(id, C[id].colores[0]); if (!(m.w > 3 && m.h > 2)) no.push(id + ' miniatura'); }
  revisa(!no.length, 'cada pieza se ve puesta y tiene miniatura', no); revisa(!col.length, 'cada color cambia el dibujo', col);
  // en una partida nueva, cada pieza en cada color se pone al instante
  const s = L.nueva({}, '', 8), h = s.hora, nop = []; let n = 0; for (const id in C) for (const c of C[id].colores) { n++; const r = L.poner(s, id, c), v = L.vista(s).ropa[C[id].capa]; if (!r.ok || !v || v.id !== id || v.color !== c) nop.push(id + ' ' + c); }
  revisa(!nop.length && s.hora === h, `las ${n} combinaciones de prenda y color se ponen desde el primer día, sin gastar tiempo`, nop);
  const M = BB.MUEBLES, mm = []; for (const id in M) { const d = M[id]; if (!d.nombre || !d.en || 'precio' in d || !BB.LUGARES_MUEBLE[d.lugar]) mm.push(id); const b = BB.DEPA.mini(id); if (b.w < 4) mm.push(id + ' mini'); const vis = Object.keys(BB.VISTAS).some(vista => { const o = { tipo: 'estudio', vista, pared: 'gris', piso: 'gastado', muebles: {} }; return !iguales(BB.DEPA.casa(o), BB.DEPA.casa({ ...o, muebles: { [d.lugar]: id } })); }); if (!vis) mm.push(id + ' no se ve'); }
  revisa(Object.keys(M).length >= 30 && !mm.length, 'todos los muebles con nombre y dibujo que se ve en su depa, sin precio', mm);
  const t = L.nueva({}, '', 9), mp = []; for (const id in M) { const r = L.ponerMueble(t, id); if (!r.ok || t.casa.muebles[M[id].lugar] !== id) mp.push(id); } revisa(!mp.length && t.casa.tengo.length === Object.keys(M).length, 'todos los muebles se ponen desde el primer día', mp);
  const ult = Object.keys(M).pop(); L.ponerMueble(t, ult); revisa(t.casa.muebles[M[ult].lugar] === null && t.casa.tengo.some(x => x.id === ult), 'otro toque lo guarda, sin perderlo');
  const pp = []; for (const [q, D] of [['pared', BB.PAREDES], ['piso', BB.PISOS]]) for (const id in D) { if ('precio' in D[id] || !L.pintar(t, q, id).ok || t.casa[q] !== id) pp.push(q + ' ' + id); } revisa(!pp.length, 'todas las paredes y pisos, gratis', pp);
  const c0 = { tipo: 'estudio', vista: 'cuarto', pared: 'gris', piso: 'gastado', muebles: {} }; revisa(!iguales(BB.DEPA.casa(c0), BB.DEPA.casa({ ...c0, noche: true })) && !iguales(BB.DEPA.casa(c0), BB.DEPA.casa({ ...c0, suciedad: 80 })), 'el depa cambia de día a noche y se ve cuando está tirado');
  const txt = archivos().filter(f => f.startsWith('datos/')).map(f => fs.readFileSync(path.join(RAIZ, f), 'utf8')).join('\n').toLowerCase() + JSON.stringify([BB.PEINADOS, BB.UNAS_COLOR, BB.LABIALES, BB.RUBORES]).toLowerCase();
  const usadas = MARCAS.filter(m => new RegExp('(^|[^a-záéíóúñ])' + m.replace(/[&.]/g, '\\$&') + '([^a-záéíóúñ]|$)').test(txt)); revisa(!usadas.length, 'ninguna marca real', usadas);
}
