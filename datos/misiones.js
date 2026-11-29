/* Misiones chiquitas del día: salen 3 al azar cada día, son opcionales y no hacerlas no tiene consecuencia.
   evento: lo que la cumple (lo avisa la regla que lo hace) · lugar: si tiene que pasar en un lugar · nombre / en: el texto.
   Agregar una misión = agregar su dato aquí. */
(function (root) {
  'use strict';
  const BB = root.BB, M = (evento, nombre, en, lugar) => ({ evento, nombre, en, ...(lugar ? { lugar } : {}) });
  BB.MISIONES = {
    estreno: M('estreno', 'Pruébate algo que nunca te pusiste', 'Try on something you have never worn'),
    look: M('look', 'Guarda un look nuevo', 'Save a new look'),
    rincon: M('rincon', 'Arregla un rincón del depa', 'Fix up a corner of your place'),
    foto: M('foto', 'Tómate una foto', 'Take a photo of yourself'),
    fotoCafe: M('foto', 'Toma una foto de tu café', 'Take a photo of your coffee', 'cafe'),
    nota: M('nota', 'Escribe una nota en tu diario', 'Write a note in your diary'),
    parque: M('visita', 'Da una vuelta por el parque', 'Take a stroll in the park', 'parque'),
    cocinar: M('cocinar', 'Cocina algo rico', 'Cook something tasty'),
    unas: M('unas', 'Píntate las uñas', 'Paint your nails'),
    pelo: M('pelo', 'Cambia de peinado', 'Try a new hairstyle'),
    mk: M('mk', 'Maquíllate como te guste', 'Do your makeup any way you like'),
    skincare: M('skincare', 'Haz tu rutina de skincare', 'Do your skincare routine'),
    cafe: M('cafe', 'Tómate un cafecito', 'Have a little coffee'),
    leer: M('leer', 'Lee un rato en el parque', 'Read for a while in the park'),
    serie: M('serie', 'Ve un capítulo de tu serie', 'Watch an episode of your show'),
    banarse: M('banarse', 'Date un baño largo', 'Take a long bath'),
    probarse: M('probarse', 'Pruébate looks en el probador', 'Try on looks at the fitting room'),
    consentirse: M('consentirse', 'Consiéntete en el salón', 'Treat yourself at the salon'),
    limpiar: M('limpiar', 'Ordena tu depa', 'Tidy up your place'),
    picnic: M('picnic', 'Haz un picnic', 'Have a picnic'),
  };
  /* Fechas especiales del calendario (mes 1 a 12, día). Navidad va en diciembre. */
  const F = (mes, dia, nombre, en) => ({ mes, dia, nombre, en });
  BB.FECHAS = [
    F(1, 1, 'Año nuevo', 'New Year’s Day'), F(2, 14, 'Día del amor y la amistad', 'Valentine’s Day'), F(3, 20, 'Llega la primavera', 'First day of spring'),
    F(6, 21, 'Llega el verano', 'First day of summer'), F(9, 22, 'Llega el otoño', 'First day of autumn'), F(10, 31, 'Noche de disfraces', 'Halloween'),
    F(12, 1, 'Empieza diciembre: ¡a decorar!', 'December begins: time to decorate!'), F(12, 21, 'Llega el invierno', 'First day of winter'),
    F(12, 24, 'Nochebuena', 'Christmas Eve'), F(12, 25, 'Navidad', 'Christmas Day'), F(12, 31, 'Fin de año', 'New Year’s Eve'),
  ];
})(typeof globalThis !== 'undefined' ? globalThis : this);
