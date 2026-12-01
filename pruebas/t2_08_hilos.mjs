import fs from 'node:fs';
import path from 'node:path';
import { cargar, revisa, RAIZ } from './comun.mjs';
export const titulo = 'Fase 2: Mensajes por persona (un hilo para cada quien, la mentora, los recordatorios y el grupo)';

export default async function () {
  const BB = await cargar(), L = BB.L, TEL = BB.TEL, T = BB.TEXTOS;
  revisa(!!TEL, 'existe el teléfono por hilos');
  if (!TEL) return;
  // partida nueva: Amélie y Giulia conocidas
  { const s = L.nueva({}, 'Mía', 81), h = TEL.hilos(s).map(x => x.de);
    revisa(h.length === 5 && ['mentora', 'amelie', 'giulia', 'mama', 'grupo'].every(d => h.includes(d)) && h[0] === 'mentora' && h[4] === 'grupo', 'una partida nueva tiene los hilos de la mentora, Amélie, Giulia, mamá y el grupo (el que tiene mensajes primero)', h);
    L.mensaje(s, 'giulia', 'g_despues_chistosa'); revisa(TEL.hilos(s)[0].de === 'giulia', 'el hilo con el mensaje más nuevo va arriba'); }
  // líneas con texto en los dos idiomas
  { const s = L.nueva({}, 'Mía', 82); L.mensaje(s, 'amelie', null, null, { t: { es: 'hola', en: 'hi' } }); const m = TEL.mensajes(s, 'amelie').at(-1);
    revisa(TEL.texto(m, 'en') === 'hi' && TEL.texto(m, 'es') === 'hola' && TEL.texto(TEL.mensajes(s, 'mentora')[0], 'es') === T.es.m_bienvenida, 'cada línea se lee en el idioma de hoy (texto guardado o llave)'); }
  // leer un hilo no lee los demás
  { const s = L.nueva({}, 'Mía', 83); L.mensaje(s, 'amelie', 'g_despues_dulce'); L.mensaje(s, 'amelie', 'g_extrano_dulce'); const n = TEL.sinLeer(s);
    TEL.lee(s, 'amelie'); revisa(TEL.sinLeer(s) === n - 2 && TEL.hilos(s).find(x => x.de === 'mentora').sinLeer === 1 && TEL.hilos(s).find(x => x.de === 'amelie').sinLeer === 0, 'leer el hilo de Amélie deja sin leer los de la mentora', [n, TEL.sinLeer(s)]); }
  // del más viejo al más nuevo
  { const s = L.nueva({}, 'Mía', 84); L.mensaje(s, 'amelie', 'g_despues_dulce'); s.dia = 2; L.mensaje(s, 'amelie', 'g_extrano_dulce'); const l = TEL.mensajes(s, 'amelie');
    revisa(l[0].llave === 'g_despues_dulce' && l[1].llave === 'g_extrano_dulce', 'dentro del hilo, del más viejo al más nuevo'); }
  // partidas viejas: cada mensaje cae en su hilo, ninguno se pierde
  const v3 = L.nueva({}, 'Mía', 85); L.mensaje(v3, 'sistema', 'm_unas_manos'); L.mensaje(v3, 'amelie', 'g_extrano_dulce'); delete v3.grupo;
  const viejas = { v1: fs.readFileSync(path.join(RAIZ, 'pruebas/partida_v1.json'), 'utf8'), v2: fs.readFileSync(path.join(RAIZ, 'pruebas/partida_v2.json'), 'utf8'), v3: JSON.stringify(v3) };
  const mal = Object.entries(viejas).filter(([, t]) => { const x = BB.G.abrir(t); if (!x) return true; const hs = TEL.hilos(x); return hs.reduce((n, h) => n + TEL.mensajes(x, h.de).length, 0) !== x.mensajes.length || hs.reduce((n, h) => n + h.sinLeer, 0) !== TEL.sinLeer(x); }).map(([k]) => k);
  revisa(!mal.length, 'en las partidas viejas cada mensaje cae en su hilo y los no leídos cuadran', mal);
  revisa(['tel_hilos', 'tel_sin_mensajes', 'de_grupo'].every(k => T.es[k] && T.en[k]), 'los textos nuevos están en los dos idiomas');
}
