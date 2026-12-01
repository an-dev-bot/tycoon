import { cargar, revisa } from './comun.mjs';
export const titulo = 'Fase 2: platicar por teléfono con una amiga (y invitarla a salir desde su hilo)';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, TEL = BB.TEL, T = BB.TEXTOS, PZ = BB.PLATICAS.piezas;
  // A. platicar por teléfono
  { const s = L.nueva({}, 'Mía', 91); s.hora = 10; s.dia = 3; s.gente.amelie.contacto = 1; const n0 = TEL.mensajes(s, 'amelie').length, a0 = s.gente.amelie.nivel;
    const r = G.platicaTel(s, 'amelie');
    revisa(r.ok && s.platica && s.platica.tel && s.platica.clave === null && TEL.mensajes(s, 'amelie').length === n0 + 1, 'platicar con Amélie por teléfono: ella escribe primero', r);
    let pasos = 0; while (s.platica && pasos < 6) { G.responde(s, 0, 'es'); pasos++; }
    const l = TEL.mensajes(s, 'amelie').slice(n0);
    revisa(pasos === 3 && l.length === 9 && l.filter(m => m.yo).length === 3 && s.gente.amelie.nivel > a0 && s.gente.amelie.contacto === 3 && s.hora === 10, 'contesta 3 veces: quedan 9 líneas en el hilo (3 de ella), sube la amistad, cuenta como contacto y el reloj no se mueve', [pasos, l.length]);
    revisa(l.every(m => m.t && m.t.es && m.t.en && m.t.es !== m.t.en), 'cada línea del hilo está guardada en español e inglés');
    revisa(G.platicaTel(s, 'amelie').ok, 'con la misma amiga, otra plática por teléfono el mismo día (parte 7)'); }
  { const s = L.nueva({}, 'Mía', 92); s.hora = 23; revisa(G.platicaTel(s, 'giulia').error === 'e_dormida', 'a las 23:00 ya no contesta (está dormida)'); }
  { const s = L.nueva({}, 'Mía', 93); s.hora = 10; revisa(G.platicaTel(s, 'freja').error === 'e_no_conoce', 'a alguien que no conoce no le puede escribir'); }
  { const s = L.nueva({}, 'Mía', 94); s.hora = 10; L.ir(s, 'cafe'); G.invitar(s, 'giulia'); G.salir(s, 'tomar');
    revisa(G.platicaTel(s, 'amelie').error === 'e_platicando' && s.platica.id === 'giulia', 'a media plática en persona no se abre otra por teléfono'); }
  // por teléfono siempre es de diario: la escrita y el «¿viste mi cambio?» esperan a que se vean
  { const s = L.nueva({}, 'Mía', 95); s.hora = 10; s.gente.amelie.nivel = 60; s.gente.amelie.nuevo = 'pelo'; G.platicaTel(s, 'amelie');
    revisa(s.platica.clave === null && !s.platica.armada.nuevo && s.gente.amelie.nuevo === 'pelo' && s.platica.armada.lugar === 'telefono', 'por teléfono la plática es de diario (temas de teléfono) y lo del pelo nuevo se guarda para cuando se vean'); }
  revisa(PZ.tema.telefono && PZ.tema.telefono.length >= 8 && PZ.tema.telefono.every(x => x.dice.es && x.dice.en && ['dulce', 'chistosa', 'tranquila'].every(t => x.op[t] && x.op[t].es && x.op[t].en)), 'hay al menos 8 temas de teléfono, cada uno en los dos idiomas');
  revisa(['e_ya_platicaron', 'e_dormida', 'e_platicando', 'tel_platicar'].every(k => T.es[k] && T.en[k]), 'los avisos nuevos están en los dos idiomas');
  // B. invitarla a salir desde su hilo: ella camina al lugar y la amiga llega
  { const s = L.nueva({}, 'Mía', 96); s.hora = 10; const r = G.invitarA(s, 'giulia', 'parque'), m = TEL.mensajes(s, 'giulia').at(-1);
    revisa(r.ok && s.lugar === 'parque' && s.conQuien === 'giulia' && s.hora > 10 && m && m.t && m.t.es.includes(T.es.l_parque) && m.t.en.includes(T.en.l_parque), 'desde casa invita a Giulia al parque: camina, Giulia llega y le escribe «voy» con el lugar', r); }
  { const s = L.nueva({}, 'Mía', 97); s.hora = 21.5; const r = G.invitarA(s, 'giulia', 'parque');
    revisa(['e_tarde', 'e_cerrado'].includes(r.error) && s.lugar === 'casa' && s.hora === 21.5 && !s.conQuien, 'a las 21:30 no alcanza: no camina y el reloj no se mueve', r); }
  { const s = L.nueva({}, 'Mía', 98); s.hora = 10; L.ir(s, 'cafe'); G.invitar(s, 'giulia'); G.salir(s, 'tomar'); s.platica = null; L.ir(s, 'casa'); const h = s.hora;
    revisa(G.invitarA(s, 'giulia', 'parque').ok && s.lugar === 'parque' && s.conQuien === 'giulia', 'aunque ya salieron hoy, la invita otra vez y camina (parte 7)'); }
  { const s = L.nueva({}, 'Mía', 99); s.hora = 10; revisa(G.invitarA(s, 'freja', 'parque').error === 'e_no_conoce' && s.lugar === 'casa', 'a quien no conoce no la invita'); }
  { const s = L.nueva({}, 'Mía', 100); s.hora = 10; L.ir(s, 'cafe'); const h = s.hora; revisa(G.invitarA(s, 'amelie', 'cafe').ok && s.hora === h && s.conQuien === 'amelie', 'si ya está en ese lugar, no camina y la amiga llega'); }
  revisa(['dulce', 'chistosa', 'tranquila'].every(t => PZ.voy[t] && PZ.voy[t].length >= 3 && PZ.voy[t].every(x => x.es.includes('{lugar}') && x.en.includes('{lugar}'))), 'las frases de «voy para allá» están en los dos idiomas y dicen el lugar');
}
