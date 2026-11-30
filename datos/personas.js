/* Las amigas (y más adelante mamá, la mentora y la pareja). Todas tienen la cara y el cuerpo base (BB.CARA_BASE);
   aquí solo va lo que las hace distintas: ojos, pestañas, pecas, lunar, pelo, sus looks y su forma de ser.
   looks: { capa: [prenda del catálogo, color] }. conoce: 'inicio' (ya se conocen) o el lugar donde se conocen.
   cumple: el día de su cumpleaños dentro del año del juego (1 a 60). */
(function (root) {
  'use strict';
  const BB = root.BB;
  BB.TONOS = {
    dulce: { nombre: 'Dulce', en: 'Sweet' },
    chistosa: { nombre: 'Chistosa', en: 'Funny' },
    tranquila: { nombre: 'Tranquila', en: 'Calm' },
  };
  BB.PERSONAS = {
    amelie: {
      tipo: 'amiga', nombre: 'Amélie', tonos: ['dulce'], conoce: 'inicio', cumple: 9,
      es: 'La dulce: romántica, ama los cafés bonitos y las flores, y escribe con muchos corazones.',
      en: 'The sweet one: romantic, loves pretty cafés and flowers, and texts with lots of hearts.',
      ap: { iris: 'avellana', pestanas: 'largas', pelo: 'ondasSueltas', colorPelo: 'castano' },
      looks: [
        { vestido: ['vestidoFloral', '#f6c3d2'], pies: ['flatsListones', '#e9b9bf'], orejas: ['aretesFlor', '#e9bd62'] },
        { base: ['blusaHolan', '#fffaf5'], abajo: ['faldaHolanes', '#f6c3d2'], encima: ['cardiganCorazon', '#f7ecd9'], pies: ['maryjanes', '#f7ecd9'] },
      ],
    },
    giulia: {
      tipo: 'amiga', nombre: 'Giulia', tonos: ['chistosa'], conoce: 'inicio', cumple: 23,
      es: 'La divertida: dramática y chistosa, siempre trae planes y chismes inocentes.',
      en: 'The fun one: dramatic and funny, always full of plans and harmless gossip.',
      ap: { iris: 'oscuro', pestanas: 'picos', lunar: 'mejilla', pelo: 'fleco', colorPelo: 'negro' },
      looks: [
        { base: ['topHombros', '#d2485a'], abajo: ['jeans', '#8fadd0'], pies: ['tenis', '#fffaf5'], orejas: ['arracadas', '#e9bd62'] },
        { vestido: ['vestidoNegro', '#4a4257'], encima: ['chamarraCuero', '#4a4257'], pies: ['botines', '#4a4257'] },
      ],
    },
    freja: {
      tipo: 'amiga', nombre: 'Freja', tonos: ['tranquila'], conoce: 'parque', cumple: 38,
      es: 'La tranquila: artista, hace yoga, habla poquito pero bonito y da buenos consejos.',
      en: 'The calm one: an artist who does yoga, says little but says it beautifully, and gives good advice.',
      ap: { iris: 'azul', pestanas: 'medianas', pecas: 'nariz', pelo: 'chongo', colorPelo: 'rubio' },
      looks: [
        { base: ['blusaLino', '#fffaf5'], abajo: ['pantalonAncho', '#d9c0a3'], pies: ['sandalias', '#8f5f48'], cuello: ['collarLuna', '#dfe3ea'] },
        { base: ['tankDeportivo', '#b9b6c4'], abajo: ['leggings', '#4a4257'], pies: ['tenis', '#f7ecd9'] },
      ],
    },
    kasia: {
      tipo: 'amiga', nombre: 'Kasia', tonos: ['chistosa'], conoce: 'probador', cumple: 52,
      es: 'La fashionista: directa y sincera, ama probarse ropa y opinar de looks.',
      en: 'The fashionista: direct and honest, loves trying on clothes and giving her take on outfits.',
      ap: { iris: 'verde', pestanas: 'largas', pelo: 'bob', colorPelo: 'cobrizo' },
      looks: [
        { base: ['blusaSatin', '#4a4257'], abajo: ['miniEvase', '#d9c0a3'], encima: ['abrigo', '#bba595'], pies: ['botasAltas', '#8f5f48'], bolsa: ['bolsaHombro', '#4a4257'] },
        { vestido: ['vestidoSatin', '#b4cba9'], pies: ['mules', '#fffaf5'], orejas: ['aretesColgantes', '#fffaf5'] },
      ],
    },
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
