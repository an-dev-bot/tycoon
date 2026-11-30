import { cargar, revisa } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
export const titulo = 'Fase 2: chat de grupo con las amigas (chismes, fotos de su día, bromas internas y planes; ella contesta eligiendo)';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, TEL = BB.TEL, E = BB.ECO.gente, PZ = BB.PLATICAS.piezas;
  const grupo = s => TEL.mensajes(s, 'grupo');
  // con una sola amiga no hay grupo
  { const s = L.nueva({}, 'Mía', 101); s.gente.giulia.conocida = false; for (let d = 0; d < 30; d++) L.dormir(s);
    revisa(!grupo(s).length && !TEL.hilos(s).some(h => h.de === 'grupo'), 'con una sola amiga no hay chat de grupo'); }
  // 60 noches con dos amigas: de todo, uno por noche a lo más
  { const s = L.nueva({}, 'Mía', 102), tipos = new Set(), mal = []; let max = 0;
    for (let d = 0; d < 60; d++) {
      if (d === 10) s.gente.amelie.bromas.push({ k: Object.keys(BB.PLATICAS.bromas)[0], dia: s.dia });
      const n0 = grupo(s).length; L.dormir(s); const nuevos = grupo(s).slice(n0);
      if (nuevos.length) { tipos.add(s.grupo.pend && s.grupo.pend.tipo); max = Math.max(max, nuevos.filter(m => !m.eco).length); }
      for (const m of nuevos) if (!m.t || !m.t.es || !m.t.en || !G.conocidas(s).includes(m.quien) || (m.foto && !m.quien)) mal.push(d);
    }
    revisa(['chisme', 'foto', 'broma', 'plan'].every(t => tipos.has(t)), 'en 60 noches llegan chismes, fotos, bromas internas y planes', [...tipos]);
    revisa(max === 1 && !mal.length, 'a lo más un tema por noche; cada mensaje dice quién habla y está en los dos idiomas', { max, mal: mal.slice(0, 3) }); }
  // la app cerrada 3 días: a lo más 3
  { const s = L.nueva({}, 'Mía', 103); s.ajustes.ausente = 'auto'; s.ultimaVez = Date.now() - 10 * 864e5; const n0 = grupo(s).length; L.ausente(s, Date.now());
    revisa(grupo(s).filter(m => !m.eco).length - n0 <= BB.ECO.ausente.maxDias, 'con la app cerrada varios días llega a lo más un tema por día que cuenta'); }
  // contestar
  const conPend = (semilla, tipo) => { for (let k = 0; k < 200; k++) { const s = L.nueva({}, 'Mía', semilla + k); s.dia = 5; for (let d = 0; d < 6; d++) { L.dormir(s); if (s.grupo.pend && s.grupo.pend.tipo === tipo) return s; } } return null; };
  { const s = conPend(200, 'chisme'); s.hora = 10; const n0 = grupo(s).length, a = s.gente.amelie.nivel, b = s.gente.giulia.nivel; const r = G.respondeGrupo(s, 1); const l = grupo(s).slice(n0);
    revisa(r.ok && l.length === 2 && l[0].yo && l[1].quien && s.gente.amelie.nivel > a && s.gente.giulia.nivel > b && s.gente.amelie.contacto === s.dia && s.gente.giulia.contacto === s.dia && s.grupo.pend === null, 'contestar un chisme: su línea y la reacción de una amiga; sube con las dos y cuenta como contacto', r); }
  { const s = conPend(400, 'plan'); s.hora = 10; const lugar = s.grupo.pend.lugar; G.respondeGrupo(s, 2);
    const hoy = s.grupo.plan && s.grupo.plan.lugar === lugar && s.grupo.plan.dia === s.dia; L.dormir(s);
    revisa(hoy && s.grupo.plan === null, 'cualquier respuesta acepta el plan (para hoy) y al día siguiente ya no vale'); }
  { const s = L.nueva({}, 'Mía', 104); revisa(G.respondeGrupo(s, 0).error === 'e_nada', 'sin nada que contestar no pasa nada'); }
  // un tema sin contestar se reemplaza; el tope de mensajes no rompe lo pendiente
  { const s = L.nueva({}, 'Mía', 105); for (let d = 0; d < 200; d++) L.dormir(s);
    revisa(s.mensajes.length <= BB.ECO.mensajesMax && (!s.grupo.pend || G.respondeGrupo(s, 0).ok), 'después de muchos días: mensajes dentro del tope y lo pendiente se contesta bien', s.mensajes.length); }
  // textos: completos y sin dinero
  const todos = []; const junta = x => { if (x && typeof x === 'object') { if (typeof x.es === 'string') todos.push(x.es, x.en); else Object.values(x).forEach(junta); } };
  junta(PZ.grupo); const huecos = ['chisme', 'foto', 'broma', 'plan'].filter(t => !PZ.grupo.op[t] || !['dulce', 'chistosa', 'tranquila'].every(o => PZ.grupo.op[t][o] && PZ.grupo.op[t][o].es && PZ.grupo.op[t][o].en));
  revisa(PZ.grupo.chisme.length >= 10 && PZ.grupo.foto.length >= 6 && PZ.grupo.broma.length >= 3 && ['cafe', 'parque', 'probador', 'salon'].every(l => PZ.grupo.plan[l] && PZ.grupo.plan[l].length >= 2) && !huecos.length && todos.every(Boolean), 'hay suficientes piezas de grupo y cada tipo tiene sus 3 respuestas en los dos idiomas', huecos);
  revisa(!todos.some(x => DINERO.test(x)), 'nada del grupo habla de dinero', todos.filter(x => DINERO.test(x)).slice(0, 3));
  revisa(E.grupo && E.grupo.prob > 0 && E.grupo.gana > 0, 'los números del grupo están en economia.js');
}
