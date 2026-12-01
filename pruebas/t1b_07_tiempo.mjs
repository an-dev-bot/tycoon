import { cargar, revisa } from './comun.mjs';
export const titulo = 'Tiempo, dormir, arreglo, tutorial y «Mientras no estabas…»';
export default async function () {
  const BB = await cargar(), L = BB.L, E = BB.ECO, H = 3600e3; let s = L.nueva({}, '', 71);
  for (const k of ['descansar', 'banarse', 'siesta', 'cocinar', 'serie']) { const a = s.hora, r = L.actividad(s, k), h = E.actividades[k].horas; revisa(r.ok && s.hora - a === h, `${k} mueve el reloj ${h} h`, [r, s.hora - a]); }
  { s.casa.suciedad = 60; const a = s.hora, r = L.actividad(s, 'limpiar'); revisa(r.ok && s.casa.suciedad === 0 && s.hora - a === E.actividades.limpiar.horas, 'limpiar deja la casa limpia'); revisa(L.actividad(s, 'limpiar').error === 'e_ya_limpio', 'y no se limpia lo que ya está limpio'); }
  s.hora = 25.75; revisa(L.actividad(s, 'serie').error === 'e_tarde', 'de madrugada ya no cabe otra cosa');
  // dormir a cualquier hora
  for (const h of [9, 13, 18, 22]) { const x = L.nueva({}, '', 72), d = x.dia; x.hora = h; const r = L.dormir(x); revisa(r.ok && x.dia === d + 1 && x.hora === E.dormir.despierta, `dormir a las ${h} termina el día y despierta a las ${E.dormir.despierta}`); }
  { const x = L.nueva({}, '', 73); x.hora = 25; L.dormir(x); revisa(x.hora === E.dormir.despiertaTarde, 'desvelarse solo la hace despertar más tarde'); x.lugar = 'cafe'; revisa(L.dormir(x).error === 'e_en_casa', 'se duerme en su casa'); }
  // maquillaje y uñas
  s = L.nueva({}, '', 74); L.ponerMk(s, 'labios', 'vino'); L.guardaMk(s); L.dormir(s); revisa(!Object.keys(s.ap.mk).length, 'el maquillaje se quita en la noche'); L.poneMkLook(s); revisa(s.ap.mk.labios === 'vino', 'y vuelve con un toque');
  L.unas(s, ['manos'], { color: 'rosa', forma: 'squoval', largo: 'corta', acabado: 'brillante', diseno: 'ninguno' }); for (let i = 0; i < E.unasDias - 1; i++) { L.actividad(s, 'descansar'); L.dormir(s); } revisa(!s.unas.manos.rota, `a los ${E.unasDias - 1} días las uñas siguen bien`); const an = s.animo; L.actividad(s, 'descansar'); L.dormir(s); revisa(s.unas.manos.rota && s.ap.manos.rota && s.animo >= an, `a los ${E.unasDias} se despostillan (y no la ponen triste)`); revisa(BB.TEL.mensajes(s, 'sistema').slice(-1)[0].llave === 'm_unas_manos', 'y le llega un recordatorio amable'); L.quitarUnas(s, 'manos'); revisa(!s.ap.manos, 'se pueden quitar');
  // skincare
  s = L.nueva({}, '', 75); for (let i = 0; i < 3; i++) { s.hora = 8; L.actividad(s, 'skincare'); s.hora = 21; L.actividad(s, 'skincare'); L.dormir(s); } revisa(s.ap.glowPiel && !s.ap.granitos, 'rutina mañana y noche: glow'); for (let i = 0; i < 4; i++) L.dormir(s); revisa(s.ap.granitos && !s.ap.glowPiel, 'varios días sin rutina: granitos'); revisa((s.hora = 15, L.actividad(s, 'skincare').error === 'e_skincare_hora'), 'la rutina es de mañana o de noche'); s.hora = 9; L.actividad(s, 'skincare'); revisa(L.actividad(s, 'skincare').error === 'e_ya_hoy', 'una vez por turno');
  { const x = L.nueva({}, '', 76), a = x.casa.suciedad; L.dormir(x); revisa(x.casa.suciedad === a + E.suciedadDia, 'la casa se va ensuciando con los días'); }
  // con la app cerrada: 0, 1 y 3 días, y nada negativo
  const nueva = () => { const q = L.nueva({}, 'Ana', 77); q.ultimaVez = 0; L.unas(q, ['manos'], { color: 'rosa', forma: 'squoval', largo: 'corta', acabado: 'brillante', diseno: 'ninguno' }); q.animo = 31; return q; };
  const NEG = /triste|sucia|rota|perdi|falt|deb|castig|mal\b|sad|dirty|broke|lost|miss(ed)? (out|a)|owe|punish|bad\b/i;
  for (const [h, dias] of [[0, 0], [2.9, 0], [3.1, 1], [9.5, 3], [300, 3]]) {
    const q = nueva(), dia = q.dia, cl = q.closet.length, un = JSON.stringify(q.unas), su = q.casa.suciedad, n = q.mensajes.length, r = L.ausente(q, h * H);
    revisa(r.dias === dias && q.dia === dia + dias, `${h} h cerrada: ${dias} días`, r);
    if (dias) {
      revisa(q.animo >= 31 && q.closet.length === cl && JSON.stringify(q.unas) === un && q.casa.suciedad === su && q.lugar === 'casa' && q.hora === E.dormir.despierta, '   no se pierde nada: ni ánimo, ni ropa, ni uñas, ni se ensucia', [q.animo, q.casa.suciedad]);
      const es = BB.TEXTOS.es, en = BB.TEXTOS.en, txt = ['au_titulo', dias === 1 ? 'au_dia1' : 'au_dias', 'au_bien', 'au_mensaje', 'au_misiones', r.frase].map(k => (es[k] || '?') + ' ' + (en[k] || '?')).join(' ');
      const nuevos = q.mensajes.slice(0, q.mensajes.length - n);
      revisa(nuevos.filter(m => m.de === 'sistema' && /^m_extrana_/.test(m.llave || '')).length === 1 && nuevos.every(m => m.de === 'sistema' || /^g_extrano_/.test(m.llave) || m.dia === q.dia) && q.mensajes[0].de === 'sistema' && /^m_extrana_\d$/.test(r.frase) && r.misiones === 3 && !NEG.test(txt) && !txt.includes('?'), '   el resumen y el aviso al volver son puro cariño', txt);
    }
  }
  { const q = nueva(); q.ajustes.ausente = 'pausa'; revisa(L.ausente(q, 50 * H).dias === 0 && q.dia === 1, '«Pausar al cerrar»: no pasa nada'); }
  const frases = []; for (let i = 1; i <= E.ausente.frases; i++) frases.push(BB.TEXTOS.es['m_extrana_' + i] && BB.TEXTOS.en['m_extrana_' + i]); revisa(frases.every(Boolean), `${E.ausente.frases} frases distintas de «te extrañé»`);
  // tutorial: 1 crearla, 2 vestirla, 3 decorar, 4 vivir un día
  s = L.nueva({}, '', 78); const pasos = []; const av = () => { L.avanzaTutorial(s); pasos.push(s.tutorial); }; av(); L.quitarse(s, 'encima'); av(); L.ponerMueble(s, 'tocador'); av(); L.actividad(s, 'descansar'); L.dormir(s); av(); revisa(pasos.join() === '2,3,4,0' && L.PASOS === 4, 'tutorial de 4 pasos', pasos);
  revisa(['m_tuto_3', 'm_tuto_4', 'm_tuto_5'].every(k => s.mensajes.some(m => m.llave === k)), 'la mentora acompaña cada paso');
}
