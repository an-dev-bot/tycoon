import { cargar, revisa } from './comun.mjs';
import { abrir, PARTIDA, espera } from './navegador.mjs';
export const titulo = 'Fase 2 parte 6 en pantalla: 3 invitadas en casa caben, «Hacer algo juntas» con su novia, «Vivir juntas», ella va contigo al café y desde el teléfono «vente a mi casa»; todo cabe a 375 px';

export default async function () {
  const BB = await cargar(), T = BB.TEXTOS;
  const N = await abrir(), clic = k => N.js(`(document.querySelector('[data-k="${k}"]').click(),1)`), hay = sel => N.js(`!!document.querySelector('${sel}')`);
  const contesta = async () => { let n = 0; while (await hay('[data-k^="resp"]') && n < 6) { await clic('resp0'); await espera(120); n++; } if (await hay('[data-k="cierraPlatica"]')) { await clic('cierraPlatica'); await espera(150); } return n; };
  const mide = () => N.js("(()=>{const m=[];for(const b of document.querySelectorAll('button')){const r=b.getBoundingClientRect();if(r.width&&(r.height<43.9||r.right>innerWidth+1))m.push(b.dataset.k||b.textContent.slice(0,20));}return {m,ancho:document.documentElement.scrollWidth<=innerWidth+1};})()");
  const en = (lugar, extra, hora = 11) => N.js(`(BB.app.idioma('es'),BB.app.s=${PARTIDA},BB.app.s.hora=${hora},${extra || ''}BB.L.ir(BB.app.s,'${lugar}'),BB.app.s.platica=null,BB.app.ui.mapa=false,BB.app.ui.vista='sala',BB.app.tab('${lugar === 'casa' ? 'casa' : 'ciudad'}'),1)`);
  const foto = async n => { await N.js("(document.getElementById('aviso').classList.remove('ver'),1)"); await espera(350); await N.foto('capturas/f2p6_' + n + '.png'); };
  const novia = "Object.assign(BB.app.s.gente.liesel,{conocida:true,nivel:70,tope:70,nivelVisto:3,estado:'novias',carino:80,desde:1}),";
  try {
    await N.ir(); await N.js('window.BB_RAPIDO=1'); await N.partes();
    // 1. tres invitadas en su casa: se ven las tres dentro de la escena
    await en('casa', "BB.app.s.gente.amelie.conocida=true,BB.app.s.gente.giulia.conocida=true,");
    await N.js("(BB.app.s.conQuien=null,BB.app.s.tambien=[],BB.app.dibuja(true),1)"); await espera(250);
    await clic('invitar'); await espera(200); await clic('invamelie'); await espera(250); await contesta();
    await N.js("(BB.GENTE.invitar(BB.app.s,'mama'),BB.GENTE.invitar(BB.app.s,'giulia'),BB.app.s.platica=null,BB.app.dibuja(true),1)"); await espera(300);
    const caben = await N.js("(()=>{const e=document.querySelector('[data-k=\"invitada\"]').closest('.escena');const R=e.getBoundingClientRect();return [...document.querySelectorAll('[data-quien]')].map(f=>{const r=f.getBoundingClientRect();return {q:f.dataset.quien,ok:r.left>=R.left-2&&r.right<=R.right+2&&r.width>0};});})()");
    revisa(caben.length === 3 && caben.every(x => x.ok) && !(await hay('[data-k="invitar"]')), 'en casa con Amélie, mamá y Giulia: las tres se ven y ya no hay «Invitar»', caben);
    await clic('juntas'); await espera(250); revisa(await hay('[data-k="salpeli"]') && await hay('[data-k="salunasCasa"]') && await hay('[data-k="salpastel"]'), 'con amigas y mamá: «Hacer algo juntas» (peli, uñas… y el pastel de mamá)'); await N.js('(BB.UI.cierraHoja(),1)'); await espera(200);
    const m1 = await mide(); revisa(!m1.m.length && m1.ancho, 'la casa con 3 invitadas cabe a 375 px', m1); await foto('casa3');
    await clic('juntas'); await espera(250); await clic('salpeli'); await espera(250); await contesta();
    revisa(await N.js("BB.app.s.album[0].k==='sal_peli'"), 'noche de peli: queda en el álbum');
    // 2. con su novia en la noche: «Hacer algo juntas» abre la hoja; ver las estrellas y besito
    await en('casa', novia, 20); await N.js("(BB.app.s.conQuien=null,BB.app.s.tambien=[],BB.GENTE.invitar(BB.app.s,'liesel'),BB.app.s.platica=null,BB.app.dibuja(true),1)"); await espera(250);
    await clic('juntas'); await espera(250);
    revisa(await hay('[data-k="salestrellas"]') && await hay('[data-k="salfuerte"]') && !(await hay('[data-k="salcafeManana"]')), 'la hoja: estrellas y fuerte de cobijas (el café de la mañana, no de noche)');
    const m2 = await mide(); revisa(!m2.m.length && m2.ancho, 'la hoja «Hacer algo juntas» cabe a 375 px', m2); await foto('juntas');
    await clic('salestrellas'); await espera(250); await contesta();
    revisa(await hay('[data-k="pBesito"]'), 'después de ver las estrellas, besito'); await clic('pBesito'); await espera(250); await contesta();
    // 3. «Vivir juntas»
    await en('casa', novia + "BB.app.s.dia=1+BB.ECO.gente.pareja.mudanza.dias,"); await N.js("(BB.app.s.conQuien=null,BB.app.s.tambien=[],BB.GENTE.invitar(BB.app.s,'liesel'),BB.app.s.platica=null,BB.app.dibuja(true),1)"); await espera(250);
    revisa(await hay('[data-k="pMudarse"]'), 'en casa con su novia: «Vivir juntas 🏠»'); await foto('mudarse');
    await clic('pMudarse'); await espera(300); revisa(await hay('[data-k="resp0"]'), 'le pregunta y platican de la mudanza'); await foto('mudanza');
    await contesta(); revisa(await N.js("BB.app.s.gente.liesel.vive===true&&!document.querySelector('[data-k=\"pMudarse\"]')"), 'ya viven juntas (y el botón ya no está)');
    // 4. va con ella al café; hacen varias cosas el mismo día
    await N.js("(BB.app.s.hora=11,BB.L.ir(BB.app.s,'cafe'),BB.app.s.platica=null,BB.app.s.tambien=[],BB.app.tab('ciudad'),BB.app.dibuja(true),1)"); await espera(300);
    revisa(await N.js("BB.app.s.conQuien==='liesel'") && await hay('[data-k="amiga"]'), 'llega al café con Liesel');
    await clic('juntas'); await espera(200); const acts = await N.js("[...document.querySelectorAll('[data-k^=\"sal\"]')].map(b=>b.dataset.k)");
    await clic(acts[0]); await espera(250); await contesta(); await clic('juntas'); await espera(200);
    const tras = await N.js(`({uno:document.querySelector('[data-k="${acts[0]}"]').classList.contains('no'),otro:document.querySelector('[data-k="${acts[1]}"]').classList.contains('no')})`);
    revisa(acts.length >= 2 && !tras.uno && !tras.otro, 'después de una cita, todas siguen disponibles (parte 7: se repite)', { acts, tras }); await N.js('(BB.UI.cierraHoja(),1)'); await espera(200);
    const m4 = await mide(); revisa(!m4.m.length && m4.ancho, 'el café con su novia cabe a 375 px', m4); await foto('cafe');
    // 5. desde el teléfono: «vente a mi casa»
    await en('cafe', "BB.app.s.gente.amelie.conocida=true,BB.L.mensaje(BB.app.s,'amelie',null,null,{t:{es:'¡Hola!',en:'Hi!'}}),");
    await N.js("(BB.app.s.conQuien=null,BB.app.s.tambien=[],BB.app.ui.appTel=null,BB.app.ui.hilo=null,BB.app.tab('telefono'),1)"); await espera(200);
    await clic('appmensajes'); await espera(200); await clic('hiloamelie'); await espera(200); await clic('telInvitar'); await espera(200);
    revisa(await hay('[data-k="invAcasa"]'), 'en Invitar está «Casa»'); await clic('invAcasa'); await espera(600);
    revisa(await N.js("BB.app.s.lugar==='casa'&&BB.app.s.conQuien==='amelie'"), 'Amélie llega a su casa');
    // 6. en inglés y sin errores
    await N.js("(BB.app.idioma('en'),BB.app.tab('casa'),BB.app.dibuja(true),1)"); await espera(200);
    await clic('juntas'); await espera(250); revisa(await N.js('document.body.textContent').then(x => x.includes(T.en.g_juntas) && x.includes(T.en.act_teCasa) && x.includes(T.en.act_unasCasa)), 'en inglés: «Do something together» y las cosas de casa'); await N.js('(BB.UI.cierraHoja(),1)');
    revisa(!(await N.js('window.__errores||0')) && !N.errores.length, 'sin errores en la consola', N.errores.slice(0, 3));
  } finally { await N.cierra(); }
}
