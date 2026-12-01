import { cargar, revisa } from './comun.mjs';
export const titulo = 'Fase 2: conocer a Freja y Kasia, invitar a una amiga, salir juntas y armarle un look';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, E = BB.ECO.gente, EV = BB.ECO, T = BB.TEXTOS;
  // conocer: Freja en el parque, Kasia en el probador, desde el día 2, una por visita
  const conoce = (lugar, id, semilla) => { const s = L.nueva({}, 'Mía', semilla); const d1 = (L.ir(s, lugar), s.gente[id].conocida); L.ir(s, 'casa'); L.dormir(s);
    for (let i = 0; i < 10 && !s.gente[id].conocida; i++) { s.hora = 10; L.ir(s, lugar); if (!s.gente[id].conocida) { L.ir(s, 'casa'); L.dormir(s); } } return { s, d1 }; };
  { const { s, d1 } = conoce('parque', 'freja', 41); revisa(!d1 && s.gente.freja.conocida && s.conQuien === 'freja' && s.platica && s.platica.clave === 'freja.conocer' && s.gente.freja.nivel === E.conocer.nivel && !s.gente.kasia.conocida, 'a Freja la conoce en el parque (no el primer día), con su plática de conocerse'); }
  { const { s } = conoce('probador', 'kasia', 42); revisa(s.gente.kasia.conocida && s.platica.clave === 'kasia.conocer' && !s.gente.freja.conocida, 'a Kasia, en el probador'); }
  { const s = L.nueva({}, 'Mía', 43); s.dia = 3; L.ir(s, 'cafe'); revisa((!s.conQuien || s.conQuien === 'liesel') && G.grupo(s).length === 2, 'en el café no hay amigas nuevas que conocer (solo puede aparecer Liesel)'); }
  // invitar
  const enCafe = () => { const s = L.nueva({}, 'Mía', 44); L.ir(s, 'cafe'); return s; };
  { const s = L.nueva({}, 'Mía', 45); s.hora = 12; revisa(G.invitar(s, 'amelie').ok && s.lugar === 'casa', 'desde su casa también se invita (parte 6: invitar a casa)'); }
  { const s = enCafe(); revisa(G.invitar(s, 'freja').error === 'e_no_conoce', 'a alguien que no conoce, no'); }
  { const s = enCafe(); s.hora = 21.5; const h = s.hora; revisa(G.invitar(s, 'amelie').error === 'e_tarde' && s.hora === h && !s.conQuien, 'a las 21:30 ya no alcanza el tiempo y el reloj no se mueve'); s.hora = EV.viaje.cierra; revisa(G.invitar(s, 'amelie').error === 'e_cerrado', 'a las 22:00 ya está cerrado'); }
  { const s = enCafe(), h = s.hora; revisa(G.invitar(s, 'amelie').ok && s.conQuien === 'amelie' && s.hora === h, 'invitar a Amélie: llega y el reloj no se mueve'); }
  // salir: cada actividad de cada lugar
  const mal = [];
  for (const lugar in E.actividades) for (const act of E.actividades[lugar]) {
    const s = L.nueva({}, 'Mía', 46); L.ir(s, lugar); s.hora = 11; const n0 = s.gente.giulia.nivel, al = s.album.length, fo = s.fotos.length;
    const r = (G.invitar(s, 'giulia'), G.salir(s, act));
    if (!r.ok || s.hora !== 11 + E.salidaHoras || s.gente.giulia.nivel <= n0 || s.album.length !== al + 1 || s.album[0].quien !== 'giulia' || s.album[0].k !== 'sal_' + act || !s.platica || s.platica.id !== 'giulia') mal.push(lugar + ' ' + act);
    if (act === 'fotoJuntas' && (s.fotos.length !== fo + 1 || s.fotos[0].quien !== 'giulia')) mal.push('la foto');
    if (!T.es['act_' + act] || !T.en['act_' + act] || !T.es['al_sal_' + act] || !T.en['al_sal_' + act]) mal.push('textos ' + act);
    L.ir(s, 'casa'); L.dormir(s); if (!s.mensajes.some(m => m.de === 'giulia' && /^g_despues_/.test(m.llave) && T.es[m.llave] && T.en[m.llave])) mal.push('mensaje de después ' + act);
  }
  revisa(!mal.length, 'cada actividad: mueve el reloj, sube la amistad, queda en el álbum con ella, abre una plática; la foto juntas queda en Fotos; esa noche le escribe', mal);
  { const s = enCafe(); G.invitar(s, 'amelie'); revisa(G.salir(s, 'pasear').error === 'e_nada', 'en el café no se pasea (cada lugar tiene sus actividades)'); }
  { const s = enCafe(); revisa(G.salir(s, 'tomar').error === 'e_nada', 'sin invitar a nadie no hay salida'); }
  { const s = enCafe(); G.invitar(s, 'amelie'); G.salir(s, 'tomar'); s.platica = null; revisa(G.invitar(s, 'amelie').ok && G.salir(s, 'tomar').ok, 'con la misma amiga, otra salida el mismo día (parte 7: se repite lo que quiera)'); s.platica = null; revisa(G.invitar(s, 'giulia').ok, 'pero puede salir con otra'); }
  revisa(['e_no_conoce', 'e_ya_salio'].every(k => T.es[k] && T.en[k]), 'los avisos se leen en los dos idiomas');
  // irse o dormir: la amiga se va y la plática se cierra
  { const s = enCafe(); G.invitar(s, 'amelie'); G.salir(s, 'tomar'); L.ir(s, 'parque'); revisa(s.conQuien === null && s.platica === null, 'al irse a otro lugar, la amiga se queda y la plática se cierra'); }
  { const s = enCafe(); G.invitar(s, 'amelie'); G.salir(s, 'tomar'); const x = BB.G.abrir(JSON.stringify(s)); revisa(x && x.platica && G.texto(x, 'es').dice, 'una partida guardada a media plática abre y sigue la plática'); }
  // armarle un look en el probador: se le queda unos días aunque vuelvan a salir
  { const s = L.nueva({}, 'Mía', 47); L.ir(s, 'probador'); G.invitar(s, 'giulia'); G.salir(s, 'vestir'); const d = s.dia;
    G.vestir(s, 'giulia', 'vestido', { id: 'vestidoFloral', color: '#fffaf5' });
    const trae = () => (G.vista(s, 'giulia').ropa.vestido || {}).id === 'vestidoFloral';
    revisa(trae() && !G.vista(s, 'giulia').ropa.base, 'ella le pone un vestido a Giulia y se lo ve puesto (el vestido quita arriba y abajo)');
    s.dia = d + 1; L.ir(s, 'casa'); L.ir(s, 'cafe'); G.invitar(s, 'giulia'); const otraVez = trae();
    s.dia = d + E.lookDias; const ultimo = trae(); s.dia = d + E.lookDias + 1;
    revisa(otraVez && ultimo && !trae(), `lo trae aunque vuelvan a salir, ${E.lookDias} días, y luego vuelve a sus looks`); }
}
