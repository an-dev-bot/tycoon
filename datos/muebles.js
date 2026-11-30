/* Muebles y adornos (30). Agregar uno = agregar su dato aquí y su dibujo en arte/depa.js con el mismo nombre.
   lugar: dónde va (uno por lugar) · vista: cuarto o cocina · bonito: cuánto sube el ánimo tenerlo puesto */
(function (root) {
  'use strict';
  const BB = root.BB, M = (lugar, vista, nombre, en, bonito, x) => ({ lugar, vista, nombre, en, bonito, ...x });
  BB.MUEBLES = {
    camaCapitonada: M('cama', 'cuarto', 'Cama capitonada rosa', 'Pink tufted bed', 5),
    camaMadera: M('cama', 'cuarto', 'Cama de madera clara', 'Light wood bed', 3),
    cobijaPuntos: M('cobija', 'cuarto', 'Cobija de puntitos', 'Dotted blanket', 2),
    cobijaBurbuja: M('cobija', 'cuarto', 'Cobija de burbujas', 'Bubble blanket', 3),
    cobijaTejida: M('cobija', 'cuarto', 'Manta tejida', 'Knit throw', 2),
    cojinesCorazon: M('cojines', 'cuarto', 'Cojines de corazón', 'Heart pillows', 2),
    cojinesMono: M('cojines', 'cuarto', 'Cojines con moñito', 'Bow pillows', 2),
    buro: M('buro', 'cuarto', 'Buró blanco', 'White nightstand', 2),
    lamparaMesa: M('lampara', 'cuarto', 'Lámpara de buró', 'Table lamp', 2),
    lamparaHongo: M('lampara', 'cuarto', 'Lámpara hongo', 'Mushroom lamp', 3),
    lucesCalidas: M('luces', 'todas', 'Lucecitas cálidas', 'Warm string lights', 2),
    lucesPastel: M('luces', 'todas', 'Lucecitas pastel', 'Pastel string lights', 2),
    espejoArco: M('espejo', 'cuarto', 'Espejo de pie dorado', 'Gold floor mirror', 3),
    espejoLuz: M('espejo', 'cuarto', 'Espejo con luz', 'Lit mirror', 4),
    tapetePeludo: M('tapete', 'cuarto', 'Tapete peludito', 'Fluffy rug', 3),
    tapeteCorazon: M('tapete', 'cuarto', 'Tapete de corazón', 'Heart rug', 3),
    plantaPiso: M('planta', 'cuarto', 'Planta grande', 'Big plant', 2),
    plantaColgante: M('colgante', 'cocina', 'Planta colgante', 'Hanging plant', 2),
    cuadroMono: M('cuadro', 'cuarto', 'Cuadrito de moño', 'Bow print', 1),
    cuadroFrase: M('frase', 'cocina', 'Cuadro con frase', 'Quote print', 1),
    fotosPared: M('fotos', 'cuarto', 'Pared de fotos', 'Photo wall', 2),
    repisa: M('repisa', 'cuarto', 'Repisa con libros', 'Book shelf', 2),
    velas: M('velas', 'cuarto', 'Velas', 'Candles', 2),
    puff: M('puff', 'cuarto', 'Puff peludo', 'Fluffy pouf', 3),
    escritorio: M('escritorio', 'cocina', 'Escritorio blanco', 'White desk', 3),
    silla: M('silla', 'cocina', 'Silla de concha', 'Shell chair', 3),
    tocador: M('tocador', 'cocina', 'Tocador con focos', 'Vanity with bulbs', 5),
    cortinas: M('cortinas', 'cuarto', 'Cortinas rosas', 'Pink curtains', 2),
    perfumes: M('perfumes', 'cocina', 'Charola de perfumes', 'Perfume tray', 2),
    peluche: M('peluche', 'cuarto', 'Conejito de peluche', 'Bunny plush', 2),
    // tanda 14a (CATALOGO_FOTOS.md, «Mueble»): camas y burós. dy = cuánto más abajo queda el colchón (ahí van cobija, cojines y peluche)
    camaCapitonadaCrema: M('cama', 'cuarto', 'Cama capitonada crema', 'Cream tufted bed', 5),
    camaCapitonadaGris: M('cama', 'cuarto', 'Cama capitonada gris', 'Gray tufted bed', 5),
    camaPlataforma: M('cama', 'cuarto', 'Cama baja de plataforma', 'Low platform bed', 3, { dy: 4 }),
    camaDosel: M('cama', 'cuarto', 'Cama con dosel de tul', 'Tulle canopy bed', 5),
    camaCanales: M('cama', 'cuarto', 'Cama de canales con luz abajo', 'Channel-tufted glow bed', 5, { luz: [127, 141] }),
    camaNube: M('cama', 'cuarto', 'Cama de nube', 'Cloud cushion bed', 5),
    camaPeluda: M('cama', 'cuarto', 'Colchón peludito de piso', 'Faux-fur floor bed', 4, { dy: 8 }),
    camaTerciopelo: M('cama', 'cuarto', 'Cama baja de terciopelo negro', 'Low black velvet bed', 4, { dy: 4 }),
    camaFrancesa: M('cama', 'cuarto', 'Cama francesa tallada', 'French carved bed', 5),
    camaArco: M('cama', 'cuarto', 'Cama de cabecera en arco', 'Arched headboard bed', 4),
    camaCajones: M('cama', 'cuarto', 'Cama con cajones', 'Storage bed with drawers', 3),
    camaRedonda: M('cama', 'cuarto', 'Cama redonda acolchada', 'Round padded daybed', 5, { dy: 2 }),
    camaLed: M('cama', 'cuarto', 'Cama con luz ondulada', 'Wavy glow headboard bed', 4, { luz: [154, 112] }),
    buroFlores: M('buro', 'cuarto', 'Buró pintado con flores', 'Flower-painted nightstand', 3),
    buroMadera: M('buro', 'cuarto', 'Buró de madera', 'Wood nightstand', 2),
    comoda: M('buro', 'cuarto', 'Cómoda con perillas de cristal', 'Chest with glass knobs', 3),
    mesitaTronco: M('buro', 'cuarto', 'Mesita de tronco', 'Wood stump table', 2),
    mesitaRedonda: M('buro', 'cuarto', 'Mesita redonda blanca', 'Round white side table', 2),
    mesaMarmol: M('buro', 'cuarto', 'Mesita de mármol y dorado', 'Marble and gold side table', 3),
    mesaEspejo: M('buro', 'cuarto', 'Mesita de espejo', 'Mirrored side table', 3),
    // tanda 14b: la sala (sofá, mesa de centro, sillón, chimenea y librero o rincón)
    sofaModular: M('sofa', 'sala', 'Sofá modular grande', 'Large modular sofa', 5),
    sofaTela: M('sofa', 'sala', 'Sofá de lino', 'Linen sofa', 3),
    sofaCurvo: M('sofa', 'sala', 'Sofá curvo de borrega', 'Curved boucle sofa', 5),
    sofaTerciopelo: M('sofa', 'sala', 'Sofá de terciopelo rosa', 'Pink velvet sofa', 5),
    sofaCanales: M('sofa', 'sala', 'Sofá de canales', 'Channel-tufted sofa', 4),
    sofaCama: M('sofa', 'sala', 'Sofá cama capitonado', 'Tufted daybed', 4),
    mesaCentroMarmol: M('mesaCentro', 'sala', 'Mesa de centro de mármol', 'Marble coffee table', 4),
    mesaCentroMadera: M('mesaCentro', 'sala', 'Mesa de centro de madera', 'Wood coffee table', 3),
    mesaCentroVidrio: M('mesaCentro', 'sala', 'Mesa de centro de vidrio', 'Glass coffee table', 3),
    otomana: M('mesaCentro', 'sala', 'Otomana con charola', 'Tufted ottoman table', 3),
    mesaRedondaBaja: M('mesaCentro', 'sala', 'Mesa redonda baja', 'Low round table', 3),
    sillonAcolchado: M('sillon', 'sala', 'Sillón acolchado rosa', 'Cushy pink armchair', 4),
    sillonBoucle: M('sillon', 'sala', 'Sillón redondo de borrega', 'Round boucle armchair', 4),
    sillonNido: M('sillon', 'sala', 'Sillón nido', 'Nest lounge chair', 4),
    sillonCanales: M('sillon', 'sala', 'Sillón de canales', 'Channel-tufted armchair', 4),
    sillaDorada: M('sillon', 'sala', 'Silla clásica dorada', 'Gilded antique chair', 4),
    sillaColgante: M('sillon', 'sala', 'Silla colgante de macramé', 'Macramé hanging chair', 4),
    chimeneaMarmol: M('chimenea', 'sala', 'Chimenea de mármol', 'Marble fireplace', 5, { luz: [25, 122] }),
    chimeneaElectrica: M('chimenea', 'sala', 'Chimenea empotrada moderna', 'Built-in modern fireplace', 4, { luz: [25, 112] }),
    chimeneaColgante: M('chimenea', 'sala', 'Chimenea colgante', 'Hanging fireplace', 4, { luz: [25, 110] }),
    libreroAbierto: M('rincon', 'sala', 'Librero abierto', 'Open bookshelf', 3),
    aparadorTV: M('rincon', 'sala', 'Mueble bajo con tele', 'Media console with TV', 3),
    vitrinaLuz: M('rincon', 'sala', 'Vitrina con luz', 'Lit display shelves', 4, { luz: [66, 96] }),
    piano: M('rincon', 'sala', 'Piano de cola', 'Grand piano', 5),
    vitrinaVidrio: M('rincon', 'sala', 'Vitrina con puertas de vidrio', 'Glass-door cabinet', 3),
    libreroCubos: M('rincon', 'sala', 'Librero de cubos', 'Cube shelf', 2),
    repisaEscalera: M('rincon', 'sala', 'Repisa escalera', 'Ladder shelf', 2),
    // tanda 14c: el baño (tina o regadera, lavabo y espejo)
    tinaExenta: M('tina', 'bano', 'Tina exenta blanca', 'White freestanding tub', 5),
    tinaRosa: M('tina', 'bano', 'Tina exenta rosa', 'Pink freestanding tub', 5),
    regaderaLluvia: M('tina', 'bano', 'Regadera de lluvia con cancel', 'Rain shower with glass', 4),
    lavaboPiedra: M('lavabo', 'bano', 'Lavabo de piedra con mueble de madera', 'Stone sink on wood vanity', 4),
    lavaboMarmol: M('lavabo', 'bano', 'Lavabo de mármol', 'Marble sink vanity', 4),
    espejoRedondo: M('espejoBano', 'bano', 'Espejo redondo de madera', 'Round wood mirror', 2),
    espejoBarroco: M('espejoBano', 'bano', 'Espejo barroco dorado', 'Ornate gilded mirror', 4),
    espejoLedBano: M('espejoBano', 'bano', 'Espejo de baño con luz', 'Backlit bathroom mirror', 3),
    consolaMarmol: M('rincon', 'sala', 'Consola de mármol oscuro', 'Dark marble console', 3),
  };
  BB.LUGARES_MUEBLE = { cama: ['Cama', 'Bed'], cobija: ['Cobija', 'Blanket'], cojines: ['Cojines', 'Pillows'], buro: ['Buró', 'Nightstand'], lampara: ['Lámpara', 'Lamp'], luces: ['Lucecitas', 'String lights'], espejo: ['Espejo', 'Mirror'], tapete: ['Tapete', 'Rug'], planta: ['Planta', 'Plant'], colgante: ['Planta colgante', 'Hanging plant'], cuadro: ['Cuadro', 'Print'], frase: ['Frase', 'Quote'], fotos: ['Fotos', 'Photos'], repisa: ['Repisa', 'Shelf'], velas: ['Velas', 'Candles'], puff: ['Puff', 'Pouf'], escritorio: ['Escritorio', 'Desk'], silla: ['Silla', 'Chair'], tocador: ['Tocador', 'Vanity'], cortinas: ['Cortinas', 'Curtains'], perfumes: ['Perfumes', 'Perfumes'], peluche: ['Peluche', 'Plush'],
    sofa: ['Sofá', 'Sofa'], mesaCentro: ['Mesa de centro', 'Coffee table'], sillon: ['Sillón', 'Armchair'], chimenea: ['Chimenea', 'Fireplace'], rincon: ['Librero o rincón', 'Shelf corner'], tina: ['Tina o regadera', 'Tub or shower'], lavabo: ['Lavabo', 'Sink'], espejoBano: ['Espejo del baño', 'Bathroom mirror'] };
  for (const k in BB.LUGARES_MUEBLE) BB.LUGARES_MUEBLE[k] = { nombre: BB.LUGARES_MUEBLE[k][0], en: BB.LUGARES_MUEBLE[k][1] };
  BB.PAREDES = {
    gris: { nombre: 'Gris suave', en: 'Soft gray', c: '#e4e0e4', t: '#d8d2d9' }, rosa: { nombre: 'Rosa con puntitos', en: 'Dotted pink', c: '#f7e1e9', t: '#f0d0dd' },
    crema: { nombre: 'Crema', en: 'Cream', c: '#f8eedd', t: '#efe0c8' }, lila: { nombre: 'Lila', en: 'Lilac', c: '#e6dff5', t: '#d8cdee' }, salvia: { nombre: 'Salvia', en: 'Sage', c: '#dde8d8', t: '#cddcc7' }, azul: { nombre: 'Azul bebé', en: 'Baby blue', c: '#dfe9f6', t: '#cfdcee' },
  };
  BB.PISOS = {
    gastado: { nombre: 'Duela gastada', en: 'Worn boards', c: '#cdb9a6', t: '#b8a28d' }, claro: { nombre: 'Duela clara', en: 'Light wood', c: '#e6c5a6', t: '#d3ad8a' },
    miel: { nombre: 'Duela miel', en: 'Honey wood', c: '#d9a878', t: '#c08d5f' }, blanco: { nombre: 'Duela blanca', en: 'White wood', c: '#f1e9e4', t: '#ddd0ca' },
  };
  /* Acomodar: cuántos pixeles se puede mover cada mueble de su lugar ([menos, más] a lo ancho y a lo alto).
     Lo que va encima de otro (lámpara, cojines, peluche) se mueve con él y también un poquito por su cuenta. */
  BB.ACOMODO = {
    cama: { x: [-102, 0], y: [0, 24] }, buro: { x: [-42, 89], y: [0, 20] }, espejo: { x: [-3, 134], y: [0, 16] }, planta: { x: [-22, 112], y: [0, 40] }, puff: { x: [-1, 120], y: [-34, 12] }, tapete: { x: [-24, 8], y: [-22, 1] },
    cuadro: { x: [-124, 12], y: [-6, 56] }, fotos: { x: [-94, 39], y: [-8, 36] }, repisa: { x: [-116, 1], y: [-30, 44] }, lampara: { x: [-5, 4], y: [0, 0] }, cojines: { x: [-18, 4], y: [0, 0] }, peluche: { x: [-4, 24], y: [0, 0] },
    escritorio: { x: [-2, 40], y: [0, 16] }, silla: { x: [-14, 116], y: [-4, 34] }, tocador: { x: [-57, 4], y: [0, 16] }, frase: { x: [-12, 50], y: [-44, 26] }, colgante: { x: [-38, 96], y: [-14, 10] }, perfumes: { x: [-8, 10], y: [0, 0] },
    sofa: { x: [-82, 0], y: [0, 22] }, mesaCentro: { x: [-52, 42], y: [-8, 14] }, sillon: { x: [-4, 116], y: [-12, 20] }, chimenea: { x: [0, 112], y: [0, 0] }, rincon: { x: [-46, 72], y: [0, 8] },
    lavabo: { x: [-70, 20], y: [0, 6] }, espejoBano: { x: [-70, 40], y: [-20, 10] },
  };
  // los cuartos, en el orden en que se deslizan
  BB.VISTAS = { cuarto: { nombre: 'Recámara', en: 'Bedroom' }, sala: { nombre: 'Sala', en: 'Living room' }, cocina: { nombre: 'Cocina y escritorio', en: 'Kitchen & desk' }, entrada: { nombre: 'Entrada', en: 'Entryway' }, bano: { nombre: 'Baño', en: 'Bathroom' } };
})(typeof globalThis !== 'undefined' ? globalThis : this);
