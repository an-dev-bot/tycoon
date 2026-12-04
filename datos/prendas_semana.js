/* Ropa nueva de cada semana: el perchero de novedades del probador saca una colección por semana de juego.
   Cada colección trae 6 piezas nuevas (todas con semana: 1); BB.COLECCIONES va en el orden en que salen. */
(function (root) {
  'use strict';
  const BB = root.BB;
  const CREMA = '#f7ecd9', BLANCO = '#fffaf5', ROSA = '#f6c3d2', ROSAF = '#f58fb0', LILA = '#cbb7ee', AZUL = '#bdd5ee', NEGRO = '#4a4257', VINO = '#9a3350', GRIS = '#b9b6c4', BEIGE = '#d9c0a3', CAFE = '#8f5f48', SALVIA = '#b4cba9', ROJO = '#d2485a', MARINO = '#4d5a86', DURAZNO = '#f7c4a8', JEAN = '#8fadd0', JEANO = '#54699a', JEANC = '#c6d8ea', DORADO = '#e9bd62', PLATA = '#dfe3ea', OLIVO = '#a9b07a', AVENA = '#e6d8bf', CAMEL = '#c79a6b', CHOCO = '#6e4636', GRISL = '#c4bccf', AMARILLO = '#f3d98a', PAJA = '#e3c88f', HIELO = '#cbe4f2';
  const S = { semana: 1 };
  const P = (capa, cat, nombre, en, colores, dibujo, q, x) => ({ capa, cat, nombre, en, colores, dibujo, q, ...S, ...(x || {}) });
  Object.assign(BB.CATALOGO, {
    /* 1. Fresas y crema */
    blusaFresa: P('base', 'base', 'Blusa de puntitos fresa', 'Strawberry dot blouse', [ROSA, CREMA, BLANCO, ROJO], 'arriba', { escote: 'cuadrado', manga: 'corta', eManga: 3, largo: 'cintura', e: 1, tela: 'puntos', c2: '#d2485a' }),
    faldaCorazones: P('abajo', 'abajo', 'Mini evasé de corazones', 'Heart A-line mini skirt', [CREMA, ROSA, BLANCO, ROSAF], 'falda', { forma: 'campana', alto: 11, tela: 'corazones', c2: '#d2485a' }),
    calcetasFresa: P('calcetas', 'piernas', 'Calcetas de holán con puntitos', 'Dotted frilly socks', [BLANCO, ROSA, CREMA], 'calceta', { altura: 'tobillo', e: .6, holan: 1, tela: 'puntos', c2: '#d2485a' }),
    maryjanesMono: P('pies', 'calzado', 'Mary Janes con moñito', 'Bow Mary Janes', [ROJO, ROSA, CREMA, NEGRO], 'zapato', { corte: 4, escotado: 1, correa: 1, e: .6, mono: '#fffaf5' }),
    canastaFresas: P('bolsa', 'bolsa', 'Canastita tejida con moño', 'Woven bow basket bag', [PAJA, CREMA, ROSA], 'bolso', { forma: 'cubeta', asa: 'corta', tela: 'crochet', adorno: ['mono'], cMono: '#d2485a' }),
    gargantillaCorazon: P('cuello', 'joyeria', 'Gargantilla de corazón', 'Heart choker', [ROJO, ROSAF, DORADO], 'joya', { donde: 'cuello', tipo: 'gargantilla', dije: 'corazon' }),
    /* 2. Marinerita */
    blusaMarinera: P('base', 'base', 'Blusa marinera con moño', 'Sailor bow blouse', [BLANCO, CREMA, AZUL], 'arriba', { escote: 'v', cuello: 'camisa', manga: 'corta', eManga: 2, largo: 'cintura', e: 1, tela: 'rayas', c2: '#4d5a86', lazo: '#d2485a' }),
    faldaMarinera: P('abajo', 'abajo', 'Falda plisada con ribete', 'Trimmed pleated skirt', [MARINO, AZUL, ROJO, NEGRO], 'falda', { forma: 'plisada', alto: 11, orilla: '#fffaf5' }),
    calcetasMarinera: P('calcetas', 'piernas', 'Calcetas largas de rayas', 'Striped knee-high socks', [BLANCO, CREMA, AZUL], 'calceta', { altura: 'alta', e: .7, tela: 'rayas', c2: '#4d5a86', paso: 4 }),
    mocasinesSuela: P('pies', 'calzado', 'Mocasines de suela blanca', 'White-sole loafers', [MARINO, NEGRO, VINO, CAFE], 'zapato', { corte: 6, e: .8, plataforma: 2, bocado: 1, suela: '#fffaf5' }),
    bolsaLona: P('bolsa', 'bolsa', 'Bolsa marinera de lona', 'Sailor canvas bag', [CREMA, MARINO, BLANCO, ROJO], 'bolso', { forma: 'cuadrada', lleva: 'hombro', tela: 'lona', adorno: ['hebilla'] }),
    gargantillaPerla: P('cuello', 'joyeria', 'Gargantilla de listón con perla', 'Ribbon choker with pearl', [MARINO, NEGRO, ROJO], 'joya', { donde: 'cuello', tipo: 'gargantilla', dije: 'perla' }),
    /* 3. Jardín en flor */
    vestidoJardin: P('vestido', 'vestido', 'Vestido de flores con holanes', 'Floral tiered ruffle dress', [CREMA, SALVIA, ROSA, AZUL], 'vestido', { arriba: { escote: 'cuadrado', manga: 'corta', e: .9, eManga: 3, tela: 'floral', c2: '#cbb7ee' }, falda: { forma: 'holanes', alto: 13, tela: 'floral', c2: '#cbb7ee', niveles: 2 } }),
    cardiganJardin: P('encima', 'encima', 'Cárdigan corto calado con flores', 'Cropped pointelle flower cardigan', [BLANCO, SALVIA, LILA, ROSA], 'arriba', { escote: 'v', manga: 'corta', eManga: 2, largo: 'crop', e: 1, tela: 'pointelle', adorno: 'flores' }),
    calcetasFlores: P('calcetas', 'piernas', 'Calcetas de flores con holán', 'Floral frilly socks', [BLANCO, CREMA, SALVIA], 'calceta', { altura: 'tobillo', e: .6, holan: 1, tela: 'floral' }),
    sandaliasMono: P('pies', 'calzado', 'Sandalias de plataforma con moño', 'Bow platform slides', [ROSA, CREMA, SALVIA, BLANCO], 'sandalia', { tipo: 'ancha', plataforma: 2, mono: '#f58fb0', suela: '#e9d9c4' }),
    cubetaFlores: P('bolsa', 'bolsa', 'Cubeta tejida con flores', 'Woven flower bucket bag', [CREMA, SALVIA, PAJA], 'bolso', { forma: 'cubeta', asa: 'corta', tela: 'crochet', adorno: ['flores'] }),
    collarPerlita: P('cuello', 'joyeria', 'Collar de perlita', 'Tiny pearl necklace', [DORADO, PLATA, '#e8b4a6'], 'joya', { donde: 'cuello', dije: 'punto' }),
    /* 4. Día de picnic */
    blusaVichy: P('base', 'base', 'Blusa de vichy con moño', 'Gingham bow blouse', [ROJO, AZUL, SALVIA, ROSA], 'arriba', { escote: 'cuadrado', manga: 'corta', eManga: 2.4, largo: 'cintura', e: 1, tela: 'vichy', lazo: true }),
    shortRayitas: P('abajo', 'abajo', 'Short de rayitas', 'Pinstripe shorts', [SALVIA, AZUL, BEIGE, ROSA], 'corto', { alto: 8, e: 1.2, tela: 'rayasV', c2: '#fffaf5' }),
    calcetinesVichy: P('calcetas', 'piernas', 'Calcetines de vichy', 'Gingham ankle socks', [ROJO, AZUL, SALVIA, ROSA], 'calceta', { altura: 'tobillo', e: .6, tela: 'vichy' }),
    sandaliasTejidas: P('pies', 'calzado', 'Sandalias tejidas', 'Woven strappy sandals', [PAJA, CAMEL, CREMA], 'sandalia', { tipo: 'tiras', suela: '#c99a62', tela: 'crochet' }),
    canastaPicnic: P('bolsa', 'bolsa', 'Canasta de picnic con pañuelo', 'Picnic basket bag with scarf', [PAJA, CREMA, CAMEL], 'bolso', { forma: 'tote', w: 13, h: 10, asa: 'corta', tela: 'crochet', adorno: ['panuelo'], c2: '#d2485a' }),
    lentesRedondosSol: P('lentes', 'accesorio', 'Lentes redondos de sol', 'Round sunglasses', [CAFE, NEGRO, DORADO], 'lentes', { sol: 1 }),
    /* 5. Día de lluvia */
    impermeable: P('encima', 'encima', 'Impermeable con capucha', 'Hooded raincoat', [AMARILLO, SALVIA, ROSA, AZUL], 'arriba', { manga: 'larga', largo: 'largo', e: 2.2, eManga: 3.2, caja: 1, puno: 2, cuello: 'capucha', adorno: 'cierreLargo', bolsillos: 1, tela: 'cuero' }),
    blusaLunares: P('base', 'base', 'Blusa de lunares con cuello', 'Polka-dot collared blouse', [MARINO, NEGRO, ROSA, SALVIA], 'arriba', { escote: 'redondo', cuello: 'camisa', manga: 'larga', eManga: 2, puno: 2, largo: 'cadera', e: 1.2, tela: 'puntos', c2: '#fffaf5' }),
    jeansCampana: P('abajo', 'abajo', 'Jeans acampanados', 'Flared jeans', [JEAN, JEANO, JEANC, NEGRO], 'pantalon', { corte: 'campana', jeans: 1, tela: 'mezclilla' }),
    calcetasAguadasRayas: P('calcetas', 'piernas', 'Calcetas aguadas de rayas', 'Striped slouch socks', [BLANCO, AMARILLO, GRIS, ROSA], 'calceta', { altura: 'media', e: 1, aguada: 1, tela: 'rayas', c2: 'contraste' }),
    botasLluviaAltas: P('pies', 'calzado', 'Botas de lluvia altas', 'Tall rain boots', [AMARILLO, NEGRO, SALVIA, ROSA], 'zapato', { cana: 'alta', eCana: 1.6, e: 1, plataforma: 2, puntera: 1 }, { alto: true }),
    bolsitaAcolchada: P('bolsa', 'bolsa', 'Bolsita cruzada acolchada', 'Puffy zip crossbody pouch', [AMARILLO, GRISL, NEGRO, ROSA], 'bolso', { forma: 'pouch', lleva: 'cruzada', tela: 'burbuja', adorno: ['cierre'] }),
    /* 6. Otoño acogedor */
    sueterWaffle: P('encima', 'encima', 'Suéter de waffle con corazón', 'Waffle heart sweater', [CAMEL, CREMA, OLIVO, VINO], 'arriba', { escote: 'redondo', manga: 'larga', largo: 'cadera', e: 1.8, eManga: 3, caja: .8, resorte: 2, puno: 2, tela: 'waffle', adorno: 'corazon', c3: 'contraste' }),
    midiPana: P('abajo', 'abajo', 'Falda midi de pana', 'Corduroy midi skirt', [CAFE, CAMEL, OLIVO, VINO], 'falda', { forma: 'midi', largo: 'midi', tela: 'pana' }),
    mediasColor: P('medias', 'piernas', 'Medias de color', 'Colored tights', [VINO, CAMEL, OLIVO, CHOCO], 'medias', { opaca: .88 }, { piel: true }),
    botasAgujetas: P('pies', 'calzado', 'Botas altas con agujetas', 'Lace-up tall boots', [CAFE, NEGRO, CHOCO, CAMEL], 'zapato', { cana: 'alta', eCana: 1.4, e: .9, tacon: 1, agujetas: '#e9d9c4' }, { alto: true }),
    bolsaSillaGamuza: P('bolsa', 'bolsa', 'Bolsa cruzada de gamuza', 'Suede crossbody saddle bag', [CAMEL, CAFE, OLIVO, VINO], 'bolso', { forma: 'silla', lleva: 'cruzada', tela: 'gamuza', adorno: ['broche'] }),
    gargantillaTrebol: P('cuello', 'joyeria', 'Gargantilla de trébol', 'Clover choker', [CAFE, OLIVO, DORADO], 'joya', { donde: 'cuello', tipo: 'gargantilla', dije: 'trebol' }),
    /* 7. Noche estrellada */
    vestidoEstrellas: P('vestido', 'vestido', 'Vestido de estrellitas', 'Starry dot dress', [MARINO, NEGRO, LILA, VINO], 'vestido', { arriba: { escote: 'v', manga: 'larga', e: .8, eManga: 1.8, puno: 1, tela: 'puntos', c2: '#f7d26a' }, falda: { forma: 'campana', alto: 13, tela: 'puntos', c2: '#f7d26a' } }),
    pijamaEstrellas: P('vestido', 'pijama', 'Pijama de estrellitas', 'Little stars pajamas', [MARINO, LILA, AZUL, GRISL], 'conjunto', { arriba: { escote: 'redondo', manga: 'larga', largo: 'cadera', e: 1.6, eManga: 2.6, caja: .8, resorte: 2, puno: 2, tela: 'puntos', c2: '#f7d26a' }, abajo: { corte: 'jogger', tela: 'puntos', c2: '#f7d26a', resorteCintura: 1, puno: 1 } }),
    calcetasEstrellas: P('calcetas', 'piernas', 'Calcetas de estrellitas', 'Starry socks', [MARINO, NEGRO, LILA], 'calceta', { altura: 'media', e: .7, tela: 'puntos', c2: '#f7d26a' }),
    pantuflasTerciopelo: P('pies', 'calzado', 'Pantuflas de terciopelo', 'Velvet slippers', [MARINO, VINO, LILA, NEGRO], 'zapato', { corte: 5, e: 1.6, plataforma: 2, tela: 'terciopelo', suela: '#e9d9c4' }),
    bolsaLunaCadena: P('bolsa', 'bolsa', 'Bolsita de media luna con cadena', 'Crescent chain crossbody', [LILA, MARINO, PLATA], 'bolso', { forma: 'luna', lleva: 'cruzada', asa: 'cadena' }),
    gargantillaLuna: P('cuello', 'joyeria', 'Gargantilla de luna', 'Moon choker', [NEGRO, MARINO, PLATA], 'joya', { donde: 'cuello', tipo: 'gargantilla', dije: 'luna' }),
    /* 8. Invierno nevado */
    abrigoNieve: P('encima', 'encima', 'Abrigo acolchado con cuello peludo', 'Fur-collar puffer coat', [BLANCO, ROSA, SALVIA, GRISL], 'arriba', { escote: 'v', manga: 'larga', largo: 'tunica', e: 2.4, eManga: 3.4, caja: 1, vuelo: 1.4, puno: 2, tela: 'acolchado', cuello: 'peludo', solapa: '#fff6ea' }),
    topGrecas: P('base', 'base', 'Top de cuello alto con grecas', 'Fair Isle turtleneck top', [CREMA, BLANCO, AZUL, GRIS], 'arriba', { cuello: 'alto', manga: 'larga', eManga: 1.6, puno: 1, largo: 'cintura', e: .8, tela: 'grecas', c2: '#d2485a' }),
    pantsTrenzas: P('abajo', 'abajo', 'Pants tejidos de trenzas', 'Cable-knit joggers', [CREMA, AVENA, GRIS, ROSA], 'pantalon', { corte: 'jogger', resorteCintura: 1, puno: 1, tela: 'trenzas' }),
    botinesNieve: P('pies', 'calzado', 'Botines acolchados de nieve', 'Puffy snow booties', [BLANCO, ROSA, GRISL], 'zapato', { cana: 'tobillo', eCana: 2, e: 1.2, plataforma: 3, suela: '#fffaf5', peludo: 1, c2: '#fffaf2', tela: 'acolchado' }),
    bolsaNube: P('bolsa', 'bolsa', 'Bolsa peludita de nube con cadena', 'Fluffy cloud chain bag', [BLANCO, ROSA, HIELO], 'bolso', { forma: 'burbuja', lleva: 'hombro', corta: 1, asa: 'cadena', tela: 'peludo' }),
    collarAro: P('cuello', 'joyeria', 'Collar con aro chiquito', 'Tiny ring pendant necklace', [PLATA, HIELO, DORADO], 'joya', { donde: 'cuello', dije: 'aro' }),
  });
  BB.COLECCIONES = [
    { id: 'fresas', nombre: 'Fresas y crema 🍓', en: 'Strawberries & Cream 🍓', piezas: ['blusaFresa', 'faldaCorazones', 'calcetasFresa', 'maryjanesMono', 'canastaFresas', 'gargantillaCorazon'] },
    { id: 'marinera', nombre: 'Marinerita ⚓', en: 'Little Sailor ⚓', piezas: ['blusaMarinera', 'faldaMarinera', 'calcetasMarinera', 'mocasinesSuela', 'bolsaLona', 'gargantillaPerla'] },
    { id: 'jardin', nombre: 'Jardín en flor 🌷', en: 'Garden in Bloom 🌷', piezas: ['vestidoJardin', 'cardiganJardin', 'calcetasFlores', 'sandaliasMono', 'cubetaFlores', 'collarPerlita'] },
    { id: 'picnic', nombre: 'Día de picnic 🧺', en: 'Picnic Day 🧺', piezas: ['blusaVichy', 'shortRayitas', 'calcetinesVichy', 'sandaliasTejidas', 'canastaPicnic', 'lentesRedondosSol'] },
    { id: 'lluvia', nombre: 'Día de lluvia ☔', en: 'Rainy Day ☔', piezas: ['impermeable', 'blusaLunares', 'jeansCampana', 'calcetasAguadasRayas', 'botasLluviaAltas', 'bolsitaAcolchada'] },
    { id: 'otono', nombre: 'Otoño acogedor 🍂', en: 'Cozy Autumn 🍂', piezas: ['sueterWaffle', 'midiPana', 'mediasColor', 'botasAgujetas', 'bolsaSillaGamuza', 'gargantillaTrebol'] },
    { id: 'estrellas', nombre: 'Noche estrellada 🌙', en: 'Starry Night 🌙', piezas: ['vestidoEstrellas', 'pijamaEstrellas', 'calcetasEstrellas', 'pantuflasTerciopelo', 'bolsaLunaCadena', 'gargantillaLuna'] },
    { id: 'nieve', nombre: 'Invierno nevado ❄️', en: 'Snowy Winter ❄️', piezas: ['abrigoNieve', 'topGrecas', 'pantsTrenzas', 'botinesNieve', 'bolsaNube', 'collarAro'] },
  ];
})(typeof globalThis !== 'undefined' ? globalThis : this);
