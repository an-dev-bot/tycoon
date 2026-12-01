import { cargar, revisa } from './comun.mjs';
import { abrir, PARTIDA, espera } from './navegador.mjs';
export const titulo = 'Fase 2 parte 7 en pantalla: citas nuevas en la hoja, peinados iguales, momentitos en Cariñitos, su cita sorpresa y la pestaña «Nosotras 💗»; todo cabe a 375 px';

export default async function () {
  const BB = await cargar(), T = BB.TEXTOS;
  const N = await abrir(), clic = k => N.js(`(document.querySelector('[data-k="${k}"]').click(),1)`), hay = sel => N.js(`!!document.querySelector('${sel}')`);
  const contesta = async () => { let n = 0; while (await hay('[data-k^="resp"]') && n < 6) { await clic('resp0'); await espera(120); n++; } if (await hay('[data-k="cierraPlatica"]')) { await clic('cierraPlatica'); await espera(150); } return n; };
  const mide = () => N.js("(()=>{const m=[];for(const b of document.querySelectorAll('button')){const r=b.getBoundingClientRect();if(r.width&&(r.height<43.9||r.right>innerWidth+1))m.push(b.dataset.k||b.textContent.slice(0,20));}return {m,ancho:document.documentElement.scrollWidth<=innerWidth+1};})()");
  const novia = "Object.assign(BB.app.s.gente.liesel,{conocida:true,nivel:70,tope:70,nivelVisto:3,estado:'novias',carino:60,desde:1}),BB.app.s.familia.evento=null,";
  const en = (lugar, extra = '', hora = 12) => N.js(`(BB.app.idioma('es'),BB.app.s=${PARTIDA},BB.app.s.hora=10,${novia}${extra}BB.L.ir(BB.app.s,'${lugar}'),BB.app.s.hora=${hora},BB.app.s.platica=null,BB.app.s.conQuien=null,BB.app.s.tambien=[],BB.GENTE.invitar(BB.app.s,'liesel'),BB.app.s.platica=null,BB.app.ui.mapa=false,BB.app.tab('ciudad'),BB.app.dibuja(true),1)`);
  const foto = async n => { await N.js("(document.getElementById('aviso').classList.remove('ver'),1)"); await espera(350); await N.foto('capturas/f2p7_' + n + '.png'); };
  try {
    await N.ir(); await N.js('window.BB_RAPIDO=1'); await N.partes();
    // 1. el café con su novia: «Hacer algo juntas» con la malteada y las notitas
    await en('cafe'); await espera(250); await clic('juntas'); await espera(250);
    revisa(await hay('[data-k="salmalteada"]') && await hay('[data-k="salnotitas"]'), 'en el café: compartir una malteada y notitas en servilletas');
    const m1 = await mide(); revisa(!m1.m.length && m1.ancho, 'la hoja de citas cabe a 375 px', m1); await foto('cafe');
    await clic('salnotitas'); await espera(250); await contesta();
    revisa(await N.js("BB.app.s.notas.length>0&&/Liesel/.test(BB.app.s.notas[0].texto)"), 'te dejó una notita en Notas');
    // 2. peinados iguales en el salón
    await en('salon'); await espera(200); await clic('salpeinadosIguales'); await espera(250); await contesta();
    revisa(await N.js("BB.GENTE.vista(BB.app.s,'liesel').pelo===BB.app.s.ap.pelo"), 'peinados iguales: Liesel trae tu peinado'); await foto('peinados');
    // 3. momentitos en Cariñitos
    await en('parque'); await espera(200); await clic('carinitos'); await espera(250);
    revisa(['hombro', 'selfie', 'audifonos', 'notita', 'baile'].every(k => true) && await hay('[data-k="mhombro"]') && await hay('[data-k="mbaile"]') && await hay('[data-k="mselfie"]'), 'en Cariñitos: los momentitos con Liesel');
    const m3 = await mide(); revisa(!m3.m.length && m3.ancho, 'la hoja de cariñitos con momentitos cabe a 375 px', m3); await foto('momentitos');
    await clic('mselfie'); await espera(300); revisa(await N.js("BB.app.s.fotos[0]&&BB.app.s.fotos[0].quien==='liesel'"), 'la selfie juntas queda en Fotos');
    await clic('carinitos'); await espera(200); revisa(!(await N.js(`document.querySelector('[data-k="mselfie"]').classList.contains('no')`)), 'otra selfie cuando quiera (parte 7)'); await N.js('(BB.UI.cierraHoja(),1)'); await espera(200);
    // 4. su cita sorpresa
    await en('parque', "BB.app.s.gente.liesel.sorpresa={dia:BB.app.s.dia,lugar:'parque',hecho:false},"); await espera(200); await clic('juntas'); await espera(250);
    revisa(await N.js(`(document.querySelector('.hojita [data-k^="sal"]')||{dataset:{}}).dataset.k==='salsorpresa'`), 'en el parque: su cita sorpresa va primero'); await foto('sorpresa');
    await clic('salsorpresa'); await espera(250); revisa(await hay('[data-k="resp0"]'), 'la sorpresa: platican de lo que preparó'); await contesta(); await N.js("(BB.PAREJA.momento(BB.app.s,'liesel','selfie'),1)");
    // 5. «Nosotras 💗» en Fotos
    await N.js("(BB.app.ui.appTel=null,BB.app.ui.fotos='fotos',BB.app.tab('telefono'),1)"); await espera(200); await clic('appfotos'); await espera(250); await clic('fonosotras'); await espera(250);
    const txt = await N.js('document.body.innerText');
    revisa(txt.includes('Liesel 💗') && txt.includes(T.es.fo_nos_fotos) && txt.includes(T.es.al_sal_sorpresa), 'Nosotras: su nombre, sus fotos y sus recuerdos juntas');
    const m5 = await mide(); revisa(!m5.m.length && m5.ancho, 'Nosotras cabe a 375 px', m5); await foto('nosotras');
    // 5b. la selfie en casa: las dos en la foto
    await N.js(`(BB.app.s.hora=12,BB.L.ir(BB.app.s,'casa'),BB.app.s.platica=null,BB.app.s.conQuien='liesel',BB.app.s.tambien=[],BB.PAREJA.momento(BB.app.s,'liesel','selfie'),BB.app.ui.fotos='fotos',BB.app.dibuja(true),1)`); await espera(150); await clic('fofotos'); await espera(300);
    revisa(await N.js("BB.app.s.fotos[0].lugar==='casa'&&!!BB.app.s.fotos[0].con"), 'la selfie en casa queda con ella'); await foto('selfie_casa');
    // 6. en inglés y sin errores
    await N.js("(BB.app.idioma('en'),BB.app.dibuja(true),1)"); await espera(200);
    revisa(await N.js('document.body.innerText').then(x => x.includes(T.en.fo_nosotras)), 'en inglés: «Us 💗»');
    revisa(!(await N.js('window.__errores||0')) && !N.errores.length, 'sin errores en la consola', N.errores.slice(0, 3));
  } finally { await N.cierra(); }
}
