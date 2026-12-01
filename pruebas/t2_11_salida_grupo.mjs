import { cargar, revisa } from './comun.mjs';
export const titulo = 'Fase 2: salida de grupo (un plan del chat: ella llega y están las dos amigas)';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE;
  const conPlan = (semilla, lugar) => { const s = L.nueva({}, 'Mía', semilla); s.hora = 10; s.grupo.plan = { lugar, dia: s.dia, quien: 'giulia' }; return s; };
  { const s = conPlan(111, 'parque'); L.ir(s, 'parque');
    revisa(s.conQuien === 'giulia' && s.tambien.join() === 'amelie', 'el día del plan, al llegar al parque están Giulia y Amélie', [s.conQuien, s.tambien]);
    const a = s.gente.amelie.nivel, g = s.gente.giulia.nivel, r = G.salir(s, 'pasearJuntas');
    revisa(r.ok && s.gente.amelie.nivel > a && s.gente.giulia.nivel > g && s.album[0].quien === 'giulia' && JSON.stringify(s.album[0].con) === '["amelie"]' && s.gente.amelie.salio === s.dia, 'pasean las tres: sube con las dos y el álbum lo dice');
    G.salir(s, 'fotoJuntas'); L.ir(s, 'cafe'); L.ir(s, 'parque');
    revisa(!s.tambien.length && !s.conQuien, 'el plan pasa una vez: si regresa al parque ya no están'); }
  { const s = conPlan(112, 'parque'); s.hora = 10; L.ir(s, 'parque'); s.hora = 11; const f = G.salir(s, 'fotoJuntas'), foto = s.fotos[0];
    const pinta = o => BB.CIUDAD.lugar('parque', { ella: foto.vista, ...o }).d.join();
    revisa(f.ok && foto.con && foto.con2 && pinta({ amiga: foto.con, amiga2: foto.con2 }) !== pinta({ amiga: foto.con }), 'la foto de grupo guarda a las dos y las dibuja'); }
  { const s = conPlan(113, 'parque'); L.ir(s, 'cafe'); revisa(!s.conQuien && !s.tambien.length, 'en otro lugar el día del plan no están'); }
  { const s = conPlan(114, 'parque'); L.dormir(s); s.hora = 10; L.ir(s, 'parque'); revisa(!s.tambien.length && s.conQuien !== 'giulia', 'otro día ya no hay plan'); }
  { const s = conPlan(115, 'parque'); L.ir(s, 'parque'); L.ir(s, 'casa'); revisa(!s.tambien.length && s.conQuien === null, 'al irse, las dos se quedan'); }
}
