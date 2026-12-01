import { cargar, revisa } from './comun.mjs';
export const titulo = 'Fase 2 parte 7: citas nuevas en cada lugar (malteada, notitas, estrellas, bici, patos, picnic al atardecer, maquillarnos, peinados iguales, ella te escoge un look), a su hora, con su efecto';

export const NUEVAS = { cafe: ['malteada', 'notitas'], parque: ['estrellasParque', 'bici', 'patos', 'picnicAtardecer'], salon: ['maquillarnos', 'peinadosIguales'], probador: ['teVisteElla'] };
export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, T = BB.TEXTOS;
  const cita = (lugar, hora, sem) => { const s = L.nueva({}, 'Mía', sem); s.hora = 10; L.ir(s, lugar); s.hora = hora; s.platica = null; s.conQuien = null; s.tambien = []; s.dia = 30;
    Object.assign(s.gente.liesel, { conocida: true, nivel: 70, tope: 70, nivelVisto: 3, estado: 'novias', carino: 70, desde: 1 }); G.invitar(s, 'liesel'); return s; };
  // 1. cada lugar tiene sus citas nuevas (las de hora, a su hora)
  { const falta = [];
    for (const [lugar, ks] of Object.entries(NUEVAS)) { const l = G.lista(cita(lugar, lugar === 'parque' ? 17.5 : 12, 4001)); for (const k of ks) if (k !== 'estrellasParque' && !l.includes(k)) falta.push(lugar + ':' + k); }
    revisa(!falta.length, 'en cada lugar, las citas nuevas', falta);
    const tarde = G.lista(cita('parque', 20, 4002)), medio = G.lista(cita('parque', 12, 4003));
    revisa(tarde.includes('estrellasParque') && !tarde.includes('picnicAtardecer') && !medio.includes('estrellasParque') && !medio.includes('picnicAtardecer'), 'estrellas en la noche y picnic al atardecer (17–20 h), no a mediodía', { tarde, medio }); }
  // 2. con amigas no son citas
  { const s = L.nueva({}, 'Mía', 4004); s.hora = 12; L.ir(s, 'cafe'); s.conQuien = null; s.tambien = []; s.gente.amelie.conocida = true; G.invitar(s, 'amelie');
    revisa(!G.lista(s).includes('malteada'), 'con una amiga (no su novia), no hay malteada de cita'); }
  // 3. cada una: sube el cariño, queda en el álbum, tiene nombre e iconito
  { const todas = Object.values(NUEVAS).flat(), falta = todas.filter(k => !T.es['act_' + k] || !T.en['act_' + k] || !T.es['al_sal_' + k] || !T.en['al_sal_' + k] || !BB.ICONOS['sal_' + k]);
    revisa(!falta.length, 'nombre, recuerdo e iconito en los dos idiomas', falta);
    const s = cita('cafe', 12, 4005), c0 = s.gente.liesel.carino, r = G.salir(s, 'malteada');
    revisa(r.ok && s.gente.liesel.carino > c0 && s.album[0].k === 'sal_malteada', 'compartir una malteada: cariño y recuerdo', r); }
  // 4. efectos: notita en Notas, su peinado y su maquillaje iguales a los tuyos unos días
  { const s = cita('cafe', 12, 4006), n0 = s.notas.length; G.salir(s, 'notitas');
    revisa(s.notas.length === n0 + 1 && /Liesel/.test(s.notas[0].texto), 'notitas en servilletas: te deja una notita en Notas', s.notas[0]); }
  { const s = cita('salon', 12, 4007); s.ap.pelo = Object.keys(BB.PEINADOS).find(k => k !== G.vista(s, 'liesel').pelo); G.salir(s, 'peinadosIguales');
    revisa(G.vista(s, 'liesel').pelo === s.ap.pelo, 'peinados iguales: ella queda con tu peinado', { ella: G.vista(s, 'liesel').pelo, tu: s.ap.pelo });
    s.dia += BB.ECO.gente.lookDias + 1; revisa(G.vista(s, 'liesel').pelo !== s.ap.pelo, 'y a los días vuelve al suyo'); }
  { const s = cita('salon', 12, 4008); s.ap.mk = { ...(s.ap.mk || {}), labios: Object.keys(BB.LABIOS || { rojo: 1 })[0] }; G.salir(s, 'maquillarnos');
    revisa(JSON.stringify(G.vista(s, 'liesel').mk) === JSON.stringify(s.ap.mk), 'maquillarnos: ella queda con tu maquillaje', G.vista(s, 'liesel').mk); }
  { const s = cita('probador', 12, 4009), ropa = JSON.stringify(s.ropa), r = G.salir(s, 'teVisteElla');
    revisa(r.ok && JSON.stringify(s.ropa) === ropa && s.album[0].k === 'sal_teVisteElla', 'ella te escoge un look: recuerdo, y tu ropa no cambia sola'); }
}
