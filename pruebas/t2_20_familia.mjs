import { cargar, revisa } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
export const titulo = 'Fase 2 parte 4: mamá e Ilona son personas (su nombre en cada idioma, sus pláticas, mamá escribe seguido, a Ilona no se le invita) y las partidas viejas las reciben';

export default async function () {
  const BB = await cargar(), P = BB.PERSONAS, L = BB.L, G = BB.GENTE, PZ = BB.PLATICAS && BB.PLATICAS.piezas;
  revisa(P.mama && P.mama.tipo === 'mama' && P.mentora && P.mentora.tipo === 'mentora' && P.mentora.nombre === 'Ilona', 'mamá e Ilona están en las personas');
  if (!P.mama || !P.mentora || !G.nombre) return;
  // como las demás: cara base, su pelo y sus looks existen, cumpleaños distinto
  const base = Object.keys(BB.CARA_BASE), D = { pelo: BB.PEINADOS, colorPelo: BB.PELOS_COLOR, luces: BB.LUCES, iris: BB.IRIS, pestanas: BB.PESTANAS, pecas: BB.PECAS, lunar: BB.LUNARES };
  const mal = ['mama', 'mentora'].flatMap(id => [...Object.keys(P[id].ap).filter(k => base.includes(k) || !D[k] || !D[k][P[id].ap[k]]).map(k => id + ' ' + k),
    ...P[id].looks.flatMap((lk, i) => Object.entries(lk).filter(([c, [pid, color]]) => !BB.CATALOGO[pid] || BB.CATALOGO[pid].capa !== c || !BB.CATALOGO[pid].colores.includes(color)).map(([c]) => id + ' look' + i + ' ' + c))]);
  revisa(!mal.length && P.mama.looks.length >= 2 && P.mentora.looks.length >= 2, 'su peinado, su color y sus 2 looks existen y no tocan la cara base', mal);
  const cumples = Object.values(P).map(p => p.cumple);
  revisa(cumples.every(c => Number.isInteger(c) && c >= 2 && c <= 60) && new Set(cumples).size === cumples.length, 'todas cumplen un día distinto del 2 al 60', cumples);
  const t = ['mama', 'mentora'].map(id => P[id].es + ' ' + P[id].en).join(' ');
  revisa(!DINERO.test(t) && !MARCAS.some(m => t.toLowerCase().includes(m)), 'su forma de ser en los dos idiomas, sin dinero ni marcas');
  revisa(G.nombre('mama', 'es') === 'Mamá' && G.nombre('mama', 'en') === 'Mom' && G.nombre('mentora', 'en') === 'Ilona' && G.nombre('amelie', 'en') === 'Amélie', 'el nombre de mamá cambia con el idioma; los demás no');

  // partida nueva: las dos ya la conocen, en buenas amigas; no son del chat de grupo
  const s = L.nueva({}, 'Mía', 401), ini = BB.ECO.gente.familia && BB.ECO.gente.familia.inicial;
  revisa(['mama', 'mentora'].every(id => s.gente[id] && s.gente[id].conocida && s.gente[id].nivel === ini && ini >= 50) && G.conocidas(s).includes('mama') && !G.grupo(s).includes('mama') && !G.grupo(s).includes('mentora'), 'al empezar ya conoce a mamá y a Ilona (buenas amigas) y no están en el chat de grupo', ini);
  s.hora = 10; L.ir(s, 'cafe'); s.platica = null;
  const r1 = G.invitar(s, 'mentora'), r2 = G.invitar(s, 'mama');
  revisa(!r1.ok && r1.error === 'e_no_invita' && r2.ok && s.conQuien === 'mama' && G.invitable && !G.invitable('mentora') && G.invitable('mama'), 'a Ilona no se le invita; a mamá sí', r1);

  // mamá escribe seguido (no dos veces el mismo día y no con la app cerrada)
  const noche = q => { q.lugar = 'casa'; q.conQuien = null; q.platica = null; for (const id of ['mama', 'mentora']) q.gente[id].contacto = q.dia; L.dormir(q); };
  const lineas = (PZ.mamaEscribe || []), deMama = q => BB.TEL.mensajes(q, 'mama').filter(m => m.t && lineas.some(x => x.es === m.t.es));
  { const q = L.nueva({}, 'Mía', 402); for (let i = 0; i < 30; i++) noche(q);
    const porDia = {}; for (const m of deMama(q)) porDia[m.dia] = (porDia[m.dia] || 0) + 1;
    revisa(Object.keys(porDia).length >= 8 && Object.values(porDia).every(v => v === 1), 'en 30 días mamá escribe en varias mañanas, nunca dos veces el mismo día', porDia);
    const antes = deMama(q).length; q.ajustes.ausente = 'auto'; q.ultimaVez = Date.now() - 100 * 3600e3; L.ausente(q, Date.now());
    revisa(deMama(q).length === antes, 'con la app cerrada no escribe'); }
  // sin verse: un «te extraño» suyo y no baja del piso
  { const q = L.nueva({}, 'Mía', 403); for (let i = 0; i < 4; i++) { q.lugar = 'casa'; L.dormir(q); }
    const ex = BB.TEL.mensajes(q, 'mama').filter(m => m.llave === 'g_extrano_mama'), exI = BB.TEL.mensajes(q, 'mentora').filter(m => m.llave === 'g_extrano_mentora');
    revisa(ex.length === 1 && exI.length === 1 && q.gente.mama.nivel >= BB.ECO.gente.enfria.piso && BB.TEXTOS.es.g_extrano_mama && BB.TEXTOS.en.g_extrano_mentora, 'sin verse, mamá e Ilona le escriben su propio «te extraño» una vez y la amistad no baja del piso', [ex.length, exI.length]); }
  // por teléfono, cada una con sus temas
  const temas = (id, lugar) => ((PZ.temaDe || {})[id] || {})[lugar] || [];
  for (const id of ['mama', 'mentora']) { const q = L.nueva({}, 'Mía', 404); q.hora = 12; const r = G.platicaTel(q, id), x = r.ok && G.texto(q, 'es');
    revisa(x && temas(id, 'telefono').some(tm => tm.dice.es === x.dice), id === 'mama' ? 'por teléfono mamá platica de sus cosas' : 'por teléfono Ilona da consejos', x && x.dice); }
  { const q = L.nueva({}, 'Mía', 405); q.hora = 10; L.ir(q, 'parque'); q.conQuien = 'mama'; q.platica = null; G.platica(q, 'mama'); const x = G.texto(q, 'es');
    revisa(temas('mama', 'parque').some(tm => x.dice.endsWith(tm.dice.es)), 'en el parque con mamá, sus propios temas'); }
  const huecos = []; for (const id of ['mama', 'mentora']) for (const [lugar, l] of Object.entries((PZ.temaDe || {})[id] || {})) l.forEach((tm, i) => { if (!tm.dice.es || !tm.dice.en || ['dulce', 'chistosa', 'tranquila'].some(k => !tm.op[k] || !tm.op[k].es || !tm.op[k].en)) huecos.push(id + ' ' + lugar + ' ' + i); });
  revisa(!huecos.length && temas('mama', 'casa').length >= 3 && temas('mentora', 'telefono').length >= 6, 'sus temas tienen español, inglés y las tres respuestas', huecos);
  revisa(BB.PLATICAS.escritas['mama.nivel3'] && BB.PLATICAS.escritas['mentora.nivel3'], 'mamá e Ilona tienen su plática escrita al ser mejores amigas');

  // partida de la parte 3: sin mamá ni Ilona y con conTambien guardado a media salida
  { const v = L.nueva({}, 'Mía', 406); delete v.gente.mama; delete v.gente.mentora; delete v.tambien; delete v.familia; v.conTambien = 'amelie'; v.conQuien = 'giulia';
    L.mensaje(v, 'mentora', 'm_novedad'); const n0 = v.mensajes.filter(m => m.de === 'mentora').length;
    const a = BB.G.abrir(BB.G.texto(v));
    revisa(a && a.gente.mama && a.gente.mama.conocida && a.gente.mentora.conocida && Array.isArray(a.tambien) && a.tambien[0] === 'amelie' && !('conTambien' in a), 'una partida de la parte 3 abre con mamá e Ilona y el grupo pasa a la lista nueva', a && a.tambien);
    const h = a && BB.TEL.hilos(a).filter(x => x.de === 'mentora');
    const viejo = a && a.mensajes.find(m => m.llave === 'm_novedad');
    revisa(viejo && viejo.de === 'sistema' && BB.TEL.mensajes(a, 'mentora').length === n0 - 1, 'los avisos del juego que había mandado la mentora pasan a Recordatorios; lo demás sigue en el hilo de Ilona', viejo && viejo.de); }
  // los avisos del juego (te extrañé, novedades) no los firma Ilona: van a Recordatorios
  { const s = L.nueva({}, 'Mía', 908); s.ajustes.ausente = 'auto'; s.ultimaVez = Date.now() - 50 * 3600e3; const r = L.ausente(s, Date.now());
    const m = s.mensajes.find(x => x.llave === r.frase); revisa(m && m.de === 'sistema' && !BB.TEL.mensajes(s, 'mentora').some(x => /^m_extrana_/.test(x.llave || '')), 'el «te extrañé» al volver llega como Recordatorio, no en el hilo de Ilona', m && m.de); }
}
