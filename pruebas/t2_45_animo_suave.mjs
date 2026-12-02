import { cargar, revisa } from './comun.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
export const titulo = 'El ánimo baja suave: el tiempo la baja poquito (1 por hora), hacer algo nunca la baja, a veces un detallito en el camino (−3 a −5) con un mensaje amable; el piso sigue en 30';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, E = BB.ECO, A = E.animo, T = BB.TEXTOS;
  const nueva = (sem, animo = 80) => { const s = L.nueva({}, 'Mía', sem); s.tutorial = 0; s.dia = 3; s.hora = 9; s.animo = animo; return s; };
  const sinSucesos = fn => { const p = A.suceso.prob; A.suceso.prob = 0; try { return fn(); } finally { A.suceso.prob = p; } };
  const conSucesos = fn => { const p = A.suceso.prob; A.suceso.prob = 1; try { return fn(); } finally { A.suceso.prob = p; } };
  revisa(A.porHora === 1 && A.piso === 30 && A.suceso && A.suceso.min === 3 && A.suceso.max === 5, 'números: 1 por hora, piso 30, detallitos de 3 a 5', A);
  // 1. el tiempo la baja poquito: caminar de un lado a otro
  sinSucesos(() => { const s = nueva(4501); L.ir(s, 'parque'); const a = s.animo; L.ir(s, 'casa');
    revisa(Math.abs((a - s.animo) - E.viaje.horas * A.porHora) < 1e-9, 'el camino de regreso la baja poquito (media hora, medio punto)', [a, s.animo]);
    const v = nueva(4502), b = v.animo; L.ir(v, 'cafe'); revisa(v.animo > b, 'ir a un lugar nuevo del día igual la pone contenta', [b, v.animo]); });
  // 2. hacer algo nunca la baja (la primera vez sube, repetir la deja igual o sube un poquito)
  sinSucesos(() => { const baja = [];
    for (const k in E.actividades) { const a = E.actividades[k], x = nueva(4503); x.lugar = a.lugar; x.hora = k === 'skincare' ? 9 : 12; x.casa.suciedad = 40; const m0 = x.animo; L.actividad(x, k); if (x.animo <= m0) baja.push(k + ' 1a');
      for (let i = 0; i < 4; i++) { x.hora = k === 'skincare' ? 9 : 12; x.casa.suciedad = 40; x.skincare.hoy = []; const m = x.animo; L.actividad(x, k); if (x.animo < m) baja.push(k + ' vez ' + (i + 2)); } }
    revisa(!baja.length, 'cada actividad la sube la primera vez y repetirla nunca la baja', baja); });
  // 3. salir con una amiga la sube; repetir nunca la baja
  sinSucesos(() => { const s = nueva(4504, 60); L.ir(s, 'cafe'); s.conQuien = null; s.tambien = []; s.platica = null; s.gente.amelie.conocida = true; G.invitar(s, 'amelie'); s.platica = null;
    const act = G.lista(s)[0], a = s.animo; G.salir(s, act); s.platica = null; revisa(s.animo > a, 'salir con Amélie la pone contenta', [a, s.animo]);
    let bien = true; for (let i = 0; i < 4; i++) { const m = s.animo; s.hora = 10; G.salir(s, act); s.platica = null; if (s.animo < m) bien = false; } revisa(bien, 'salir otra vez nunca la baja'); });
  // 4. un día entero de solo caminar: baja, pero poquito y nunca del piso
  sinSucesos(() => { const s = nueva(4505, 50); let n = 0; while (n < 20 && L.ir(s, n % 2 ? 'casa' : 'parque').ok) { n++; if (n === 2) s.usosHoy = { v_parque: 1 }; }
    revisa(s.animo < 50 && s.animo >= 40, 'un día de solo ir y venir: baja poquito', [n, s.animo]);
    const q = nueva(4506, 31); q.usosHoy = { v_parque: 1 }; for (let i = 0; i < 12; i++) L.ir(q, i % 2 ? 'casa' : 'parque'); revisa(q.animo === 30, 'y nunca de 30 para abajo', q.animo); });
  // 5. a veces, un detallito en el camino con un mensaje amable
  conSucesos(() => { const s = nueva(4507); s.usosHoy = { v_parque: 1 }; const a = s.animo, r = L.ir(s, 'parque');
    revisa(r.ok && r.suceso && T.es['su_' + r.suceso] && T.en['su_' + r.suceso], 'llegando al parque: un detallito con su mensaje', r);
    const baja = a - E.viaje.horas * A.porHora - s.animo; revisa(baja >= A.suceso.min - 1e-9 && baja <= A.suceso.max + 1e-9, 'baja de 3 a 5, no más', baja);
    revisa(A.suceso.lista[r.suceso] === '*' || A.suceso.lista[r.suceso].includes('parque'), 'el detallito va con el lugar', r.suceso);
    const r2 = L.ir(s, 'casa'); revisa(r2.ok && !r2.suceso, 'uno al día, no más');
    const t = L.nueva({}, 'Mía', 4508); t.dia = 3; t.hora = 9; revisa(!L.ir(t, 'parque').suceso, 'mientras aprende a jugar (tutorial), nada');
    const d1 = nueva(4509); d1.dia = 1; revisa(!L.ir(d1, 'parque').suceso, 'el primer día, nada');
    const f = nueva(4510, 31); f.usosHoy = { v_parque: 1 }; L.ir(f, 'parque'); revisa(f.animo === 30, 'nunca de 30 para abajo', f.animo);
    const misma = nueva(4511), otra = L.copia(misma), igual = L.copia(misma); for (const x of [misma, otra, igual]) x.usosHoy = { v_cafe: 1 };
    const r1 = L.ir(misma, 'cafe'), r3 = L.ir(igual, 'cafe'); A.suceso.prob = 0; L.ir(otra, 'cafe'); A.suceso.prob = 1;
    revisa(r1.suceso && misma.semilla === otra.semilla && r3.suceso === r1.suceso && misma.animo === igual.animo, 'no cambia la suerte del resto del juego (y da lo mismo dos veces)', [r1.suceso, r3.suceso]); });
  // 6. de verdad es «a veces»: ni siempre ni nunca
  { let n = 0; for (let sem = 4600; sem < 4800; sem++) { const s = nueva(sem); s.usosHoy = { v_parque: 1 }; if (L.ir(s, 'parque').suceso) n++; }
    revisa(n > 10 && n < 60, 'a veces: más o menos una de cada siete caminatas', n); }
  // 7. todos los lugares tienen detallitos, y los mensajes son amables y limpios
  { const ks = Object.keys(A.suceso.lista), lug = ['casa', 'cafe', 'parque', 'salon', 'probador', 'panaderia', 'floreria', 'biblioteca', 'estudio', 'cine', 'centro', 'arcade', 'playa'];
    revisa(lug.every(l => ks.some(k => A.suceso.lista[k] === '*' || A.suceso.lista[k].includes(l))), 'en cada lugar puede pasar algo chiquito');
    const txt = ks.flatMap(k => [T.es['su_' + k], T.en['su_' + k]]);
    revisa(txt.every(Boolean), 'cada detallito en los dos idiomas', ks.filter(k => !T.es['su_' + k] || !T.en['su_' + k]));
    const mal = txt.filter(x => x && (DINERO.test(x) || MARCAS.some(m => x.toLowerCase().includes(m)) || /llor|cry|tonta|stupid|odi|hate|horrible|terrible|desastre|disaster/i.test(x)));
    revisa(!mal.length, 'sin dinero, sin marcas y sin drama', mal);
    revisa(txt.every(x => !x || !x.includes("'")), 'con el apóstrofo bonito ’'); }
}
