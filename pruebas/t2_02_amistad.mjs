import fs from 'node:fs';
import path from 'node:path';
import { cargar, revisa, RAIZ } from './comun.mjs';
export const titulo = 'Fase 2: la amistad sube, se enfría poquito sin contacto (nunca deja de ser su amiga) y las partidas viejas abren';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, E = BB.ECO.gente;
  const s = L.nueva({}, 'Mía', 21);
  revisa(G.conocidas(s).join() === 'amelie,giulia,mama,mentora' && s.gente.amelie.nivel === E.inicial && s.gente.giulia.nivel === E.inicial && !s.gente.freja.conocida && !s.gente.kasia.conocida, 'al empezar ya conoce a Amélie y Giulia (y a mamá e Ilona); a Freja y Kasia todavía no');
  revisa(s.conQuien === null && s.platica === null, 'al empezar no está con nadie ni a media plática');
  revisa([0, 24, 25, 49, 50, 74, 75, 100].map(G.rango).join() === '0,0,1,1,2,2,3,3', 'niveles: conocidas, amigas (25), buenas amigas (50), mejores amigas (75)');
  // subir
  { const a = L.copia(s); a.gente.amelie.nivel = 99; G.sube(a, 'amelie', 50); revisa(a.gente.amelie.nivel === 100, 'nunca pasa de 100'); }
  { const a = L.copia(s), b = L.copia(s); a.animo = 95; b.animo = 35; G.sube(a, 'amelie', 10); G.sube(b, 'amelie', 10); revisa(a.gente.amelie.nivel > b.gente.amelie.nivel && b.gente.amelie.nivel > E.inicial, 'contenta, la amistad crece más rápido'); }
  { const a = L.copia(s), b = L.copia(s); a.gente.amelie.nivel = 20; b.gente.amelie.nivel = 80; G.sube(a, 'amelie', 10); G.sube(b, 'amelie', 10); revisa(a.gente.amelie.nivel - 20 > b.gente.amelie.nivel - 80, 'cerca del tope sube más despacio'); }
  { const a = L.copia(s); a.dia = 5; G.sube(a, 'giulia', 4); revisa(a.gente.giulia.contacto === 5, 'subir cuenta como contacto de ese día'); }
  // enfriarse: 3 noches sin contacto
  const extranos = (x, id) => x.mensajes.filter(m => m.de === id && /^g_extrano_/.test(m.llave)).length;
  const a = L.copia(s); L.dormir(a); L.dormir(a);
  revisa(a.gente.amelie.nivel === E.inicial && !extranos(a, 'amelie'), '2 días sin verse: todavía nada');
  L.dormir(a);
  revisa(a.gente.amelie.nivel === E.inicial - E.enfria.baja && extranos(a, 'amelie') === 1 && extranos(a, 'giulia') === 1, `al 3.er día le escriben «te extraño» y baja ${E.enfria.baja}`);
  revisa(a.mensajes.filter(m => /^g_extrano_/.test(m.llave)).every(m => BB.TEXTOS.es[m.llave] && BB.TEXTOS.en[m.llave] && BB.TEXTOS.es['de_' + m.de] && BB.TEXTOS.en['de_' + m.de]), 'el mensaje y quién lo manda se leen en los dos idiomas');
  for (let i = 0; i < 10; i++) L.dormir(a);
  revisa(extranos(a, 'amelie') === 1 && a.gente.amelie.nivel === E.enfria.piso, `10 días más: un solo «te extraño» y nunca baja de ${E.enfria.piso} (sigue siendo su amiga)`, [extranos(a, 'amelie'), a.gente.amelie.nivel]);
  G.sube(a, 'amelie', 4); L.dormir(a); L.dormir(a); L.dormir(a);
  revisa(extranos(a, 'amelie') === 2, 'después de verse, una nueva racha sin verse vuelve a mandar un «te extraño»');
  // una que apenas conoce no baja de donde la conoció
  { const b = L.copia(s); Object.assign(b.gente.freja, { conocida: true, nivel: E.conocer.nivel, tope: E.conocer.nivel, contacto: b.dia }); for (let i = 0; i < 8; i++) L.dormir(b); revisa(b.gente.freja.nivel === E.conocer.nivel, 'a una recién conocida no la baja de donde empezaron'); }
  revisa(['freja', 'kasia'].every(id => !extranos(a, id)), 'las que no conoce no le escriben');
  // con la app cerrada: los días que pasan solos cuentan igual que dormir
  { const b = L.copia(s), c = L.copia(s); b.ajustes.ausente = 'auto'; b.ultimaVez = 1e12; const r = L.ausente(b, 1e12 + 9 * 3600000); L.dormir(c); L.dormir(c); L.dormir(c);
    revisa(r.dias === 3 && b.dia === c.dia && b.gente.amelie.nivel === c.gente.amelie.nivel && extranos(b, 'amelie') === 1, '3 días con la app cerrada enfrían igual que 3 noches, con un solo «te extraño»', [r.dias, b.gente.amelie.nivel, c.gente.amelie.nivel]); }
  // dormir la despide y cierra la plática
  { const b = L.copia(s); b.conQuien = 'amelie'; b.platica = { id: 'amelie', clave: 'x', paso: 0 }; L.dormir(b); revisa(b.conQuien === null && b.platica === null, 'al dormir, la amiga ya se fue y no queda plática a medias'); }
  // partidas viejas
  const abre = txt => BB.G.abrir(txt), sinGente = L.copia(s); delete sinGente.gente; delete sinGente.conQuien; delete sinGente.platica;
  const viejas = { v1: fs.readFileSync(path.join(RAIZ, 'pruebas/partida_v1.json'), 'utf8'), v2: fs.readFileSync(path.join(RAIZ, 'pruebas/partida_v2.json'), 'utf8'), v3: JSON.stringify(sinGente) };
  const mal = Object.entries(viejas).filter(([, t]) => { const x = abre(t); return !x || G.conocidas(x).join() !== 'amelie,giulia,mama,mentora' || x.gente.freja.conocida || x.conQuien !== null; }).map(([k]) => k);
  revisa(!mal.length, 'las partidas viejas (v1, v2 y v3 sin amigas) abren con Amélie y Giulia (y mamá e Ilona)', mal);
}
