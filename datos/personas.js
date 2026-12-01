/* Las amigas, las que pueden ser su pareja (tipo 'pareja': primero son amigas) y más adelante mamá y la mentora. Todas tienen la cara y el cuerpo base (BB.CARA_BASE);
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
    /* ---------- las que pueden ser su pareja: primero son amigas ---------- */
    liesel: {
      tipo: 'pareja', nombre: 'Liesel', tonos: ['dulce'], conoce: 'cafe', cumple: 16,
      es: 'Romántica y tierna: trabaja en la florería junto al café y siempre trae una flor para regalar.',
      en: 'Romantic and gentle: she works at the flower shop next to the café and always has a flower to give.',
      ap: { iris: 'miel', pestanas: 'largas', pecas: 'ligeras', pelo: 'trenza', colorPelo: 'miel' },
      looks: [
        { vestido: ['vestidoFloralLargo', '#bdd5ee'], pies: ['sandaliasTiras', '#fffaf5'], cuello: ['collarRamitas', '#e9bd62'] },
        { base: ['blusaFlores', '#fffaf5'], abajo: ['plisadaLarga', '#b4cba9'], encima: ['cardiganCalado', '#f7ecd9'], pies: ['flats', '#f6c3d2'] },
      ],
    },
    saskia: {
      tipo: 'pareja', nombre: 'Saskia', tonos: ['chistosa'], conoce: 'parque', cumple: 31,
      es: 'Aventurera: toma fotos de todo, se ríe fácil y siempre quiere ir a otro lado.',
      en: 'Adventurous: she photographs everything, laughs easily and always wants to go somewhere new.',
      ap: { iris: 'gris', pestanas: 'medianas', lunar: 'labio', pelo: 'coleta', colorPelo: 'chocolate', luces: 'balayage' },
      looks: [
        { base: ['henley', '#f7ecd9'], abajo: ['jeansAnchos', '#8fadd0'], encima: ['chamarra', '#8f5f48'], pies: ['tenisGruesos', '#fffaf5'], bolsa: ['bolsaBandolera', '#4a4257'] },
        { base: ['playeraRayas', '#fffaf5'], abajo: ['shortMezclilla', '#8fadd0'], pies: ['botines', '#8f5f48'], orejas: ['arracadasChicas', '#e9bd62'] },
      ],
    },
    alina: {
      tipo: 'pareja', nombre: 'Alina', tonos: ['tranquila'], conoce: 'salon', cumple: 45,
      es: 'Elegante y tranquila: toca el piano, habla bajito y se fija en cada detalle.',
      en: 'Elegant and calm: she plays the piano, speaks softly and notices every detail.',
      ap: { iris: 'azulgris', pestanas: 'largas', lunar: 'ojo', pelo: 'chongoPulido', colorPelo: 'ceniza' },
      looks: [
        { vestido: ['vestidoSatinLargo', '#4a4257'], pies: ['tacones', '#4a4257'], cuello: ['perlas', '#fffaf5'], orejas: ['aretesCandelabro', '#dfe3ea'] },
        { base: ['blusaSatin', '#f7ecd9'], abajo: ['palazzo', '#4a4257'], pies: ['mocasines', '#4a4257'], cuello: ['collarDijePerla', '#e9bd62'] },
      ],
    },
    /* ---------- su familia y su guía: ya la conocen desde siempre ---------- */
    mama: {
      tipo: 'mama', nombre: 'Mamá', nombreEn: 'Mom', tonos: ['dulce'], conoce: 'inicio', cumple: 5,
      es: 'Su mamá: cariñosa y un poco preocupona, le escribe seguido y a veces pasa a verla con algo rico.',
      en: 'Her mom: loving and a little bit of a worrier, she texts often and sometimes drops by with something yummy.',
      ap: { iris: 'avellana', pestanas: 'medianas', pelo: 'chongoBajo', colorPelo: 'chocolate', luces: 'cenizas' },
      looks: [
        { base: ['blusaLino', '#f7ecd9'], abajo: ['midiLisa', '#8f5f48'], encima: ['cardiganLargo', '#f7c4a8'], pies: ['mocasines', '#8f5f48'], cuello: ['perlas', '#fffaf5'] },
        { vestido: ['vestidoCuelloAlto', '#bba595'], encima: ['chaquetaSuave', '#f7ecd9'], pies: ['flats', '#f7ecd9'], orejas: ['aretes', '#fffaf5'] },
      ],
    },
    mentora: {
      tipo: 'mentora', nombre: 'Ilona', tonos: ['tranquila'], conoce: 'inicio', cumple: 27,
      es: 'Su mentora: mayor y elegante, da consejos con calma y a veces la invita a algo especial.',
      en: 'Her mentor: older and elegant, she gives calm advice and sometimes invites her to something special.',
      ap: { iris: 'gris', pestanas: 'largas', lunar: 'barbilla', pelo: 'chongoLadoLiso', colorPelo: 'negro', luces: 'cenizas' },
      looks: [
        { vestido: ['vestidoTortuga', '#4a4257'], encima: ['blazerTweed', '#f7ecd9'], pies: ['tacones', '#4a4257'], orejas: ['aretesColgantes', '#fffaf5'], bolsa: ['clutch', '#9a3350'] },
        { base: ['blusaSatin', '#9a3350'], abajo: ['palazzo', '#4a4257'], encima: ['abrigo', '#bba595'], pies: ['mocasines', '#4a4257'], cuello: ['collarLargo', '#e9bd62'] },
      ],
    },
    /* ---------- las novias de ellas (Fase 2 parte 5): no se invitan ni se enamoran; aparecen a veces con su pareja ---------- */
    margit: {
      tipo: 'novia_de', de: 'mama', nombre: 'Margit', tonos: ['chistosa'], conoce: 'nunca', cumple: 12,
      es: 'La novia de mamá: jardinera, chistosa y ríe fuerte.', en: 'Mom’s girlfriend: a gardener, funny, with a big laugh.',
      ap: { iris: 'verde', pestanas: 'cortas', pecas: 'ligeras', pelo: 'rizos', colorPelo: 'rubioCenizo' },
      looks: [ { base: ['henley', '#9bb38a'], abajo: ['midiLisa', '#8f5f48'], encima: ['cardiganLargo', '#f7ecd9'], pies: ['mocasines', '#8f5f48'] } ],
    },
    solveig: {
      tipo: 'novia_de', de: 'mentora', nombre: 'Solveig', tonos: ['dulce'], conoce: 'nunca', cumple: 19,
      es: 'La pareja de Ilona: fotógrafa, dulce y tranquila.', en: 'Ilona’s partner: a photographer, sweet and calm.',
      ap: { iris: 'azulgris', pestanas: 'largas', pelo: 'melena', colorPelo: 'platino' },
      looks: [ { vestido: ['vestidoSatinLargo', '#bba595'], encima: ['blazerTweed', '#4a4257'], pies: ['tacones', '#4a4257'], cuello: ['perlas', '#fffaf5'] } ],
    },
    elke: {
      tipo: 'novia_de', de: 'giulia', nombre: 'Elke', tonos: ['tranquila'], conoce: 'nunca', cumple: 34,
      es: 'La novia de Giulia: tranquila, estudia música.', en: 'Giulia’s girlfriend: calm, she studies music.',
      ap: { iris: 'gris', pestanas: 'medianas', lunar: 'mejilla', pelo: 'coletaBaja', colorPelo: 'rubio' },
      looks: [ { base: ['blusaLino', '#d7e3f0'], abajo: ['jeansAnchos', '#5b6f8f'], pies: ['tenisGruesos', '#fffaf5'], bolsa: ['bolsaBandolera', '#8f5f48'] } ],
    },
    maren: {
      tipo: 'novia_de', de: 'kasia', nombre: 'Maren', tonos: ['dulce'], conoce: 'nunca', cumple: 57,
      es: 'La novia de Kasia: dulce, hornea pan.', en: 'Kasia’s girlfriend: sweet, she bakes bread.',
      ap: { iris: 'miel', pestanas: 'largas', pecas: 'nariz', pelo: 'bobOndas', colorPelo: 'miel' },
      looks: [ { vestido: ['vestidoFloral', '#f6c3d2'], pies: ['flatsListones', '#f7ecd9'], orejas: ['aretesFlor', '#fffaf5'] } ],
    },
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
