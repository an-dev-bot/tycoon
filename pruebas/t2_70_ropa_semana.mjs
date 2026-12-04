import { cargar, revisa } from './comun.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { revisaTanda } from './tanda_comun.mjs';
export const titulo = 'Fase 2 parte 17: ropa nueva cada semana en el probador: cada lunes llega una colección de piezas que todavía no están en su clóset; se las prueba ahí y se lleva las que quiera, sin pagar nada; sus amigas opinan';

export default async function () {
  const BB = await cargar(), L = BB.L, E = BB.ECO, T = BB.TEXTOS, C = BB.CATALOGO, K = BB.COLECCIONES || [], prob0 = E.animo.suceso.prob;
  const dos = k => T.es[k] && T.en[k], nueva = (n = 7001) => { const s = L.nueva({}, 'Mía', n); s.tutorial = 0; s.hora = 10; E.animo.suceso.prob = 0; return s; };
  const enProbador = s => { s.lugar = 'probador'; s.conQuien = null; s.tambien = []; return s; };
  // 1. los datos: 8 colecciones de 5 a 8 piezas nuevas, cada una con su nombre
  { const ids = K.flatMap(c => c.piezas), sem = Object.keys(C).filter(id => C[id].semana), mal = K.filter(c => !c.nombre || !c.en || c.piezas.length < 5 || c.piezas.length > 8 || c.piezas.some(id => !C[id] || !C[id].semana));
    revisa(K.length >= 8 && !mal.length && new Set(ids).size === ids.length && sem.length === ids.length, `${K.length} colecciones de 5 a 8 piezas nuevas, ninguna repetida (${ids.length} piezas)`, mal.map(c => c.id));
    const txt = K.map(c => c.nombre + ' ' + c.en).join(' ').toLowerCase(), din = K.filter(c => DINERO.test(c.nombre + ' ' + c.en)).map(c => c.id), mar = MARCAS.filter(m => new RegExp('(^|[^a-záéíóúñ])' + m.replace(/[&.]/g, '\\$&') + '([^a-záéíóúñ]|$)').test(txt));
    revisa(!din.length && !mar.length, 'los nombres de las colecciones no hablan de dinero ni de marcas', { din, mar });
    const tanda = {}; for (const id of ids) (tanda[C[id].cat] ||= []).push(id); await revisaTanda(tanda); }
  // 2. lo nuevo no está en su clóset hasta que se lo lleva; lo de siempre sí
  { const s = nueva(), id = K[0].piezas[0];
    revisa(!L.suya(s, id) && L.suya(s, 'playera') && Array.isArray(s.nuevas) && !s.nuevas.length, 'las piezas nuevas no están en su clóset; las de siempre sí');
    const n1 = L.novedades(s); s.dia = 8; const n2 = L.novedades(s); s.dia = 7 * K.length + 1; const n3 = L.novedades(s); s.dia = 12; const n4 = L.novedades(s);
    revisa(n1.id === K[0].id && n1.piezas.join() === K[0].piezas.join() && n1.dias === 7 && n2.id === K[1].id && n3.id === K[0].id && n4.dias === 3, 'cada lunes llega la colección que sigue (y al terminar vuelven a empezar)', { n1: n1.id, n2: n2.id, n3: n3.id, d: [n1.dias, n4.dias] }); }
  // 3. probársela: solo en el probador, solo lo de esta semana; se la pone sin gastar tiempo y sin que cuente como estreno
  { const s = nueva(), [a, b] = K[0].piezas, ca = C[a].colores[1];
    revisa(L.probar(s, a, ca).error === 'e_en_probador', 'fuera del probador no se prueba nada');
    enProbador(s); const h = s.hora, an = s.animo, r = L.probar(s, a, ca), v = L.vista(s);
    revisa(r.ok && v.ropa[C[a].capa] && v.ropa[C[a].capa].id === a && v.ropa[C[a].capa].color === ca && s.hora === h && s.animo === an && !L.suya(s, a), 'en el probador se la prueba en el color que quiera, al instante; todavía no es suya', { r, an: [an, s.animo] });
    revisa(!L.probar(s, K[1].piezas[0]).ok, 'lo de otra semana no está en el perchero');
    { const t = enProbador(nueva(7013)), ba = K.flatMap(c => c.piezas).find(id => C[id].capa === 'base'), co = K.find(c => c.piezas.includes(ba)), en = Object.keys(C).find(id => C[id].capa === 'encima');
      t.dia = 1 + 7 * K.indexOf(co); L.poner(t, en, C[en].colores[0]); L.probar(t, ba); const w = L.vista(t).ropa;
      revisa(w.base && w.base.id === ba && !w.encima, 'al probarse una blusa se quita lo de encima, para que se vea', { ba, w: Object.keys(w) }); }
    // 4. llevársela: queda en su clóset para siempre y le sube el ánimo
    const r2 = L.llevar(s, a);
    revisa(r2.ok && L.suya(s, a) && s.animo === an + E.animo.novedad && !L.novedades(s).piezas.includes(a) && L.llevar(s, a).error === 'e_ya_tienes', 'se la lleva: ya está en su clóset, sube su ánimo y sale del perchero', { r2, an: s.animo });
    // 5. al irse, lo que solo se probó regresa al perchero; lo que se llevó se queda puesto
    L.probar(s, b, C[b].colores[0]); const capaB = C[b].capa; L.ir(s, 'cafe'); const v2 = L.vista(s);
    revisa((!v2.ropa[capaB] || v2.ropa[capaB].id !== b) && !s.closet.some(p => p.id === b) && s.closet.some(p => p.id === a), 'al irse, lo que solo se probó se queda en el probador', { capaB, puesta: v2.ropa[capaB] });
    revisa(C[a].capa === capaB || (v2.ropa[C[a].capa] && v2.ropa[C[a].capa].id === a), 'lo que se llevó sigue puesto'); }
  // 6. el atuendo al azar solo usa lo que ya es suyo
  { const s = nueva(7006), sem = new Set(Object.keys(C).filter(id => C[id].semana)); let mal = 0;
    for (let i = 0; i < 300; i++) { L.atuendoAzar(s); mal += Object.values(L.vista(s).ropa).filter(r => r && sem.has(r.id)).length; }
    revisa(!mal, 'el atuendo al azar no saca piezas que todavía no se lleva', mal); }
  // 7. con una amiga: opina de lo que se prueba
  { const s = enProbador(nueva(7007)); s.gente.amelie.conocida = true; s.conQuien = 'amelie'; const r = L.probar(s, K[0].piezas[0]);
    const fr = Object.keys(T.es).filter(k => /^nov_opina_\d+$/.test(k)), mal = fr.filter(k => !dos(k) || !T.es[k].includes('{nombre}') || !T.en[k].includes('{nombre}') || DINERO.test(T.es[k] + T.en[k]));
    revisa(r.ok && r.opina === 'amelie' && /^nov_opina_\d+$/.test(r.frase) && fr.length >= 6 && !mal.length, `Amélie opina de lo que se prueba (${fr.length} frases)`, { r, mal });
    s.conQuien = null; revisa(!L.probar(s, K[0].piezas[1]).opina, 'sola, nadie opina'); }
  // 8. cada lunes un aviso: llegó ropa nueva
  { const s = nueva(7008); s.dia = 7; L.cierraDia(s); const m = s.mensajes.find(x => x.llave === 'm_ropa_semana'), s2 = nueva(7009); s2.dia = 3; L.cierraDia(s2);
    revisa(s.dia === 8 && m && m.de === 'sistema' && !s2.mensajes.some(x => x.llave === 'm_ropa_semana'), 'el lunes llega un aviso de la ropa nueva (y los otros días no)');
    const ks = ['m_ropa_semana', 'z_novedades', 'nov_como', 'nov_llevar', 'nov_llevada', 'nov_todo', 'nov_dias', 'nov_un_dia', 'nov_quedan', 'e_ya_tienes'], fal = ks.filter(k => !dos(k)), din = ks.filter(k => dos(k) && DINERO.test(T.es[k] + ' ' + T.en[k]));
    revisa(!fal.length && !din.length, 'sus textos en los dos idiomas, sin hablar de dinero', { fal, din }); }
  // 9. se guarda lo que se llevó; una partida de antes empieza sin nada nuevo
  { const s = enProbador(nueva(7010)), a = K[0].piezas[2]; L.probar(s, a); L.llevar(s, a); const s2 = BB.G.abrir(BB.G.texto(s));
    const viejo = JSON.parse(BB.G.texto(nueva(7011))); delete viejo.nuevas; const s3 = BB.G.abrir(JSON.stringify(viejo));
    revisa(s2 && s2.nuevas.includes(a) && L.suya(s2, a) && s3 && Array.isArray(s3.nuevas) && !s3.nuevas.length, 'lo que se llevó se guarda; una partida de antes empieza sin piezas nuevas'); }
  // 10. si se lleva toda la colección, el perchero queda vacío hasta el lunes
  { const s = enProbador(nueva(7012)); for (const id of K[0].piezas) L.llevar(s, id);
    revisa(!L.novedades(s).piezas.length && K[0].piezas.every(id => L.suya(s, id)), 'se puede llevar toda la colección; el perchero espera al lunes'); }
  E.animo.suceso.prob = prob0;
}
