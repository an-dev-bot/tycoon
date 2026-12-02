import { cargar, revisa } from './comun.mjs';
export const titulo = 'Ciudad: cada lugar mueve el reloj, sube el ánimo y deja un momento en el álbum';
export default async function () {
  const BB = await cargar(), L = BB.L, E = BB.ECO, T = BB.TEXTOS.es, LUG = ['cafe', 'parque', 'probador', 'salon', 'panaderia', 'floreria', 'biblioteca', 'estudio', 'cine', 'centro', 'arcade', 'playa'];
  revisa(Object.keys(BB.CIUDAD.LUGARES).sort().join() === ['casa', ...LUG].sort().join(), 'en el mapa: casa, café, parque, probador, salón, panadería, florería, biblioteca, estudio de arte, cine, centro comercial, arcade y playa', Object.keys(BB.CIUDAD.LUGARES));
  revisa(LUG.every(l => E.visitas[l] && T['l_' + l] && T['al_visita_' + l] && T['e_en_' + l]), 'cada lugar tiene su visita y sus textos');
  const mal = []; for (const l of LUG) {
    const s = L.nueva({}, '', 61); s.animo = 50; const h = s.hora, a = s.album.length, r = L.ir(s, l), v = E.visitas[l];
    if (!r.ok || !r.nueva || s.lugar !== l || s.hora !== h + E.viaje.horas + v.horas || Math.abs(s.animo - (50 - E.viaje.horas * E.animo.porHora + Math.max(0, v.animo - v.horas * E.animo.porHora))) > 1e-9 || s.album.length !== a + 1 || s.album[0].lugar !== l || s.album[0].k !== 'visita' || s.album[0].dia !== s.dia) mal.push(l + ' ' + JSON.stringify([r, s.hora - h, s.animo, s.album[0]]));
    // sus actividades: solo ahí, suben el ánimo, mueven el reloj y la primera del día va al álbum
    for (const k in E.actividades) { if (E.actividades[k].lugar !== l) continue; const x = L.copia(s), m = x.animo, hh = x.hora, al = x.album.length, q = L.actividad(x, k); if (!q.ok || x.hora !== hh + E.actividades[k].horas || x.animo <= m || x.album.length !== al + 1 || x.album[0].k !== k) mal.push(l + ' ' + k + ' ' + JSON.stringify(q)); const y = L.copia(s); y.lugar = 'casa'; if (L.actividad(y, k).error !== 'e_en_' + l) mal.push(k + ' se puede fuera de ' + l); }
    const m = s.animo, al = s.album.length; L.ir(s, 'casa'); const r2 = L.ir(s, l); if (!r2.ok || r2.nueva || Math.abs(s.animo - (m - 2 * E.viaje.horas * E.animo.porHora)) > 1e-9 || s.album.length !== al) mal.push(l + ' segunda visita');
  }
  revisa(!mal.length, 'la primera visita del día: camino + un rato ahí, sube el ánimo y queda en el álbum; sus actividades solo ahí', mal);
  { const s = L.nueva({}, '', 62); L.ir(s, 'parque'); L.ir(s, 'casa'); L.dormir(s); s.animo = 50; const r = L.ir(s, 'parque'); revisa(r.nueva && s.animo > 50, 'al otro día cuenta como visita nueva'); }
  { const s = L.nueva({}, '', 63), h = s.hora; L.ir(s, 'cafe'); const h1 = s.hora; L.ir(s, 'casa'); revisa(s.hora === h1 + E.viaje.horas && s.lugar === 'casa', 'regresar a casa es solo el camino'); revisa(L.ir(s, 'casa').error === 'e_ya_ahi' && L.ir(s, 'luna').error === 'e_nada' && h < h1, 'no se va a donde ya está ni a lugares que no existen'); }
  { const s = L.nueva({}, '', 64); s.hora = E.viaje.cierra; revisa(L.ir(s, 'cafe').error === 'e_cerrado' && s.lugar === 'casa', `después de las ${E.viaje.cierra} los lugares están cerrados`); s.lugar = 'cafe'; revisa(L.ir(s, 'casa').ok, 'pero siempre puede volver a casa'); }
  { const s = L.nueva({}, '', 65); s.hora = 25.5; revisa(L.ir(s, 'parque').error === 'e_cerrado' || L.ir(s, 'parque').error === 'e_tarde', 'de madrugada ya no sale'); }
  { const s = L.nueva({}, '', 66); L.ir(s, 'probador'); const n = s.closet.length; L.poner(s, 'abrigo'); revisa(s.closet.length === n + 1 && !!L.puesta(s, 'abrigo'), 'en el probador se pone cualquier prenda'); }
  { const s = L.nueva({}, '', 67); for (let i = 0; i < E.albumMax + 20; i++) { s.lugar = 'casa'; s.hora = 10; s.usosHoy = {}; L.ir(s, LUG[i % 4]); } revisa(s.album.length === E.albumMax, `el álbum guarda los últimos ${E.albumMax} momentos`); }
  { const s = L.nueva({}, '', 68); L.ir(s, 'salon'); L.pelo(s, 'colorPelo', 'rosa'); L.unas(s, ['manos'], { color: 'rosa', forma: 'squoval', largo: 'corta', acabado: 'brillante', diseno: 'ninguno' }); revisa(s.ap.colorPelo === 'rosa' && s.ap.manos, 'en el salón se arregla el pelo y las uñas, gratis'); }
}
