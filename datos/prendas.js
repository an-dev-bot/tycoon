/* Catálogo de ropa y accesorios. Agregar una pieza = agregar su dato aquí (las nuevas salen de CATALOGO_FOTOS.md).
   capa: base, encima, abajo, vestido, medias, calcetas, calentadores, pies, pelo, orejas, cuello, munecas, manos, tobillos, piesAcc, bolsa, lentes, gorro
   cat: grupo del catálogo · q: detalles que entiende el dibujo · alto: calzado que va sobre calentadores */
(function (root) {
  'use strict';
  const BB = root.BB;
  const CREMA = '#f7ecd9', BLANCO = '#fffaf5', ROSA = '#f6c3d2', ROSAF = '#f58fb0', LILA = '#cbb7ee', AZUL = '#bdd5ee', NEGRO = '#4a4257', VINO = '#9a3350', GRIS = '#b9b6c4', GRISO = '#7d7a8c', BEIGE = '#d9c0a3', CAFE = '#8f5f48', SALVIA = '#b4cba9', ROJO = '#d2485a', MARINO = '#4d5a86', TAUPE = '#bba595', DURAZNO = '#f7c4a8', JEAN = '#8fadd0', JEANO = '#54699a', JEANC = '#c6d8ea', DORADO = '#e9bd62', PLATA = '#dfe3ea', OLIVO = '#a9b07a', AVENA = '#e6d8bf', CAMEL = '#c79a6b', CHOCO = '#6e4636', GRISL = '#c4bccf', ROSAP = '#e9b9bf';
  const P = (capa, cat, nombre, en, colores, dibujo, q, x) => ({ capa, cat, nombre, en, colores, dibujo, q, ...(x || {}) });
  BB.CATALOGO = {
    /* bases (8) */
    playera: P('base', 'base', 'Playera básica', 'Basic tee', [BLANCO, NEGRO, ROSA, GRIS, AZUL], 'arriba', { escote: 'redondo', manga: 'corta', largo: 'cadera', e: 1 }),
    topCanale: P('base', 'base', 'Top canalé de tirantes', 'Ribbed tank', [BLANCO, NEGRO, BEIGE, ROSA, SALVIA], 'arriba', { escote: 'tirantes', largo: 'cintura', e: .7, tela: 'canale' }),
    camiEncaje: P('base', 'base', 'Cami con encaje', 'Lace cami', [BLANCO, ROSA, NEGRO, LILA], 'arriba', { escote: 'tirantes', largo: 'cintura', e: .9, tela: 'satin', orilla: '#ffffff' }),
    topCuello: P('base', 'base', 'Top de cuello alto', 'Mock neck top', [NEGRO, BLANCO, TAUPE, VINO], 'arriba', { largo: 'cintura', e: .8, cuello: 'alto' }),
    blusaAcanalada: P('base', 'base', 'Manga larga acanalada', 'Ribbed long sleeve', [BLANCO, NEGRO, ROSA, BEIGE], 'arriba', { escote: 'cuadrado', manga: 'larga', largo: 'cintura', e: .8, eManga: 1.3, tela: 'canale' }),
    playeraRayas: P('base', 'base', 'Playera de rayas', 'Striped tee', [BLANCO, CREMA, AZUL], 'arriba', { escote: 'redondo', manga: 'larga', largo: 'cadera', e: 1, eManga: 1.4, tela: 'rayas', c2: '#54699a' }),
    playeraRetro: P('base', 'base', 'Playera oversized retro', 'Retro oversized tee', [CREMA, BLANCO, GRIS, ROSA], 'arriba', { escote: 'redondo', manga: 'corta', largo: 'largo', e: 1.8, eManga: 3, caja: 1, adorno: 'sol' }),
    blusaSatin: P('base', 'base', 'Blusa de satín con moño', 'Satin bow blouse', [NEGRO, CREMA, ROSA, VINO], 'arriba', { escote: 'redondo', manga: 'larga', largo: 'cadera', e: 1.3, eManga: 2.2, puno: 2, tela: 'satin', cuello: 'mono' }),
    /* encima (12) */
    hoodie: P('encima', 'encima', 'Hoodie oversized', 'Oversized hoodie', [ROSA, LILA, CREMA, GRIS, NEGRO], 'hoodie', {}),
    sueterHombro: P('encima', 'encima', 'Suéter de un hombro', 'Off-shoulder sweater', [CREMA, ROSA, AZUL, NEGRO], 'sueterHombro', {}),
    sueterTrenzas: P('encima', 'encima', 'Suéter de trenzas', 'Cable-knit sweater', [CREMA, ROJO, CAFE, ROSA], 'arriba', { escote: 'v', manga: 'larga', largo: 'cadera', e: 1.6, eManga: 2.8, caja: .8, resorte: 2, puno: 2, tela: 'trenzas' }),
    cardiganCorazon: P('encima', 'encima', 'Cárdigan de corazones', 'Heart cardigan', [CREMA, ROSA, LILA], 'arriba', { escote: 'v', abierto: 1, manga: 'larga', largo: 'cadera', e: 1.6, eManga: 2.8, caja: .6, resorte: 2, puno: 2, tela: 'corazones', c2: '#d2485a', boton: '#fffaf2' }),
    hoodieCerezas: P('encima', 'encima', 'Hoodie de cerezas', 'Cherry hoodie', [BLANCO, ROSA, CREMA], 'arriba', { manga: 'larga', largo: 'largo', e: 2, eManga: 3.2, caja: 1, resorte: 3, puno: 2, cuello: 'capucha', adorno: 'cerezas', c3: '#d2485a' }),
    sudadera: P('encima', 'encima', 'Sudadera con número', 'Varsity sweatshirt', [GRISO, CREMA, MARINO, VINO], 'arriba', { escote: 'redondo', manga: 'larga', largo: 'cadera', e: 2, eManga: 3, caja: 1.1, resorte: 3, puno: 2, adorno: 'numero', c3: '#fff6ea' }),
    sueterPeludo: P('encima', 'encima', 'Suéter peludito', 'Fuzzy off-shoulders knit', [BEIGE, ROSA, BLANCO, LILA], 'arriba', { escote: 'caido', manga: 'larga', largo: 'cadera', e: 1.8, eManga: 3.2, caja: .8, tela: 'peludo' }),
    sueterNordico: P('encima', 'encima', 'Suéter nórdico', 'Nordic sweater', [CREMA, ROJO, MARINO], 'arriba', { escote: 'redondo', manga: 'larga', largo: 'cadera', e: 1.7, eManga: 2.8, caja: .9, resorte: 2, puno: 2, tela: 'grecas', c2: '#b98a68', cuello: 'alto' }),
    sueterMono: P('encima', 'encima', 'Suéter con moño', 'Bow sweater', [GRIS, BLANCO, ROSA, NEGRO], 'arriba', { escote: 'amplio', manga: 'larga', largo: 'cintura', e: 1.4, eManga: 2.6, resorte: 2, puno: 2, adorno: 'monoNegro', c3: '#4a3148' }),
    halfzip: P('encima', 'encima', 'Half-zip de borrega', 'Sherpa half-zip', [BLANCO, BEIGE, ROSA, SALVIA], 'arriba', { manga: 'larga', largo: 'cadera', e: 2, eManga: 3, caja: 1, tela: 'borrega', cuello: 'doblado', adorno: 'cierre', resorte: 2 }),
    chamarra: P('encima', 'encima', 'Chamarra de borrega', 'Shearling jacket', [CAFE, NEGRO, ROSA], 'arriba', { escote: 'v', abierto: 1, manga: 'larga', largo: 'cadera', e: 2.2, eManga: 3.4, caja: .9, resorte: 2, puno: 2, cuello: 'peludo', solapa: '#fff6ea', bolsillos: 1 }),
    abrigo: P('encima', 'encima', 'Abrigo largo', 'Long coat', [TAUPE, NEGRO, CREMA, VINO], 'arriba', { escote: 'v', abierto: 1, manga: 'larga', largo: 'abrigo', e: 2.4, eManga: 3.2, caja: .6, vuelo: 1.4, puno: 1, cuello: 'camisa', bolsillos: 1, boton: '#e9bd62' }),
    /* T1C tanda 2: capa de encima (39 nuevas, de CATALOGO_FOTOS.md) */
    sueterOversized: P('encima', 'encima', 'Suéter oversized de cuello redondo', 'Oversized crewneck sweater', [CREMA, BLANCO, GRIS, AVENA, BEIGE, VINO], 'arriba', { escote: 'redondo', manga: 'larga', largo: 'cadera', e: 2.2, eManga: 3.4, caja: 1, resorte: 2, puno: 2 }),
    sueterV: P('encima', 'encima', 'Suéter oversized de cuello V', 'Oversized V-neck sweater', [CREMA, ROSA, BEIGE, BLANCO, ROSAP, TAUPE], 'arriba', { escote: 'v', manga: 'larga', largo: 'cadera', e: 2, eManga: 3.2, caja: .9, resorte: 2, puno: 2 }),
    sueterTortuga: P('encima', 'encima', 'Suéter de cuello de tortuga', 'Turtleneck sweater', [CREMA, CAFE, AVENA, TAUPE, GRISL], 'arriba', { manga: 'larga', largo: 'cadera', e: 1.8, eManga: 3, caja: .8, resorte: 2, puno: 2, cuello: 'doblado', tela: 'canale' }),
    sudaderaCaida: P('encima', 'encima', 'Sudadera de hombros descubiertos', 'Off-shoulder sweatshirt', [BLANCO, CREMA, GRIS, GRISO, NEGRO], 'arriba', { escote: 'caido', manga: 'larga', largo: 'cadera', e: 2, eManga: 3.2, caja: .8, resorte: 3, puno: 2 }),
    hoodieBorrega: P('encima', 'encima', 'Hoodie de borrega con pompones', 'Sherpa pom-pom hoodie', [CREMA, BLANCO, CAFE, ROSA], 'arriba', { manga: 'larga', largo: 'cintura', e: 2.2, eManga: 3.4, caja: 1, resorte: 2, puno: 2, tela: 'borrega', cuello: 'capucha', pompones: 1 }),
    cardigan: P('encima', 'encima', 'Cárdigan liso', 'Plain cardigan', [NEGRO, CREMA, MARINO, CHOCO, GRIS], 'arriba', { escote: 'v', abierto: 1, manga: 'larga', largo: 'cadera', e: 1.4, eManga: 2.4, resorte: 2, puno: 2, boton: '#fffaf2' }),
    cardiganCalado: P('encima', 'encima', 'Cárdigan calado con lazo', 'Open-knit tie cardigan', [CREMA, BLANCO, ROSA, SALVIA], 'arriba', { escote: 'v', abierto: 1, manga: 'larga', largo: 'cintura', e: 1.4, eManga: 2.6, resorte: 2, puno: 2, tela: 'pointelle', lazo: true }),
    sueterDoblado: P('encima', 'encima', 'Suéter de cuello doblado y hombros caídos', 'Fold-over off-shoulder sweater', [CREMA, BEIGE, BLANCO, ROSA], 'arriba', { escote: 'caido', manga: 'larga', largo: 'cadera', e: 2, eManga: 3.2, caja: .8, resorte: 2, puno: 2, tela: 'canale', lazo: true }),
    sueterRayas: P('encima', 'encima', 'Suéter de rayas', 'Striped sweater', [BLANCO, MARINO, GRIS, CREMA, GRISO], 'arriba', { escote: 'redondo', manga: 'larga', largo: 'cadera', e: 2, eManga: 3.2, caja: .9, resorte: 2, puno: 2, tela: 'rayas', c2: 'contraste', gruesa: 1, paso: 6 }),
    sueterCalado: P('encima', 'encima', 'Suéter calado', 'Pointelle sweater', [CREMA, BLANCO, ROSA, AZUL], 'arriba', { escote: 'redondo', manga: 'larga', largo: 'cadera', e: 1.6, eManga: 2.8, resorte: 2, puno: 2, tela: 'pointelle' }),
    cardiganPeludo: P('encima', 'encima', 'Cárdigan esponjoso', 'Fuzzy cardigan', [BLANCO, CREMA, ROSA, LILA, SALVIA], 'arriba', { escote: 'v', abierto: 1, manga: 'larga', largo: 'cintura', e: 1.8, eManga: 3.2, tela: 'peludo', boton: '#fffaf2' }),
    sueterAcanalado: P('encima', 'encima', 'Suéter acanalado con puños de olán', 'Ribbed sweater with ruffle cuffs', [ROSA, BLANCO, CREMA, LILA], 'arriba', { escote: 'redondo', manga: 'larga', largo: 'cintura', e: 1, eManga: 2, boca: 3.2, tela: 'canale' }),
    sueterBufanda: P('encima', 'encima', 'Suéter con bufanda integrada', 'Scarf-neck sweater', [BLANCO, CREMA, GRIS, ROSA], 'arriba', { escote: 'redondo', manga: 'larga', largo: 'cadera', e: 1.8, eManga: 3, resorte: 2, puno: 2, tela: 'canale', bufanda: 1 }),
    cardiganTrenzas: P('encima', 'encima', 'Cárdigan de trenzas', 'Cable-knit cardigan', [CREMA, AVENA, GRIS, ROSA], 'arriba', { escote: 'v', abierto: 1, manga: 'larga', largo: 'cadera', e: 1.8, eManga: 3, caja: .6, resorte: 2, puno: 2, tela: 'trenzas', boton: '#b98a68' }),
    chamarraCuero: P('encima', 'encima', 'Chamarra de cuero', 'Leather jacket', [NEGRO, CAFE, VINO, CREMA], 'arriba', { escote: 'v', abierto: 1, manga: 'larga', largo: 'cintura', e: 1.4, eManga: 2.4, caja: .4, puno: 1, tela: 'cuero', cuello: 'camisa', bolsillos: 1 }),
    abrigoPeludo: P('encima', 'encima', 'Abrigo peludo', 'Faux-fur coat', [CAFE, CREMA, NEGRO, BEIGE], 'arriba', { escote: 'v', abierto: 1, manga: 'larga', largo: 'abrigo', e: 3, eManga: 4, caja: 1, tela: 'pelaje' }),
    sudaderaMonos: P('encima', 'encima', 'Sudadera corta con moños', 'Cropped bow sweatshirt', [ROSA, CREMA, BLANCO, GRIS, CAFE], 'arriba', { escote: 'redondo', manga: 'larga', largo: 'cintura', e: 2, eManga: 3.2, caja: .9, resorte: 3, puno: 2, tela: 'monitos', c2: '#7a2e45' }),
    sueterVarsity: P('encima', 'encima', 'Suéter varsity de trenzas', 'Varsity cable sweater', [CAMEL, CREMA, NEGRO, ROJO, MARINO], 'arriba', { escote: 'v', manga: 'larga', largo: 'cadera', e: 1.8, eManga: 3, caja: .8, resorte: 3, puno: 2, tela: 'trenzas', adorno: 'numero', c3: 'contraste', franjas: 'contraste' }),
    sueterLetras: P('encima', 'encima', 'Suéter corto con letras', 'Cropped letter sweater', [GRIS, CREMA, BLANCO, ROSA], 'arriba', { escote: 'redondo', manga: 'larga', largo: 'crop', e: 1.8, eManga: 3, resorte: 2, puno: 2, adorno: 'letras', c3: '#4d5a86' }),
    sueterCruzado: P('encima', 'encima', 'Suéter de punto cruzado', 'Wrap knit sweater', [BLANCO, CREMA, ROSA, GRIS], 'arriba', { escote: 'v', manga: 'larga', largo: 'cintura', e: 1.4, eManga: 2.8, resorte: 2, puno: 2, adorno: 'cruzado' }),
    sueterPeplum: P('encima', 'encima', 'Suéter de peplum', 'Peplum sweater', [CREMA, VINO, NEGRO, ROSA], 'arriba', { escote: 'redondo', manga: 'larga', largo: 'cadera', e: 1, eManga: 2.2, puno: 2, tela: 'canale', peplum: 1, vuelo: 3.4 }),
    cardiganLazos: P('encima', 'encima', 'Cárdigan acanalado con lazos', 'Tie-front ribbed cardigan', [ROSA, CREMA, LILA, BLANCO], 'arriba', { escote: 'v', abierto: 1, manga: 'larga', largo: 'cintura', e: 1, eManga: 2.2, puno: 2, tela: 'canale', lazo: true }),
    cardiganBallet: P('encima', 'encima', 'Cárdigan cruzado de ballet', 'Ballet wrap cardigan', [BLANCO, ROSA, GRISL, NEGRO], 'arriba', { escote: 'v', manga: 'larga', largo: 'crop', e: 1, eManga: 2, tela: 'canale', adorno: 'cruzado', lazoLado: true }),
    camisaLino: P('encima', 'encima', 'Camisa de lino oversized', 'Oversized linen shirt', [CREMA, BLANCO, AZUL, SALVIA], 'arriba', { escote: 'camisa', abierto: 1, manga: 'larga', largo: 'largo', e: 2, eManga: 2.8, caja: .8, puno: 1, cuello: 'camisa', boton: '#fffaf2' }),
    sueterCampana: P('encima', 'encima', 'Suéter corto de hombros descubiertos y manga campana', 'Off-shoulder bell-sleeve crop sweater', [CREMA, BLANCO, ROSA, SALVIA], 'arriba', { escote: 'caido', manga: 'larga', largo: 'crop', e: 1.2, eManga: 2.6, boca: 4, lazo: true }),
    sueterLargo: P('encima', 'encima', 'Suéter largo oversized', 'Long oversized sweater', [CREMA, GRIS, AVENA, ROSAP], 'arriba', { escote: 'redondo', manga: 'larga', largo: 'tunica', e: 2.2, eManga: 3.4, caja: 1, resorte: 3, puno: 2, tela: 'canale' }),
    sueterBotones: P('encima', 'encima', 'Suéter tejido con botones al cuello', 'Button-neck knit sweater', [NEGRO, CREMA, VINO, GRIS], 'arriba', { escote: 'redondo', manga: 'larga', largo: 'cadera', e: 1.6, eManga: 2.8, resorte: 2, puno: 2, adorno: 'henley', c3: '#e9bd62' }),
    sueterEspalda: P('encima', 'encima', 'Suéter peludito de espalda abierta con moño', 'Open-back fuzzy sweater with velvet bow', [GRIS, CREMA, ROSA, BLANCO], 'arriba', { escote: 'redondo', manga: 'larga', largo: 'cadera', e: 1.8, eManga: 3.2, caja: .8, tela: 'peludo', monoAtras: '#2f2633' }),
    cardiganPerla: P('encima', 'encima', 'Cárdigan corto con botones de flor', 'Cropped pearl-flower cardigan', [VINO, CREMA, ROSA, NEGRO], 'arriba', { escote: 'v', manga: 'larga', largo: 'cintura', e: 1.2, eManga: 2.4, resorte: 2, puno: 2, tela: 'canale', adorno: 'flores' }),
    cardiganPeplum: P('encima', 'encima', 'Cárdigan peludito con peplum', 'Fuzzy peplum cardigan', [CREMA, ROSA, LILA, BLANCO], 'arriba', { escote: 'v', manga: 'larga', largo: 'cadera', e: 1.4, eManga: 3, tela: 'peludo', peplum: 1, vuelo: 3.2, adorno: 'flores' }),
    bolero: P('encima', 'encima', 'Bolero calado', 'Open-knit bolero', [BLANCO, CREMA, ROSA, NEGRO], 'arriba', { escote: 'v', abierto: 1, manga: 'larga', largo: 'bolero', e: 1.2, eManga: 2.2, puno: 1, tela: 'pointelle' }),
    cardiganLargo: P('encima', 'encima', 'Cárdigan largo calado', 'Long open-knit duster', [DURAZNO, CREMA, BLANCO, SALVIA], 'arriba', { escote: 'v', abierto: 1, manga: 'larga', largo: 'abrigo', e: 1.8, eManga: 3, vuelo: .8, puno: 2, tela: 'pointelle' }),
    abrigoCampana: P('encima', 'encima', 'Abrigo corto acampanado', 'Oversized swing coat', [NEGRO, CREMA, CAMEL, VINO], 'arriba', { escote: 'camisa', manga: 'larga', largo: 'tunica', e: 2, eManga: 3.2, vuelo: 4, puno: 1, cuello: 'camisa', adorno: 'botones', c3: '#e9bd62', bolsillos: 1 }),
    blazerTweed: P('encima', 'encima', 'Blazer de tweed', 'Tweed blazer', [CREMA, NEGRO, ROSA, GRIS], 'arriba', { escote: 'v', abierto: 1, manga: 'larga', largo: 'cadera', e: 1.4, eManga: 2.4, caja: .4, hombreras: 1, tela: 'tweed', c2: 'contraste', cuello: 'camisa', boton: '#e9bd62', bolsillos: 1 }),
    kimono: P('encima', 'encima', 'Kimono de playa de waffle', 'Waffle beach kimono', [CREMA, BLANCO, ROSA, AZUL], 'arriba', { escote: 'v', abierto: 1, manga: 'corta', eManga: 4.2, largo: 'largo', e: 1.6, tela: 'waffle' }),
    chaquetaSuave: P('encima', 'encima', 'Chaqueta holgada de tela suave', 'Relaxed soft jacket', [CREMA, BEIGE, SALVIA, GRIS], 'arriba', { escote: 'v', abierto: 1, manga: 'larga', largo: 'cadera', e: 2, eManga: 3.2, caja: .8, puno: 1, cuello: 'camisa', bolsillos: 1, boton: '#fffaf2' }),
    chamarraCanale: P('encima', 'encima', 'Chamarra corta acanalada con cierre', 'Ribbed cropped zip jacket', [CREMA, NEGRO, GRIS, ROSA], 'arriba', { manga: 'larga', largo: 'cintura', e: 1.2, eManga: 2.4, resorte: 2, puno: 2, tela: 'canale', cuello: 'alto', adorno: 'cierreLargo' }),
    chamarraPuffer: P('encima', 'encima', 'Chamarra acolchada corta', 'Cropped puffer jacket', [BLANCO, NEGRO, ROSA, SALVIA, BEIGE], 'arriba', { manga: 'larga', largo: 'cintura', e: 3, eManga: 4, caja: 1.4, resorte: 1, puno: 2, tela: 'acolchado', cuello: 'alto', adorno: 'cierreLargo' }),
    chamarraCorta: P('encima', 'encima', 'Chamarra corta con cuello', 'Collared short jacket', [BLANCO, NEGRO, BEIGE, AZUL], 'arriba', { escote: 'camisa', manga: 'larga', largo: 'cintura', e: 1.6, eManga: 2.8, caja: .6, puno: 2, cuello: 'camisa', adorno: 'cierreLargo', bolsillos: 1 }),
    /* abajo (10) */
    pants: P('abajo', 'abajo', 'Pants', 'Joggers', ['#cfcbdb', NEGRO, ROSA, CREMA], 'pants', {}),
    jeans: P('abajo', 'abajo', 'Jeans rectos', 'Straight jeans', [JEAN, JEANO, JEANC, NEGRO], 'pantalon', { corte: 'recto', jeans: 1, tela: 'mezclilla' }),
    jeansAnchos: P('abajo', 'abajo', 'Jeans anchos', 'Wide-leg jeans', [JEANC, JEAN, JEANO], 'pantalon', { corte: 'ancho', jeans: 1, tela: 'mezclilla' }),
    leggings: P('abajo', 'abajo', 'Leggings', 'Leggings', [NEGRO, GRISO, TAUPE, VINO], 'pantalon', { corte: 'ajustado', resorteCintura: 1 }, { ajustado: true }),
    pantalonAncho: P('abajo', 'abajo', 'Pantalón acampanado', 'Flared trousers', [CREMA, NEGRO, BEIGE, ROSA], 'pantalon', { corte: 'campana', cinturon: '#8f5f48' }),
    faldaPlisada: P('abajo', 'abajo', 'Falda plisada', 'Pleated skirt', [NEGRO, BLANCO, ROSA, MARINO], 'faldaPlisada', {}),
    faldaHolanes: P('abajo', 'abajo', 'Falda de holanes', 'Ruffle skirt', [BLANCO, ROSA, LILA, NEGRO], 'falda', { forma: 'holanes', alto: 13, orilla: '#ffffff' }),
    miniPana: P('abajo', 'abajo', 'Mini de pana', 'Corduroy mini', [CAFE, VINO, BEIGE, SALVIA], 'falda', { forma: 'recta', alto: 10, tela: 'pana', botones: '#e9bd62' }),
    midiSatin: P('abajo', 'abajo', 'Midi de satín', 'Satin midi skirt', ['#e9d6b4', ROSA, NEGRO, SALVIA], 'falda', { forma: 'midi', largo: 'midi', tela: 'satin' }),
    shortMezclilla: P('abajo', 'abajo', 'Short de mezclilla', 'Denim shorts', [JEAN, JEANC, NEGRO], 'corto', { alto: 8, jeans: 1, tela: 'mezclilla' }),
    /* T1C tanda 1: bases nuevas (23), de las fotos de referencia */
    bralette: P('base', 'base', 'Bralette de encaje', 'Lace bralette', [BLANCO, NEGRO, ROSA, LILA], 'arriba', { escote: 'tirantes', largo: 'crop', e: .5, tela: 'encaje', orilla: '#fff6ea' }),
    blusaGlobo: P('base', 'base', 'Blusa de manga globo', 'Puff-sleeve blouse', [BLANCO, CREMA, ROSA, AZUL, SALVIA], 'arriba', { escote: 'cuadrado', manga: 'corta', eManga: 3.4, largo: 'cintura', e: 1.1 }),
    topUnHombro: P('base', 'base', 'Top de un hombro', 'One-shoulder top', [BLANCO, NEGRO, CREMA, ROSA], 'arriba', { escote: 'unHombro', manga: 'larga', largo: 'cintura', e: .7, eManga: 1.3 }),
    playeraCaida: P('base', 'base', 'Playera caída de un hombro', 'Off-shoulder oversized tee', [BLANCO, GRIS, ROSA, CREMA], 'arriba', { escote: 'caido', manga: 'corta', eManga: 3, largo: 'largo', e: 1.8, caja: 1, adorno: 'letras', c3: '#9a3350' }),
    blusaCapa: P('base', 'base', 'Blusa de un hombro con manga amplia', 'One-shoulder cape top', [BEIGE, CREMA, BLANCO, NEGRO], 'arriba', { escote: 'unHombro', manga: 'larga', eManga: 3.6, boca: 4, largo: 'cintura', e: 1.2, vuelo: .6 }),
    topCruzado: P('base', 'base', 'Top cruzado de hombros descubiertos', 'Off-shoulder wrap top', [CREMA, NEGRO, ROSA, VINO], 'arriba', { escote: 'caido', manga: 'larga', eManga: 1.4, largo: 'cintura', e: .8, adorno: 'cruzado' }),
    camisa: P('base', 'base', 'Camisa de botones', 'Button-up shirt', [BLANCO, AZUL, ROSA, CREMA], 'arriba', { escote: 'camisa', cuello: 'camisa', manga: 'larga', eManga: 2, puno: 2, largo: 'cadera', e: 1.3, adorno: 'botones', c3: '#fffaf2' }),
    topPunto: P('base', 'base', 'Top de punto cuello barco', 'Boat-neck knit top', [CREMA, NEGRO, ROSA, AZUL], 'arriba', { escote: 'amplio', manga: 'corta', eManga: 1.6, largo: 'cintura', e: .8, tela: 'canale' }),
    henley: P('base', 'base', 'Henley de waffle', 'Waffle henley', [CREMA, GRIS, BLANCO, CAFE], 'arriba', { escote: 'redondo', manga: 'larga', eManga: 2, puno: 2, largo: 'cadera', e: 1.4, caja: .5, tela: 'waffle', adorno: 'henley', c3: '#fffaf2' }),
    topHombros: P('base', 'base', 'Top de hombros descubiertos', 'Off-shoulder long-sleeve top', [NEGRO, BLANCO, ROJO, ROSA], 'arriba', { escote: 'caido', manga: 'larga', eManga: 1.2, largo: 'cintura', e: .6 }),
    blusaDrapeada: P('base', 'base', 'Blusa drapeada de hombros caídos', 'Draped off-shoulder blouse', [CREMA, '#e2dfe8', BEIGE, BLANCO], 'arriba', { escote: 'caido', manga: 'larga', eManga: 2.6, boca: 1, largo: 'cadera', e: 1.4, vuelo: .5, tela: 'satin' }),
    blusaLino: P('base', 'base', 'Blusa holgada de lino', 'Loose linen blouse', [BLANCO, CREMA, BEIGE, AZUL], 'arriba', { escote: 'v', manga: 'larga', eManga: 2.6, boca: 2, largo: 'cadera', e: 1.6, vuelo: .8 }),
    tankDeportivo: P('base', 'base', 'Top deportivo de tirantes', 'Athletic tank top', [GRIS, '#ece9f0', TAUPE, AZUL], 'arriba', { escote: 'tirantes', largo: 'cintura', e: .4, resorte: 1 }),
    braDeportivo: P('base', 'base', 'Top deportivo tipo bra', 'Sports bra top', [AZUL, BLANCO, GRIS, ROSA], 'arriba', { escote: 'tirantes', largo: 'crop', e: .4, resorte: 2 }),
    blusaCrochet: P('base', 'base', 'Blusa de crochet de hombros descubiertos', 'Off-shoulder crochet blouse', [BLANCO, CREMA, OLIVO], 'arriba', { escote: 'caido', manga: 'larga', eManga: 2.4, boca: 2, largo: 'cintura', e: 1, tela: 'crochet' }),
    blusaV: P('base', 'base', 'Blusa de cuello en V', 'V-neck blouse', [BLANCO, NEGRO, ROSA, SALVIA], 'arriba', { escote: 'v', manga: 'larga', eManga: 1.8, puno: 1, largo: 'cadera', e: 1.1 }),
    blusaEncaje: P('base', 'base', 'Blusa con orilla de encaje', 'Lace-trim blouse', [BLANCO, CREMA, ROSA], 'arriba', { escote: 'redondo', manga: 'larga', eManga: 2, puno: 2, largo: 'cadera', e: 1.1, orilla: '#e8d6c4' }),
    blusaHolan: P('base', 'base', 'Blusa con cuello de holán', 'Ruffle-collar blouse', [BLANCO, NEGRO, CREMA, ROSA], 'arriba', { escote: 'redondo', cuello: 'holan', manga: 'larga', eManga: 2, puno: 2, largo: 'cadera', e: 1.1 }),
    blusaFlores: P('base', 'base', 'Blusa de florecitas', 'Ditsy floral blouse', [BLANCO, AZUL, ROSA, CREMA], 'arriba', { escote: 'cuadrado', manga: 'corta', eManga: 2.6, largo: 'cintura', e: 1, tela: 'floral', c2: '#e57f9a' }),
    franela: P('base', 'base', 'Camisa de franela a cuadros', 'Plaid flannel shirt', [ROJO, VINO, MARINO, SALVIA], 'arriba', { escote: 'camisa', cuello: 'camisa', manga: 'larga', eManga: 2.4, puno: 2, largo: 'largo', e: 1.8, caja: .8, tela: 'cuadros', c2: '#4a3148', adorno: 'botones', c3: '#fffaf2' }),
    topCrochet: P('base', 'base', 'Top de crochet con holanes', 'Ruffled crochet top', [SALVIA, CREMA, BLANCO, ROSA], 'arriba', { escote: 'cuadrado', manga: 'corta', eManga: 2.2, largo: 'cintura', e: .9, tela: 'crochet', orilla: '#fff6ea' }),
    topJoya: P('base', 'base', 'Top tejido con botones de joya', 'Jewel-button knit top', [VINO, CREMA, NEGRO, ROSA], 'arriba', { escote: 'cuadrado', manga: 'larga', eManga: 2.4, puno: 2, largo: 'cintura', e: .9, adorno: 'botones', c3: DORADO }),
    polo: P('base', 'base', 'Polo de punto con ribete', 'Tipped knit polo', [CREMA, MARINO, BLANCO, VINO], 'arriba', { escote: 'camisa', cuello: 'camisa', manga: 'corta', eManga: 1.8, largo: 'cadera', e: 1.1, orilla: '#4d5a86' }),
    /* T1C tanda 1: abajo nuevo (23) */
    palazzo: P('abajo', 'abajo', 'Pantalón palazzo', 'Palazzo trousers', [NEGRO, CREMA, BEIGE, GRIS, CAFE], 'pantalon', { corte: 'ancho', raya: 1 }),
    pantsAnchos: P('abajo', 'abajo', 'Pants anchos con jareta', 'Wide drawstring lounge pants', [CREMA, BEIGE, BLANCO, GRIS, ROSA], 'pantalon', { corte: 'ancho', resorteCintura: 1 }),
    pantsPunto: P('abajo', 'abajo', 'Pantalón ancho de punto', 'Wide knit lounge pants', [CREMA, GRIS, BEIGE, ROSA], 'pantalon', { corte: 'ancho', resorteCintura: 1, tela: 'canale' }),
    shortAlgodon: P('abajo', 'abajo', 'Short de algodón con cordón', 'Cotton drawstring shorts', [BLANCO, VINO, GRIS, ROSA], 'corto', { alto: 8, resorteCintura: 1, e: 1.3 }),
    shortCiclista: P('abajo', 'abajo', 'Short ciclista', 'Bike shorts', [GRISO, NEGRO, BEIGE, VINO], 'corto', { alto: 7, e: .3, pegado: 1 }, { ajustado: true }),
    miniPunto: P('abajo', 'abajo', 'Mini falda de punto', 'Ribbed knit mini skirt', [BLANCO, GRIS, BEIGE, NEGRO, CREMA], 'falda', { forma: 'tubo', alto: 10, tela: 'canale' }),
    midiPunto: P('abajo', 'abajo', 'Falda midi de punto', 'Ribbed knit midi skirt', [GRIS, CREMA, NEGRO, CAFE], 'falda', { forma: 'tubo', largo: 'midi', tela: 'canale' }),
    pantsRayas: P('abajo', 'abajo', 'Pants de rayas', 'Striped lounge pants', [ROSA, GRIS, AZUL, BLANCO], 'pantalon', { corte: 'recto', resorteCintura: 1, tela: 'rayasV' }),
    pantsCuadros: P('abajo', 'abajo', 'Pants de cuadros', 'Plaid lounge pants', [ROJO, ROSA, MARINO, NEGRO], 'pantalon', { corte: 'recto', resorteCintura: 1, tela: 'cuadros', c2: '#4a3148' }),
    miniEvase: P('abajo', 'abajo', 'Mini falda evasé', 'A-line mini skirt', [NEGRO, BEIGE, CREMA, ROSA, VINO], 'falda', { forma: 'campana', alto: 10 }),
    plisadaLarga: P('abajo', 'abajo', 'Falda plisada larga', 'Pleated maxi skirt', [CREMA, NEGRO, BEIGE, SALVIA], 'falda', { forma: 'plisada', largo: 'maxi' }),
    pantsFelpa: P('abajo', 'abajo', 'Pants afelpados', 'Fleece pants', [BLANCO, ROJO, ROSA, GRIS], 'pantalon', { corte: 'jogger', resorteCintura: 1, puno: 1, tela: 'peludo' }),
    shortPunto: P('abajo', 'abajo', 'Short de punto', 'Knit shorts', [ROSA, CREMA, GRIS, BLANCO], 'corto', { alto: 7, tela: 'canale', resorteCintura: 1 }),
    shortEncaje: P('abajo', 'abajo', 'Short de encaje', 'Lace shorts', [BLANCO, CREMA, NEGRO], 'corto', { alto: 6, tela: 'encaje', orilla: '#fff6ea' }),
    shortBorrega: P('abajo', 'abajo', 'Short de borrega', 'Sherpa shorts', [CREMA, BLANCO, ROSA], 'corto', { alto: 7, tela: 'borrega', resorteCintura: 1, e: 1.4 }),
    pareo: P('abajo', 'abajo', 'Pareo', 'Sarong', [BEIGE, CREMA, BLANCO, ROSA], 'falda', { forma: 'recta', alto: 16, nudo: 1 }),
    faldaCrochet: P('abajo', 'abajo', 'Falda de crochet con holanes', 'Ruffled crochet skirt', [OLIVO, CREMA, BLANCO], 'falda', { forma: 'holanes', alto: 11, tela: 'crochet' }),
    pantalonGlobo: P('abajo', 'abajo', 'Pantalón globo', 'Balloon pants', [CREMA, NEGRO, BEIGE, SALVIA], 'pantalon', { corte: 'globo', puno: 1 }),
    shortHolanes: P('abajo', 'abajo', 'Short de holanes', 'Ruffle shorts', [BLANCO, ROSA, CREMA, NEGRO], 'corto', { alto: 7, holan: 1, resorteCintura: 1 }),
    shortOsitos: P('abajo', 'abajo', 'Short de ositos', 'Teddy-print shorts', [CREMA, ROSA, AZUL], 'corto', { alto: 7, tela: 'ositos', resorteCintura: 1 }),
    midiLisa: P('abajo', 'abajo', 'Falda midi lisa', 'Plain midi skirt', [NEGRO, CREMA, CAFE, MARINO], 'falda', { forma: 'midi', largo: 'midi' }),
    faldaGlobo: P('abajo', 'abajo', 'Falda larga globo de mezclilla', 'Barrel denim maxi skirt', [JEAN, JEANO, JEANC, NEGRO], 'falda', { forma: 'globo', largo: 'maxi', tela: 'mezclilla' }),
    faldaFelpa: P('abajo', 'abajo', 'Falda larga de felpa con jareta', 'Drawstring sweat maxi skirt', [GRIS, NEGRO, CREMA, ROSA], 'falda', { forma: 'recta', largo: 'maxi', jareta: 1 }),
    /* vestidos (4) */
    vestidoPunto: P('vestido', 'vestido', 'Vestido de punto', 'Knit dress', [VINO, TAUPE, CREMA, NEGRO], 'vestidoPunto', {}),
    vestidoFloral: P('vestido', 'vestido', 'Vestido floral', 'Floral dress', [BLANCO, AZUL, ROSA], 'vestido', { arriba: { escote: 'cuadrado', manga: 'corta', e: .9, eManga: 2, tela: 'floral', c2: '#e57f9a' }, falda: { forma: 'campana', alto: 14, tela: 'floral', c2: '#e57f9a' }, cinta: '#e57f9a' }),
    vestidoNegro: P('vestido', 'vestido', 'Mini negro con encaje', 'Lace-trim mini dress', [NEGRO, VINO, CREMA], 'vestido', { arriba: { escote: 'redondo', manga: 'larga', e: .9, eManga: 1.6, adorno: 'botones', c3: '#fffaf2' }, falda: { forma: 'plisada', alto: 12, orilla: '#f7ecd9' } }),
    vestidoSatin: P('vestido', 'vestido', 'Slip de satín', 'Satin slip dress', ['#e9d6b4', ROSA, SALVIA, NEGRO], 'vestido', { arriba: { escote: 'tirantes', e: .9, tela: 'satin' }, falda: { forma: 'midi', largo: 'midi', tela: 'satin' } }),
    /* pijamas (4) */
    pijamaSatin: P('vestido', 'pijama', 'Pijama de satín', 'Satin pajamas', ['#f7b9cd', LILA, AZUL, CREMA], 'pijamaSatin', {}),
    pijamaCuadros: P('vestido', 'pijama', 'Pijama de cuadros', 'Plaid pajamas', [ROJO, ROSA, MARINO], 'conjunto', { arriba: { escote: 'camisa', manga: 'larga', largo: 'largo', e: 1.8, eManga: 2.8, caja: .8, tela: 'cuadros', c2: '#4a3148', cuello: 'camisa', adorno: 'botones', c3: '#fffaf2' }, abajo: { corte: 'recto', tela: 'cuadros', c2: '#4a3148', resorteCintura: 1 } }),
    pijamaOsitos: P('vestido', 'pijama', 'Pijama de ositos', 'Teddy pajamas', [CREMA, ROSA, AZUL], 'conjunto', { arriba: { escote: 'redondo', manga: 'larga', largo: 'cadera', e: 1.8, eManga: 2.8, caja: .8, resorte: 2, puno: 2, adorno: 'corazon', c3: '#b98a68' }, abajo: { corte: 'jogger', tela: 'ositos', resorteCintura: 1, puno: 1 } }),
    pijamaMonitos: P('vestido', 'pijama', 'Pijama de moñitos', 'Bow pajamas', [BLANCO, ROSA, LILA], 'conjunto', { arriba: { escote: 'tirantes', largo: 'cadera', e: 1, vuelo: 1, tela: 'monitos', c2: '#4a3148', orilla: '#fffaf5' }, abajo: { short: 1, alto: 8, tela: 'monitos', c2: '#4a3148', orilla: '#fffaf5', resorteCintura: 1 } }),
    /* piernas (8) */
    calcetasAltas: P('calcetas', 'piernas', 'Calcetas altas', 'Knee socks', [BLANCO, NEGRO, GRIS, CREMA], 'calcetasAltas', {}),
    calcetasAguadas: P('calcetas', 'piernas', 'Calcetas aguadas', 'Slouch socks', [BLANCO, GRIS, CREMA, ROSA], 'calceta', { altura: 'media', e: 1, aguada: 1 }),
    calcetasPeludas: P('calcetas', 'piernas', 'Calcetas peluditas', 'Fuzzy socks', [ROSA, BLANCO, LILA, AZUL], 'calceta', { altura: 'tobillo', e: 1.2, tela: 'peludo' }),
    calcetasEncaje: P('calcetas', 'piernas', 'Calcetas con holán', 'Frilly socks', [BLANCO, ROSA, NEGRO], 'calceta', { altura: 'tobillo', e: .6, holan: 1 }),
    sobreRodilla: P('calcetas', 'piernas', 'Calcetas sobre la rodilla', 'Over-the-knee socks', [BLANCO, NEGRO, GRIS, CREMA], 'calceta', { altura: 'sobre', e: .7, tela: 'canale', mono: '#f58fb0' }),
    mediasNegras: P('medias', 'piernas', 'Medias', 'Tights', [NEGRO, '#6b4a3c', BLANCO], 'medias', { opaca: .72 }, { piel: true }),
    mediasPuntos: P('medias', 'piernas', 'Medias de puntitos', 'Dotted tights', [NEGRO, BLANCO, VINO], 'medias', { opaca: .4, patron: 'puntos' }, { piel: true }),
    calentadores: P('calentadores', 'piernas', 'Calentadores', 'Leg warmers', [CREMA, ROSA, GRIS, NEGRO], 'calentador', {}),
    /* calzado (12) */
    chanclas: P('pies', 'calzado', 'Chanclas', 'Flip-flops', ['#fff4ea', NEGRO, LILA], 'chanclas', {}),
    flats: P('pies', 'calzado', 'Flats con moñito', 'Bow flats', [NEGRO, ROSA, CREMA, VINO], 'flats', {}),
    pantuflas: P('pies', 'calzado', 'Pantuflas peludas', 'Fluffy slippers', ['#fffaf5', ROSA, LILA], 'pantuflas', {}),
    tenis: P('pies', 'calzado', 'Tenis retro', 'Retro sneakers', ['#fffaf5', CREMA, ROSA], 'zapato', { suela: '#c9a67c', c2: '#9a3350', franja: 1, corte: 6, agujetas: '#ffffff', e: .9, plataforma: 2 }),
    botasAltas: P('pies', 'calzado', 'Botas altas', 'Tall boots', ['#f5e8d8', CAFE, NEGRO, VINO], 'botasAltas', {}, { alto: true }),
    botasBorrega: P('pies', 'calzado', 'Botas de borrega', 'Sherpa boots', [BEIGE, CAFE, ROSA, NEGRO], 'zapato', { cana: 'tobillo', eCana: 2, e: 1.2, plataforma: 2, suela: '#e9d9c4', peludo: 1, c2: '#fffaf2' }),
    botines: P('pies', 'calzado', 'Botines de hebilla', 'Buckle ankle boots', [NEGRO, CAFE, BLANCO], 'zapato', { cana: 'media', eCana: 1.1, e: .8, hebilla: 1, tacon: 1 }, { alto: true }),
    maryjanes: P('pies', 'calzado', 'Mary Janes de plataforma', 'Platform Mary Janes', [NEGRO, VINO, CREMA], 'zapato', { corte: 4, escotado: 1, plataforma: 3, correa: 1, e: .8 }),
    mules: P('pies', 'calzado', 'Mules con moño', 'Bow mules', [ROSAF, BLANCO, NEGRO], 'sandalia', { tipo: 'ancha', tacon: 1, mono: '#fffaf5', suela: '#f3d9d0' }),
    tacones: P('pies', 'calzado', 'Tacones de charol', 'Patent heels', [NEGRO, ROJO, ROSAF], 'zapato', { corte: 4, escotado: 1, tacon: 1, e: .5, puntera: 1 }),
    sandalias: P('pies', 'calzado', 'Sandalias de plataforma', 'Platform sandals', [BLANCO, NEGRO, CAFE], 'sandalia', { tipo: 'tiras', plataforma: 3, suela: '#e0bf96' }),
    slides: P('pies', 'calzado', 'Slides acolchadas', 'Puffy slides', [ROSA, CREMA, LILA, NEGRO], 'sandalia', { tipo: 'ancha', plataforma: 2, suela: '#fff4ea' }),
    /* accesorios (12) */
    pinza: P('pelo', 'accesorio', 'Pinza de pelo', 'Claw clip', [ROSAF, NEGRO, CAFE, BLANCO], 'pinza', {}, { icono: ['.o......o.', 'obo....obo', 'obbooooblo', 'obllllllbo', '.obbbbbbo.', '.obobobbo.', '.o.o.oo.o.'] }),
    mono: P('pelo', 'accesorio', 'Moño grande', 'Big hair bow', [CREMA, ROSAF, NEGRO, ROJO], 'monoPelo', {}),
    aretes: P('orejas', 'accesorio', 'Aretes de perla', 'Pearl earrings', [BLANCO, ROSAF, LILA], 'aretes', {}, { icono: ['.gg....gg.', '.g......g.', '.g......g.', '.oo....oo.', 'obho..obho', 'obbo..obbo', '.oo....oo.'] }),
    cadenita: P('cuello', 'accesorio', 'Collar de cadenita', 'Dainty necklace', [DORADO, PLATA, '#e8b4a6'], 'cadenita', {}, { icono: ['b........b', 'b........b', '.b......b.', '.b......b.', '..b....b..', '...bbbb...', '....hs....', '....sh....'] }),
    perlas: P('cuello', 'accesorio', 'Collar de perlas', 'Pearl necklace', [BLANCO, ROSA, CREMA], 'perlas', {}, { icono: ['ob......ob', 'bo......bo', '.ob....ob.', '.bo....bo.', '..obobob..', '..bohobo..'] }),
    pulsera: P('munecas', 'accesorio', 'Pulsera fina', 'Thin bracelet', [DORADO, PLATA, '#e8b4a6'], 'pulsera', {}, { icono: ['..bbbbbb..', '.b......b.', 'b........b', 'b........b', '.s......s.', '..ssshss..', '.....h....'] }),
    anillos: P('manos', 'accesorio', 'Anillos finos', 'Stacking rings', [DORADO, PLATA, '#e8b4a6'], 'anillos', {}, { icono: ['....hh....', '....hh....', '..bbbbbb..', '.b......b.', '.b......b.', '.s......s.', '..ssssss..'] }),
    tobillera: P('tobillos', 'accesorio', 'Tobillera', 'Anklet', [DORADO, PLATA, ROSAF], 'tobillera', {}, { icono: ['b..........b', 'b..........b', '.b........b.', '..bbb..bbb..', '.....bb.....', '....h..h....', '....hhhh....', '.....hh.....'] }),
    anilloPie: P('piesAcc', 'accesorio', 'Anillo de pie', 'Toe ring', [PLATA, DORADO, '#e8b4a6'], 'anilloPie', {}, { icono: ['..bbbbb..', '.b.....b.', '.b.....b.', '.s.....s.', '..sshss..'] }),
    bolsa: P('bolsa', 'accesorio', 'Bolsa acolchada con cadena', 'Quilted chain bag', [ROSA, NEGRO, CREMA, VINO], 'bolsa', { acolchada: 1 }),
    lentes: P('lentes', 'accesorio', 'Lentes redondos', 'Round glasses', ['#8f5f48', NEGRO, DORADO], 'lentes', {}),
    boina: P('gorro', 'accesorio', 'Boina peluda', 'Fuzzy beret', [BLANCO, GRIS, ROSA, VINO], 'boina', {}),
  };
  BB.CATEGORIAS = { base: ['Bases', 'Basics'], encima: ['Encima', 'Layers'], abajo: ['Abajo', 'Bottoms'], vestido: ['Vestidos', 'Dresses'], pijama: ['Pijamas', 'Pajamas'], piernas: ['Piernas', 'Legwear'], calzado: ['Calzado', 'Shoes'], accesorio: ['Accesorios', 'Accessories'] };
  for (const k in BB.CATEGORIAS) BB.CATEGORIAS[k] = { nombre: BB.CATEGORIAS[k][0], en: BB.CATEGORIAS[k][1] };
  // familias de color para filtrar la lista: cada color del catálogo cae en una
  BB.FAMILIAS = {
    blanco: { nombre: 'Blancos', en: 'Whites', muestra: '#fffaf5' }, crema: { nombre: 'Cremas y beiges', en: 'Creams & beiges', muestra: '#e9d6b4' },
    rosa: { nombre: 'Rosas', en: 'Pinks', muestra: '#f6c3d2' }, rojo: { nombre: 'Rojos y vinos', en: 'Reds & wines', muestra: '#c23c55' },
    amarillo: { nombre: 'Amarillos y dorados', en: 'Yellows & golds', muestra: '#e9bd62' }, verde: { nombre: 'Verdes', en: 'Greens', muestra: '#a9c49c' },
    azul: { nombre: 'Azules', en: 'Blues', muestra: '#8fadd0' }, morado: { nombre: 'Lilas y morados', en: 'Lilacs & purples', muestra: '#cbb7ee' },
    cafe: { nombre: 'Cafés', en: 'Browns', muestra: '#8f5f48' }, gris: { nombre: 'Grises', en: 'Grays', muestra: '#b9b6c4' }, negro: { nombre: 'Negros', en: 'Blacks', muestra: '#4a4257' },
  };
  BB.familia = function (hex) {
    const n = parseInt(hex.slice(1), 16), R = n >> 16, G = (n >> 8) & 255, B = n & 255, mx = Math.max(R, G, B), mn = Math.min(R, G, B), c = mx - mn, l = (mx + mn) / 510;
    if (c < 26) return l > .95 ? 'blanco' : l < .38 ? 'negro' : 'gris';
    if (l < .33 && c < 45) return 'negro';
    const h = (mx === R ? ((G - B) / c + 6) % 6 : mx === G ? (B - R) / c + 2 : (R - G) / c + 4) * 60;
    if (h >= 330 || h < 15) return l > .7 ? 'rosa' : 'rojo';
    if (h < 40) return l > .72 ? 'crema' : 'cafe';
    if (h < 65) return c > 110 && l < .86 ? 'amarillo' : l > .7 ? 'crema' : 'cafe';
    if (h < 170) return 'verde';
    if (h < 255) return 'azul';
    return 'morado';
  };
  // lo que se quita al ponerse algo (un vestido tapa base y abajo)
  BB.CHOCA = { vestido: ['base', 'abajo'], base: ['vestido'], abajo: ['vestido'] };
  BB.INICIO_ROPA = [['hoodie', ROSA], ['pants', '#cfcbdb'], ['chanclas', '#fff4ea']];
})(typeof globalThis !== 'undefined' ? globalThis : this);
