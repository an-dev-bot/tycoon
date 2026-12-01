import { cargar, revisa } from './comun.mjs';
import { abrir, PARTIDA, espera } from './navegador.mjs';
export const titulo = 'Arreglos de la parte 5: una partida vieja pasada del día 40 no recibe lo de Maren, y después de abrazar a Elke, Maren o Margit sale su corazoncito (en el café y en casa)';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE;
  // 1. partida de antes de la parte 5 (sin «novia» en Kasia), ya en el día 45
  { const s = L.nueva({}, 'Mía', 3701); s.dia = 45; Object.assign(s.gente.kasia, { conocida: true, nivel: 40 }); for (const id in s.gente) delete s.gente[id].novia;
    const x = BB.G.abrir(JSON.stringify(s)); x.hora = 23; L.dormir(x);
    revisa(x.gente.kasia.novia === null && !BB.TEL.mensajes(x, 'kasia').some(m => m.soltera) && !x.gente.kasia.toca, 'Kasia ya está soltera y no cuenta lo de Maren (nunca la mencionó)', { novia: x.gente.kasia.novia, toca: x.gente.kasia.toca });
    const y = L.nueva({}, 'Mía', 3702); y.dia = 20; for (const id in y.gente) delete y.gente[id].novia; const z = BB.G.abrir(JSON.stringify(y));
    revisa(z.gente.kasia.novia === 'maren' && z.gente.giulia.novia === 'elke', 'antes del día 40, Kasia sigue con Maren y Giulia con Elke'); }
  // 2. corazoncito después de abrazar a la novia de otra
  const N = await abrir(), hay = sel => N.js(`!!document.querySelector('${sel}')`);
  try {
    await N.ir(); await N.js('window.BB_RAPIDO=1'); await N.partes();
    await N.js(`(BB.app.idioma('es'),BB.app.s=${PARTIDA},BB.app.s.hora=11,BB.L.ir(BB.app.s,'cafe'),BB.app.s.conQuien=null,BB.app.s.tambien=[],BB.GENTE.invitar(BB.app.s,'giulia'),BB.GENTE.pon(BB.app.s,'elke','giulia'),BB.app.s.platica=null,BB.app.ui.mapa=false,BB.app.tab('ciudad'),1)`); await espera(250);
    await N.js("(BB.GENTE.abrazo(BB.app.s,'elke'),BB.app.dibuja(true),1)"); await espera(250);
    revisa(await hay('[data-k="abrazadoelke"]'), 'en el café: después de abrazar a Elke, su corazoncito');
    await N.js(`(BB.app.s=${PARTIDA},BB.app.s.hora=11,BB.app.s.familia.visita={dia:BB.app.s.dia,hecho:false,con:'margit'},BB.L.ir(BB.app.s,'casa'),BB.app.s.platica=null,BB.app.ui.vista='sala',BB.app.tab('casa'),1)`); await espera(300);
    await N.js("(BB.GENTE.abrazo(BB.app.s,'margit'),BB.GENTE.abrazo(BB.app.s,'mama'),BB.app.dibuja(true),1)"); await espera(250);
    revisa(await hay('[data-k="abrazadomargit"]') && await hay('[data-k="abrazadomama"]'), 'en casa: después de abrazar a Margit y a mamá, sus corazoncitos');
    revisa(!N.errores.length, 'sin errores en la consola', N.errores.slice(0, 3));
  } finally { await N.cierra(); }
}
