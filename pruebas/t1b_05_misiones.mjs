import { cargar, revisa } from './comun.mjs';
export const titulo = 'Misiones del día: 3, opcionales, y cada una suma un momento';
// cómo se cumple cada tipo de misión
const HAZ = {
  estreno: (L, s) => L.poner(s, 'flats'), look: (L, s) => L.guardaLook(s, 'x'), rincon: (L, s) => L.ponerMueble(s, 'tocador'),
  foto: (L, s) => L.foto(s), nota: (L, s) => L.nota(s, 'hola'), visita: (L, s, l) => L.ir(s, l), unas: (L, s) => L.unas(s, ['manos'], { color: 'rosa', forma: 'squoval', largo: 'corta', acabado: 'brillante', diseno: 'ninguno' }),
  pelo: (L, s) => L.pelo(s, 'pelo', 'rizos'), mk: (L, s) => L.ponerMk(s, 'rubor', 'frio'),
};
export default async function () {
  const BB = await cargar(), L = BB.L, E = BB.ECO, M = BB.MISIONES;
  const ids = Object.keys(M), malD = ids.filter(id => !M[id].nombre || !M[id].en || !(HAZ[M[id].evento] || E.actividades[M[id].evento]) || (M[id].lugar && !BB.CIUDAD.LUGARES[M[id].lugar]));
  revisa(ids.length >= 15 && !malD.length, `${ids.length} misiones en datos/misiones.js, con nombre en los dos idiomas y algo que las cumple`, malD);
  const s = L.nueva({}, '', 51), l = s.misiones.lista; revisa(l.length === 3 && new Set(l.map(m => m.id)).size === 3 && l.every(m => M[m.id] && !m.hecha), 'salen 3 al día, distintas', l);
  // al otro día salen otras 3, sin repetir las de ayer
  let rep = 0, dias = 0; const vistas = new Set(); for (let i = 0; i < 40; i++) { const ayer = s.misiones.lista.map(m => m.id); L.actividad(s, 'descansar'); L.dormir(s); dias++; const hoy = s.misiones.lista.map(m => m.id); hoy.forEach(x => vistas.add(x)); if (hoy.length !== 3 || hoy.some(x => ayer.includes(x)) || s.misiones.dia !== s.dia) rep++; }
  revisa(!rep && vistas.size > 12, `${dias} días: cada día salen 3 nuevas y no repiten las de ayer (${vistas.size} distintas)`, rep);
  revisa(L.misiones(s).lista.map(m => m.id).join() === L.misiones(s).lista.map(m => m.id).join(), 'durante el día no cambian');
  // cada misión se cumple haciendo lo que dice, sube el ánimo y suma un momento
  const mal = []; for (const id of ids) {
    const x = L.nueva({}, '', 52), d = M[id]; x.misiones.lista = [{ id, hecha: false }]; x.animo = 50; x.hora = d.evento === 'skincare' ? 9 : 12; x.casa.suciedad = 40;
    const lugar = d.evento === 'visita' ? 'casa' : d.lugar || (E.actividades[d.evento] ? E.actividades[d.evento].lugar : 'casa'); x.lugar = lugar;
    const r = HAZ[d.evento] ? HAZ[d.evento](L, x, d.lugar) : L.actividad(x, d.evento), c = L.cumplidas(x);
    if (!r.ok || !x.misiones.lista[0].hecha || x.momentos !== 1 || x.animo <= 50 || c.join() !== id || L.cumplidas(x).length) mal.push(id + ' ' + JSON.stringify([r.error, x.misiones.lista[0].hecha, x.momentos, x.animo, c]));
  }
  revisa(!mal.length, `las ${ids.length} misiones se cumplen haciendo lo suyo: suben el ánimo, suman un momento y avisan una vez`, mal);
  { const x = L.nueva({}, '', 53); x.misiones.lista = [{ id: 'fotoCafe', hecha: false }]; L.foto(x); revisa(!x.misiones.lista[0].hecha, 'la que pide un lugar no se cumple en otro'); L.ir(x, 'cafe'); L.foto(x); revisa(x.misiones.lista[0].hecha, 'y sí en su lugar'); const m = x.momentos, a = x.animo; L.foto(x); revisa(x.momentos === m && x.animo === a, 'una ya cumplida no cuenta dos veces'); }
  // ignorarlas no tiene castigo
  { const x = L.nueva({}, '', 54), y = L.nueva({}, '', 54); x.misiones.lista = [{ id: 'nota', hecha: false }, { id: 'foto', hecha: false }, { id: 'look', hecha: false }]; y.misiones.lista = x.misiones.lista.map(m => ({ ...m })); for (const z of [x, y]) { z.animo = 60; L.actividad(z, 'descansar'); } L.nota(y, 'a'); L.foto(y); L.guardaLook(y, 'b'); for (const z of [x, y]) L.dormir(z); revisa(x.animo >= 60 && x.momentos === 0 && y.momentos === 3 && x.misiones.lista.length === 3, 'si no hace ninguna no pierde nada, y al otro día salen nuevas', [x.animo, y.animo]); }
}
