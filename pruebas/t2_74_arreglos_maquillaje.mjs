import { cargar, revisa } from './comun.mjs';
export const titulo = 'Fase 2 parte 19: los tres pendientes de la parte 18: pestañas de muñeca más ligeras, delineado flotante y de perrito visibles en todas las pieles, y los chonguitos completos de cerca';

// píxeles ABGR: qué tan distinto se ve cada pixel que cambió (diferencia de luz)
const luz = v => .2126 * (v & 255) + .7152 * ((v >>> 8) & 255) + .0722 * ((v >>> 16) & 255);
const cambio = (a, b) => { let t = 0, n = 0; for (let i = 0; i < a.d.length; i++) if (a.d[i] !== b.d[i]) { t += Math.abs(luz(a.d[i]) - luz(b.d[i])); n++; } return { n, t, prom: n ? t / n : 0 }; };

export default async function () {
  const BB = await cargar(), C = BB.CERCA, E = BB.ELLA, o = { ...BB.APARIENCIA, ropa: {}, aretes: false };
  // 1. pestañas de muñeca: se notan, pero pesan menos que las dramáticas y las manga
  { const base = C.cara({ ...o, mk: {} }), p = id => cambio(C.cara({ ...o, mk: { pestanas: id } }), base).t;
    const mu = p('muneca'), dr = p('dramaticas'), ma = p('manga'), na = p('natural');
    revisa(mu > na && mu < .8 * dr && mu < .8 * ma, 'las pestañas de muñeca se notan más que las naturales pero pesan menos que las dramáticas y las manga', { muneca: Math.round(mu), natural: Math.round(na), dramaticas: Math.round(dr), manga: Math.round(ma) });
    const lb = E.figura({ ...o, mk: {} }), lj = id => cambio(E.figura({ ...o, mk: { pestanas: id } }), lb).n;
    revisa(lj('muneca') < lj('dramaticas'), 'de lejos también pesan menos que las dramáticas', { muneca: lj('muneca'), dramaticas: lj('dramaticas') }); }
  // 2. el delineado flotante y el de perrito se ven en las 10 pieles, con pelo oscuro o claro
  { const mal = [];
    for (const piel of Object.keys(BB.PIELES)) for (const colorPelo of ['negro', 'miel', 'rubio']) {
      const b = { ...o, piel, colorPelo }, base = C.cara({ ...b, mk: {} });
      for (const d of ['flotante', 'perrito']) { const c = cambio(C.cara({ ...b, mk: { delineado: d } }), base); if (c.prom < 25) mal.push(`${d} ${piel} ${colorPelo}: ${c.prom.toFixed(1)}`); }
    }
    revisa(!mal.length, 'el delineado flotante y el de perrito se notan en todas las pieles (contraste promedio de 25 o más)', mal.slice(0, 8)); }
  // 3. de cerca, los chonguitos y las coletas altas caben completos (nada de pelo en la orilla de arriba)
  { const fila0 = c => Array.from(c.d.subarray(0, c.w)).join(), ref = fila0(C.cara({ ...o, pelo: 'pixie' }));
    const cortados = ['espacio', 'mediaEspacio', 'topknot', 'coletasAltas', 'burbujas', 'coleta', 'coletaTrenzada', 'coletaFleco'].filter(p => fila0(C.cara({ ...o, pelo: p })) !== ref);
    revisa(!cortados.length, 'de cerca los chonguitos y las coletas altas se ven completos', cortados);
    // pero el collar no se corta: el pecho y el dije quedan donde siempre (la cabeza se hace un poquito más chica)
    const pecho = p => { const c = C.cara({ ...o, pelo: p, ropa: { cuello: { id: 'collarCorazon', color: BB.CATALOGO.collarCorazon.colores[0] } } }), v = []; for (let y = 86; y < 96; y++) for (let x = 36; x < 60; x++) v.push(c.d[y * c.w + x]); return v.join(); };
    const dijeCortado = ['espacio', 'mediaEspacio', 'chongo', 'coletasAltas'].filter(p => pecho(p) !== pecho('pixie'));
    revisa(!dijeCortado.length, 'con chonguitos o coletas altas el collar y su dije se ven completos, igual que con pelo corto', dijeCortado);
    // la cara y los hombros siguen juntos: el cuello empieza justo bajo la barbilla, con y sin el ajuste
    const sinHueco = p => { const c = C.cara({ ...o, pelo: p, piel: 'ebano' }), fondo = C.cara({ ...o, pelo: p, piel: 'porcelana' }); let y = 95; while (y > 0 && c.d[y * c.w + 48] !== fondo.d[y * c.w + 48]) y--; return y; };
    const h1 = sinHueco('lacio'), h2 = sinHueco('espacio');
    revisa(h1 < 40 && h2 < 45, 'la piel va sin cortes de la frente a los hombros (con chonguitos también)', { lacio: h1, espacio: h2 });
    // todos los peinados siguen dibujándose sin tronar, de cerca, en las 3 estaturas
    const roto = []; for (const p of Object.keys(BB.PEINADOS)) for (const estatura of [-5, 0, 5]) try { C.cara({ ...o, pelo: p, estatura }); } catch (e) { roto.push(p + ': ' + e.message); }
    revisa(!roto.length, 'todos los peinados se dibujan de cerca sin errores', roto.slice(0, 5)); }
}
