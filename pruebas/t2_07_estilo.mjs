import { cargar, revisa } from './comun.mjs';
export const titulo = 'Fase 2: las amigas se cambian solas el peinado, el color, las luces, las uñas y el maquillaje (la cara y el cuerpo nunca)';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, E = BB.ECO.gente, PZ = BB.PLATICAS.piezas;
  const ASP = ['pelo', 'colorPelo', 'luces', 'unas', 'mk'];
  const firma = v => JSON.stringify([v.pelo, v.colorPelo, v.luces, v.manos, v.pies, v.mk]);
  // 40 días: cada una cambia varias veces, con días entre un cambio y otro
  const s = L.nueva({}, 'Mía', 71), dias = { amelie: [], giulia: [] }, antes = {}, vistos = new Set(), malos = [], cara = [];
  for (const id in dias) antes[id] = firma(G.vista(s, id));
  for (let d = 0; d < 40; d++) {
    L.dormir(s); s.hora = 10;
    for (const id in dias) {
      const v = G.vista(s, id), f = firma(v), g = s.gente[id];
      if (f !== antes[id]) { dias[id].push(s.dia); antes[id] = f; if (g.nuevo) vistos.add(g.nuevo); }
      if (!BB.PEINADOS[v.pelo] || !BB.PELOS_COLOR[v.colorPelo] || !BB.LUCES[v.luces]) malos.push(id + ' ' + s.dia);
      if (v.manos && (!BB.UNAS_COLOR[v.manos.color] || !BB.UNAS_FORMA[v.manos.forma] || !BB.UNAS_DISENO[v.manos.diseno])) malos.push(id + ' uñas');
      for (const k in BB.CARA_BASE) if (JSON.stringify(v[k]) !== JSON.stringify(BB.CARA_BASE[k])) cara.push(id + ' ' + k);
    }
  }
  const separados = l => l.every((d, i) => !i || d - l[i - 1] >= E.cambio.cada[0]);
  revisa(Object.values(dias).every(l => l.length >= 3 && separados(l)), `en 40 días cada amiga se cambia varias veces, con al menos ${E.cambio.cada[0]} días entre cambios`, dias);
  for (let k = 100; k < 140; k++) { const x = L.nueva({}, 'Mía', k); x.gente.giulia.cambia = x.dia + 1; L.dormir(x); vistos.add(x.gente.giulia.nuevo); }
  revisa(ASP.every(a => vistos.has(a)), 'se cambian de todo: peinado, color, luces, uñas y maquillaje', [...vistos]);
  revisa(!malos.length, 'todo lo que eligen existe en el juego', malos.slice(0, 5));
  revisa(!cara.length, 'la cara y el cuerpo base nunca cambian', [...new Set(cara)]);
  // solo las que ya conoce
  revisa(!s.gente.freja.estilo || !Object.keys(s.gente.freja.estilo).length, 'las que todavía no conoce no se cambian');
  // el look que ella le armó se respeta sus días aunque se cambie el pelo
  { const x = L.nueva({}, 'Mía', 72); L.ir(x, 'probador'); G.invitar(x, 'giulia'); G.salir(x, 'vestir'); G.vestir(x, 'giulia', 'vestido', { id: 'vestidoFloral', color: '#fffaf5' }); x.platica = null;
    x.gente.giulia.cambia = x.dia + 1; L.ir(x, 'casa'); L.dormir(x);
    revisa(x.gente.giulia.nuevo && (G.vista(x, 'giulia').ropa.vestido || {}).id === 'vestidoFloral', 'se cambia algo y sigue con el look que ella le armó'); }
  // la próxima plática de diario lo menciona (una vez), con respuestas para opinar
  { const x = L.nueva({}, 'Mía', 73); x.gente.amelie.cambia = x.dia + 1; L.dormir(x); x.hora = 10; const asp = x.gente.amelie.nuevo;
    L.ir(x, 'cafe'); x.conQuien = null; x.platica = null; G.invitar(x, 'amelie'); G.salir(x, 'tomar'); const t = G.texto(x, 'es'), te = G.texto(x, 'en');
    const linea = PZ.nuevo[asp].some(o => t.dice.includes(o.es)) && PZ.nuevo[asp].some(o => te.dice.includes(o.en));
    const ops = t.opciones.every((o, i) => o.texto === PZ.nuevoOp[o.tono].es) && te.opciones.every(o => o.texto === PZ.nuevoOp[o.tono].en);
    let n = 0; while (x.platica && n < 6) { G.responde(x, 0, 'es'); n++; }
    revisa(asp && linea && ops && n === 4, 'la siguiente plática empieza con «¿viste mi cambio?» y ella opina (un paso más)', { asp, linea, ops, n });
    revisa(!x.gente.amelie.nuevo, 'ya no lo vuelve a mencionar'); }
  revisa(ASP.every(a => PZ.nuevo[a] && PZ.nuevo[a].length >= 2 && PZ.nuevo[a].every(o => o.es && o.en)) && BB.TONOS && Object.keys(BB.TONOS).every(t => PZ.nuevoOp[t] && PZ.nuevoOp[t].es && PZ.nuevoOp[t].en), 'cada cambio tiene sus frases en español e inglés');
  // partidas de antes: sin estilo guardado, abren y siguen
  { const x = L.nueva({}, 'Mía', 74); for (const id in x.gente) { delete x.gente[id].estilo; delete x.gente[id].cambia; delete x.gente[id].nuevo; } const y = BB.G.abrir(JSON.stringify(x));
    revisa(y && G.vista(y, 'amelie').pelo === BB.PERSONAS.amelie.ap.pelo && (L.dormir(y), true), 'una partida sin estilos guardados abre igual'); }
}
