import { cargar, iguales, revisa } from './comun.mjs';
export const titulo = 'Ánimo: la única barra, nunca baja de 30 y se le ve en la cara';
export default async function () {
  const BB = await cargar(), L = BB.L, E = BB.ECO, A = E.animo;
  const s = L.nueva({}, '', 41), fuera = ['dinero', 'energia', 'hambre', 'raciones', 'cuentas', 'paquetes', 'ventas', 'ofertas', 'bazar', 'movs', 'rep', 'hab', 'sabe'];
  revisa(fuera.every(k => !(k in s)) && typeof s.animo === 'number', 'el estado solo tiene una barra: el ánimo', fuera.filter(k => k in s));
  revisa(fuera.every(k => !(k in E)) && !('precios' in E) && !('salon' in E) && !('maquillaje' in E), 'y los números del juego tampoco tienen nada de dinero ni energía', Object.keys(E));
  revisa(A.piso === 30 && A.tope === 100 && s.animo >= 30, 'empieza bien, con piso de 30 y tope de 100');
  // nunca baja de 30, ni con días enteros sin hacer nada
  const q = L.nueva({}, '', 42); let min = 100; for (let i = 0; i < 60; i++) { L.dormir(q); min = Math.min(min, q.animo); } revisa(min === 30 && q.animo === 30, '60 días sin hacer nada: se queda en 30, nunca menos', min);
  q.animo = 99; for (let i = 0; i < 30; i++) { q.hora = 10; L.actividad(q, 'descansar'); } revisa(q.animo === 100, 'y nunca pasa de 100');
  // nada de lo que hace la baja
  const baja = []; for (const k in E.actividades) { const a = E.actividades[k], x = L.nueva({}, '', 43); x.animo = 50; x.lugar = a.lugar; x.hora = k === 'skincare' ? 9 : 12; x.casa.suciedad = 40; const m = x.animo, r = L.actividad(x, k); if (!r.ok || x.animo <= m) baja.push(k + ' ' + (r.error || x.animo - m)); }
  revisa(!baja.length, `las ${Object.keys(E.actividades).length} actividades suben el ánimo`, baja);
  { const x = L.nueva({}, '', 44); x.animo = 50; L.actividad(x, 'serie'); const d1 = x.animo - 50, m = x.animo; L.actividad(x, 'serie'); const d2 = x.animo - m; revisa(d2 > 0 && d2 < d1, 'repetir lo mismo el mismo día sube menos, pero nunca se bloquea ni baja', [d1, d2]); }
  { const x = L.nueva({}, '', 45); x.animo = 50; x.misiones.lista = [{ id: 'nota', hecha: true }]; const r = L.poner(x, 'jeans'), m = x.animo; L.quitarse(x, 'abajo'); L.poner(x, 'jeans'); revisa(r.estreno && m === 50 + A.estreno && x.animo === m, 'estrenar ropa la pone contenta, solo la primera vez'); }
  { const x = L.nueva({}, '', 46); x.animo = 50; x.misiones.lista = [{ id: 'nota', hecha: true }]; L.ponerMueble(x, 'tocador'); const m = x.animo; L.ponerMueble(x, 'tocador'); L.ponerMueble(x, 'tocador'); revisa(m > 50 && x.animo === m, 'un mueble nuevo también, la primera vez'); }
  { const x = L.nueva({}, '', 47), y = L.nueva({}, '', 47); x.casa.suciedad = 95; y.casa.suciedad = 0; for (const z of [x, y]) { L.actividad(z, 'descansar'); L.dormir(z); } revisa(x.animo === y.animo, 'una casa tirada no la pone triste (solo se ve)'); }
  // la cara sigue al ánimo
  const cara = n => { const x = L.nueva({}, '', 48); x.animo = n; return [L.vista(x).animo, BB.CERCA.cara(L.vista(x))]; };
  const [t, c] = [cara(30), cara(90)], n = cara(60); revisa(t[0] === 'triste' && n[0] === 'normal' && c[0] === 'contenta', 'con el ánimo bajo se ve triste, en medio normal y arriba contenta', [t[0], n[0], c[0]]);
  revisa(!iguales(t[1], c[1]) && !iguales(t[1], n[1]) && !iguales(n[1], c[1]), 'y su cara cambia de verdad');
  { const x = L.nueva({}, '', 49); x.animo = 90; x.hora = 24.5; revisa(L.humor(x) === 'cansada', 'de madrugada le gana el sueño'); }
}
