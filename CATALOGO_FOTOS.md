# Catálogo de fotos de referencia (T1C, paso 1: inventario)

Inventario de lo que se podría dibujar en el juego, sacado de las referencias de la dueña. **Nada está dibujado todavía**: falta que la dueña lo apruebe.

## Fuentes

- 505 imágenes vistas una por una: `referencias/fotos/` (ref_001–ref_050, ref_501, ref_502), `referencias/zip/` (ref_051–ref_500, descomprimidas del zip; los originales no se tocaron) y 3 sueltas en `referencias/` (`cara_labios_gloss`, `cara_pecas_pestanas`, `manos_unas_jelly`). La especificación decía 504.
- `IDEAS_TYCOON.md`, citado por número de línea (`L120`).
- Todo se redibuja como pixel art propio: sin marcas, logos ni personas reales (donde una foto traía marca, el artículo se describe sin ella).

## Cómo leer las tablas

- **capa**: donde se pone en el clóset (base, encima, abajo, vestido, calcetas, medias, calentadores, pies, pelo, cuello, orejas, munecas, manos, tobillos, lentes, gorro, bolsa, cintura, bufanda, guantes); «-» si no es ropa.
- **fuentes**: fotos (`ref_037`) y líneas de ideas (`L120`), primero las fotos. Las filas van de más fuentes a menos.
- **existe**: el `id` de lo que el juego ya tiene (`datos/prendas.js`, `datos/muebles.js`, belleza y paredes/pisos), o `nuevo`. «+colores» en nota = ya existe pero la foto pide colores que no tiene.
- **⚠ límite**: prenda al límite de la regla (corta, strapless, halter, espalda abierta, mini). Se dibujaría encima de la capa básica, que nunca se quita. Decide la dueña.

## Cuenta

categoría | artículos | ya existen (filas) | ids distintos | nuevos
--- | --- | --- | --- | ---
Top | 30 | 7 | 7 | 23
Capa encima | 52 | 13 | 12 | 39
Abajo | 32 | 9 | 9 | 23
Vestido | 35 | 4 | 4 | 31
Pijama | 17 | 4 | 4 | 13
Piernas | 19 | 9 | 8 | 10
Calzado | 29 | 14 | 12 | 15
Bolsa | 30 | 1 | 1 | 29
Joyería | 43 | 7 | 7 | 36
Accesorio | 35 | 6 | 4 | 29
Peinado | 38 | 12 | 12 | 26
Color-pelo | 16 | 12 | 12 | 4
Maquillaje | 21 | 9 | 9 | 12
Unas | 27 | 20 | 20 | 7
Mueble | 93 | 10 | 10 | 83
Adorno | 154 | 17 | 17 | 137
Cuarto | 54 | 1 | 1 | 53
Casa | 20 | 1 | 1 | 19
**Total** | **745** | **156** | **150** | **589**

## Al límite (decide la dueña)

- Bralette de encaje (se asoma bajo el suéter) (ref_234, ref_343)
- Top asimétrico de un hombro, manga larga (también crop o con frase inventada) (ref_368, ref_430, ref_433)
- Playera oversized caída de un hombro (con letras, jaretas o tipo murciélago) (ref_022, ref_231, ref_338)
- Blusa de un hombro tipo capa o con mangas amplias de gasa (ref_208, ref_230, ref_499)
- Top de punto cruzado de hombros descubiertos (ref_337)
- Top ajustado de hombros descubiertos manga larga (ref_009)
- Blusa drapeada de hombros caídos manga larga (ref_185, ref_473)
- Top deportivo tipo bra (con cárdigan de ballet encima) (ref_427)
- Blusa de encaje crochet de hombros descubiertos (ref_184, ref_229)
- Top tejido corto con botones de joya y manga abullonada (ref_471)
- Suéter oversized de hombros caídos o descubiertos (liso, acanalado o con lazo en la manga) (ref_134, ref_139, ref_211, ref_212)
- Sudadera de un hombro o de hombros descubiertos (larga, corta, con número o lazo tejido) (ref_205, ref_215, ref_235, ref_395)
- Cárdigan liso (corto, delgado acanalado u oversized) (ref_209, ref_317, ref_407, ref_470)
- Suéter de cuello doblado y hombros caídos (con moños y pompones opcional) (ref_330, ref_408, ref_438)
- Suéter de rayas (también crop oversized o franjas de colegio) (ref_349, ref_502)
- Suéter de un hombro (ajustado, acanalado o calado holgado) (ref_125, ref_206)
- Suéter con bufanda integrada (ref_378)
- Sudadera con moños (también corta) (ref_142)
- Suéter corto con letras grandes inventadas (ref_501)
- Suéter de punto cruzado (también corto de hombros caídos) (ref_218)
- Suéter ajustado de peplum (también de hombros descubiertos) (ref_223)
- Suéter corto de hombros descubiertos con lazo y manga campana (ref_232)
- Suéter esponjoso de espalda abierta con moño de terciopelo (ref_351)
- Short corto ajustado (tipo ciclista o mini, con cordón lateral opcional) (ref_206, ref_231, ref_303)
- Short de encaje (ref_131)
- Vestido de punto de hombros descubiertos o de un hombro (liso, acanalado, franjas o flor) (ref_204, ref_210, ref_221)
- Vestido slip de satín (cuello caído, corto, o con olán de encaje encima de playera) (ref_032, ref_119, ref_121, ref_240)
- Vestido largo sirena (manga globo, de un hombro con manga drapeada o de punto con capa) (ref_409, ref_435)
- Vestido de noche largo sin tirantes (gasa con pañuelo al cuello o liso) (ref_192, ref_366)
- Vestido de encaje de hombros descubiertos con mangas acampanadas y cola asimétrica (ref_217)
- Vestido halter (largo con argolla dorada o cadenas de perlas) (ref_216)
- Vestido suéter holgado de hombros recortados con cuello alto (ref_203, ref_207)
- Vestido largo de manga larga de un hombro fruncido ()
- Vestido largo drapeado de hombros caídos (ref_425)
- Vestido de terciopelo de hombros caídos ()
- Vestido corto de gasa halter con holanes (ref_213)
- Vestido suéter de trenzas sin mangas, cuello alto y espalda abierta (ref_485)
- Traje de baño (bikini o de una pieza) (ref_019, ref_230, ref_236)
- Pijama de satín de cami o blusa con lazos y short (con encaje) (ref_048, ref_066)
- Medias blancas de red hasta el muslo con holán de encaje y moño (ref_083)

## EXCLUIDO

- Nada. La dueña decidió que todo entra; lo que era íntimo se ajustó (ver la nota «Ajustados»).

## Notas

- **Tal cual la foto** (decisión de la dueña, 29-nov-2026: «son lindos, nada malo»), con ⚠: traje de baño bikini o de una pieza (ref_019, ref_230, ref_236, L128), camisola y pijama de satín (ref_032, ref_048), medias de red con holán y moño (ref_083), short de encaje (ref_131), bralette de encaje (ref_234, ref_343) y top deportivo tipo bra (ref_427).
- Regla 3 cambiada (29-nov-2026, ya está en `PLAN_MAESTRO.md`): en la playa o la alberca el traje de baño cuenta como su capa básica, así que el top y el short básicos no se ven debajo. Fuera de esa escena la capa básica sigue puesta.
- La sección «Límite final» de `ESPEC_T1C_CATALOGO.md` (29-nov-2026) quitaba bralette, short de encaje, top tipo bra, slip, medias de red y microshorts. La dueña decidió en el chat seguir lo que dijo ahí: todo entra tal cual la foto.
- Regresados de la exclusión porque se pueden dibujar opacos: suéter de mohair esponjoso (L253, L290) y calcetas de tul con puntitos (L159).
- Regresados por decisión de la dueña (29-nov-2026): shorts cortos (ref_206, ref_231, ref_303) y espaldas abiertas (ref_407, ref_485). Van con ⚠ y encima de la capa básica, que nunca se quita.
- También regresados por decisión de la dueña: las fotos marcadas como «transparentes» (ref_185, ref_229, ref_344, ref_358, ref_433) son ropa normal. Se unieron a la blusa de hombros caídos, la blusa de crochet, el suéter de mohair y el top asimétrico. En el juego toda la ropa se dibuja opaca.
- Suéteres y tops cortos se dibujan encima del top básico: no se ve la cintura.
- Arete de nariz → usa la opción de `piercing` que ya existe en la cara.
- De la lista de ideas: rasgos de cara y cuerpo van al creador de personaje; los lugares de afuera son fondos; sin mascotas; las frases de pared se inventan; la ropa de playa va cubierta; las pijamas usan la capa base.
- Lámparas, candelabro y tocadiscos de maleta quedaron en adorno; espejos de pared y de piso en mueble. Cortinas de tul/gasa son un artículo nuevo; las opacas largas son `cortinas` +colores.

## Ropa

### Top (30: 7 ya existen, 23 nuevos)

categoria | nombre es | nombre en | capa | colores | fuentes | existe | nota
--- | --- | --- | --- | --- | --- | --- | ---
top | Cami con orilla de encaje y moño o listones | Lace-trim bow cami | base | blanco/crema | ref_227, ref_238, ref_250, ref_255, L120, L121, L197, L411 | camiEncaje | 
top | Bralette de encaje (se asoma bajo el suéter) | Lace bralette | base | blanco/negro | ref_234, ref_343 | nuevo | ⚠ límite (tal cual la foto, decisión de la dueña)
top | Blusa de manga abullonada (bordada, texturizada, fruncida, cuello cuadrado o con lazo en la cintura) | Puff-sleeve blouse | base | blanco/crema/malva/rosa palo | ref_015, ref_158, ref_197, ref_199, ref_201, ref_320, ref_494, L97 | nuevo | 
top | Top de tirantes acanalado (también cuello cuadrado) | Ribbed tank top | base | blanco/crema | ref_010, ref_039, ref_042, ref_146, ref_147, ref_301, ref_470, ref_472 | topCanale | variante de cuello cuadrado; +colores
top | Playera oversized (lisa o con estampado retro inventado) | Oversized graphic tee | base | blanco/negro/gris/crema/rosa | ref_102, ref_136, ref_413, L130, L357 | playeraRetro | +colores; también lisa
top | Playera de manga larga lisa o acanalada | Plain / ribbed long-sleeve tee | base | blanco/gris claro/gris jaspeado/azul cielo | ref_024, ref_119, ref_333, ref_449, L278 | blusaAcanalada | +colores
top | Top asimétrico de un hombro, manga larga (también crop o con frase inventada) | Asymmetric one-shoulder long-sleeve top | base | blanco/crema | ref_368, ref_430, ref_433, L127, L316, L369 | nuevo | ⚠ límite (hombro descubierto; variante corta)
top | Playera básica (también ajustada de manga casquillo) | Basic tee | base | blanco/negro | ref_202, ref_241, ref_272, L71 | playera | L71 pide el top básico en general (playera, top o cami); +colores
top | Blusa con lazo o moño largo al cuello (también cuello V) | Tie-neck blouse | base | blanco/negro | ref_463, ref_477, L406, L409 | blusaSatin | +colores
top | Playera oversized caída de un hombro (con letras, jaretas o tipo murciélago) | Oversized off-shoulder tee | base | negro/gris/blanco/vino | ref_022, ref_231, ref_338, L277 | nuevo | ⚠ límite (hombro descubierto)
top | Blusa de un hombro tipo capa o con mangas amplias de gasa | One-shoulder cape top | base | beige/crema | ref_208, ref_230, ref_499, L107, L436 | nuevo | ⚠ límite (hombro descubierto)
top | Top de punto cruzado de hombros descubiertos | Off-shoulder wrap knit top | base | negro/crema | ref_337, L276, L368 | nuevo | ⚠ límite (hombros descubiertos)
top | Camisa de botones (rayas finas o plisada) | Button-up shirt | base | azul/blanco/crema | ref_458, ref_495, cara_pecas_pestanas | nuevo | una fuente no es foto ni línea: «cara_pecas_pestanas»
top | Top de punto manga corta (liso o cuello barco) | Short-sleeve knit top | base | blanco/rosa durazno/crema/durazno | ref_464, L408, L439 | nuevo | 
top | Henley (oversized o waffle) | Henley | base | crema | ref_144, L133 | nuevo | 
top | Top ajustado de hombros descubiertos manga larga | Off-shoulder long-sleeve top | base | negro/rosa | ref_009, L92 | nuevo | ⚠ límite (hombros descubiertos)
top | Blusa drapeada de hombros caídos manga larga | Draped off-shoulder blouse | base | crema/gris perla/beige/blanco | ref_185, ref_473, L408 | nuevo | ⚠ límite (hombros descubiertos)
top | Blusa holgada ligera (gasa o lino) | Loose chiffon / linen blouse | base | crema/beige | ref_163, L127 | nuevo | 
top | Top deportivo de tirantes | Athletic tank top | base | gris/gris claro/topo/azul bebé | ref_431, L370 | nuevo | 
top | Top deportivo tipo bra (con cárdigan de ballet encima) | Sports bra top | base | azul bebé/blanco/gris | ref_427 | nuevo | ⚠ límite (tal cual la foto, decisión de la dueña)
top | Top de cuello alto (tortuga con manga o sin mangas) | Mock-neck / turtleneck top | base | negro | ref_004, L97 | topCuello | manga larga o sin mangas
top | Blusa de encaje crochet de hombros descubiertos | Off-shoulder crochet lace blouse | base | blanco/crema/verde olivo | ref_184, ref_229 | nuevo | ⚠ límite (hombros descubiertos; ref_229 corta con lazo y manga campana)
top | Blusa de cuello en V | V-neck blouse | base | negro | ref_314 | nuevo | 
top | Blusa con orilla de encaje | Lace-trim blouse | base | blanco | ref_182 | nuevo | 
top | Blusa con cuello de holán | Ruffle-collar blouse | base | blanco | ref_404 | nuevo | 
top | Blusa con estampado floral pequeño | Ditsy floral blouse | base | crema/verde/rojo | ref_200 | nuevo | 
top | Camisa de franela a cuadros | Plaid flannel shirt | base | mostaza/rojo/negro | ref_003 | nuevo | 
top | Top de crochet con holanes | Ruffled crochet top | base | verde/crema | L126 | nuevo | 
top | Top tejido corto con botones de joya y manga abullonada | Jewel-button cropped knit top | base | vino | ref_471 | nuevo | ⚠ límite (corto)
top | Playera tipo polo de punto con ribete | Tipped knit polo | base | azul marino/blanco | ref_259 | nuevo | 

### Capa encima (52: 13 ya existen, 39 nuevos)

categoria | nombre es | nombre en | capa | colores | fuentes | existe | nota
--- | --- | --- | --- | --- | --- | --- | ---
capa-encima | Suéter oversized de hombros caídos o descubiertos (liso, acanalado o con lazo en la manga) | Oversized off-shoulder sweater | encima | crema/gris/avena/blanco/beige/café claro | ref_134, ref_139, ref_211, ref_212, ref_214, ref_301, ref_321, ref_341, ref_343, ref_345, ref_350, ref_361, ref_375, ref_386, L99, L100, L118, L243, L253, L278, L290, L292, L294, L319, L340 | sueterHombro | ⚠ límite (hombros descubiertos); +colores; el juego lo llama «de un hombro», revisar
capa-encima | Suéter oversized de cuello redondo (liso o acanalado) | Oversized crewneck sweater | encima | crema/blanco/gris/marfil/beige/vino | ref_171, ref_181, ref_198, ref_233, ref_244, ref_278, ref_298, ref_310, ref_311, ref_322, ref_403, ref_412, ref_418, ref_465, L86, L124, L196, L240, L251, L321, L352, L410 | nuevo | 
capa-encima | Suéter de trenzas (ajustado, oversized, crop o cuello V) | Cable-knit sweater | encima | crema/blanco/rojo/avena/beige/rosa pastel | ref_020, ref_025, ref_037, ref_044, ref_045, ref_046, ref_089, ref_127, ref_133, ref_135, ref_249, ref_290, ref_305, ref_389, ref_392, L86, L197, L242, L250, L339 | sueterTrenzas | +colores
capa-encima | Suéter oversized de cuello V (orilla de encaje opcional) | Oversized V-neck sweater | encima | crema/rosa/beige/blanco/rosa palo/topo | ref_129, ref_131, ref_234, ref_239, ref_243, ref_248, ref_255, ref_261, ref_309, ref_346, ref_415, L85, L86, L119, L193, L252, L290, L291, L355 | nuevo | 
capa-encima | Hoodie oversized (liso, con moño bordado o frase inventada; con o sin cierre) | Oversized hoodie | encima | gris/malva/vino/beige/crema/amarillo mantequilla | ref_021, ref_026, ref_241, ref_245, ref_246, ref_256, ref_384, L80, L98, L124, L195, L340, L435 | hoodie | +colores; variantes con cierre y cuello doblado
capa-encima | Sudadera oversized de cuello redondo (lisa, letras universitarias o estampado inventado) | Oversized crewneck sweatshirt | encima | gris/crema/blanco/gris jaspeado/azul marino/gris oscuro | ref_121, ref_123, ref_145, ref_156, ref_293, ref_299, ref_303, L133, L241, L242, L248, L444 | sudadera | +colores; lisa o con letras inventadas
capa-encima | Suéter de cuello alto o de tortuga (también grueso u oversized) | Turtleneck sweater | encima | crema/café/marfil/avena/topo/gris lila | ref_291, ref_318, ref_360, ref_367, ref_374, ref_391, ref_396, L239, L291, L337, L338 | nuevo | 
capa-encima | Suéter peludito o de mohair (también crop) | Fuzzy mohair sweater | encima | blanco/crema/rosa/rosa palo/lila/gris | ref_007, ref_138, ref_140, ref_344, ref_358, ref_315, ref_406, L85, L199, L253, L290, L350 | sueterPeludo | +colores; en el juego es de hombros descubiertos, estos son de cuello normal
capa-encima | Sudadera de un hombro o de hombros descubiertos (larga, corta, con número o lazo tejido) | Off-shoulder sweatshirt | encima | blanco/crema/gris/gris oxford/gris oscuro | ref_205, ref_215, ref_235, ref_395, ref_486, ref_498, L101, L120, L438 | nuevo | ⚠ límite (hombros descubiertos; variante corta); parecida a sueterHombro pero de sudadera
capa-encima | Suéter nórdico de grecas o copos (con ositos opcional) | Fair isle sweater | encima | crema/café/rojo/vino/azul marino/gris | ref_300, ref_398, ref_405, ref_411, L240, L336, L348, L351 | sueterNordico | +colores
capa-encima | Chamarra de borrega (lisa, floral, con cierre o botones de palito) | Sherpa jacket | encima | crema/beige/blanco/gris/mostaza/verde | ref_308, ref_350, ref_404, ref_454, L292, L349, L393 | chamarra | +colores
capa-encima | Hoodie de borrega (crop con pompones, largo o con orejitas de osito) | Sherpa hoodie | encima | crema/blanco/café | ref_137, ref_141, ref_306, L88, L92, L249 | nuevo | 
capa-encima | Suéter con moños (tejidos, estampados, en la espalda o en la cintura) | Bow sweater | encima | rojo/blanco/gris/rosa palo/negro | ref_393, ref_422, L293, L336, L355, L437 | sueterMono | +colores
capa-encima | Cárdigan liso (corto, delgado acanalado u oversized) | Plain cardigan | encima | negro/crema/azul marino/café chocolate | ref_209, ref_317, ref_407, ref_470, L103, L317, L407 | nuevo | ref_407: grueso, caído de la espalda (⚠ límite, regresado con permiso de la dueña)
capa-encima | Abrigo largo (recto, de lana o tipo capa) | Long coat | encima | negro/azul marino | ref_004, ref_376, ref_452, L319, L353, L388 | abrigo | +colores
capa-encima | Cárdigan calado (corto con lazo u oversized esponjoso) | Open-knit cardigan | encima | crema/blanco | ref_237, ref_238, L104, L121, L410 | nuevo | 
capa-encima | Suéter de cuello doblado y hombros caídos (con moños y pompones opcional) | Fold-over collar sweater | encima | crema/beige/blanco | ref_330, ref_408, ref_438, L100 | nuevo | ⚠ límite (hombros descubiertos)
capa-encima | Suéter de rayas (también crop oversized o franjas de colegio) | Striped sweater | encima | blanco/azul marino/gris/crema/gris oscuro | ref_349, ref_502, L292, L444 | nuevo | ⚠ límite (variante de hombros descubiertos)
capa-encima | Suéter calado o de punto pointelle | Open-knit / pointelle sweater | encima | crema | ref_126, L100, L277, L354 | nuevo | 
capa-encima | Cárdigan esponjoso (corto u oversized) | Fuzzy cardigan | encima | blanco/crema | ref_356, ref_370, ref_472, L293 | nuevo | 
capa-encima | Suéter o sudadera de medio cierre (borrega o acanalado crop) | Half-zip sweater | encima | crema/blanco | ref_313, L250, L320 | halfzip | +colores; variante acanalada
capa-encima | Suéter de un hombro (ajustado, acanalado o calado holgado) | One-shoulder sweater | encima | rosa/beige/crema | ref_125, ref_206, L85 | sueterHombro | ⚠ límite (hombro descubierto); revisar si es el mismo del juego
capa-encima | Suéter de punto acanalado (puños de olán opcional) | Ribbed knit sweater | encima | rosa/blanco/crema | ref_055, ref_104, ref_162 | nuevo | 
capa-encima | Suéter con bufanda integrada | Scarf-neck sweater | encima | blanco | ref_378, L118, L320 | nuevo | ⚠ límite (una variante de hombros descubiertos)
capa-encima | Cárdigan de trenzas (con botones o cierre, también oversized) | Cable-knit cardigan | encima | crema | ref_101, ref_347, L294 | nuevo | 
capa-encima | Chamarra de cuero (con o sin cuello) | Leather jacket | encima | negro | ref_005, ref_155, ref_383 | nuevo | 
capa-encima | Abrigo peludo (liso o de rayas tipo tigre) | Faux-fur coat | encima | café/crema/negro | ref_372, L310, L321 | nuevo | 
capa-encima | Hoodie con cerezas u otro bordado inventado | Embroidered cherry hoodie | encima | blanco/crema/rojo | ref_128, L88 | hoodieCerezas | 
capa-encima | Sudadera con moños (también corta) | Bow sweatshirt | encima | café/rosa | ref_142, L92 | nuevo | ⚠ límite (variante corta); parecida a sueterMono
capa-encima | Suéter tipo varsity de trenzas con número y franjas | Varsity cable sweater | encima | café claro/crema/camel/negro/rojo | ref_130, L87 | nuevo | parecido a sudadera pero tejido
capa-encima | Suéter corto con letras grandes inventadas | Cropped letter sweater | encima | gris/crema | ref_501, L443 | nuevo | ⚠ límite (corto)
capa-encima | Suéter de punto cruzado (también corto de hombros caídos) | Wrap knit sweater | encima | blanco/crema | ref_218, L101 | nuevo | ⚠ límite (variante corta de hombros descubiertos)
capa-encima | Suéter ajustado de peplum (también de hombros descubiertos) | Peplum sweater | encima | crema/vino | ref_223, L316 | nuevo | ⚠ límite (variante de hombros descubiertos)
capa-encima | Cárdigan grueso con corazones bordados | Heart-embroidered cardigan | encima | crema/rojo | ref_143, L132 | cardiganCorazon | 
capa-encima | Cárdigan con lazos al frente (acanalado) | Tie-front cardigan | encima | rosa | ref_250, L197 | nuevo | 
capa-encima | Cárdigan cruzado tipo ballet con lazo | Ballet wrap cardigan | encima | blanco | ref_427, L370 | nuevo | 
capa-encima | Camisa de lino oversize (abierta encima) | Oversized linen shirt | encima | crema/blanco | ref_146, ref_148 | nuevo | 
capa-encima | Suéter corto de hombros descubiertos con lazo y manga campana | Off-shoulder tie-front bell-sleeve crop sweater | encima | crema | ref_232 | nuevo | ⚠ límite (corto y hombros descubiertos)
capa-encima | Suéter largo oversize tipo vestido | Long oversized sweater | encima | crema | ref_371 | nuevo | 
capa-encima | Suéter tejido con botones al cuello | Button-neck knit sweater | encima | negro | ref_191 | nuevo | 
capa-encima | Suéter esponjoso de espalda abierta con moño de terciopelo | Open-back fuzzy sweater with velvet bow | encima | gris/negro | ref_351 | nuevo | ⚠ límite (espalda abierta)
capa-encima | Cárdigan corto con botones de flor de perla | Cropped pearl-flower button cardigan | encima | vino | L407 | nuevo | 
capa-encima | Cárdigan tejido esponjoso con peplum | Fuzzy peplum cardigan | encima | crema | ref_382 | nuevo | 
capa-encima | Bolero calado | Open-knit bolero | encima | blanco | L116 | nuevo | 
capa-encima | Cárdigan largo calado | Long open-knit duster cardigan | encima | durazno/crema | ref_220 | nuevo | 
capa-encima | Abrigo corto acampanado oversized | Oversized swing coat | encima | negro | ref_410 | nuevo | 
capa-encima | Blazer de tweed con botones dorados | Tweed blazer | encima | crema/negro | ref_399 | nuevo | 
capa-encima | Kimono de playa de textura waffle | Waffle beach kimono | encima | crema/blanco | ref_019, ref_236, L128 | nuevo | 
capa-encima | Chaqueta holgada de tela suave | Relaxed soft jacket | encima | crema | ref_247 | nuevo | 
capa-encima | Chamarra corta acanalada con cierre | Ribbed cropped zip jacket | encima | crema | ref_379 | nuevo | 
capa-encima | Chamarra acolchada corta | Cropped puffer jacket | encima | blanco | ref_225 | nuevo | 
capa-encima | Chamarra corta | Short jacket | encima | blanco | L122 | nuevo | 

### Abajo (32: 9 ya existen, 23 nuevos)

categoria | nombre es | nombre en | capa | colores | fuentes | existe | nota
--- | --- | --- | --- | --- | --- | --- | ---
abajo | Jeans anchos (también tipo barril o deslavados) | Wide-leg / barrel jeans | abajo | azul claro/azul/azul oscuro/gris deslavado/negro/crema | ref_003, ref_008, ref_105, ref_109, ref_110, ref_201, ref_245, ref_246, ref_249, ref_260, ref_291, ref_298, ref_300, ref_321, ref_404, ref_438, ref_501, ref_502, L196, L198, L240, L444 | jeansAnchos | +colores; variante barril
abajo | Mini falda plisada (lisa, de cuadros, de gamuza o con enagua de holanes) | Pleated mini skirt | abajo | negro/blanco/vino/beige/topo/cuadros café | ref_089, ref_138, ref_205, ref_225, ref_234, ref_239, ref_244, ref_393, ref_405, ref_410, ref_411, L94, L119, L122, L193, L348, L351, L353 | faldaPlisada | +colores; cuadros
abajo | Pants de sudadera o jogger (con cordón) | Sweatpants / joggers | abajo | gris/rosa/blanco/café/negro/gris jaspeado | ref_050, ref_198, ref_235, ref_433, L92, L120, L242, L293, L320, L353, L354, L369, L445 | pants | +colores
abajo | Falda de holanes en capas (con encaje, flores, pompones o tul) | Tiered ruffle skirt | abajo | blanco/crema/rosa/beige/rosa pastel/gris | ref_162, ref_238, ref_243, ref_255, ref_330, ref_341, ref_406, L98, L121, L193, L197, L278, L350 | faldaHolanes | +colores
abajo | Jeans rectos (también doblados u oscuros de tiro bajo) | Straight jeans | abajo | azul/blanco/crema/azul claro/azul oscuro | ref_227, ref_232, ref_250, L80, L118, L121, L197, L239, L241, L253, L349, L443 | jeans | +colores
abajo | Pantalón ancho de vestir o palazzo (fluido o de pinzas) | Wide-leg trousers / palazzo | abajo | crema/beige/blanco/negro | ref_412, ref_415, ref_418, ref_430, ref_464, ref_470, ref_471, ref_499, L195, L355, L368, L437 | nuevo | 
abajo | Pants anchos de jareta (lisos, de algodón o con moños) | Wide-leg drawstring lounge pants | abajo | crema/beige/blanco/gris/café/rosa | ref_142, ref_356, ref_368, ref_374, ref_379, L124, L316, L318, L337, L349, L438 | nuevo | 
abajo | Pantalón ancho de punto (acanalado o de trenzas, con cordón) | Wide-leg knit lounge pants | abajo | crema/beige/avena/blanco/rosa/topo | ref_108, ref_132, ref_133, ref_134, ref_233, ref_241, ref_392, ref_398, ref_403, L90, L349 | nuevo | 
abajo | Short de algodón (con cordón) | Cotton shorts | abajo | blanco/vino/gris | ref_215, ref_299, L101, L128, L241, L248, L252 | nuevo | 
abajo | Short corto ajustado (tipo ciclista o mini, con cordón lateral opcional) | Short fitted shorts (bike or mini, optional side ties) | abajo | beige/gris oscuro/vino | ref_206, ref_231, ref_303 | nuevo | ⚠ límite (muy corto; regresado de la exclusión con permiso de la dueña)
abajo | Leggings (rectos o acampanados) | Leggings | abajo | negro/gris/azul cielo | ref_310, ref_313, ref_427, ref_431, L251, L370 | leggings | +colores; variante acampanada
abajo | Falda de satín al bies (midi o larga) | Satin bias skirt | abajo | crema/champaña/rosa/rosa pastel | ref_097, ref_463, ref_465, ref_472, L410, L411 | midiSatin | +colores; también largo maxi
abajo | Pantalón acampanado (de vestir tiro alto o bastilla deshilachada) | Flared trousers | abajo | crema/negro/blanco/beige | ref_068, ref_477, L406, L407, L408 | pantalonAncho | +colores; L406–L408 también piden recto
abajo | Mini falda de punto acanalado (orilla de encaje y lazo opcional) | Ribbed knit mini skirt | abajo | blanco/gris/beige/negro/crema | ref_191, ref_212, ref_214, ref_218, L101 | nuevo | 
abajo | Falda midi de punto acanalado | Ribbed knit midi skirt | abajo | rosa/crema/blanco/rosa palo | ref_147, ref_360, ref_494, L292, L437 | nuevo | 
abajo | Pants de rayas (con cordón, también anchos) | Striped lounge pants | abajo | rosa/gris/azul/blanco/gris azulado | ref_125, ref_301, L90, L243 | nuevo | 
abajo | Pants de cuadros (también vichy o afelpados) | Plaid lounge pants | abajo | rojo/negro/rosa/azul marino/blanco | L90, L133, L134, L356 | nuevo | parecido a la parte de abajo de pijamaCuadros
abajo | Mini falda lisa (también evasé) | Plain mini skirt | abajo | blanco/vino/crema/beige | ref_208, L107, L336, L338 | nuevo | 
abajo | Falda plisada larga o midi | Pleated long / midi skirt | abajo | negro/gris topo | ref_473, L94, L409 | nuevo | 
abajo | Mini falda recta de pana | Corduroy mini skirt | abajo | café/vino/café chocolate | ref_391, ref_396, L339 | miniPana | +colores
abajo | Pants afelpados (lisos o navideños de renos y pinos) | Fleece pants | abajo | blanco/rojo | L132, L439 | nuevo | 
abajo | Short de punto (acanalado o tejido, de conjunto) | Knit shorts | abajo | rosa/crema | ref_309, L92 | nuevo | 
abajo | Short de encaje | Lace shorts | abajo | blanco/crema | ref_131 | nuevo | ⚠ límite (tal cual la foto, decisión de la dueña)
abajo | Short de borrega | Sherpa shorts | abajo | crema/blanco | L92, L249 | nuevo | 
abajo | Pareo | Sarong | abajo | beige/crema/blanco | ref_019, ref_230, ref_236, L127, L128 | nuevo | 
abajo | Falda de crochet con holanes en capas | Ruffled crochet skirt | abajo | verde olivo/crema | ref_229, L126 | nuevo | 
abajo | Pantalón globo | Balloon pants | abajo | azul oscuro | L319 | nuevo | 
abajo | Short de holanes | Ruffle shorts | abajo | - | L277 | nuevo | 
abajo | Short estampado de ositos | Teddy-print shorts | abajo | - | L243 | nuevo | 
abajo | Falda midi lisa | Plain midi skirt | abajo | crema | L409 | nuevo | 
abajo | Falda larga de mezclilla tipo globo | Barrel denim maxi skirt | abajo | azul marino | ref_375 | nuevo | 
abajo | Falda larga de felpa con jareta | Drawstring sweat maxi skirt | abajo | crema | ref_498 | nuevo | 

### Vestido (35: 4 ya existen, 31 nuevos)

categoria | nombre es | nombre en | capa | colores | fuentes | existe | nota
--- | --- | --- | --- | --- | --- | --- | ---
vestido | Vestido de punto de hombros descubiertos o de un hombro (liso, acanalado, franjas o flor) | Off-shoulder knit dress | vestido | blanco/rojo/negro/vino | ref_204, ref_210, ref_221, L102, L103 | nuevo | ⚠ límite (hombros descubiertos); parecido a vestidoPunto
vestido | Vestido suéter oversized (cuello V, cuello alto o mangas globo) | Oversized sweater dress | vestido | crema/vino/topo | ref_429, L199, L317, L366 | vestidoPunto | +colores
vestido | Vestido sudadera (con capucha, hoodie o playera enorme) | Hoodie / tee dress | vestido | blanco/gris oscuro/gris/crema | ref_226, L116, L196, L243 | nuevo | 
vestido | Vestido slip de satín (cuello caído, corto, o con olán de encaje encima de playera) | Satin slip dress | vestido | champaña/blanco/rosa | ref_032, ref_119, ref_121, ref_240, L317 | vestidoSatin | +colores; ⚠ límite ref_032: escote y corto, tal cual la foto
vestido | Vestido largo sirena (manga globo, de un hombro con manga drapeada o de punto con capa) | Mermaid gown | vestido | negro/topo/beige/crema | ref_409, ref_435, L356, L365 | nuevo | ⚠ límite (variante de un hombro)
vestido | Vestido corto de punto con manga campana (orilla ondulada o en contraste, cinturón o moñito) | Bell-sleeve knit mini dress | vestido | crema/negro/blanco/amarillo | ref_013, ref_224, L113 | nuevo | 
vestido | Vestido de noche largo sin tirantes (gasa con pañuelo al cuello o liso) | Strapless evening gown | vestido | vino/negro | ref_192, ref_366, L95 | nuevo | ⚠ límite (strapless)
vestido | Vestido largo con capa drapeada | Cape-overlay maxi gown | vestido | crema/marfil | ref_424, ref_428, L363 | nuevo | 
vestido | Vestido largo de satín (tirantes con cuello caído o escote V) | Long satin gown | vestido | champaña | ref_222, L107, L115 | nuevo | 
vestido | Vestido corto de punto de trenzas con listón al cuello | Cable-knit ribbon dress | vestido | blanco/negro | ref_209, L103 | nuevo | 
vestido | Vestido corto de encaje con manga campana y moño | Lace bell-sleeve mini dress | vestido | blanco | ref_219, L105 | nuevo | 
vestido | Vestido de encaje de hombros descubiertos con mangas acampanadas y cola asimétrica | Off-shoulder lace bell-sleeve high-low dress | vestido | blanco | ref_217, L105 | nuevo | ⚠ límite (hombros descubiertos)
vestido | Vestido de satín con holanes de encaje y lazo | Lace-ruffle satin dress | vestido | blanco/crema | ref_242, L114 | nuevo | 
vestido | Vestido halter (largo con argolla dorada o cadenas de perlas) | Halter dress | vestido | vino/rosa/dorado | ref_216, L106 | nuevo | ⚠ límite (halter)
vestido | Vestido corto de holanes en capas | Tiered ruffle mini dress | vestido | negro | ref_228, L115 | nuevo | 
vestido | Vestido largo floral | Floral maxi dress | vestido | blanco/azul | ref_237, L115 | nuevo | parecido a vestidoFloral pero largo
vestido | Vestido largo de punto de tirantes (acanalado) | Ribbed knit cami maxi dress | vestido | crema | ref_220, L104 | nuevo | 
vestido | Vestido largo de cuello cuadrado (manga abullonada corta o de terciopelo) | Square-neck maxi gown | vestido | negro | ref_423, L362 | nuevo | 
vestido | Vestido con moño al cuello y manga abullonada (midi satinado o largo) | Bow-neck puff-sleeve dress | vestido | crema | ref_426, L364 | nuevo | 
vestido | Vestido midi de vuelo (también cuello barco) | Fit-and-flare midi dress | vestido | negro | ref_445, L381 | nuevo | 
vestido | Vestido suéter holgado de hombros recortados con cuello alto | Cold-shoulder mock-neck sweater dress | vestido | crema/negro | ref_203, ref_207 | nuevo | ⚠ límite (hombros descubiertos)
vestido | Mini vestido de punto con botones y orilla de encaje | Lace-trim button knit mini dress | vestido | negro/crema | L95 | vestidoNegro | +colores
vestido | Vestido floral de manga abullonada | Puff-sleeve ditsy floral dress | vestido | crema/azul | ref_165 | vestidoFloral | 
vestido | Vestido largo de manga larga de un hombro fruncido | Long-sleeve one-shoulder ruched gown | vestido | blanco | L363 | nuevo | ⚠ límite (hombro descubierto)
vestido | Vestido largo drapeado de hombros caídos | Draped off-shoulder maxi dress | vestido | blanco | ref_425 | nuevo | ⚠ límite (hombros descubiertos)
vestido | Vestido midi de manga globo | Puff-sleeve midi dress | vestido | crema/beige | ref_018 | nuevo | 
vestido | Vestido de punto con cuello doblado grande y falda de vuelo | Big-collar knit skater dress | vestido | vino/dorado | L113 | nuevo | 
vestido | Vestido de terciopelo de hombros caídos | Velvet off-shoulder dress | vestido | vino | L108 | nuevo | ⚠ límite (hombros descubiertos)
vestido | Vestido de verano liso | Simple sundress | vestido | amarillo | L80 | nuevo | 
vestido | Vestido sin mangas de cuello alto con falda plisada | Sleeveless mock-neck pleated dress | vestido | negro | ref_196 | nuevo | 
vestido | Vestido de punto de trenzas de cuello alto sin mangas | Sleeveless turtleneck cable dress | vestido | gris | L435 | nuevo | 
vestido | Vestido midi de satín con nudo al frente | Satin twist-front midi dress | vestido | rosa palo | ref_370 | nuevo | 
vestido | Vestido corto de gasa halter con holanes | Tiered chiffon halter mini dress | vestido | rosa pastel | ref_213 | nuevo | ⚠ límite (halter)
vestido | Vestido suéter de trenzas sin mangas, cuello alto y espalda abierta | Sleeveless open-back turtleneck cable-knit sweater dress | vestido | gris/crema | ref_485 | nuevo | ⚠ límite (espalda abierta y corto; regresado con permiso de la dueña)
vestido | Traje de baño (bikini o de una pieza) | Swimsuit (bikini or one-piece) | vestido | crema/blanco/beige/negro/rosa | ref_019, ref_230, ref_236, L128 | nuevo | ⚠ límite (tal cual la foto, decisión de la dueña)

### Pijama (17: 4 ya existen, 13 nuevos)

categoria | nombre es | nombre en | capa | colores | fuentes | existe | nota
--- | --- | --- | --- | --- | --- | --- | ---
pijama | Pijama de satín de camisa con botones y pantalón (lisa, de rayas con vivos o floral) | Satin button-up pajama set | vestido | rosa/champaña/blanco/negro/crema/verde | ref_064, ref_479, ref_493, L82, L420 | pijamaSatin | +colores
pijama | Pantalón de pijama de cuadros o vichy (también peludo) | Plaid / gingham pajama pants | abajo | rojo/blanco/rosa/negro/azul marino | ref_135, ref_136, ref_144, ref_145, ref_422 | nuevo | solo pantalón; parecido a pijamaCuadros
pijama | Short de pijama (liso, de ositos, de rayas con holanes o floral con orilla de holán) | Pajama shorts | abajo | crema/rosa/café/azul/blanco/vino | ref_137, ref_139, ref_290, ref_395, ref_449 | nuevo | 
pijama | Pijama de cuadros (también franela escocesa) | Plaid pajamas | vestido | rojo/rosa/verde oscuro/negro | ref_394, L81, L337 | pijamaCuadros | +colores
pijama | Pijama polar o de borrega con pantalón de cuadros o vichy (letras bordadas opcional) | Fleece top with plaid pants set | vestido | beige/café/negro/rosa/blanco | ref_059, ref_067, L82 | nuevo | 
pijama | Pantalón de pijama polar o de felpa (liso o navideño de renos) | Fleece pajama pants | abajo | blanco/rojo/rosa palo/gris | ref_143, ref_293, ref_500 | nuevo | 
pijama | Pijama de algodón o muselina con encaje (camisa y short de holanes) | Lace cotton pajama set | vestido | rosa/blanco | ref_340, L81, L276 | nuevo | 
pijama | Pijama de flores (acanalada de tres piezas o de satín) | Floral pajamas | vestido | crema/rosa/verde | ref_053, L81, L413 | nuevo | 
pijama | Pijama de satín de cami o blusa con lazos y short (con encaje) | Satin cami and shorts set | vestido | rosa palo/durazno | ref_048, ref_066, L82 | nuevo | ⚠ límite ref_048: tal cual la foto
pijama | Pijama de camisola con orilla de encaje y pantalón ancho | Lace-trim cami and wide pants set | vestido | rosa pastel/champaña/blanco | ref_061, ref_065 | nuevo | 
pijama | Pantalón de pijama ancho calado o de lino | Wide pointelle / linen pajama pants | abajo | blanco/crema | ref_081, ref_084 | nuevo | 
pijama | Pijama polar de ositos (estampado o con parches) | Fleece teddy pajamas | vestido | rosa/café/blanco | ref_071, L81 | pijamaOsitos | +colores
pijama | Pijama polar o de borrega con capucha de osito (con cierre u orejitas) | Hooded bear fleece lounge set | vestido | blanco/café/crema | ref_062, ref_304 | nuevo | parecida a pijamaOsitos pero con capucha
pijama | Pijama con moños (estampada, también polar acanalada) | Bow-print pajamas | vestido | blanco/negro | ref_079, L82 | pijamaMonitos | 
pijama | Playera extragrande para dormir | Oversized sleep tee | base | gris jaspeado | ref_296 | nuevo | 
pijama | Bata de satín con cinturón | Satin robe | encima | - | L82 | nuevo | 
pijama | Pijama kimono satinada con cinta | Satin kimono wrap pajama set | vestido | rosa palo | ref_063 | nuevo | 

## Complementos

### Piernas (19: 9 ya existen, 10 nuevos)

categoria | nombre es | nombre en | capa | colores | fuentes | existe | nota
--- | --- | --- | --- | --- | --- | --- | ---
piernas | Calcetas básicas (lisas o acanaladas) | Basic crew socks | calcetas | blanco/crema/gris | ref_067, ref_071, ref_095, ref_130, ref_218, ref_293, ref_296, ref_299, ref_329, ref_392, ref_412, L241, L242, L244, L422 | nuevo | 
piernas | Calcetas sobre la rodilla (lisas, de trenza o con holán y moño) | Over-the-knee socks | calcetas | blanco/crema/negro/gris/café/beige | ref_087, ref_089, ref_098, ref_140, ref_209, ref_226, ref_244, ref_410, L103, L116, L161, L193, L249, L353, L436 | sobreRodilla | 
piernas | Calentadores (de punto, acanalados, aguados o con estrellas) | Leg warmers | calentadores | crema/blanco/rosa | ref_095, ref_101, ref_102, ref_131, ref_243, ref_305, ref_309, ref_310, ref_371, ref_427, L162, L250, L252, L321, L371 | calentadores | 
piernas | Medias lisas opacas | Opaque tights | medias | negro/beige/crema/gris/blanco | ref_225, ref_371, L95, L122, L321, L338, L339, L348, L352 | mediasNegras | +colores
piernas | Calcetas peludas (lisas o de trenza) | Fuzzy socks | calcetas | rosa/crema/blanco/negro/beige/café | ref_086, ref_481, ref_484, ref_490, ref_497, L159, L318, L415 | calcetasPeludas | 
piernas | Calcetas aguadas (también tejidas gruesas) | Slouch socks | calcetas | gris/blanco/beige/topo | ref_303, ref_313, ref_483, ref_484, L194, L248, L251 | calcetasAguadas | 
piernas | Medias semitransparentes | Sheer tights | medias | negro/café | ref_191, ref_391, ref_396, ref_405, ref_411 | mediasNegras | variante transparente
piernas | Calcetas con holán o de encaje (tobilleras) | Frilly lace socks | calcetas | blanco | ref_091, ref_092, ref_094, ref_406, L159 | calcetasEncaje | 
piernas | Medias tejidas (de trenza o caladas) | Knit tights (cable or pointelle) | medias | blanco/crema | ref_131, ref_382, L171, L316 | nuevo | 
piernas | Medias de red (lisas o con flores) | Fishnet tights | medias | negro/blanco | ref_097, ref_102, L161 | nuevo | 
piernas | Calcetas largas a la rodilla (acanaladas o de trenza) | Knee-high socks | calcetas | crema/beige | ref_306, ref_374 | calcetasAltas | 
piernas | Calcetas caladas de corazones con moño | Heart pointelle bow socks | calcetas | crema | ref_088, L160 | nuevo | 
piernas | Calcetas con listón atrás para amarrar | Tie-back ribbon socks | calcetas | rosa palo | ref_099, L160 | nuevo | 
piernas | Calcetas antiderrapantes con moño | Bow grip socks | calcetas | café/crema | ref_096, L160 | nuevo | 
piernas | Calcetas de tul (estrellitas o puntitos) | Tulle socks | calcetas | blanco/negro/rosa/gris/plata | ref_100, L159 | nuevo | 
piernas | Medias de encaje floral | Floral lace tights | medias | blanco | ref_093, L161 | nuevo | 
piernas | Medias blancas de red hasta el muslo con holán de encaje y moño | Fishnet thigh-highs with lace ruffle and bow | medias | blanco/crema/rosa pastel | ref_083 | nuevo | ⚠ límite (tal cual la foto, decisión de la dueña)
piernas | Medias de puntitos | Polka-dot tights | medias | negro | ref_309, L252 | mediasPuntos | 
piernas | Calcetas con figuritas (fantasmita, osito) | Character socks | calcetas | blanco/café | L419, L424 | nuevo | 

### Calzado (29: 14 ya existen, 15 nuevos)

categoria | nombre es | nombre en | capa | colores | fuentes | existe | nota
--- | --- | --- | --- | --- | --- | --- | ---
calzado | Botas de borrega (cortas, con plataforma, con orilla trenzada o pantubotas) | Sherpa boots | pies | camel/crema/beige/café claro/topo | ref_101, ref_243, ref_291, ref_300, ref_305, ref_309, ref_310, ref_313, ref_321, ref_371, ref_392, ref_406, L148, L194, L239, L241, L250, L251, L252, L321, L351 | botasBorrega | 
calzado | Pantuflas peludas (cerradas, abiertas, cruzadas o con moño) | Fuzzy slippers | pies | blanco/crema/rosa/beige/café | ref_060, ref_069, ref_070, ref_073, ref_082, ref_084, ref_085, ref_258, ref_299, ref_323, ref_430, ref_493, ref_497, L155, L156, L205, L242, L368, L421, L422 | pantuflas | +colores (rayas navideñas)
calzado | Tenis retro (lisos o con franjas, sin logos) | Retro sneakers | pies | blanco/crema/vino/café/rosa | ref_114, ref_123, ref_142, ref_375, ref_451, L124, L147, L154, L197, L319, L337, L355, L438 | tenis | 
calzado | Tenis gruesos (también de plataforma o plateados) | Chunky sneakers | pies | blanco/crema/plata | ref_102, ref_233, ref_241, ref_246, ref_249, ref_250, ref_298, ref_398, ref_415, ref_451, ref_498, L240 | nuevo | 
calzado | Botas altas (lisas o de tacón) | Tall boots | pies | café/negro/crema | ref_242, ref_248, ref_391, ref_396, ref_405, ref_429, L199, L252, L338, L339, L348, L366 | botasAltas | 
calzado | Tacones de punta (lisos, de charol, con moño o destalonados) | Pointed pumps | pies | nude/negro/crema | ref_228, ref_399, ref_409, ref_428, ref_473, ref_477, L330, L357, L366, L409 | tacones | 
calzado | Flats de ballet con moño (encaje, satín, gamuza o metálicas) | Bow ballet flats | pies | crema/negro/plata/blanco | ref_119, ref_412, ref_445, L153, L155, L353, L371, L381 | flats | 
calzado | Sandalias de tacón fino con tiras (al tobillo, de hojitas, de perlas o punta cuadrada) | Strappy stiletto sandals | pies | negro/blanco | ref_112, ref_124, ref_217, ref_260, L146, L151, L200 | nuevo | 
calzado | Pantuflas de borrega | Sherpa slippers | pies | crema/camel/café/gris | ref_132, ref_135, ref_484, ref_490, L339, L418, L424 | nuevo | 
calzado | Pantuflas de animalito o figura (ovejita, galleta de jengibre) | Character slippers | pies | crema/café/blanco | ref_136, ref_145, ref_293, L147, L242, L267 | nuevo | 
calzado | Slides de tira (ancha, torcida, con nudo, de cuerda o con volantes) | Strap slides | pies | crema/beige/negro/café | ref_011, ref_107, ref_120, L149, L151, L153 | slides | 
calzado | Mules de tacón con moño (fino o cuadrado) | Bow heeled mules | pies | blanco/rosa/crema | ref_110, ref_115, ref_116, ref_118, L150 | mules | 
calzado | Mary Janes de plataforma (glitter con moño atrás o de charol) | Platform Mary Janes | pies | crema/vino/brillos | ref_113, ref_411, L152, L352 | maryjanes | 
calzado | Sandalias de plataforma (de tira fruncida, de banda o con correa al tobillo) | Platform sandals | pies | blanco/crema/negro | ref_013, ref_074, ref_077, L149 | sandalias | 
calzado | Flats de ballet con listones al tobillo | Ribbon-tie ballet flats | pies | crema/blanco | ref_121, ref_237, ref_427, L154 | nuevo | 
calzado | Pantuflas tipo balerina con moño | Ballet-flat slippers with bow | pies | blanco/rosa palo/azul cielo | ref_072, ref_076, ref_080, ref_081 | flats | versión pantufla suave
calzado | Chanclas (también de plataforma acolchada) | Flip-flops | pies | crema | ref_075, L149, L509 | chanclas | 
calzado | Mules de punta cuadrada y tacón bajo (de punto acanalado) | Square-toe knit mules | pies | crema/beige | ref_008, ref_122, L151 | mules | sin moño
calzado | Botas altas aguadas de gamuza con hebilla | Slouchy suede buckle boots | pies | vino | ref_221, L108 | nuevo | 
calzado | Botines de tacón | Heeled ankle boots | pies | blanco | ref_225, L122 | botines | +colores
calzado | Botas de nieve peluditas (con agujetas) | Fluffy snow boots | pies | blanco/crema | ref_404, L349 | nuevo | 
calzado | Sandalias de cuña (con tiras cruzadas) | Wedge sandals | pies | negro | ref_068, L149 | nuevo | 
calzado | Sandalias de tacón cuadrado con tiras al tobillo | Block-heel ankle-strap sandals | pies | blanco/crema | ref_126, L146 | nuevo | 
calzado | Mocasines de charol de plataforma | Patent platform loafers | pies | negro/dorado | ref_410, L354 | nuevo | 
calzado | Sandalia de dedo con tiras al tobillo | Ankle-strap thong sandal | pies | negro | ref_111, L153 | nuevo | 
calzado | Pantuflas de satín con moño (mule o abiertas) | Satin bow slippers | pies | crema/rosa | ref_061, ref_078 | nuevo | 
calzado | Botas de lluvia cortas | Short rain boots | pies | crema | ref_329 | nuevo | 
calzado | Zuecos acolchados | Padded clogs | pies | blanco | ref_368 | nuevo | 
calzado | Patines de hielo | Ice skates | pies | blanco | L314 | nuevo | 

### Bolsa (30: 1 ya existen, 29 nuevos)

categoria | nombre es | nombre en | capa | colores | fuentes | existe | nota
--- | --- | --- | --- | --- | --- | --- | ---
bolsa | Bolsa de solapa con cadena (acolchada o lisa, chica o mediana) | Chain flap bag | bolsa | negro/crema/vino/rosa/beige/dorado | ref_240, ref_317, ref_338, ref_360, ref_399, ref_409, ref_410, ref_411, ref_415, ref_430, ref_452, ref_465, ref_472, ref_499, L110, L169, L292, L331, L352, L368, L388, L410 | bolsa | +colores
bolsa | Bolsa de hombro lisa (chica o mediana, también con hebilla) | Plain shoulder bag | bolsa | negro/crema/blanco/beige/café/gris | ref_138, ref_145, ref_181, ref_224, ref_241, ref_250, ref_300, ref_309, ref_321, ref_376, L169, L253, L336, L355, L357, L366, L367, L406, L410, L411, L437, L439 | nuevo | 
bolsa | Tote grande (de tela, lona o nylon, lisa o estampada) | Large tote | bolsa | crema/café/topo/negro/camel/gris | ref_136, ref_202, ref_233, ref_298, ref_305, ref_322, ref_398, L124, L250, L337 | nuevo | 
bolsa | Bolsa estructurada de asa corta (con broche, candado, bordada o textura de cocodrilo inventada) | Structured top-handle bag | bolsa | crema/blanco/negro/rosa/vino/camel | ref_013, ref_217, ref_274, ref_406, ref_425, ref_428, ref_429, ref_471, ref_477, L351 | nuevo | 
bolsa | Bolsa de hombro de gamuza (también tipo morral o con hebilla) | Suede shoulder bag | bolsa | café/camel | ref_243, ref_255, ref_291, L194, L197, L239, L321, L339, L364 | nuevo | 
bolsa | Charms para bolsa (cerezas, perlas, corazón, llavecita, florecitas, moño, osito, mariposa) | Bag charms | bolsa | rosa/dorado/rojo/blanco/perla | ref_151, ref_157, ref_162, ref_447, ref_456, L139, L140, L142, L143 | nuevo | 
bolsa | Clutch (de perlas, tejido, acolchado o liso) | Clutch | bolsa | crema/blanco/vino | ref_222, ref_391, ref_424, L111, L338, L363 | nuevo | 
bolsa | Bolsa baguette (con cadena, orilla de encaje o monograma inventado) | Baguette bag | bolsa | rosa/blanco/dorado | ref_129, ref_147, ref_157, L138, L140 | nuevo | 
bolsa | Bolsa de hombro media luna | Crescent shoulder bag | bolsa | negro/crema/blanco/café | ref_393, ref_396, ref_470, ref_498 | nuevo | 
bolsa | Tote con flores (bordadas o estampadas, a veces con moño de organza) | Floral tote | bolsa | crema/rosa/gris | ref_154, ref_418, L141, L354 | nuevo | 
bolsa | Bolsa cubeta (lisa, acolchada, con moño o con candado) | Bucket bag | bolsa | crema/rosa/plata | ref_210, ref_213, ref_370, L317 | nuevo | 
bolsa | Bolsa con asa de perlas y cadena | Pearl-handle bag | bolsa | crema/dorado/plata | ref_130, ref_153, L140 | nuevo | 
bolsa | Bolsa de crochet o paja | Crochet / straw bag | bolsa | crema/verde/mostaza/paja | ref_229, ref_231, L127 | nuevo | 
bolsa | Bolsa bandolera (cuadrada, tipo cartera o tipo cámara) | Crossbody bag | bolsa | negro/azul marino/crema/vino | ref_018, ref_234, ref_371 | nuevo | 
bolsa | Bolsa de hombro jacquard con moño | Jacquard bow shoulder bag | bolsa | rosa/crema/dorado | ref_150, ref_151, ref_162 | nuevo | 
bolsa | Cosmetiquera de borrega con moño | Sherpa bow pouch | bolsa | crema/rosa | ref_456, ref_482, L391 | nuevo | 
bolsa | Bolsa de perlas | Pearl-bead bag | bolsa | blanco/plata | ref_204, L110 | nuevo | 
bolsa | Bolsa acolchada tipo burbuja con moño | Puffy bubble bow bag | bolsa | blanco/negro | ref_161, L141 | nuevo | 
bolsa | Tote peludo con moño | Fluffy bow tote | bolsa | crema/blanco/rosa | ref_149, L141 | nuevo | 
bolsa | Tote acolchada | Quilted puffer tote | bolsa | crema | ref_456, L390 | nuevo | 
bolsa | Pañuelo amarrado en el asa de la bolsa | Bag handle scarf | bolsa | crema/rojo/blanco/negro | ref_322, L254 | nuevo | 
bolsa | Bolsa tejida metálica | Woven metallic bag | bolsa | dorado | ref_219, L110 | nuevo | 
bolsa | Bolsita peluda redonda (con cadena) | Fluffy round bag | bolsa | crema | ref_212, L110 | nuevo | 
bolsa | Bolsa con flores aplicadas | Floral appliqué bag | bolsa | vino | ref_221, L108 | nuevo | 
bolsa | Bolsa trapecio con alas y asa | Winged trapeze bag | bolsa | topo/beige | ref_463, ref_464 | nuevo | 
bolsa | Bolsa de hombro tipo silla con cadena | Saddle chain bag | bolsa | crema/dorado | ref_165, ref_203 | nuevo | 
bolsa | Cartera (también tarjetero con cierre) | Wallet | bolsa | café | ref_487, L425 | nuevo | 
bolsa | Bolsa acolchada con asa de nudo | Puffy knot-handle bag | bolsa | blanco | ref_237 | nuevo | 
bolsa | Bolsa con cierre dorado | Gold-zip bag | bolsa | crema/dorado | L110 | nuevo | 
bolsa | Mochila | Backpack | bolsa | negro | L240 | nuevo | 

### Joyería (43: 7 ya existen, 36 nuevos)

categoria | nombre es | nombre en | capa | colores | fuentes | existe | nota
--- | --- | --- | --- | --- | --- | --- | ---
joyeria | Collar fino con dije chico | Dainty pendant necklace | cuello | dorado/plata | ref_010, ref_039, ref_042, ref_061, ref_066, ref_129, ref_130, ref_134, ref_135, ref_136, ref_138, ref_145, ref_196, ref_201, ref_203, ref_215, ref_216, ref_220, ref_222, ref_232, ref_240, ref_242, ref_293, ref_298, ref_301, ref_309, ref_411, ref_429, ref_463, ref_464, ref_465, ref_494, ref_501, L169, L445 | cadenita | 
joyeria | Anillos finos para combinar (lisos, martillados, grabados, trenzados o con piedrita) | Stackable thin rings | manos | dorado/plata/perla | ref_020, ref_030, ref_044, ref_049, ref_050, ref_104, ref_106, ref_119, ref_121, ref_133, ref_138, ref_153, ref_162, ref_203, ref_216, ref_296, ref_303, ref_308, ref_340, ref_356, ref_396, ref_421, ref_453, ref_458, ref_489, manos_unas_jelly, L165, L168, L392, L432 | anillos | 
joyeria | Collar de perlas (corto, de perlitas, de varias vueltas, con dije de mariposa o corazón) | Pearl necklace | cuello | blanco/crema/dorado/rosa | ref_119, ref_152, ref_163, ref_164, ref_167, ref_168, ref_169, ref_170, ref_173, ref_174, ref_175, ref_176, ref_179, ref_180, ref_183, ref_186, ref_188, ref_190, ref_209, ref_213, ref_325, ref_335, ref_417, ref_425, ref_428, L172, L364, L366, L381 | perlas | 
joyeria | Brazaletes y esclavas finas (abiertos, rígidos o de espiral) | Thin bangles and cuffs | munecas | dorado/plata/negro/blanco | ref_051, ref_153, ref_216, ref_217, ref_230, ref_296, ref_322, ref_338, ref_348, ref_391, ref_420, ref_424, ref_443, ref_453, ref_463, L127, L166 | nuevo | 
joyeria | Arracadas (medianas o gruesas) | Hoop earrings | orejas | dorado/plata | ref_012, ref_017, ref_061, ref_155, ref_156, ref_240, ref_241, ref_243, ref_291, ref_300, ref_321, ref_391, ref_396, ref_421 | nuevo | 
joyeria | Arracadas chicas (lisas, gruesas o con piedritas) | Small huggie hoops | orejas | dorado/plata | ref_009, ref_022, ref_024, ref_163, ref_207, ref_376, ref_384, ref_386, ref_393, ref_437, ref_477 | nuevo | 
joyeria | Aretes colgantes (de cristal, perlas, cuentas o hexagonales) | Drop earrings | orejas | dorado/plata/cristal/perla/vino | ref_179, ref_192, ref_217, ref_221, ref_318, ref_360, ref_366, ref_494, L109, L362 | nuevo | 
joyeria | Reloj (de eslabones o de correa) | Watch | munecas | dorado/plata/blanco/negro | ref_201, ref_249, ref_409, ref_421, ref_429, ref_453, ref_471, ref_477, L407 | nuevo | 
joyeria | Anillo de moño (con piedritas, de listón o de moñitos en fila) | Bow ring | manos | plata/dorado/rosa | ref_055, ref_056, ref_181, ref_267, ref_278, L165, L172, L218 | nuevo | 
joyeria | Gargantilla (lisa, de cordón con dije, con lunitas o de pedrería) | Choker | cuello | negro/dorado/plata | ref_025, ref_182, ref_214, ref_306, ref_356, ref_423, L173, L363 | nuevo | 
joyeria | Collar con dije de corazón | Heart pendant necklace | cuello | plata/dorado | ref_207, ref_218, ref_341, ref_470, ref_479, ref_498, L413 | nuevo | misma cadena que cadenita, dije nuevo
joyeria | Collares en capas (con punto de luz, en V o con aro torcido) | Layered necklaces | cuello | dorado/plata | ref_229, ref_234, ref_237, ref_314, ref_317, ref_320, L255 | nuevo | 
joyeria | Aretes de perla (de botón o colgantito) | Pearl earrings | orejas | blanco | ref_152, ref_237, ref_344, ref_445, ref_470, L259 | aretes | 
joyeria | Collar de trébol | Clover pendant necklace | cuello | dorado/blanco/plata | ref_243, ref_338, ref_421, ref_433, ref_471, L369 | nuevo | misma cadena que cadenita, dije nuevo
joyeria | Pulsera de cadena fina (lisa, de eslabones o con piedritas) | Fine chain bracelet | munecas | dorado/plata | ref_047, ref_051, ref_125, ref_222, L166 | pulsera | 
joyeria | Collar con dije de moño (también set con aretes y anillo) | Bow pendant necklace | cuello | dorado/plata/negro | ref_181, ref_205, ref_206, ref_430, L172 | nuevo | misma cadena que cadenita, dije nuevo
joyeria | Anillo de flor (de piedras, cristales o esmaltado) | Flower ring | manos | dorado/plata/blanco/rosa | ref_055, ref_317, L165, L256 | nuevo | 
joyeria | Anillo solitario | Solitaire ring | manos | plata/dorado | ref_020, ref_044, ref_104, L165 | nuevo | 
joyeria | Pulsera de perlas o cuentas (una o varias vueltas) | Pearl / bead bracelet | munecas | blanco/transparente | ref_061, ref_494, ref_496, L438 | nuevo | 
joyeria | Tobillera (cadena, capas, con dije, bolitas o crochet) | Anklet | tobillos | dorado/plata/crema | ref_050, ref_120, ref_296, L167 | tobillera | 
joyeria | Cadena de pie (con anillo de dedo o sandalia descalza tejida) | Foot chain | pies | dorado/plata/negro | ref_052, ref_054, ref_057, L167 | nuevo | 
joyeria | Broqueles chiquitos (bolita, botón o piedrita) | Tiny stud earrings | orejas | dorado/plata | ref_163, ref_223, cara_pecas_pestanas, L373 | nuevo | 
joyeria | Piercing en la nariz (bolita o arito) | Nose piercing | - | plata/dorado | ref_012, ref_015, ref_017, L22 | nuevo | 
joyeria | Anillo de perla | Pearl ring | manos | blanco/dorado | ref_055, L165, L392 | nuevo | 
joyeria | Aretes de florecita (con piedras) | Flower stud earrings | orejas | dorado/plata | ref_182, ref_471, L173 | nuevo | 
joyeria | Collar con dije de perla o flor con perla | Pearl drop pendant necklace | cuello | dorado/blanco | ref_204, ref_217, ref_238 | nuevo | 
joyeria | Collar de cuentas (de colores o fino) | Bead necklace | cuello | multicolor/plata/dorado | ref_189, ref_370, ref_384 | nuevo | 
joyeria | Pulsera tennis con piedras | Tennis bracelet | munecas | plata/dorado | ref_051, L166 | nuevo | 
joyeria | Anillo de pie (bolita o doble aro) | Toe ring | pies | plata | ref_109, L168 | anilloPie | 
joyeria | Aretes de moño | Bow earrings | orejas | dorado/perla | ref_181, ref_184 | nuevo | 
joyeria | Aretes de pompón | Pom-pom earrings | orejas | beige | ref_133, L169 | nuevo | 
joyeria | Aretes grandes (candelabro de cristal o flor) | Statement earrings | orejas | plata/cristal/perla | ref_423, ref_425 | nuevo | 
joyeria | Collar de crucecita con piedritas | Small cross necklace | cuello | dorado/plata/rosa | ref_408, L358 | nuevo | misma cadena que cadenita, dije nuevo
joyeria | Collar largo (con dije de aro) | Long chain necklace | cuello | dorado | ref_221, L109 | nuevo | 
joyeria | Collar de ramitas con florecitas | Vine necklace with tiny flowers | cuello | dorado | ref_307, L256 | nuevo | 
joyeria | Collar de cadena con dijes colgantes | Charm chain necklace | cuello | plata | ref_172, ref_193 | nuevo | 
joyeria | Anillo de filigrana | Filigree ring | manos | dorado | ref_043 | nuevo | 
joyeria | Anillos gruesos | Chunky rings | manos | dorado | ref_061 | nuevo | 
joyeria | Pulsera de dijes | Charm bracelet | munecas | dorado | ref_259 | nuevo | 
joyeria | Brazalete de brazo de perlas con mariposa | Pearl arm cuff with butterfly | munecas | perla/dorado | ref_213 | nuevo | 
joyeria | Collar con dije de luna | Moon pendant necklace | cuello | plata | ref_219 | nuevo | misma cadena que cadenita, dije nuevo
joyeria | Collar de cadena gruesa | Chunky chain necklace | cuello | plata | ref_241 | nuevo | 
joyeria | Piercings de oreja (hélix, aros y bolitas) | Ear piercings | orejas | dorado/plata | L173 | nuevo | 

### Accesorio (35: 6 ya existen, 29 nuevos)

categoria | nombre es | nombre en | capa | colores | fuentes | existe | nota
--- | --- | --- | --- | --- | --- | --- | ---
accesorio | Pinza de garra (lisa o decorada) | Claw clip | pelo | crema/negro/café/rosa/blanco/dorado | ref_145, ref_155, ref_189, ref_217, ref_243, ref_249, ref_293, ref_300, ref_418, ref_429, ref_456, ref_478, ref_483, ref_484, ref_487, ref_498, L33, L49, L195, L198, L354, L438 | pinza | 
accesorio | Moño grande para el pelo (tela, terciopelo, satín o con colas largas) | Big hair bow | pelo | crema/negro/rojo/blanco/verde/beige | ref_143, ref_158, ref_160, ref_225, ref_244, ref_386, ref_393, ref_406, ref_409, ref_423, ref_496, L39, L41, L42, L50, L123, L193, L336, L350, L356, L362, L430 | mono | 
accesorio | Bufanda tejida (lisa, gruesa, delgada, con flecos o de cuadros) | Knit scarf | bufanda | crema/rojo/vino/negro/verde salvia/cuadros café | ref_004, ref_239, ref_374, ref_376, ref_391, ref_404, ref_405, ref_406, ref_410, ref_412, ref_418, L318, L319, L338, L348, L349, L350, L352, L354 | nuevo | 
accesorio | Scrunchie (liso, de satín, tejido, floral o con moño) | Scrunchie | pelo | crema/rosa/beige/blanco/negro/café | ref_154, ref_179, ref_189, ref_305, ref_478, ref_482, ref_483, ref_484, ref_487, ref_497, L37, L44, L49, L414, L422 | nuevo | 
accesorio | Funda de teléfono (lisa, de puntitos, decorada o transparente) | Phone case | manos | rosa/transparente/blanco/carey | ref_290, ref_300, ref_301, ref_303, ref_454, ref_459, ref_461, ref_471, L393, L394 | nuevo | 
accesorio | Moño chico de listón para el pelo (también en trenzas o coleta) | Small ribbon hair bow | pelo | crema/negro/verde oscuro/rosa | ref_018, ref_163, ref_189, ref_195, ref_196, ref_200, ref_395, L43 | nuevo | 
accesorio | Flor en el pelo (de tela o rosa) | Hair flower | pelo | blanco/rosa/rojo/vino | ref_172, ref_221, ref_230, ref_253, L48, L109, L127, L201 | nuevo | 
accesorio | Diadema acolchada | Padded headband | pelo | crema/negro/amarillo pálido | ref_168, ref_189, ref_190, L39, L44, L48 | nuevo | 
accesorio | Antifaz de satín para dormir | Satin sleep mask | lentes | crema/rosa/champán | ref_484, ref_487, ref_488, L418, L423, L425 | nuevo | 
accesorio | Lentes de armazón fino (también de carey o sobre la cabeza) | Thin-frame glasses | lentes | dorado/negro/carey | ref_201, ref_291, ref_395, ref_448, L240, L396 | lentes | +colores
accesorio | Pinza de moño | Bow hair clip | pelo | rosa/crema | ref_139, ref_152, L49, L169, L367 | nuevo | 
accesorio | Pinzas de mariposa (también de florecita) | Butterfly clips | pelo | rosa/azul/plata | ref_013, ref_015, ref_159, L30, L49 | nuevo | 
accesorio | Lentes de sol (también en la cabeza, ojo de gato o de carey) | Sunglasses | lentes | negro/café | ref_107, ref_241, ref_322, L44, L125 | nuevo | 
accesorio | Moño de organza (con perlitas y florecitas colgantes o colas largas) | Organza hair bow | pelo | blanco/crema/dorado | ref_165, L38, L48, L50 | mono | variante de organza
accesorio | Boina peluda | Fluffy beret | gorro | blanco/gris/crema | ref_210, L103, L112, L259 | boina | 
accesorio | Gorro bucket (deshilachado, de borrega o con moño atrás) | Bucket hat | gorro | crema | ref_146, ref_148, ref_156, L135 | nuevo | 
accesorio | Cinturón (de piel con hebilla o trenzado) | Belt | cintura | café/crema | ref_470, ref_499, L408, L437 | nuevo | 
accesorio | Pasador dorado (texturizado o brillante) | Gold hair barrette | pelo | dorado | ref_178, L43, L48 | nuevo | 
accesorio | Lentes de mica de color | Tinted glasses | lentes | rosa/ámbar | ref_013, ref_245, L195 | lentes | +colores de mica
accesorio | Audífonos grandes | Over-ear headphones | orejas | plata/blanco | ref_298, ref_305, L250 | nuevo | 
accesorio | Bufanda peluda (con flecos) | Fluffy scarf | bufanda | azul cielo/crema | ref_137, L131, L353 | nuevo | 
accesorio | Pañuelo amarrado al cuello (liso o estampado, a veces con collar de cuentas) | Neck scarf | cuello | vino/café/crema/beige | ref_187, L95, L129 | nuevo | 
accesorio | Guantes (tejidos) | Gloves | guantes | blanco/crema | ref_382, ref_406, L350 | nuevo | 
accesorio | Mini pinzas | Mini hair clips | pelo | negro | ref_202, L42 | nuevo | 
accesorio | Diadema de toalla | Spa headband | pelo | rosa | ref_262, L208 | nuevo | 
accesorio | Pasadores de pedrería y perlas | Rhinestone and pearl hair pins | pelo | plata/perla | ref_189, ref_193 | nuevo | 
accesorio | Orejeras de borrega | Sherpa earmuffs | orejas | crema | ref_382, L314 | nuevo | 
accesorio | Gafete con cordón | Lanyard badge | cuello | lila/blanco | ref_464, L408 | nuevo | 
accesorio | Paraguas de domo transparente | Clear dome umbrella | manos | transparente/negro | ref_452, L388 | nuevo | 
accesorio | Liga de pelo en la muñeca | Wrist hair tie | munecas | beige | ref_010 | nuevo | 
accesorio | Lentes de sol de corazón | Heart sunglasses | lentes | café | ref_229 | nuevo | 
accesorio | Sombrero de sol con moño grande atrás | Sun hat with back bow | gorro | crema | L135 | nuevo | 
accesorio | Gorro de punto peludo | Fuzzy knit beanie | gorro | gris | ref_318 | nuevo | 
accesorio | Audífonos de cable | Wired earphones | orejas | blanco | ref_383 | nuevo | 
accesorio | Estola de peluche | Faux fur stole | bufanda | blanco | ref_366 | nuevo | 

## Belleza

### Peinado (38: 12 ya existen, 26 nuevos)

categoria | nombre es | nombre en | capa | colores | fuentes | existe | nota
--- | --- | --- | --- | --- | --- | --- | ---
peinado | Ondas largas sueltas (playa, voluminosas o despeinadas, sin fleco) | Long loose waves | - | - | ref_003, ref_006, ref_065, ref_128, ref_135, ref_138, ref_143, ref_148, ref_162, ref_219, ref_220, ref_222, ref_228, ref_234, ref_238, ref_242, ref_247, ref_249, ref_259, ref_270, ref_296, ref_311, ref_317, ref_319, ref_321, ref_333, ref_341, ref_371, ref_372, ref_384, ref_443, ref_452, ref_463, ref_464, ref_465, ref_470, ref_471, ref_472, ref_494, ref_495, ref_499, cara_pecas_pestanas, L30, L34, L36, L201, L257, L274, L296, L431, L434 | nuevo | como `peinado.ondas` pero sin fleco
peinado | Capas largas onduladas con fleco de cortina | Long layered waves with curtain bangs | - | - | ref_005, ref_010, ref_026, ref_039, ref_042, ref_166, ref_168, ref_172, ref_174, ref_175, ref_178, ref_186, ref_187, ref_188, ref_189, ref_190, ref_201, ref_237, ref_239, ref_309, ref_335, ref_374, ref_383, ref_396, ref_398, ref_404, ref_405, ref_410, ref_411, ref_415, ref_435, L30, L35, L274, L430 | peinado.ondas | 
peinado | Largo lacio suelto con raya en medio | Long straight hair, middle part | - | - | ref_004, ref_007, ref_009, ref_015, ref_022, ref_034, ref_036, ref_063, ref_064, ref_066, ref_071, ref_079, ref_125, ref_139, ref_224, ref_226, ref_246, ref_299, ref_301, ref_306, ref_310, ref_340, ref_356, ref_368, ref_375, ref_376, ref_413, ref_430, ref_501, L30, L40, L201 | peinado.lacio | 
peinado | Chongo alto desordenado (con mechones al frente, liso o rizado) | Messy high bun | - | - | ref_016, ref_035, ref_136, ref_144, ref_152, ref_177, ref_189, ref_240, ref_241, ref_291, ref_303, ref_361, ref_364, ref_373, ref_391, L30, L33, L37, L239, L248, L295, L323 | peinado.chongo | 
peinado | Media cola con moño (grande, de organza o satín; con o sin fleco) | Half-up with bow | - | - | ref_225, ref_244, ref_393, ref_406, ref_409, ref_425, ref_496, L33, L38, L42, L201, L430 | peinado.mediacola | 
peinado | Media cola ondulada (raya en medio, sin moño) | Wavy half-up | - | - | ref_158, ref_159, ref_160, ref_165, ref_189, ref_196, ref_200, ref_290, ref_300 | nuevo | 
peinado | Coleta alta (ondulada con volumen o pulida) | High ponytail | - | - | ref_163, ref_179, ref_183, ref_189, ref_216, ref_305, L36, L40 | peinado.coleta | 
peinado | Capas mariposa con fleco largo de lado | Butterfly layers with side-swept bangs | - | - | ref_169, ref_170, ref_173, ref_176, ref_181, ref_325, L35, L274 | nuevo | 
peinado | Chongo bajo despeinado con mechones al frente | Messy low bun with face-framing strands | - | - | ref_061, ref_134, ref_167, ref_184, ref_229, ref_307, ref_320, ref_477 | nuevo | 
peinado | Rizos largos marcados con volumen | Long voluminous defined curls | - | - | ref_345, ref_348, ref_381, L36, L42, L323 | peinado.rizos | 
peinado | Capas largas lisas tipo pluma | Long straight feathered layers | - | - | ref_185, ref_189, ref_193, ref_198, L40, L430 | nuevo | 
peinado | Chongo con pinza de garra (alto o bajo, con mechones) | Claw-clip bun | - | - | ref_145, ref_155, ref_293, ref_418, ref_498, L33 | nuevo | 
peinado | Melena a los hombros (lisa, en capas o despeinada) | Shoulder-length lob | - | - | ref_014, ref_197, ref_245, ref_272, ref_412, ref_437 | nuevo | 
peinado | Largo con fleco recto | Long hair with full bangs | - | - | ref_221, ref_250, ref_255, L381 | peinado.fleco | 
peinado | Coleta con moño o listón | Bow / ribbon ponytail | - | - | ref_386, ref_395, L30, L39 | nuevo | 
peinado | Trenza corona | Crown braid | - | - | ref_180, ref_189, L38, L43 | nuevo | 
peinado | Media cola abombada (volumen arriba) | Bouffant half-up | - | - | ref_013, ref_018, ref_182, ref_199 | nuevo | 
peinado | Capas con volumen (blowout, ondas grandes) | Voluminous blowout layers | - | - | ref_491, ref_496, L35 | peinado.capas | 
peinado | Chongo bajo pulido (con pasador) | Sleek low bun | - | - | ref_366, L43, L407 | nuevo | 
peinado | Trenza suelta de lado (normal o de espiga) | Loose side braid | - | - | ref_164, ref_189, L36 | peinado.trenza | 
peinado | Dos trenzas (con o sin moñitos) | Twin braids | - | - | ref_067, ref_189, L43 | peinado.trenzas | 
peinado | Media cola ondulada con fleco | Wavy half-up with bangs | - | - | ref_253, ref_254, L201 | nuevo | 
peinado | Media cola con dos coletitas arriba | Half-up twin mini ponytails | - | - | ref_171, ref_202, L37 | nuevo | 
peinado | Media cola con chongo arriba | Half-up top knot | - | - | ref_189, ref_194, L41 | peinado.topknot | 
peinado | Media cola con trenzas a los lados | Half-up side braids | - | - | ref_189, ref_195, L41 | nuevo | 
peinado | Chongo alto pulido (de bailarina) | Sleek ballerina bun | - | - | ref_427, L381 | nuevo | 
peinado | Chongo bajo de lado (con o sin trenza) | Low side bun | - | - | ref_189, L37 | nuevo | 
peinado | Dos chonguitos (con o sin fleco) | Space buns | - | - | ref_189, L43 | peinado.espacio | 
peinado | Coleta baja (de lado o con scrunchie) | Low ponytail | - | - | ref_189, L43 | nuevo | 
peinado | Coleta de burbujas | Bubble ponytail | - | - | ref_156, L33 | nuevo | 
peinado | Trenza fina decorada (con pasadores) | Thin accent braid with clips | - | - | ref_015, L30 | nuevo | 
peinado | Fleco recto con pelo a los hombros | Blunt bangs with shoulder-length hair | - | - | ref_021, ref_025 | nuevo | 
peinado | Melena corta lisa (bob) | Short straight bob | - | - | ref_502 | nuevo | 
peinado | Melena corta ondulada | Short wavy bob | - | - | ref_211 | nuevo | 
peinado | Chongo alto voluminoso con fleco | Beehive updo with bangs | - | - | ref_445 | nuevo | 
peinado | Dos coletas bajas | Low twin pigtails | - | - | ref_062 | nuevo | 
peinado | Media cola con mini pinzas | Half-up mini clips | - | - | L42 | nuevo | 
peinado | Suelto despeinado por el viento | Windswept loose hair | - | - | L323 | nuevo | 

### Color-pelo (16: 12 ya existen, 4 nuevos)

categoria | nombre es | nombre en | capa | colores | fuentes | existe | nota
--- | --- | --- | --- | --- | --- | --- | ---
color-pelo | Café oscuro (castaño oscuro, hasta casi negro) | Dark brown | - | café oscuro/castaño oscuro/casi negro | ref_006, ref_007, ref_018, ref_021, ref_026, ref_036, ref_040, ref_125, ref_128, ref_135, ref_138, ref_143, ref_144, ref_145, ref_152, ref_155, ref_159, ref_160, ref_162, ref_256, ref_270, ref_341, ref_348, ref_356, ref_373, ref_381, ref_391, ref_396, ref_398, ref_404, ref_411, ref_415, ref_438, ref_443, ref_463, ref_465, ref_470, ref_471, ref_477, ref_495, ref_496, ref_498, L46, L257, L296, L323, L430 | colorPelo.cafe | 
color-pelo | Chocolate | Chocolate brown | - | chocolate/castaño oscuro | ref_163, ref_164, ref_165, ref_166, ref_167, ref_169, ref_171, ref_175, ref_176, ref_177, ref_180, ref_184, ref_191, ref_194, ref_195, ref_196, ref_211, ref_291, ref_293, ref_300, ref_308, ref_309, ref_310, ref_311, ref_317, ref_319, ref_321, ref_325, L46, L274 | colorPelo.chocolate | 
color-pelo | Negro suave | Soft black | - | negro | ref_009, ref_022, ref_139, ref_158, ref_170, ref_192, ref_216, ref_218, ref_221, ref_224, ref_229, ref_248, ref_306, ref_318, ref_413, ref_423, ref_425, ref_435, ref_501, ref_502, cara_pecas_pestanas, L46, L434 | colorPelo.negro | 
color-pelo | Castaño medio | Medium brown | - | castaño/café | ref_003, ref_005, ref_014, ref_015, ref_016, ref_024, ref_025, ref_035, ref_219, ref_220, ref_225, ref_237, ref_239, ref_255, ref_333, ref_371, ref_383, ref_384, ref_452, ref_494, ref_499 | nuevo | 
color-pelo | Castaño claro miel (caramelo) | Light honey brown | - | castaño claro/miel/caramelo | ref_004, ref_010, ref_034, ref_039, ref_042, ref_172, ref_178, ref_187, ref_199, ref_207, ref_303, ref_305, L45, L47, L201 | colorPelo.miel | 
color-pelo | Castaño cenizo (moka, hongo, humo) | Ash mocha brown | - | castaño cenizo/gris café | ref_168, ref_174, ref_183, ref_186, ref_189, ref_190, ref_193, ref_197, ref_201, ref_253, ref_254, ref_272, ref_335, L46, L274 | colorPelo.ceniza | también `colorPelo.hongo`
color-pelo | Rubio miel dorado (también fresa dorado) | Honey golden blonde | - | rubio miel/rubio dorado | ref_013, ref_038, ref_148, ref_182, ref_200, ref_228, ref_247, ref_259, ref_340, L47 | colorPelo.dorado | 
color-pelo | Rubio cenizo (beige) | Ash blonde | - | rubio cenizo | ref_185, ref_198, ref_241, ref_246, ref_374, ref_376, L201 | nuevo | más frío que `colorPelo.rubio`
color-pelo | Luces miel (castaño con mechas claras) | Honey highlights | - | castaño/miel | ref_222, ref_249, ref_296, ref_491, L31, L431 | luces.miel | 
color-pelo | Castaño rojizo (cobrizo) | Auburn | - | castaño rojizo/cobrizo | ref_156, ref_181, ref_215, ref_242 | colorPelo.cobrizo | 
color-pelo | Rubio platino | Platinum blonde | - | rubio platino | ref_188, L40, L45 | colorPelo.platino | 
color-pelo | Rubio | Blonde | - | rubio/rubio dorado/rubio cenizo | ref_290, ref_395, ref_406 | colorPelo.rubio | 
color-pelo | Puntas claras (ombré) | Lighter ends / ombré | - | rubio oscuro/rubio claro/castaño/miel | ref_146, ref_202, L45 | luces.puntas | 
color-pelo | Luces rosadas | Pink highlights | - | café/rosa | ref_179, L46 | luces.rosas | 
color-pelo | Mechas rojas sobre pelo oscuro | Red highlights on dark hair | - | negro/rojo cereza | ref_012, ref_017 | nuevo | 
color-pelo | Caoba ciruela | Plum mahogany | - | caoba | ref_173 | nuevo | 

### Maquillaje (21: 9 ya existen, 12 nuevos)

categoria | nombre es | nombre en | capa | colores | fuentes | existe | nota
--- | --- | --- | --- | --- | --- | --- | ---
maquillaje | Labios con gloss (llenitos) | Glossy lips | - | rosa/nude rosado/durazno/coral | ref_007, ref_034, ref_035, ref_036, ref_040, ref_146, ref_156, ref_184, ref_197, ref_269, ref_272, ref_318, ref_333, ref_350, ref_376, ref_383, ref_456, ref_492, ref_493, cara_labios_gloss, L54, L55, L216, L217, L258, L433 | labial.rosado | el brillo es acabado; nude/durazno → `labial.nude`
maquillaje | Pecas (cara, nariz, mejillas y hombros) | Freckles | - | café/café claro | ref_006, ref_010, ref_024, ref_039, ref_042, ref_269, ref_318, ref_495, cara_pecas_pestanas, L21, L25, L56, L216, L258, L434 | nuevo | 
maquillaje | Rubor rosado difuminado en mejillas | Soft pink blush | - | rosa | ref_146, ref_182, ref_184, ref_197, ref_210, ref_239, ref_269, ref_270, ref_272, ref_333, ref_350, ref_376, ref_383 | rubor.rosa | 
maquillaje | Pestañas en picos (tipo muñeca) | Spiky doll lashes | - | negro/café | ref_023, ref_028, ref_031, ref_033, ref_269, ref_495, cara_pecas_pestanas, L53, L216 | pestanasMk.manga | L53/L216 piden también natural y wispy (ya existen)
maquillaje | Rubor en la punta de la nariz | Nose-tip blush | - | rosa/rosa fuerte/coral | ref_024, ref_041, cara_labios_gloss, L53, L55, L217, L258, L275 | nuevo | 
maquillaje | Delineado de gato | Winged eyeliner | - | negro/café | ref_006, ref_015, ref_184, ref_197, ref_333, L53, L275 | delineado.alado | el fino ya existe (`delineado.fino`)
maquillaje | Piel con glow (jugosa) | Dewy glow skin | - | brillo | ref_184, ref_272, ref_492, L54, L55, L217 | nuevo | 
maquillaje | Labios satinados durazno o coral | Satin peach-coral lips | - | durazno/coral/rosa | ref_010, ref_029, ref_039, ref_041, ref_042, ref_270 | labial.coral | +colores (durazno)
maquillaje | Look natural sonrojado (recién despierta) | Natural flushed look | - | rosa/durazno/rosa nude | ref_308, ref_396, ref_411, L54, L275 | nuevo | combina rubor, rímel y labio nude
maquillaje | Brillo en el lagrimal (iluminador o glitter bajo los ojos) | Inner-corner highlight / under-eye glitter | - | perla/dorado claro/plata | ref_012, ref_033, ref_318, L54, L258 | nuevo | 
maquillaje | Pestañas postizas dramáticas | Dramatic volume lashes | - | negro | ref_012, ref_017, L53, L216 | pestanasMk.dramaticas | 
maquillaje | Rubor intenso (carita fría) | Heavy flushed blush | - | rosa/coral | ref_007, ref_009, ref_040, ref_318 | rubor.frio | 
maquillaje | Pestañas de abajo marcadas | Defined lower lashes | - | negro | L56, L258, L433 | nuevo | 
maquillaje | Sombra de ojos suave (rosa, café o durazno brillante) | Soft eyeshadow | - | rosa/café/durazno | ref_333, ref_490, L56 | nuevo | 
maquillaje | Labios mate (malva) | Matte mauve lips | - | malva | ref_012, ref_017, L54 | labial.malva | acabado mate
maquillaje | Cejas peinadas hacia arriba | Brushed-up brows | - | café | ref_028, ref_033, ref_038 | nuevo | 
maquillaje | Labio rojo | Red lip | - | rojo | ref_415, ref_430 | labial.cereza | +colores (rojo clásico)
maquillaje | Delineado inferior difuminado | Smudged lower liner | - | café | ref_034 | nuevo | 
maquillaje | Brillitos o gemas en la cara | Face gems | - | plateado/blanco | ref_027 | nuevo | 
maquillaje | Brillo en la punta de la nariz | Nose-tip highlight | - | - | L433 | nuevo | 
maquillaje | Delineador de labios | Lip liner | - | - | L54 | nuevo | 

### Unas (27: 20 ya existen, 7 nuevos)

categoria | nombre es | nombre en | capa | colores | fuentes | existe | nota
--- | --- | --- | --- | --- | --- | --- | ---
unas | Forma almendra | Almond shape | manos | nude/vino/rosa/blanco lechoso/chocolate/malva | ref_021, ref_049, ref_125, ref_132, ref_138, ref_153, ref_181, ref_199, ref_216, ref_217, ref_218, ref_219, ref_222, ref_230, ref_243, ref_317, ref_367, ref_389, ref_393, ref_398, ref_412, ref_453, ref_454, ref_458, ref_471, ref_489, ref_499, manos_unas_jelly, L64, L67, L174, L200, L256, L432 | unasForma.almendra | 
unas | Uñas de los pies (pedicura) | Toenails / pedicure | pies | vino/blanco lechoso/negro/rosa/lila/nude | ref_008, ref_011, ref_020, ref_044, ref_046, ref_052, ref_054, ref_057, ref_061, ref_063, ref_074, ref_075, ref_082, ref_090, ref_103, ref_104, ref_105, ref_106, ref_108, ref_109, ref_110, ref_111, ref_112, ref_115, ref_117, ref_120, ref_122, ref_260, ref_331, ref_334, L67, L68, L200, L273 | nuevo | cortas cuadradas; a juego con las manos o distintas
unas | Largo corto | Short length | manos/pies | nude/rosa/lila/negro/blanco lechoso | ref_011, ref_020, ref_044, ref_046, ref_104, ref_121, ref_139, ref_224, ref_267, ref_278, ref_290, ref_291, ref_306, ref_313, ref_322, ref_327, ref_328, ref_331, ref_350, ref_356, ref_453, ref_458, ref_499, L67, L68, L200, L273 | unasLargo.corta | 
unas | Largo largo | Long length | manos | nude/vino/rosa/blanco lechoso/chocolate | ref_021, ref_049, ref_056, ref_181, ref_198, ref_211, ref_216, ref_219, ref_230, ref_317, ref_367, ref_453, ref_458, ref_489, ref_499, manos_unas_jelly, L64, L174, L200, L432 | unasLargo.larga | 
unas | Forma cuadrada | Square shape | manos/pies | nude/negro/vino/blanco/lila | ref_011, ref_020, ref_037, ref_044, ref_056, ref_108, ref_109, ref_110, ref_117, ref_331, L63, L67, L68, L200, L273 | unasForma.cuadrada | 
unas | Acabado jelly | Jelly finish | manos/pies | rosa/vino/lila/rosa viejo/nude | ref_043, ref_046, ref_327, ref_328, ref_489, manos_unas_jelly, L64, L65, L66, L174, L200, L273, L432 | unasAcabado.jelly | 
unas | French blanco (también micro french) | White French | manos/pies | nude/blanco/rosa | ref_046, ref_110, ref_117, ref_125, ref_132, ref_138, ref_153, ref_222, ref_243, ref_290, ref_454, L63 | unasDiseno.frenchBlanco | 
unas | Liso (sin diseño) | Plain | manos/pies | rosa/lila/blanco/malva/azul bebé/rojo | ref_112, ref_115, ref_120, ref_122, ref_260, ref_331, ref_356, L64, L65, L273, L336 | unasDiseno.ninguno | 
unas | Acabado brillante | Glossy finish | manos/pies | vino/rojo/chocolate/rosa malva | ref_063, ref_082, ref_106, ref_108, ref_109, ref_317, ref_489, L66 | unasAcabado.brillante | 
unas | Colores de uñas (nuevos) | New nail colors | manos/pies | gris azulado/gris/dorado/plateado/frambuesa/terracota | ref_045, ref_054, ref_061, ref_104, ref_260, ref_356, ref_360, L61 | nuevo | rosa viejo, crema, gris salvia y rosa palo ≈ malva, lechoso, salvia y nude (ya existen)
unas | French negro | Black French | manos/pies | nude/negro/rosa | ref_011, ref_020, ref_044, ref_090, L61 | unasDiseno.frenchNegro | 
unas | Forma ovalada o redonda | Oval / round shape | manos | blanco lechoso/lila grisáceo/gris | ref_122, ref_327, ref_328, ref_356 | nuevo | 
unas | Largo mediano | Medium length | manos | nude/vino | ref_389, ref_393, ref_398, ref_412 | unasLargo.media | 
unas | French de color (también micro french) | Color French | manos | lila/azul grisáceo/verde salvia/rosa/verde/negro | ref_030, ref_037, ref_045, L61 | unasDiseno.frenchColor | 
unas | Acabado perlado u ojo de gato | Pearl / cat-eye shimmer | manos/pies | nude/perla/lila | ref_043, ref_334, ref_367 | nuevo | 
unas | Forma coffin | Coffin shape | manos | blanco lechoso | ref_198, L67 | unasForma.coffin | 
unas | Acabado glitter | Glitter finish | manos/pies | rosa | ref_111, L66 | unasAcabado.glitter | 
unas | Diseño de puntitos | Dots | manos | gris azulado/dorado | ref_045, L61 | unasDiseno.puntitos | 
unas | Diseño de corazones | Hearts | manos | verde salvia/malva | ref_030, L62 | unasDiseno.corazones | 
unas | Moñito 3D | 3D bow | manos | lila/blanco | ref_328, L273 | unasDiseno.monito | 
unas | Pedrería o detalle metálico | Jewels / metallic accent | manos/pies | vino/dorado/negro/plateado | ref_054, ref_360 | nuevo | 
unas | Forma squoval | Squoval shape | manos | - | L67 | unasForma.squoval | 
unas | Forma stiletto | Stiletto shape | manos | nude | ref_211 | nuevo | 
unas | Acabado mate | Matte finish | manos | - | L66 | unasAcabado.mate | 
unas | Diseño de mariposas | Butterflies | manos | - | L62 | unasDiseno.mariposas | 
unas | Glaseado | Glazed | manos | rosa lechoso | L61 | unasDiseno.glaseado | 
unas | Diseño de líneas | Line art | manos | blanco | ref_198 | nuevo | 

## Casa: muebles y adornos

### Mueble (93: 10 ya existen, 83 nuevos)

categoria | nombre es | nombre en | capa | colores | fuentes | existe | nota
--- | --- | --- | --- | --- | --- | --- | ---
mueble | Mesa de centro de mármol o piedra (rectangular o redonda) | Marble / stone coffee table | - | blanco/negro/gris/crema/dorado/beige | ref_134, ref_268, ref_273, ref_274, ref_277, ref_280, ref_283, ref_286, ref_287, ref_292, ref_297, ref_316, L222, L226, L234, L260 | nuevo | 
mueble | Cama con cabecera capitonada alta (o acolchada lisa; tela o piel) | Tall tufted / upholstered headboard bed | - | crema/gris/negro/café oscuro/beige | ref_061, ref_062, ref_071, ref_240, ref_251, ref_252, ref_257, ref_263, ref_302, ref_303, ref_499, L203, L328, L440 | camaCapitonada | +colores
mueble | Buró de cajones (liso o pintado con flores) | Nightstand | - | blanco/madera/crema/negro/verde | ref_058, ref_065, ref_080, ref_136, ref_144, ref_249, ref_263, ref_265, ref_266, ref_283, ref_295, ref_387, ref_399, ref_436 | buro | +colores
mueble | Sofá modular / esquinero grande | Large modular sectional sofa | - | crema/beige/blanco/negro/carbón | ref_283, ref_284, ref_285, ref_286, ref_287, ref_289, ref_336, ref_355, ref_385, L226, L228, L234, L270 | nuevo | 
mueble | Sofá de tela clásico (lino, bouclé o tapizado) | Classic fabric sofa | - | crema/blanco/beige/gris/café claro | ref_064, ref_085, ref_131, ref_133, ref_134, ref_218, ref_268, ref_274, ref_423, ref_441, ref_461, manos_unas_jelly | nuevo | 
mueble | Escritorio blanco con cajones (también como tocador sin focos; con tablero organizador) | White desk with drawers | - | blanco/rosa | ref_135, ref_145, ref_263, ref_266, ref_283, ref_298, ref_309, ref_400, ref_413, L213, L329, L395 | escritorio | +colores
mueble | Repisas flotantes (de pared o de esquina) | Floating wall shelves | - | blanco/madera/madera oscura | ref_058, ref_145, ref_249, ref_251, ref_263, ref_266, ref_285, ref_288, ref_329, ref_400, ref_417, ref_436 | repisa | +colores
mueble | Sillón acolchado tapizado (de lectura o clásico) | Cushy upholstered armchair | - | crema/rosa/gris topo/beige | ref_263, ref_266, ref_387, ref_399, ref_407, ref_435, L214, L269, L328 | nuevo | 
mueble | Cómoda de cajones (blanca, clásica o de madera; perillas de cristal o de flor) | Chest of drawers | - | blanco/crema/café oscuro/gris | ref_213, ref_239, ref_240, ref_243, ref_255, ref_268, ref_302, ref_457, ref_476 | nuevo | 
mueble | Espejo de pared con marco barroco dorado | Ornate gilded wall mirror | - | dorado/plata/crema/perla | ref_150, ref_167, ref_178, ref_213, ref_268, ref_274, ref_391, ref_420, L221 | nuevo | 
mueble | Repisas iluminadas o vitrina (perfumes, colecciones, libros) | Lit display shelves | - | blanco | ref_339, ref_416, L205, L228, L229, L329, L345 | nuevo | 
mueble | Isla de cocina con bancos | Kitchen island with stools | - | blanco/madera/piedra oscura | ref_283, ref_284, ref_285, ref_332, ref_353, ref_385, L227 | nuevo | 
mueble | Sofá curvo (bouclé o borrega) | Curved boucle sofa | - | crema/gris/marfil/gris claro | ref_222, ref_277, ref_292, ref_297, ref_316, L260 | nuevo | 
mueble | Sillón redondo bouclé | Round boucle armchair | - | crema | ref_273, ref_284, ref_286, ref_316, ref_361, ref_497 | nuevo | 
mueble | Cama baja de plataforma (sobre el piso) | Low platform bed | - | beige/crema/madera oscura/blanco | ref_058, ref_292, ref_297, ref_324, L179, L233 | nuevo | 
mueble | Espejo de cuerpo completo (marco delgado o de madera) | Full-length floor mirror | - | plata/negro/madera clara | ref_115, ref_142, ref_464, L179, L213, L440 | nuevo | 
mueble | Tina exenta | Freestanding bathtub | - | blanco/rosa | ref_294, ref_354, ref_365, L231, L298, L307 | nuevo | 
mueble | Puf redondo de terciopelo o piel | Round velvet / leather pouf | - | verde menta/beige/verde salvia/rosa/café | ref_217, ref_292, ref_297, ref_339, ref_489, manos_unas_jelly | nuevo | 
mueble | Chimenea eléctrica empotrada moderna | Built-in electric fireplace | - | negro/blanco | ref_285, ref_336, ref_362, ref_441, L229 | nuevo | 
mueble | Cama con dosel (de tul o tela, con lucecitas opcional) | Canopy bed | - | rosa/blanco/madera clara/café | ref_264, ref_339, ref_425, L211, L267 | nuevo | 
mueble | Comedor de madera con sillas | Wooden dining set | - | madera/crema/negro | ref_285, ref_286, ref_296, ref_316, L227 | nuevo | 
mueble | Banca tapizada o capitonada (pie de cama o de piano) | Tufted bench | - | negro/crema/beige/gris claro | ref_080, ref_252, ref_387, ref_399, ref_444 | nuevo | 
mueble | Chimenea clásica de mármol | Marble mantel fireplace | - | blanco/gris | ref_274, ref_280, ref_286, L221, L226 | nuevo | 
mueble | Silla de escritorio (lisa o peluda) | Desk chair | - | blanco/gris/negro | ref_263, ref_266, ref_400, ref_405, L330 | nuevo | 
mueble | Mesa de centro de madera | Wood coffee table | - | madera/negro/crema | ref_222, ref_284, ref_285, ref_336, ref_441 | nuevo | 
mueble | Tocador con espejo de focos (cajones de cristal) | Vanity with light-up mirror | - | blanco | ref_251, ref_257, ref_266, L180, L204 | tocador | 
mueble | Lavabo de piedra o de sobreponer con mueble | Stone / vessel sink vanity | - | blanco/madera/mármol | ref_291, ref_294, ref_354, ref_365, L231 | nuevo | 
mueble | Puf tejido redondo | Chunky knit pouf | - | crema/paja | ref_058, ref_133, ref_263, ref_285, L214 | nuevo | 
mueble | Piano de cola | Grand piano | - | negro | ref_443, ref_444, ref_453, L384 | nuevo | 
mueble | Silla o sillón clásico tapizado con madera dorada | Gilded upholstered antique chair | - | crema/dorado/madera | ref_097, ref_268, ref_274, ref_453 | nuevo | 
mueble | Aparador / mueble de TV bajo | Low media console | - | madera/blanco | ref_284, ref_316, ref_336, ref_339 | nuevo | 
mueble | Mesita auxiliar de tronco o banquito de tronco | Wood stump side table | - | madera | ref_286, ref_294, ref_329, ref_354 | nuevo | 
mueble | Espejo redondo de pared | Round wall mirror | - | dorado/madera | ref_294, ref_316, L231, L260 | nuevo | 
mueble | Cama con cabecera de canales (con o sin luz abajo) | Channel-tufted bed | - | gris/rosa/crema | ref_266, ref_340, ref_363 | nuevo | 
mueble | Silla de concha (de terciopelo) | Velvet shell chair | - | crema/rosa | ref_251, ref_257, L204 | silla | +colores
mueble | Regadera (de lluvia, con cancel de vidrio) | Rain / walk-in shower | - | piedra/negro | ref_294, L231, L298 | nuevo | 
mueble | Reformer de pilates | Pilates reformer | - | gris/blanco | ref_427, ref_431, L371 | nuevo | 
mueble | Mesa auxiliar de mármol (patas doradas opcional) | Marble side table | - | blanco/gris/dorado | ref_037, ref_218, ref_481 | nuevo | 
mueble | Librero abierto | Open bookshelf | - | madera/blanco | ref_283, ref_284, ref_286 | nuevo | 
mueble | Espejo de piso arqueado | Arched floor mirror | - | dorado/negro/plateado | ref_058, ref_280 | espejoArco | +colores
mueble | Puf gigante peludo | Giant fluffy beanbag | - | blanco | ref_060, L179 | puff | versión gigante
mueble | Mesita lateral redonda | Round side table | - | blanco/madera | ref_258, ref_263 | nuevo | 
mueble | Chimenea colgante | Hanging fireplace | - | negro | ref_287, L234 | nuevo | 
mueble | Carrito organizador de niveles (de autocuidado) | Rolling tiered cart | - | crema | ref_262, L207 | nuevo | 
mueble | Clóset con puertas de espejo | Mirrored wardrobe | - | plata | ref_324, L266 | nuevo | 
mueble | Cama tipo nube (cojines enormes; también sofá-cama) | Cloud cushion bed | - | crema/blanco | ref_295, L237 | nuevo | 
mueble | Cama peluda de piel sintética (o colchón de piso con pieles) | Faux-fur floor bed | - | blanco | ref_352, L265 | nuevo | 
mueble | Cama baja de terciopelo | Low velvet bed | - | negro | ref_400, L329 | nuevo | 
mueble | Silla colgante de macramé | Macramé hanging chair | - | crema | ref_140, L180 | nuevo | 
mueble | Silla de rejilla | Cane / lattice chair | - | blanco/madera/paja | ref_037, ref_255 | nuevo | 
mueble | Sofá de terciopelo | Velvet sofa | - | rosa/rosa palo | ref_280, L222 | nuevo | 
mueble | Mesa de centro transparente (vidrio o acrílico) | Glass / acrylic coffee table | - | transparente/gris | ref_339, manos_unas_jelly | nuevo | 
mueble | Mesa redonda con mantel | Round skirted table | - | blanco | ref_210, ref_329 | nuevo | 
mueble | Mesita para laptop | Laptop lap desk | - | blanco | ref_461, L397 | nuevo | 
mueble | Estufa con horno | Range with oven | - | negro/acero | ref_386, ref_395 | nuevo | 
mueble | Pufs peludos tipo piedra | Fluffy pebble poufs | - | beige | ref_362, L297 | nuevo | 
mueble | Bancos cubo de madera | Wooden block stools | - | madera/café oscuro | ref_058, ref_353 | nuevo | 
mueble | Vitrina con puertas de vidrio | Glass-door cabinet | - | blanco/madera oscura | ref_022, ref_025 | nuevo | 
mueble | Cama para mascota | Pet bed | - | crema/gris | ref_284, ref_296 | nuevo | 
mueble | Librero bajo | Low bookshelf | - | madera oscura | ref_394, ref_439 | nuevo | 
mueble | Cama con luz por debajo | Under-glow bed | - | - | L212, L308 | nuevo | 
mueble | Cama con cabecera tallada estilo francés | French carved headboard bed | - | crema | ref_209 | nuevo | 
mueble | Cama con cabecera tapizada en arco | Arched upholstered headboard bed | - | café oscuro/gris | ref_387 | nuevo | 
mueble | Cama con cajones abajo | Storage bed with drawers | - | blanco | ref_351 | nuevo | 
mueble | Cama redonda acolchada | Round padded daybed | - | crema/lila | ref_339 | nuevo | 
mueble | Sofá cama capitonado | Tufted daybed | - | crema | ref_258 | nuevo | 
mueble | Sofá con respaldo de canales | Channel-tufted sofa | - | beige | ref_296 | nuevo | 
mueble | Sillón acolchonado tipo nido | Cushioned nest lounge chair | - | crema | ref_329 | nuevo | 
mueble | Sillón acolchado de canales | Channel-tufted puffy chair | - | crema | ref_458 | nuevo | 
mueble | Banquito de terciopelo para tocador | Velvet vanity stool | - | rosa/dorado | ref_266 | nuevo | 
mueble | Silla de acrílico y cromo | Acrylic and chrome chair | - | transparente/plata | ref_470 | nuevo | 
mueble | Silla plegable de cuero y madera | Leather sling chair | - | coñac/madera | ref_473 | nuevo | 
mueble | Otomana cuadrada tipo mesa | Square ottoman table | - | crema | ref_355 | nuevo | 
mueble | Mesa redonda baja | Low round table | - | crema | ref_362 | nuevo | 
mueble | Mesita auxiliar ondulada | Wavy side table | - | blanco | ref_458 | nuevo | 
mueble | Mesa redonda de café | Round café table | - | gris oscuro | ref_438 | nuevo | 
mueble | Mesa auxiliar redonda de espejo | Round mirrored side table | - | plateado | ref_085 | nuevo | 
mueble | Mesa auxiliar de vidrio y metal | Glass and metal side table | - | dorado/cristal | ref_400 | nuevo | 
mueble | Consola de mármol oscuro | Dark marble console | - | negro/dorado | ref_217 | nuevo | 
mueble | Librero de cubos | Cube shelf | - | blanco | ref_451 | nuevo | 
mueble | Repisa escalera | Ladder shelf | - | negro | ref_473 | nuevo | 
mueble | Zapatera de repisas | Shoe rack shelf | - | negro/madera | ref_098 | nuevo | 
mueble | Tablero perforado organizador | Pegboard organizer | - | blanco | ref_266 | nuevo | 
mueble | Banco-escritorio de ventana | Window ledge desk | - | madera clara | ref_436 | nuevo | 
mueble | Banca acanalada junto a la ventana | Channel-tufted window bench | - | blanco | ref_323 | nuevo | 
mueble | Banca de madera maciza | Solid wood bench | - | madera | ref_374 | nuevo | 
mueble | Tocador con espejo ornamentado | Vanity with ornate mirror | - | blanco | ref_406 | nuevo | 
mueble | Espejo de piso con luz | Lighted floor mirror | - | blanco | ref_266 | espejoLuz | 
mueble | Horno empotrado doble | Built-in double oven | - | plateado/negro | ref_332 | nuevo | 
mueble | Ventilador de techo | Ceiling fan | - | café/plateado | ref_022 | nuevo | 
mueble | Cama enmarcada | Framed bed | - | blanco | L266 | camaMadera | +colores
mueble | Cama con cabecera de luz LED ondulada | Wavy LED headboard bed | - | - | L212 | nuevo | 
mueble | Tele | TV | - | - | L268 | nuevo | 

### Adorno (154: 17 ya existen, 137 nuevos)

categoria | nombre es | nombre en | capa | colores | fuentes | existe | nota
--- | --- | --- | --- | --- | --- | --- | ---
adorno | Vela en vaso de vidrio | Glass jar candle | - | blanco/crema/rosa/dorado/ámbar/rojo | ref_058, ref_167, ref_195, ref_217, ref_218, ref_240, ref_243, ref_251, ref_257, ref_263, ref_265, ref_268, ref_273, ref_274, ref_283, ref_284, ref_285, ref_286, ref_289, ref_294, ref_295, ref_316, ref_329, ref_451, ref_457, ref_471, ref_478, ref_481, ref_482, ref_488, ref_490, ref_493 | nuevo | distinta de velas (en vaso)
adorno | Tapete peludo | Shaggy rug | - | blanco/crema/beige/gris | ref_058, ref_060, ref_136, ref_145, ref_218, ref_243, ref_249, ref_255, ref_263, ref_264, ref_265, ref_266, ref_284, ref_295, ref_298, ref_301, ref_309, ref_324, ref_336, ref_339, ref_352, ref_362, ref_363, ref_400, ref_406, ref_436, L182, L238, L299, L378 | tapetePeludo | +colores
adorno | Lámpara de buró con pantalla (lisa, plisada o de campana) | Shade table lamp | - | crema/dorado/blanco/rosa/durazno/cristal | ref_043, ref_135, ref_144, ref_145, ref_154, ref_214, ref_249, ref_263, ref_264, ref_265, ref_266, ref_268, ref_274, ref_280, ref_283, ref_285, ref_293, ref_295, ref_387, ref_399, ref_406, ref_414, ref_425, ref_462, ref_473, ref_499, L180 | lamparaMesa | +colores
adorno | Pared de fotos, pósters inventados y notas pegadas (también vintage o recortes) | Photo and poster wall collage | - | rosa/crema/blanco/sepia/negro | ref_025, ref_036, ref_136, ref_144, ref_145, ref_181, ref_206, ref_243, ref_249, ref_255, ref_293, ref_298, ref_300, ref_301, ref_309, ref_406, ref_411, ref_457, ref_471, ref_491, ref_499, L181, L189, L205, L386, L431 | fotosPared | 
adorno | Velas de pilar y velas sueltas (también en bandeja) | Pillar candles | - | crema/blanco/dorado/rosa/bronce | ref_113, ref_145, ref_265, ref_335, ref_336, ref_354, ref_355, ref_362, ref_365, ref_389, ref_399, ref_400, ref_411, ref_417, ref_420, ref_421, ref_436, ref_439, ref_441, ref_442, L186, L189, L205, L227, L329, L342 | velas | 
adorno | Florero con flores (variadas, chico o grande) | Vase of flowers | - | rosa/blanco/verde/crema/naranja/amarillo | ref_007, ref_138, ref_139, ref_144, ref_145, ref_154, ref_239, ref_240, ref_255, ref_283, ref_285, ref_289, ref_309, ref_316, ref_324, ref_339, ref_363, ref_365, ref_380, ref_406, ref_420, ref_421 | nuevo | 
adorno | Manta tejida gruesa (con borlas o flecos) | Chunky knit throw | - | crema/beige/café/gris oscuro/vino/carbón | ref_058, ref_080, ref_263, ref_265, ref_284, ref_285, ref_286, ref_287, ref_316, ref_339, ref_355, ref_411, ref_436, ref_441, ref_478, ref_481, L179, L214, L376 | cobijaTejida | +colores
adorno | Frasco de perfume (con moño o facetado; inventado) | Perfume bottle | - | rosa/transparente/dorado/negro/vino | ref_213, ref_223, ref_251, ref_257, ref_400, ref_414, ref_416, ref_417, ref_419, ref_420, ref_421, ref_457, ref_476, ref_479, ref_482, ref_493, L205, L345, L347 | nuevo | 
adorno | Libros apilados (de moda, inventados) | Stacked books | - | blanco/negro/crema/rosa/gris | ref_085, ref_104, ref_144, ref_154, ref_237, ref_249, ref_255, ref_261, ref_268, ref_273, ref_283, ref_286, ref_287, ref_316, ref_329, L222, L269, L310 | nuevo | 
adorno | Plantas colgantes (en repisa o enredadera) | Trailing hanging plants | - | verde | ref_058, ref_145, ref_181, ref_243, ref_263, ref_265, ref_298, ref_300, ref_301, ref_400, ref_417, ref_436, ref_471, L185, L189, L232, L378 | plantaColgante | 
adorno | Árbol de Navidad con luces (moños de terciopelo, esferas doradas) | Lit Christmas tree | - | verde/dorado/rojo/vino/blanco | ref_137, ref_275, ref_279, ref_281, ref_352, ref_355, ref_361, ref_366, ref_391, ref_393, ref_394, ref_411, L230, L300, L304, L309, L341 | nuevo | 
adorno | Canasta o caja de regalo con moño (tejida, de picnic o de madera) | Gift basket with ribbon | - | mimbre/blanco/rosa/beige/malva | ref_476, ref_478, ref_479, ref_481, ref_482, ref_483, ref_484, ref_487, ref_488, ref_490, ref_493, ref_497, L412, L418, L422, L424 | nuevo | 
adorno | Laptop (inventada) | Laptop | - | plata/rosa/gris/crema | ref_144, ref_145, ref_265, ref_266, ref_273, ref_448, ref_455, ref_459, ref_460, ref_461, ref_462, L186, L215, L394, L395 | nuevo | 
adorno | Lámpara hongo | Mushroom lamp | - | crema/blanco/rosa/rojo/gris oscuro/dorado | ref_007, ref_136, ref_218, ref_273, ref_286, ref_288, ref_292, ref_297, ref_323, ref_329, ref_436, L236, L269, L378 | lamparaHongo | +colores
adorno | Cortinas translúcidas (tul, gasa o encaje) | Sheer tulle / lace curtains | - | blanco | ref_063, ref_094, ref_144, ref_200, ref_218, ref_222, ref_251, ref_257, ref_444, ref_460, ref_462, L187, L206, L384 | nuevo | cortinas existe (opacas)
adorno | Cortinas largas | Long curtains | - | gris oscuro/gris/blanco/beige/crema/rosa | ref_277, ref_280, ref_286, ref_292, ref_295, ref_297, ref_301, ref_302, ref_326, ref_329, ref_333, ref_362, ref_363, ref_374 | cortinas | +colores
adorno | Cobija de burbujas (peluda) | Bubble faux-fur blanket | - | blanco/rosa/gris/crema | ref_060, ref_251, ref_252, ref_257, ref_258, ref_288, ref_302, ref_323, ref_324, ref_326, L203, L236, L267 | cobijaBurbuja | +colores
adorno | Lucecitas (guirnalda de luces) | Fairy string lights | - | blanco cálido/dorado/ámbar | ref_036, ref_058, ref_285, ref_324, ref_339, ref_352, ref_355, ref_359, ref_442, ref_478, ref_484, L189, L268 | lucesCalidas | 
adorno | Productos de skincare (cremas, sérums, brumas, mascarillas) | Skincare products | - | rosa/crema/beige | ref_262, ref_456, ref_459, ref_476, ref_479, ref_481, ref_482, ref_483, ref_484, ref_490, ref_497, L207, L359 | nuevo | 
adorno | Cuadros enmarcados en galería (también póster de moda) | Framed gallery wall | - | blanco/negro/beige/dorado/crema/madera | ref_058, ref_218, ref_248, ref_251, ref_252, ref_263, ref_266, ref_280, ref_283, ref_284, ref_302, ref_323, ref_380 | nuevo | 
adorno | Peluches varios (osito y otros) | Plush toys / teddy bear | - | café/blanco/crema/beige/lila/rosa | ref_053, ref_062, ref_067, ref_071, ref_263, ref_298, ref_301, ref_309, ref_323, ref_339, ref_406, L214, L268 | nuevo | el conejito ya existe (peluche)
adorno | Cojines decorativos texturizados (tejidos, borrega, acanalados, terciopelo, flecos, florales) | Textured throw pillows | - | crema/beige/rosa/café/gris/verde | ref_058, ref_081, ref_085, ref_251, ref_252, ref_280, ref_283, ref_284, ref_285, ref_286, ref_288, ref_461, ref_481 | nuevo | 
adorno | Cobija de borrega (lisa, de rayas o estampada de cerezas) | Sherpa throw | - | crema/beige/azul marino/rosa/café | ref_073, ref_145, ref_151, ref_157, ref_329, ref_461, ref_478, ref_483, ref_484, L186, L269, L397 | nuevo | 
adorno | Florero de rosas | Vase of roses | - | blanco/rosa/lila | ref_167, ref_213, ref_217, ref_218, ref_268, ref_273, ref_274, ref_399, ref_400, ref_416, ref_444, ref_479 | nuevo | 
adorno | Vaso de café para llevar (caliente o helado) | Takeaway coffee cup | - | café/negro/crema/blanco | ref_241, ref_243, ref_244, ref_247, ref_392, ref_401, ref_418, ref_422, ref_454, ref_459, ref_463, ref_465 | nuevo | 
adorno | Ramo de flores envuelto (rosas o tulipanes, con tarjetita) | Wrapped bouquet | - | rosa/blanco/crema | ref_425, ref_432, ref_445, ref_446, ref_460, ref_473, L222, L329, L372, L381, L383 | nuevo | 
adorno | Cobija peluda lisa (piel sintética) | Fluffy faux-fur throw | - | blanco/crema/rosa/gris/beige/negro | ref_046, ref_050, ref_072, ref_352, ref_363, ref_374, L268, L308, L318, L329 | nuevo | 
adorno | Planta grande en maceta (o de canasta) | Large potted plant | - | verde/barro/natural/crema/negro | ref_058, ref_060, ref_284, ref_285, ref_287, ref_292, ref_294, ref_297, ref_391, ref_429 | plantaPiso | 
adorno | Charola de perfumes (de mármol o dorada con espejo) | Perfume vanity tray | - | dorado/blanco | ref_167, ref_195, ref_213, ref_217, ref_414, ref_416, ref_419, ref_420, L345, L346 | perfumes | 
adorno | Taza estampada (frases, corazón, ositos, estrellas) | Printed mug | - | rosa/crema/rojo/café/negro | ref_144, ref_145, ref_478, ref_490, ref_493, L186, L392, L421, L422, L424 | nuevo | 
adorno | Cojines de corazón (forma o estampado) | Heart pillows | - | rosa/rojo/blanco | ref_251, ref_257, ref_258, ref_263, ref_265, ref_266, ref_302, ref_323, L203 | cojinesCorazon | 
adorno | Peluche de conejito con moño | Bunny plush with bow | - | crema/rosa/café | ref_135, ref_145, ref_450, ref_483, ref_490, L181, L420, L423 | peluche | +colores
adorno | Florero de tulipanes | Tulip vase | - | rosa/durazno/verde | ref_248, ref_251, ref_265, ref_266, ref_459, ref_488, L186, L205 | nuevo | 
adorno | Taza de café con arte latte (con platito) | Latte cup | - | blanco/café/rosa/crema | ref_438, ref_440, ref_442, ref_448, ref_449, ref_455, ref_458, ref_462 | nuevo | 
adorno | Tapete de estilo persa o vintage | Persian-style rug | - | crema/café/beige/rosa/azul/gris | ref_280, ref_283, ref_285, ref_303, ref_387, ref_391, ref_476, L328 | nuevo | 
adorno | Termo o vaso con asa y popote (liso o de cuadros) | Straw tumbler | - | rosa/crema/cuadros rosa | ref_136, ref_456, ref_461, ref_481, ref_482, L391, L397, L414 | nuevo | 
adorno | Guirnalda navideña de pino con luces | Lit pine garland | - | verde/dorado | ref_275, ref_276, ref_279, ref_281, ref_391, ref_497, L342 | nuevo | 
adorno | Candil de cristal | Crystal chandelier | - | cristal/dorado | ref_280, ref_363, ref_385, L221, L307, L327 | nuevo | 
adorno | Tiras de luz LED | LED strip lights | - | rosa/rojo/ámbar/blanco cálido | ref_252, ref_257, ref_302, ref_400, ref_416, L204 | nuevo | 
adorno | Platito joyero (flor o hexágono) | Trinket dish | - | rosa/crema/blanco/dorado | ref_420, ref_421, ref_458, ref_487, ref_490, L426 | nuevo | 
adorno | Florero con ramas (floridas, cerezo o eucalipto) | Vase with branches | - | café/crema/rosa/blanco/verde/barro | ref_134, ref_286, ref_295, ref_481, L182, L307 | nuevo | 
adorno | Velas cónicas en candelero | Taper candlesticks | - | dorado/negro/crema/café/naranja | ref_168, ref_190, ref_193, ref_286, ref_316, ref_440 | nuevo | 
adorno | Copas de vino | Wine glasses | - | cristal/vino | ref_399, ref_426, ref_441, L222, L309, L376 | nuevo | 
adorno | Cortina de lucecitas (con moños opcional) | Fairy-light curtain | - | blanco cálido/rosa | ref_263, ref_264, ref_265, L211, L266 | nuevo | 
adorno | Flores secas en florero | Dried flowers vase | - | beige/crema/rosa/blanco | ref_166, ref_179, ref_195, ref_234, ref_478 | nuevo | 
adorno | Cuadro abstracto | Abstract canvas | - | beige/crema/negro/gris | ref_134, ref_286, ref_288, ref_292, ref_347 | nuevo | 
adorno | Taza lisa (estriada, navideña de borde dorado o de chocolate con crema) | Plain mug | - | blanco/crema/café/dorado | ref_085, ref_312, ref_389, ref_487, ref_497 | nuevo | 
adorno | Farol con vela | Candle lantern | - | negro/dorado/cristal | ref_285, ref_352, ref_436, L230, L378 | nuevo | 
adorno | Edredón estampado (de florecitas) | Printed floral duvet | - | blanco/rosa/crema/azul/gris | ref_135, ref_144, ref_191, ref_209, L181 | nuevo | 
adorno | Edredón liso esponjoso o texturizado | Fluffy plain duvet | - | blanco/crema | ref_116, ref_118, ref_289, ref_295, ref_324 | nuevo | 
adorno | Cojín de cuadros (con o sin olán) | Gingham pillow | - | beige/blanco/rosa/amarillo/azul | ref_053, ref_062, ref_293, ref_298, ref_301 | nuevo | 
adorno | Planta chica en maceta | Small potted plant | - | verde | ref_249, ref_255, ref_266, ref_354, ref_385 | nuevo | 
adorno | Cobija o edredón acanalado de peluche (o de rayas) | Ribbed plush blanket | - | crema/rosa | ref_252, ref_257, ref_258, L416, L419 | nuevo | 
adorno | Lámpara de pie | Floor lamp | - | crema/negro/dorado/amarillo | ref_257, ref_268, ref_284, ref_316, ref_407 | nuevo | 
adorno | Letrero de neón (frase o corazón) | Neon sign | - | rosa | ref_266, ref_339, L212, L268 | nuevo | 
adorno | Libreta o agenda | Notebook planner | - | rosa | ref_448, ref_460, L395, L396 | nuevo | 
adorno | Rodillo facial y gua sha | Face roller and gua sha | - | rosa/verde/dorado | ref_262, ref_487, L208, L425 | nuevo | 
adorno | Cuadro con frase bonita | Quote sign | - | crema/dorado | ref_179, ref_285, L185, L230 | cuadroFrase | 
adorno | Regalos envueltos con moño | Wrapped gifts | - | crema/dorado/rojo | ref_391, ref_393, ref_411, L342 | nuevo | 
adorno | Calabaza decorativa (peluche, tejida o cerámica) | Decorative pumpkin | - | naranja/crema/café | ref_484, ref_490, L419, L424 | nuevo | 
adorno | Plato de postre (pan dulce, estrellas doradas) | Pastry plate | - | blanco/dorado | ref_389, ref_438, ref_440, ref_442 | nuevo | 
adorno | Caja de chocolates | Chocolate box | - | dorado/rosa/café | ref_476, ref_479, ref_481, ref_482 | nuevo | 
adorno | Letrero colgante de tienda | Hanging shop sign | - | negro/dorado/crema | ref_276, ref_279, ref_281, ref_282 | nuevo | 
adorno | Corona navideña con moño | Christmas wreath | - | verde/rojo/dorado | ref_279, ref_323, L266 | nuevo | 
adorno | Revista (cerrada o abierta) | Magazine | - | blanco/negro | ref_107, ref_458, L392 | nuevo | 
adorno | Libro abierto | Open book | - | crema | ref_168, ref_190, ref_440 | nuevo | 
adorno | Partituras | Sheet music | - | crema/negro | ref_444, ref_453, L384 | nuevo | 
adorno | Tocadiscos tipo maletín | Suitcase record player | - | crema/blanco | ref_451, ref_457, L386 | nuevo | 
adorno | Peluches de comida sonrientes (cafecito, pan) | Smiling food plushies | - | café/crema | ref_484, ref_490, L419 | nuevo | 
adorno | Flores de nube en florero | Baby's breath vase | - | blanco | ref_471, ref_496, L186 | nuevo | 
adorno | Caja de pañuelos de burbujas | Bubble tissue box | - | crema | ref_251, ref_257, L205 | nuevo | 
adorno | Brochas y esponjas en vaso | Makeup brush cup | - | mármol/dorado | ref_400, ref_420, L208 | nuevo | 
adorno | Cojines peludos | Fluffy cushions | - | rosa/blanco | ref_136, ref_218, L299 | nuevo | 
adorno | Tapete tejido o de yute con flecos | Woven jute rug | - | beige/natural | ref_135, ref_292, ref_294 | nuevo | 
adorno | Techo de nube con estrellitas de luz | Starry cloud ceiling light | - | blanco cálido | ref_266, L212, L300 | nuevo | 
adorno | Bowl decorativo (o de cristal con baratijas) | Decorative bowl | - | negro/dorado/transparente/rosa | ref_286, ref_287, ref_457 | nuevo | 
adorno | Estuche de audífonos | Earbuds case | - | blanco | ref_448, ref_455, ref_461 | nuevo | 
adorno | Jarrón acanalado de cerámica | Ribbed ceramic vase | - | crema | ref_285, ref_288, ref_316 | nuevo | 
adorno | Vinilos y CDs | Records and CDs | - | varios | ref_457, L386 | nuevo | 
adorno | Orquídeas en maceta | Potted orchid | - | blanco/rosa/gris | ref_451, L387 | nuevo | 
adorno | Cojines con moñitos (forma o estampado) | Bow pillows | - | crema/negro | ref_145, L186 | cojinesMono | +colores
adorno | Tapete de corazón | Heart rug | - | rosa | ref_266, L214 | tapeteCorazon | 
adorno | Tapete de yoga | Yoga mat | - | negro | ref_379, L315 | nuevo | 
adorno | Globo transparente con plumas | Clear feather balloon | - | transparente/rosa/dorado | ref_488, L422 | nuevo | 
adorno | Arbolito navideño de fieltro o peluche | Felt mini Christmas tree | - | verde/blanco | ref_323, L267 | nuevo | 
adorno | Moños de terciopelo navideños | Velvet holiday bows | - | rojo/cuadros verde | ref_361, ref_478 | nuevo | 
adorno | Decoración navideña de cocina (flores rojas, tazas, trapos, guante) | Christmas kitchen decor | - | rojo/blanco/verde | ref_143, L188 | nuevo | 
adorno | Moños de listón en la pared | Wall ribbon bows | - | vino/rosa | ref_181, ref_265 | nuevo | 
adorno | Foto enmarcada de mesa | Framed tabletop photo | - | dorado | ref_479, L414 | nuevo | 
adorno | Lámpara colgante geométrica | Geometric pendant lamp | - | dorado/negro | ref_326, ref_400 | nuevo | 
adorno | Lámparas colgantes de vidrio | Glass pendant lamps | - | cristal/dorado | ref_283, ref_285 | nuevo | 
adorno | Lámpara de esfera gigante (peluda o colgante) | Giant sphere lamp | - | beige | ref_362, L297 | nuevo | 
adorno | Lámpara tejida o colgante de ratán | Woven rattan lamp | - | natural | ref_294, L232 | nuevo | 
adorno | Lámpara de bola de luz | Glowing orb lamp | - | blanco cálido/plata | ref_058, ref_282 | nuevo | 
adorno | Lámpara con encaje y moño (pantalla plisada) | Lace bow lamp | - | blanco/dorado | ref_457, L386 | nuevo | 
adorno | Bandeja de cama con taza | Bed tray with mug | - | madera/blanco | ref_058, L215 | nuevo | 
adorno | Teclado, mouse y tapete de escritorio | Keyboard, mouse and desk pad | - | rosa/blanco | ref_460, L395 | nuevo | 
adorno | Cafetera italiana | Moka pot | - | plata/negro | ref_449, L392 | nuevo | 
adorno | Vaso de vidrio (floreado o con tapa de bambú) | Glass cup | - | transparente/madera | ref_487, L425 | nuevo | 
adorno | Taza y tetera | Mug and teapot set | - | blanco/crema | ref_293, ref_329 | nuevo | 
adorno | Vela de burbujas | Bubble candle | - | crema/rosa | ref_154, ref_213 | nuevo | 
adorno | Pampas en maceta | Pampas grass | - | beige | ref_362, ref_389 | nuevo | 
adorno | Posavasos (mármol o cojincito) | Coaster | - | gris/blanco/negro | ref_449, ref_459 | nuevo | 
adorno | Espejo redondo de mesa | Round tabletop mirror | - | dorado/blanco | ref_263, ref_266 | nuevo | 
adorno | Farol de calle | Street lantern | - | negro/dorado | ref_276, ref_279 | nuevo | 
adorno | Papel tapiz de patrón | Patterned wallpaper | - | crema/gris/verde | ref_200, ref_209 | nuevo | 
adorno | Gloss | Lip gloss tube | - | - | L391, L420 | nuevo | 
adorno | Ramo de hortensias | Hydrangea bouquet | - | azul/blanco | ref_237 | nuevo | 
adorno | Guirnalda de rosas | Rose garland | - | rosa | ref_264 | nuevo | 
adorno | Rosa negra decorativa | Decorative black rose | - | negro | ref_417 | nuevo | 
adorno | Canasta de mimbre con flores | Wicker basket with flowers | - | paja/blanco | ref_120 | nuevo | 
adorno | Lámpara con pantalla de flecos de cuentas | Beaded fringe shade lamp | - | verde/dorado/transparente | ref_065 | nuevo | 
adorno | Lámpara de papel de piso | Paper lantern floor lamp | - | blanco | ref_222 | nuevo | 
adorno | Lámpara de pie de globo | Globe floor lamp | - | plateado | ref_355 | nuevo | 
adorno | Lámpara colgante de domo | Dome pendant lamp | - | gris claro | ref_286 | nuevo | 
adorno | Lámpara colgante cónica | Cone pendant lamp | - | negro | ref_353 | nuevo | 
adorno | Lámpara colgante de tambor | Drum pendant lamp | - | gris oscuro | ref_460 | nuevo | 
adorno | Lámpara de globos (candil moderno) | Globe chandelier | - | blanco/negro | ref_316 | nuevo | 
adorno | Lámpara de mesa de vidrio cálida | Glass table lamp | - | ámbar | ref_339 | nuevo | 
adorno | Lámpara de escritorio | Desk lamp | - | latón | ref_380 | nuevo | 
adorno | Luces de hilo con fotos | Fairy lights with photos | - | dorado | ref_144 | nuevo | 
adorno | Alfombra peluda con forma de flor | Flower-shaped shag rug | - | café/crema | ref_098 | nuevo | 
adorno | Tapete de puntos | Dotted rug | - | crema/café | ref_461 | nuevo | 
adorno | Reloj de pared | Wall clock | - | gris | ref_431 | nuevo | 
adorno | Calendario de escritorio | Desk calendar | - | madera/blanco | ref_288 | nuevo | 
adorno | Espejo de bolsillo | Compact mirror | - | plata/crema | ref_487 | nuevo | 
adorno | Joyero redondo de terciopelo | Velvet jewelry case | - | rosa | ref_487 | nuevo | 
adorno | Cepillo de pelo | Hairbrush | - | rosa | ref_139 | nuevo | 
adorno | Esponja de baño | Bath pouf | - | rosa/crema | ref_262 | nuevo | 
adorno | Toallas dobladas | Folded towels | - | blanco | ref_420 | nuevo | 
adorno | Charola de tina con velas | Bath caddy tray | - | madera | ref_294 | nuevo | 
adorno | Báscula de baño | Bathroom scale | - | blanco | ref_368 | nuevo | 
adorno | Cesto de ropa plegable | Folding laundry hamper | - | blanco/madera | ref_351 | nuevo | 
adorno | Maleta rígida de ruedas | Hard-shell rolling suitcase | - | lila | ref_013 | nuevo | 
adorno | Patines de hielo | Ice skates | - | blanco/café | ref_382 | nuevo | 
adorno | Figuras de Halloween de gato y fantasma | Halloween cat and ghost figures | - | negro/blanco/naranja | ref_386 | nuevo | 
adorno | Cafetera de cápsulas con taza | Pod coffee maker and mug | - | negro/blanco | ref_386 | nuevo | 
adorno | Charolas de galletas | Cookie baking trays | - | negro/café | ref_386 | nuevo | 
adorno | Hervidor eléctrico | Electric kettle | - | negro | ref_143 | nuevo | 
adorno | Copas de champaña | Champagne flutes | - | cristal/dorado | ref_366 | nuevo | 
adorno | Candelabro de cristales | Crystal candelabra | - | dorado/cristal | ref_423 | nuevo | 
adorno | Racimo de esferas navideñas | Ornament cluster | - | rojo/dorado | ref_276 | nuevo | 
adorno | Copo de nieve luminoso | Light-up snowflake | - | dorado | ref_281 | nuevo | 
adorno | Calcetas navideñas colgadas | Hanging stockings | - | blanco | ref_352 | nuevo | 
adorno | Gancho de perlas con moño | Pearl hanger with bow | - | perla/crema | ref_315 | nuevo | 
adorno | Colgante de perlas con moño | Pearl bow hanging charm | - | rosa/perla | ref_456 | nuevo | 
adorno | Lirios | Lilies | - | - | L182 | nuevo | 
adorno | Pétalos de rosa | Rose petals | - | - | L231 | nuevo | 
adorno | Lámpara de diamante | Diamond lamp | - | dorado | L265 | nuevo | 
adorno | Tablet en soporte | Tablet on stand | - | - | L236 | nuevo | 
adorno | Computadora de escritorio | Desktop computer | - | - | L330 | nuevo | 
adorno | Arbolito de luces en la pared | Wall light tree | - | - | L299 | nuevo | 
adorno | Paleta de sombras | Eyeshadow palette | - | - | L424 | nuevo | 
adorno | Espejito de mano | Hand mirror | - | - | L425 | nuevo | 

## Cuartos y casas

### Cuarto (54: 1 ya existen, 53 nuevos)

categoria | nombre es | nombre en | capa | colores | fuentes | existe | nota
--- | --- | --- | --- | --- | --- | --- | ---
cuarto | Recámara cozy pastel coquette (peluches, moños, cabecera capitonada, cobija de burbujas, lámpara hongo, lucecitas) | Cozy pastel coquette bedroom | - | rosa/blanco/crema/gris | ref_025, ref_135, ref_251, ref_252, ref_257, ref_258, ref_265, ref_301, ref_302, ref_406, L203, L236 | cuarto actual | el cuarto del depa ya arma este look: camaCapitonada, cobijaBurbuja, lamparaHongo, cojinesMono, peluche, tapeteCorazon, lucesPastel, pared rosa; sin id de estilo
cuarto | Recámara minimalista neutra (lino, crema suave, con o sin escritorio) | Minimal neutral bedroom | - | blanco/crema/beige/gris/rosa palo | ref_080, ref_240, ref_243, ref_249, ref_255, ref_288, ref_289, ref_298, ref_309, ref_462, ref_481, ref_484 | nuevo | pared crema/gris y piso claro/blanco ya existen
cuarto | Recámara con ventanal a la ciudad y rascacielos (día y noche, con escritorio) | Bedroom with city skyline window | - | blanco/crema/gris/dorado/ámbar/azul marino | ref_145, ref_295, ref_364, ref_366, ref_388, ref_436, ref_439, L183, L237, L308 | nuevo | 
cuarto | Sala parisina clásica (molduras, piso de espiga, ventanales y puertas en arco, chimenea de mármol) | Classic Parisian living room | - | crema/dorado/gris | ref_268, ref_274, ref_277, ref_280, ref_286, ref_435, L220, L226 | nuevo | 
cuarto | Cafetería acogedora con ventanal (lluvia afuera, rincón de café) | Cozy café window nook | - | madera/crema/ámbar/blanco/gris | ref_300, ref_313, ref_438, ref_440, ref_442, ref_448, ref_455 | nuevo | lugar fuera de casa
cuarto | Recámara oscura de lujo (cabecera alta de piel o terciopelo, panel de madera, tapete persa, rosas blancas) | Dark luxe bedroom | - | negro/café oscuro/crema/dorado/blanco | ref_387, ref_399, ref_400, L328, L330, L440 | nuevo | 
cuarto | Sala minimalista neutra (ventanal, cortinas transparentes) | Minimal neutral living room | - | blanco/crema/beige/gris/negro/café | ref_064, ref_134, ref_218, ref_222, ref_460, L183 | nuevo | 
cuarto | Baño de mármol con vista nocturna (tina rosa, luz LED, detalles dorados) | Marble bathroom with night view | - | blanco/mármol/dorado/rosa/madera | ref_354, ref_365, ref_420, L298, L307 | nuevo | 
cuarto | Recámara con collage de fotos o pósters y luces | Photo-collage bedroom | - | crema/rosa/beige/vino/verde/lila | ref_036, ref_136, ref_181, ref_471 | nuevo | fotosPared y lucecitas ya existen como muebles
cuarto | Recámara navideña con ventanal nevado | Christmas bedroom with snowy window | - | blanco/vino/dorado/rojo/verde | ref_323, ref_405, ref_411, L266 | nuevo | 
cuarto | Sala con chimenea y ventanal nevado (chalet de montaña) | Snowy fireplace chalet lounge | - | crema/beige/madera/blanco/café/dorado | ref_362, ref_374, ref_441, L376 | nuevo | 
cuarto | Recámara cálida de piedra y madera (listones, estuco, ventanal curvo) | Warm stone-and-wood bedroom | - | beige/café/madera | ref_292, ref_297, ref_499, L233 | nuevo | 
cuarto | Sala con ventanal a la ciudad de noche (penthouse, sofá enorme, librero con luz) | Night city-view living room | - | crema/negro/madera/ámbar | ref_273, ref_284, ref_285, L228 | nuevo | 
cuarto | Ático tipo cabaña (madera o blanco peludito, tapete peludo, ventana al bosque nevado) | Cabin attic | - | madera/blanco/crema | ref_140, ref_352, L183, L298 | nuevo | 
cuarto | Recámara cálida con luces de hilo y plantas (con escritorio) | Warm fairy-light plant bedroom | - | crema/dorado/rosa/beige/madera/verde | ref_058, ref_144, ref_263 | nuevo | lucesCalidas y plantaPiso ya existen como muebles
cuarto | Recámara de ensueño rosa (dosel, techo de nube, neón, tocador) | Dreamy pink canopy bedroom | - | rosa/blanco | ref_264, ref_266, L211 | nuevo | 
cuarto | Cocina oscura de piedra con arcos y techo abovedado (mezzanine; versión navideña) | Dark stone vaulted kitchen | - | café oscuro/arena | ref_353, L184, L299 | nuevo | 
cuarto | Salón de música (piano de cola, muebles dorados, tocadiscos, cortinas de tul) | Classic piano music room | - | negro/dorado/crema | ref_444, ref_453, L384 | nuevo | 
cuarto | Rincón de cama en ventanal de esquina nevado | Snowy window-nook bed | - | crema/blanco | ref_380, L310, L377 | nuevo | 
cuarto | Cocina blanca sencilla (acero, estufa de gas) | Simple white kitchen | - | blanco/acero/madera | ref_299, ref_304, ref_449 | nuevo | 
cuarto | Estudio o rincón de pilates | Pilates studio | - | blanco/gris/madera | ref_427, ref_431, L371 | nuevo | 
cuarto | Sala navideña | Christmas living room | - | crema/vino/dorado/verde | ref_391, ref_393, ref_394 | nuevo | 
cuarto | Recámara blanca con cortina de lucecitas y clóset de espejo | White fairy-light curtain bedroom | - | blanco/rosa | ref_324, L266 | nuevo | 
cuarto | Recámara con cama redonda tipo nido, neón y vista a la ciudad | Round nest-bed city-view bedroom | - | rosa/lila/crema | ref_339, L267 | nuevo | 
cuarto | Recámara glam rosa con candil | Pink glam chandelier bedroom | - | rosa/blanco | ref_363, L307 | nuevo | 
cuarto | Recámara blanca peludita de cabaña frente al bosque nevado | Fluffy snowy-forest cabin bedroom | - | blanco/madera clara | ref_326, L265 | nuevo | 
cuarto | Sala de techo abovedado con lucecitas y ventanales en arco | Vaulted fairy-light living room | - | crema/dorado | ref_355, L300 | nuevo | 
cuarto | Cocina blanca minimalista de doble altura con vista al mar | White double-height sea-view kitchen | - | blanco/naranja atardecer | ref_332, L270 | nuevo | 
cuarto | Depa de planta abierta con cocina e isla (luz de tarde) | Warm open-plan apartment with island | - | crema/rosa/madera | ref_283, L227 | nuevo | 
cuarto | Penthouse oscuro de concreto | Dark concrete penthouse lounge | - | negro/gris/madera | ref_287, L234 | nuevo | 
cuarto | Sala crema con sofá curvo de borrega y mármol | Cream curved-sofa living room | - | crema/marfil/dorado | ref_316, L260 | nuevo | 
cuarto | Baño spa (tina exenta, regadera de lluvia, lavabo de piedra, velas) | Spa bathroom | - | piedra/madera/ámbar | ref_294, L231 | nuevo | velas ya existen como mueble
cuarto | Rincón de lectura | Reading nook | - | crema/madera | ref_329, L268 | nuevo | 
cuarto | Rincón tocador romántico rosa | Romantic pink vanity corner | - | rosa/dorado/crema | ref_167, ref_213 | nuevo | tocador ya existe como mueble; el rincón completo no
cuarto | Recámara clásica francesa (con o sin dosel) | Classic French bedroom | - | crema/gris/blanco/topo/café | ref_209, ref_425 | nuevo | 
cuarto | Rincón de tocadiscos con vela | Record player nook | - | blanco/crema | ref_451, ref_457 | nuevo | 
cuarto | Interior de coche decorado | Decorated car interior | - | rosa/crema/beige | ref_450, ref_456 | nuevo | no es cuarto: interior de coche
cuarto | Cuartos especiales: walk-in clóset, cine, biblioteca, gimnasio, alberca, jardín, terraza | Special rooms | - | - | L223, L706 | nuevo | es una lista de cuartos; cada uno sería un artículo aparte
cuarto | Depa minimalista con cocina de mármol oscuro | Minimalist dark marble kitchen | - | blanco/negro/madera | ref_026 | nuevo | 
cuarto | Cocina moderna azul marino navideña | Navy modern holiday kitchen | - | azul marino/blanco/rojo | ref_143 | nuevo | 
cuarto | Cocina de madera con piso de barro | Wood kitchen with terracotta floor | - | madera/terracota | ref_202 | nuevo | 
cuarto | Cocinita acogedora | Cozy small kitchen | - | negro/crema | ref_386 | nuevo | 
cuarto | Cocina blanca campestre | White farmhouse kitchen | - | blanco/acero/madera | ref_395 | nuevo | 
cuarto | Comedor íntimo de luz cálida | Cozy warm-lit dining room | - | rojo vino/crema | ref_007 | nuevo | 
cuarto | Cuarto vintage con lambrín de madera y parquet | Vintage wood-paneled room | - | madera/crema/verde | ref_065 | nuevo | 
cuarto | Cuarto con piso de mosaico octagonal | Octagon tile floor room | - | blanco/negro | ref_097 | nuevo | 
cuarto | Rincón elegante de noche con velas | Elegant candlelit evening corner | - | negro/dorado/blanco | ref_217 | nuevo | 
cuarto | Sala de cabaña de cristal en la nieve | Glass cabin living room in snow | - | crema/madera/café | ref_336 | nuevo | 
cuarto | Vestidor con baño | Walk-in closet with vanity | - | blanco/madera | ref_291 | nuevo | el walk-in clóset también sale en L223, L706
cuarto | Parque nevado con fuente y puestos | Snowy park with fountain and stalls | - | blanco/azul noche | ref_342 | nuevo | no es cuarto: exterior de ciudad
cuarto | Sendero nevado con árboles iluminados | Snowy path with lit trees | - | blanco/dorado | ref_359 | nuevo | no es cuarto: exterior
cuarto | Sala cálida con piso de madera | Warm living room with wood floor | - | madera/beige/verde menta | manos_unas_jelly | nuevo | fuente sin número (manos_unas_jelly)
cuarto | Recámara frente a ventanal con lluvia | Rainy-window bedroom | - | - | L331 | nuevo | 
cuarto | Espacio de trabajo rosa (escritorio, laptop, flores) | Pink workspace | - | rosa | L394 | nuevo | escritorio y silla ya existen como muebles

### Casa (20: 1 ya existen, 19 nuevos)

categoria | nombre es | nombre en | capa | colores | fuentes | existe | nota
--- | --- | --- | --- | --- | --- | --- | ---
casa | Edificio o depa clásico parisino (balcones de herrería, molduras, piso de madera, techo mansarda) | Classic Parisian building and flat | - | crema/negro/blanco/gris/dorado/rosa | ref_132, ref_142, ref_268, ref_274, ref_277, ref_280, ref_286, ref_376, ref_377, ref_380, ref_455, ref_467, ref_480, L220 | nuevo | 
casa | Calle de pueblo europeo nevado con adornos navideños (techos de dos aguas, luces de invierno) | Snowy European old-town street | - | piedra/blanco/dorado/crema/rojo ladrillo | ref_004, ref_275, ref_276, ref_279, ref_281, ref_282, ref_357 | nuevo | exterior de ciudad, no casa propia
casa | Torres de departamentos de vidrio y skyline nocturno | Glass high-rises and night skyline | - | azul/gris/negro/dorado | ref_284, ref_295, ref_468, ref_474, ref_475 | nuevo | 
casa | Castillo-hotel nevado con torres | Snowy château-style hotel | - | ladrillo/verde/blanco | ref_275, ref_276, ref_279, ref_281 | nuevo | 
casa | Penthouse con ventanal a la ciudad y terraza | Penthouse with terrace | - | gris/crema | ref_273, L228, L309 | nuevo | 
casa | Fachada clásica de piedra con faroles | Classic stone facade with lanterns | - | crema/negro/dorado | ref_397, ref_409, ref_415 | nuevo | 
casa | Paseo con farolas ornamentadas y bancas | Ornate lamppost promenade | - | negro/café/gris | ref_445, ref_469, ref_480 | nuevo | exterior de ciudad
casa | Depa chiquito inicial | Starter studio apartment | - | - | L517, L527 | depa actual | el juego ya tiene este depa (vistas cuarto y cocina); sin id propio
casa | Loft de varios pisos con cuartos de vidrio y techo de cristal | Multi-level glass loft | - | blanco/cristal | ref_385, L327 | nuevo | 
casa | Pueblo alpino de esquí con edificios de madera nevados | Snowy alpine ski village | - | blanco/café/madera | ref_312, ref_369 | nuevo | exterior
casa | Fachadas angostas de colores | Colorful narrow townhouses | - | amarillo/naranja/rojo/azul | ref_466, ref_469 | nuevo | 
casa | Casa moderna con ventanales y jardín | Modern house with glass walls and garden | - | beige/verde | ref_292 | nuevo | 
casa | Edificio de fachada de azulejo con setos | Tiled-facade building with hedges | - | café grisáceo/verde | ref_502 | nuevo | 
casa | Terraza de café con sombrillas | Café terrace with umbrellas | - | blanco/negro | ref_455 | nuevo | exterior de local
casa | Fachada de local con toldo y ventanales | Shopfront with awning | - | café/gris | ref_452 | nuevo | exterior de local
casa | Puerta clásica con herrajes dorados | Classic door with brass hardware | - | negro/dorado | ref_465 | nuevo | 
casa | Casa de dos pisos con escaleras de luz LED | Two-story house with LED stairs | - | - | L229 | nuevo | 
casa | Cabaña de vidrio de doble altura en la nieve | Double-height glass cabin | - | - | L270 | nuevo | 
casa | Chalet de montaña | Mountain chalet | - | - | L297 | nuevo | 
casa | Villa en el lago, chalet de esquí y casa de playa | Lake villa, ski chalet and beach house | - | - | L667 | nuevo | son tres casas en una línea; cada una sería un artículo aparte
