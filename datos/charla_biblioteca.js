/* Pláticas de la biblioteca: temas de siempre, los de cada una, el plan del grupo y lo que acaban de hacer ahí. */
(function (root) {
  'use strict';
  const BB = root.BB, PL = BB.PLATICAS, pz = PL.piezas;
  const t = (es, en) => ({ es, en });
  const tm = (es, en, d, c, q) => ({ dice: t(es, en), op: { dulce: t(d[0], d[1]), chistosa: t(c[0], c[1]), tranquila: t(q[0], q[1]) } });
  pz.tema = pz.tema || {};
  pz.temaDe = pz.temaDe || {};

  // temas de siempre en la biblioteca: lo que dice ella y una respuesta de cada tono
  pz.tema.biblioteca = [
    tm('Aquí hasta los pasos suenan bajito. Me encanta este silencio. 📚', 'Even footsteps sound soft in here. I love this quiet. 📚',
      ['Y estar contigo en silencio es lo mejor.', 'And being quiet with you is the best.'], ['Yo camino de puntitas, como ratón de biblioteca.', 'I’m tiptoeing around like a little bookworm.'], ['Sí, se siente como un abrazo largo.', 'Yes, it feels like a long hug.']),
    tm('¿Viste la escalerita con ruedas? Me dan ganas de subirme y deslizarme. 🪜', 'Did you see the little rolling ladder? I want to climb on and glide along. 🪜',
      ['Yo la empujo despacito y tú escoges libros.', 'I’ll push it gently while you pick books.'], ['Como en las películas, pero sin chocar con el estante.', 'Like in the movies, but without crashing into the shelf.'], ['Con cuidado, que los estantes son altísimos.', 'Carefully, those shelves are so tall.']),
    tm('Los lomos de colores parecen un arcoíris bien acomodado. 🌈', 'The colorful spines look like a tidy rainbow. 🌈',
      ['Y tú eres el color que más me gusta.', 'And you’re my favorite color in it.'], ['Hoy solo leo libros amarillos. Es mi nueva regla.', 'Today I only read yellow books. New rule.'], ['Da gusto nada más mirarlos.', 'It’s a joy just to look at them.']),
    tm('¿Qué te gusta más: misterio, aventura o una historia de amor? 📖', 'What do you like best: mystery, adventure or a love story? 📖',
      ['Una historia de amor, de las que terminan bonito.', 'A love story, the kind with a happy ending.'], ['Un misterio donde la culpable es la gata.', 'A mystery where the cat did it.'], ['Una aventura tranquila, con mapas y barcos.', 'A gentle adventure, with maps and ships.']),
    tm('La bibliotecaria me sonrió y me hizo «shhh» al mismo tiempo. 🤫', 'The librarian smiled and shushed me at the same time. 🤫',
      ['Es que hasta tu risa es bonita.', 'Even your laugh is lovely, that’s why.'], ['Es un talento. Yo quiero aprender a hacerlo.', 'That’s a talent. I want to learn it.'], ['Bajemos la voz, entonces.', 'Let’s keep our voices down, then.']),
    tm('El sillón del rincón con la lamparita es el lugar más acogedor del mundo. 🛋️', 'The armchair in the nook with the little lamp is the coziest spot in the world. 🛋️',
      ['Cabemos las dos si nos apretamos un poquito.', 'We both fit if we squeeze in a little.'], ['Si me siento ahí, no me levanto hasta el otro año.', 'If I sit there, I’m not getting up until next year.'], ['Esa luz cálida es perfecta para leer.', 'That warm light is perfect for reading.']),
    tm('Me encanta el olor de los libros viejos. Huele a historias. 📚', 'I love the smell of old books. It smells like stories. 📚',
      ['Y contigo aquí, huele a buenos recuerdos.', 'And with you here, it smells like good memories.'], ['Y a polvo con mucha personalidad.', 'And like dust with lots of personality.'], ['Sí, es un olor muy tranquilo.', 'Yes, it’s such a calm smell.']),
    tm('Ya llevo tres libros prestados. ¿Será mucho? 📚', 'I’m already borrowing three books. Is that too many? 📚',
      ['Nunca. Luego me lees tu parte favorita.', 'Never. Later you can read me your favorite part.'], ['Tres es poquito. Yo traje una mochila para doce.', 'Three is nothing. I brought a backpack for twelve.'], ['Tienes tiempo de sobra para leerlos.', 'You have plenty of time to read them.']),
  ];

  // los temas de cada una en la biblioteca (las respuestas son tuyas)
  for (const [id, l] of Object.entries({
    amelie: [
      tm('¡Encontré un libro de cuentos con portada rosita! 🌸 Lo voy a traer abrazado todo el día.', 'I found a storybook with a pale pink cover! 🌸 I’m holding it close all day.',
        ['Te queda perfecto, como todo lo rosa.', 'It suits you perfectly, like everything pink.'], ['¿Y si adentro las páginas también son rosas?', 'What if the pages inside are pink too?'], ['Qué bonito, se ve muy tierno.', 'How pretty, it looks so sweet.']),
      tm('Me encantan los cuentos de hadas. Siempre terminan con todas felices. 🧚', 'I love fairy tales. They always end with everyone happy. 🧚',
        ['Como nosotras, cuando estamos juntas.', 'Like us, when we’re together.'], ['Menos la dragona. Pobre, nadie la invita.', 'Except the dragon. Poor thing, nobody ever invites her.'], ['Por eso son tan bonitos de leer.', 'That’s why they’re so lovely to read.']),
      tm('¿Me lees en voz bajita? Me encanta cómo suena tu voz. 🎀', 'Will you read to me softly? I love how your voice sounds. 🎀',
        ['Claro. Escoge tú la página.', 'Of course. You pick the page.'], ['Te leo, pero hago todas las voces de los personajes.', 'I’ll read, but I’m doing all the character voices.'], ['Sí, ven, siéntate aquí junto a mí.', 'Yes, come sit here next to me.']),
      tm('Puse una florecita seca de separador. Así el libro huele bonito. 🌼', 'I used a little dried flower as a bookmark. That way the book smells nice. 🌼',
        ['Eres la persona más dulce que conozco.', 'You’re the sweetest person I know.'], ['La que lo lea después va a encontrar un tesoro.', 'Whoever reads it next will find a treasure.'], ['Qué buena idea. Es muy delicado.', 'What a good idea. It’s so delicate.']),
    ],
    giulia: [
      tm('Chisme de biblioteca: alguien dejó una novela de misterio en el estante de cocina. ¡Sospechoso! 🕵️', 'Library gossip: someone left a mystery novel on the cooking shelf. Suspicious! 🕵️',
        ['Contigo hasta la biblioteca tiene chismes.', 'With you, even the library has gossip.'], ['Seguro la novela se escapó para aprender a hornear.', 'The novel must have run off to learn baking.'], ['Vamos a ponerla en su lugar.', 'Let’s put it back where it belongs.']),
      tm('Encontré un libro de horóscopos. Dice que hoy es buen día para leer. ¡Las estrellas lo saben! 🔮', 'I found a horoscope book. It says today is a good day for reading. The stars know! 🔮',
        ['Y para leer contigo, mejor todavía.', 'And even better for reading with you.'], ['Qué casualidad, justo estamos en una biblioteca.', 'What a coincidence, we happen to be in a library.'], ['Pues le hacemos caso a las estrellas.', 'Then let’s listen to the stars.']),
      tm('Busco un libro de plantas para Doña Rosa. Quiero ser la mejor mamá de maceta. 🌱', 'I’m looking for a plant book for Lady Rose. I want to be the best plant mom ever. 🌱',
        ['Ya lo eres. Doña Rosa tiene mucha suerte.', 'You already are. Lady Rose is so lucky.'], ['Luego se lo lees en voz alta, capítulo por capítulo.', 'Then you can read it to her aloud, chapter by chapter.'], ['En la sección de jardinería debe haber uno.', 'There must be one in the gardening section.']),
      tm('Plan: leer la última página de cada libro para ver cuál tiene el final más dramático. ¿Te apuntas? 🎭', 'Plan: read the last page of every book to see which has the most dramatic ending. You in? 🎭',
        ['Contigo me apunto a cualquier plan.', 'I’m in for any plan with you.'], ['¡No! Eso es trampa. La bibliotecaria nos va a regañar.', 'No! That’s cheating. The librarian will scold us.'], ['Mejor leemos uno completo, despacito.', 'Let’s read one all the way through instead, slowly.']),
    ],
    freja: [
      tm('Estoy dibujando los estantes. Tantos lomos de colores son un reto bonito. ✏️', 'I’m drawing the shelves. So many colorful spines are a lovely challenge. ✏️',
        ['Me encanta verte dibujar aquí.', 'I love watching you draw here.'], ['Dibuja uno con mi cara en la portada.', 'Draw one with my face on the cover.'], ['Ve de uno en uno, sin prisa.', 'One at a time, no rush.']),
      tm('Me gustan los libros con ilustraciones a mano. Se nota el cariño en cada línea. 🌿', 'I love books with hand-drawn illustrations. You can see the care in every line. 🌿',
        ['Como en tus dibujos.', 'Like in your drawings.'], ['Algún día uno va a tener tu nombre en la portada.', 'Someday one will have your name on the cover.'], ['Sí, se sienten muy especiales.', 'Yes, they feel so special.']),
      tm('La luz de la ventana cae justo sobre la sala de lectura. Parece una pintura. ✨', 'The window light falls right across the reading room. It looks like a painting. ✨',
        ['Y tú eres la parte más bonita del cuadro.', 'And you’re the loveliest part of the picture.'], ['Me quedo quieta para salir bien en la pintura.', 'I’ll stay still so I look good in the painting.'], ['Es una luz muy suave. Me gusta.', 'It’s such soft light. I like it.']),
      tm('Aquí puedo estar callada sin que sea raro. Eso me tranquiliza.', 'Here I can be quiet without it being strange. That calms me.',
        ['Conmigo nunca es raro. Me gusta tu silencio.', 'It’s never strange with me. I like your quiet.'], ['Aquí la rara es la que habla mucho.', 'Here, the chatty one is the strange one.'], ['Sí, aquí el silencio es de todas.', 'Yes, here the quiet belongs to everyone.']),
    ],
    kasia: [
      tm('Sinceramente: los libros acomodados por color decoran mejor que cualquier cuadro. 🧐', 'Honestly: books arranged by color decorate better than any painting. 🧐',
        ['Tú tienes el mejor ojo para esas cosas.', 'You have the best eye for these things.'], ['Y combinan con tu suéter, obvio.', 'And they match your sweater, obviously.'], ['Sí, se ve muy armonioso.', 'Yes, it looks so harmonious.']),
      tm('Encontré un libro de moda de hace muchísimos años. Las mangas abullonadas van a regresar, te lo digo.', 'I found a fashion book from ages ago. Puffy sleeves are coming back, I’m telling you.',
        ['Y a ti te van a quedar hermosas.', 'And they’ll look beautiful on you.'], ['Yo las uso primero, para decir que fui pionera.', 'I’ll wear them first so I can say I was a pioneer.'], ['Me encanta cuando vuelven los estilos de antes.', 'I love it when old styles come back.']),
      tm('Para leer aquí me puse mi cárdigan de biblioteca. Sí, tengo uno especial.', 'I wore my library cardigan to read here. Yes, I have a special one.',
        ['Te ves guapísima, como siempre.', 'You look gorgeous, as always.'], ['¿Y también tienes zapatos de sala de lectura?', 'And do you have reading-room shoes too?'], ['Se ve muy cómodo y calientito.', 'It looks so comfy and warm.']),
      tm('Te recomiendo este libro sin dudarlo. Si no te gusta, te devuelvo la tarde.', 'I recommend this book, no doubt about it. If you don’t like it, I’ll give you your afternoon back.',
        ['Si tú lo recomiendas, ya me gusta.', 'If you recommend it, I already like it.'], ['Trato hecho. Quiero la tarde de vuelta con galletas.', 'Deal. I want the afternoon back with cookies.'], ['Gracias, lo empiezo hoy.', 'Thanks, I’ll start it today.']),
    ],
    liesel: [
      tm('Encontré un libro de flores con dibujos de cada pétalo. Me lo llevo prestado para mi florería. 🌷', 'I found a flower book with drawings of every petal. I’m borrowing it for my shop. 🌷',
        ['Tú le vas a sacar más que nadie.', 'You’ll get more out of it than anyone.'], ['Ahora tus flores van a saber cómo se llaman en latín.', 'Now your flowers will know their Latin names.'], ['Qué bonito libro. Se ve muy cuidado.', 'What a lovely book. It looks well cared for.']),
      tm('Mi abuela guardaba flores secas entre las páginas de sus libros. 💜', 'My grandma used to press dried flowers between the pages of her books. 💜',
        ['Qué bonito que la recuerdes así.', 'How lovely that you remember her like that.'], ['Seguro sus libros olían mejor que toda esta biblioteca.', 'Her books must have smelled better than this whole library.'], ['Es una costumbre muy linda.', 'That’s such a sweet tradition.']),
      tm('Le pregunté a la bibliotecaria si podía traer una maceta para la ventana. ¡Dijo que sí! 🌱', 'I asked the librarian if I could bring a potted plant for the window. She said yes! 🌱',
        ['Tú haces más bonito cada lugar que tocas.', 'You make every place you touch prettier.'], ['Ahora la planta va a leer más que yo.', 'Now the plant will read more than me.'], ['Le va a dar mucha vida a la sala.', 'It’ll bring so much life to the room.']),
      tm('En casa les leo bajito a mis plantas. Creo que les gustan las historias tranquilas.', 'At home I read softly to my plants. I think they like quiet stories.',
        ['Seguro te escuchan con cariño.', 'I’m sure they listen with love.'], ['¿Y cuál es su libro favorito? ¿Uno de jardines?', 'And what’s their favorite book? One about gardens?'], ['Tiene sentido. Por eso crecen tan felices.', 'Makes sense. That’s why they grow so happy.']),
    ],
    saskia: [
      tm('Foto rápida: tú en la escalerita, entre los estantes. ¡No te muevas! 📸', 'Quick photo: you on the little ladder, between the shelves. Don’t move! 📸',
        ['Solo si en la siguiente salimos las dos.', 'Only if we’re both in the next one.'], ['Estoy posando como libro. ¿Se nota?', 'I’m posing like a book. Can you tell?'], ['Sin flash, para no molestar a nadie.', 'No flash, so we don’t bother anyone.']),
      tm('Aposté conmigo misma a que no me reía en la sala de lectura. Ya perdí dos veces. 🤭', 'I bet myself I wouldn’t laugh in the reading room. I’ve already lost twice. 🤭',
        ['Tu risa es lo más bonito de esta sala.', 'Your laugh is the loveliest thing in this room.'], ['La tercera es la vencida. O la cuarta.', 'Third time’s the charm. Or the fourth.'], ['Respira hondo y mira el techo.', 'Take a deep breath and look at the ceiling.']),
      tm('Llegué apenas abrieron para ganar el sillón de la lamparita. ¡Lo logré! 🌅', 'I came right when they opened to get the armchair with the lamp. I did it! 🌅',
        ['Y me guardaste un lugarcito, ¿verdad?', 'And you saved me a little spot, right?'], ['Ahora ese sillón ya es oficialmente tuyo.', 'Now that armchair is officially yours.'], ['Debe estar muy tranquilo a esa hora.', 'It must be so peaceful at that hour.']),
      tm('¡Mira! Hay una gatita dormida sobre la pila de libros devueltos. 🐈', 'Look! There’s a little cat asleep on the pile of returned books. 🐈',
        ['Tiene buen gusto, como tú.', 'She has good taste, like you.'], ['Seguro vino a leer y se aburrió en el prólogo.', 'She probably came to read and got bored at the prologue.'], ['Qué ternura. No la despertemos.', 'So cute. Let’s not wake her.']),
    ],
    alina: [
      tm('Encontré un libro de partituras antiguas. Las notas parecen pajaritos en un cable. 🎼', 'I found a book of old sheet music. The notes look like little birds on a wire. 🎼',
        ['Contigo hasta las notas se ven poéticas.', 'With you, even notes look poetic.'], ['¿Y si los pajaritos se van volando antes del concierto?', 'And what if the birds fly off before the recital?'], ['Qué bonita forma de verlas.', 'What a lovely way to see them.']),
      tm('El silencio de aquí también tiene compás. Escucha las hojas al pasar.', 'The quiet here has a rhythm too. Listen to the pages turning.',
        ['Contigo al lado, suena a canción de cuna.', 'With you next to me, it sounds like a lullaby.'], ['¿Y yo soy el tambor cuando se me cae un libro?', 'And I’m the drum when I drop a book?'], ['Sí, lo escucho. Es muy suave.', 'Yes, I hear it. It’s so soft.']),
      tm('Me gusta leer poesía en voz baja antes de tocar el piano. Me afina por dentro.', 'I like reading poetry softly before I play the piano. It tunes me from the inside.',
        ['Me encantaría escucharte leer algún día.', 'I’d love to hear you read someday.'], ['Yo leo poesía y me desafino toda. 😂', 'I read poetry and go completely out of tune. 😂'], ['Qué bonita costumbre.', 'What a lovely habit.']),
      tm('Fíjate en las letras doradas de los lomos. Alguien las pintó con mucho cuidado.', 'Look at the gold lettering on the spines. Someone painted it with such care.',
        ['Tú siempre ves los detalles más bonitos.', 'You always notice the loveliest details.'], ['Yo pensé que eran calcomanías muy elegantes.', 'I thought they were very fancy stickers.'], ['Sí, se ven muy finas.', 'Yes, they look so refined.']),
    ],
    mama: [
      tm('¿Te acuerdas de los cuentos que te leía en las noches, hija?', 'Do you remember the stories I used to read you at night, sweetheart?',
        ['Eran mi parte favorita del día, mamá. 🤍', 'They were my favorite part of the day, Mom. 🤍'], ['Y yo te pedía el mismo cuento mil veces. 😂', 'And I asked for the same story a thousand times. 😂'], ['Claro que me acuerdo, mamá.', 'Of course I remember, Mom.']),
      tm('Hija, de niña te escondías detrás de los estantes con un libro y no había quien te sacara.', 'Sweetheart, as a little girl you’d hide behind the shelves with a book and nobody could get you out.',
        ['Y tú siempre me encontrabas, mamá. 🤍', 'And you always found me, Mom. 🤍'], ['Sigo igual. Si desaparezco, búscame en la sección de cuentos.', 'I’m still the same. If I disappear, look for me in the storybook section.'], ['Me encantaba ese escondite.', 'I loved that hiding spot.']),
      tm('Llévate un libro de recetas, hija. Luego cocinamos juntas algo nuevo.', 'Borrow a cookbook, sweetheart. Then we’ll cook something new together.',
        ['Sí, mamá. Escoge tú la primera receta.', 'Yes, Mom. You pick the first recipe.'], ['¿Uno donde todo salga bien a la primera? 😂', 'One where everything works the first time? 😂'], ['Buena idea. Este de sopas se ve rico.', 'Good idea. This soup one looks tasty.']),
      tm('Hija, cuida los libros: hay que devolverlos tan bonitos como nos los prestaron.', 'Sweetheart, look after the books: we have to return them as nice as they were lent to us.',
        ['Como tú me enseñaste, mamá. 🤍', 'Just like you taught me, Mom. 🤍'], ['Prometo no usar una tostada de separador.', 'I promise not to use toast as a bookmark.'], ['Sí, mamá. Con mucho cuidado.', 'Yes, Mom. Very carefully.']),
    ],
    mentora: [
      tm('Un buen libro no se termina, querida. Se queda contigo.', 'A good book never really ends, dear. It stays with you.',
        ['Como tus consejos. 🤍', 'Like your advice. 🤍'], ['Entonces ya traigo una biblioteca entera adentro.', 'Then I’m carrying a whole library inside me.'], ['Tiene mucho sentido.', 'That makes a lot of sense.']),
      tm('Lee despacio, querida. Las mejores frases se esconden cuando una va con prisa.', 'Read slowly, dear. The best lines hide when you’re in a hurry.',
        ['Gracias, lo voy a guardar conmigo. 🤍', 'Thank you, I’ll keep that with me. 🤍'], ['Yo leo tan rápido que las frases ni me ven pasar.', 'I read so fast the lines don’t even see me go by.'], ['Lo voy a intentar hoy mismo.', 'I’ll try that today.']),
      tm('Me gusta este rincón de poesía. Unas cuantas palabras bien puestas dicen más que muchas.', 'I like this poetry corner. A few well-placed words say more than many.',
        ['Como cuando tú me hablas.', 'Like when you talk to me.'], ['Yo uso muchísimas palabras. Estoy practicando.', 'I use so many words. I’m practicing.'], ['Sí, la poesía enseña eso.', 'Yes, poetry teaches that.']),
      tm('Cuando no sé qué hacer, vengo aquí y abro un libro al azar. Casi siempre ayuda.', 'When I don’t know what to do, I come here and open a book at random. It almost always helps.',
        ['Ahora yo también lo voy a hacer. 🤍', 'Now I’ll do it too. 🤍'], ['A mí me tocó un libro de recetas. ¿Qué querrá decir?', 'I got a cookbook. What could that mean?'], ['Qué bonita forma de buscar respuestas.', 'What a lovely way to look for answers.']),
    ],
  })) (pz.temaDe[id] = pz.temaDe[id] || {}).biblioteca = l;

  // chat de grupo: invitación a la biblioteca (vive en PL.piezas.grupo.plan)
  if (pz.grupo && pz.grupo.plan) {
    pz.grupo.plan.biblioteca = [
      t('¿Vamos hoy a la biblioteca? El sillón de la lamparita nos está esperando. 📚', 'Library today? The armchair with the little lamp is waiting for us. 📚'),
      t('¡Plan! Club de lectura en la biblioteca: cada una lleva su libro favorito. ¿Quién viene? 📖', 'Plan! Book club at the library: everyone brings her favorite book. Who’s in? 📖'),
    ];
  }

  // pláticas sobre lo que acaban de hacer en la biblioteca (se suman a las que ya hay)
  pz.temaAct = pz.temaAct || {};
  Object.assign(pz.temaAct, {
    leerNovela: [
      tm('Estabas tan metida en tu novela que ni parpadeabas. ¿Tan buena está? 📖', 'You were so lost in your novel you didn’t even blink. Is it that good? 📖',
        ['Buenísima. Y leerla contigo al lado, mejor.', 'So good. And reading it with you next to me is even better.'], ['Iba en la parte de las piratas. No podía soltarla.', 'I was at the pirate part. I couldn’t put it down.'], ['Sí, me atrapó desde el primer capítulo.', 'Yes, it hooked me from the first chapter.']),
      tm('Te veías tan acogedora en el sillón, con la lamparita prendida y tu novela. 🛋️', 'You looked so cozy in the armchair, with the little lamp on and your novel. 🛋️',
        ['Es que te tenía cerquita.', 'That’s because you were close by.'], ['El sillón y yo ya somos una sola cosa.', 'The armchair and I are one now.'], ['Fue un rato muy tranquilo.', 'It was such a peaceful while.']),
      tm('Suspiraste en una página de tu novela. ¿Qué pasó? ¡Quiero saber! 💭', 'You sighed at one page of your novel. What happened? I want to know! 💭',
        ['Una parte muy tierna. Luego te la leo.', 'A very sweet part. I’ll read it to you later.'], ['La capitana por fin encontró su mapa. Lloré un poquito.', 'The captain finally found her map. I cried a little.'], ['Algo bonito. Te la presto cuando la termine.', 'Something lovely. I’ll lend it to you when I finish.']),
    ],
    buscarLibro: [
      tm('¡Te subiste hasta arriba de la escalerita por ese libro! Yo ni respiraba. 😅', 'You went all the way up the little ladder for that book! I was holding my breath. 😅',
        ['Gracias por cuidarme desde abajo.', 'Thanks for watching over me from down there.'], ['Fue mi gran aventura de alpinismo literario.', 'It was my great literary mountaineering adventure.'], ['Subí despacito, no te preocupes.', 'I went up slowly, don’t worry.']),
      tm('Buscaste ese libro estante por estante. ¡Y al final estaba en el último! 📚', 'You hunted for that book shelf by shelf. And in the end it was on the very last one! 📚',
        ['Valió la pena, me acompañaste todo el rato.', 'It was worth it, you kept me company the whole time.'], ['Los libros siempre se esconden en el último lugar.', 'Books always hide in the very last place.'], ['Me gustó buscarlo con calma.', 'I liked looking for it calmly.']),
      tm('Me encantó cuando deslizaste la escalerita y dijiste «¡lo encontré!» bajito. 🪜', 'I loved it when you slid the ladder along and whispered “found it!” 🪜',
        ['Quería que tú fueras la primera en saberlo.', 'I wanted you to be the first to know.'], ['Un grito de biblioteca: mucha emoción y cero volumen.', 'A library shout: lots of feeling, zero volume.'], ['Sí, estaba muy contenta de encontrarlo.', 'Yes, I was so happy to find it.']),
    ],
    poesia: [
      tm('Leíste ese poema tan bajito que parecía un secreto. 🌙', 'You read that poem so softly it sounded like a secret. 🌙',
        ['Era un secreto solo para ti.', 'It was a secret just for you.'], ['Es que el poema era tímido.', 'The poem was shy, that’s all.'], ['La poesía se lee así, despacito.', 'Poetry is meant to be read like that, slowly.']),
      tm('El poema de la luna que leíste se me quedó en la cabeza. ¿Me lo lees otra vez? 🌙', 'The moon poem you read is stuck in my head. Will you read it again? 🌙',
        ['Las veces que quieras.', 'As many times as you like.'], ['Solo si me aplaudes bajito al final.', 'Only if you clap quietly at the end.'], ['Claro. Escucha con calma.', 'Of course. Listen closely.']),
      tm('Cerraste los ojos después de leer el poema. Te veías tan en paz. ✨', 'You closed your eyes after reading the poem. You looked so at peace. ✨',
        ['Es que me siento en paz contigo aquí.', 'Because I feel at peace with you here.'], ['Estaba esperando a que la rima me hiciera efecto.', 'I was waiting for the rhyme to kick in.'], ['Me gusta quedarme un momento con las palabras.', 'I like staying a moment with the words.']),
    ],
    clubLectura: [
      tm('¡Nuestro club de lectura fue lo mejor! Me encantó lo que dijiste del final. 📚', 'Our book club was the best! I loved what you said about the ending. 📚',
        ['Y a mí me encantó escucharte a ti.', 'And I loved listening to you.'], ['Propongo que en el club las galletas sean obligatorias.', 'I move that cookies be mandatory at the club.'], ['Fue muy bonito platicar con calma.', 'It was so nice to talk without hurrying.']),
      tm('En el club las dos dijimos que la guardiana del faro era la mejor. ¡Pensamos igual! 🌊', 'At book club we both said the lighthouse keeper was the best. We think alike! 🌊',
        ['Contigo siempre me siento entendida.', 'I always feel understood with you.'], ['Ya le vamos a hacer un club de fans.', 'Next we’re starting her fan club.'], ['Sí, era el personaje más valiente.', 'Yes, she was the bravest character.']),
      tm('¿Qué libro leemos para el próximo club? Esta vez escoges tú. 📖', 'Which book do we read for our next club? You pick this time. 📖',
        ['Uno que te haga sonreír, como tú a mí.', 'One that makes you smile, the way you make me smile.'], ['Uno cortito, que tengo mucha tarea… de siesta.', 'A short one, I have lots of homework… nap homework.'], ['Una novela tranquila, de esas de pueblito.', 'A quiet novel, one of those small-town ones.']),
    ],
    leerJuntas: [
      tm('Me gustó leer a tu lado sin decir nada. Fue muy cómodo. 📖', 'I liked reading beside you without saying anything. It was so comfortable. 📖',
        ['Contigo hasta el silencio es bonito.', 'With you, even silence is lovely.'], ['Yo sí dije algo: «mmm», como cinco veces.', 'I did say something: “hmm,” like five times.'], ['Sí, el rincón es perfecto para eso.', 'Yes, the nook is perfect for that.']),
      tm('¡Pasamos la página al mismo tiempo! ¿Lo notaste? 😄', 'We turned the page at the same time! Did you notice? 😄',
        ['Sí. Hasta leyendo vamos juntas.', 'Yes. We’re in step even when we read.'], ['Estamos sincronizadas. Somos un equipo de lectura profesional.', 'We’re in sync. We’re a professional reading team.'], ['Lo noté. Me hizo sonreír.', 'I noticed. It made me smile.']),
      tm('En el rincón de lectura, con la lamparita y tú al lado, se me pasó la tarde volando. 🛋️', 'In the reading nook, with the little lamp and you beside me, the afternoon flew by. 🛋️',
        ['Repitamos pronto, por favor.', 'Let’s do it again soon, please.'], ['La lamparita y yo ya somos amigas.', 'The little lamp and I are friends now.'], ['A mí también. Fue muy acogedor.', 'Same for me. It was so cozy.']),
    ],

    // ── biblioteca, citas con tu novia ──
    notaLibro: [
      tm('Abrí mi libro y encontré tu notita. Amor, la voy a guardar para siempre. 💌', 'I opened my book and found your little note. Love, I’m keeping it forever. 💌',
        ['Cada palabra la escribí pensando en ti.', 'I wrote every word thinking of you.'], ['Era la parte más importante del libro.', 'It was the most important part of the book.'], ['Me alegra que la encontraras, amor.', 'I’m so glad you found it, love.']),
      tm('Me puse roja leyendo tu nota en plena sala de lectura. 😳💗', 'I turned red reading your note right in the middle of the reading room. 😳💗',
        ['Así de roja te ves hermosa.', 'You look beautiful that red.'], ['La bibliotecaria también la quería leer, lo vi.', 'The librarian wanted to read it too, I saw.'], ['Me encantó dejártela. Dame tu mano.', 'I loved leaving it for you. Give me your hand.']),
      tm('Ahora tu nota es mi separador. Cada vez que abra el libro, ahí vas a estar tú. 🔖', 'Your note is my bookmark now. Every time I open the book, you’ll be there. 🔖',
        ['Y en cada página, yo pensando en ti.', 'And on every page, me thinking of you.'], ['Mañana te escondo otra en tu libro de recetas.', 'Tomorrow I’ll hide another one in your cookbook.'], ['Qué bonito, amor. Así me llevas contigo.', 'How lovely, love. That way you carry me with you.']),
    ],
    leerHombro: [
      tm('Me encantó leer recargada en tu hombro. Me sentí tan tranquila. 💗', 'I loved reading while leaning on your shoulder. I felt so calm. 💗',
        ['Mi hombro es tuyo siempre que quieras.', 'My shoulder is yours whenever you want.'], ['Mi hombro ya pidió ser tu almohada oficial.', 'My shoulder has applied to be your official pillow.'], ['Yo también, amor. Fue perfecto.', 'Me too, love. It was perfect.']),
      tm('Me tomaste de la mano mientras leíamos. Perdí la página, pero no me importó. 🥰', 'You held my hand while we read. I lost my page, but I didn’t mind. 🥰',
        ['Prefiero mil veces tu mano que cualquier página.', 'I’d pick your hand over any page, a thousand times.'], ['Yo también perdí la página. Y el capítulo.', 'I lost my page too. And the chapter.'], ['La buscamos juntas, sin prisa.', 'We’ll find it together, no rush.']),
      tm('Leer así, juntitas, con tu cabeza en mi hombro, es mi lugar favorito. 📖', 'Reading like this, close together, with your head on my shoulder, is my favorite place. 📖',
        ['El mío también. Contigo todo se siente como hogar.', 'Mine too. With you, everything feels like home.'], ['Aviso: si me quedo dormida, es culpa del libro, no tuya.', 'Warning: if I fall asleep, blame the book, not you.'], ['Quedémonos así un ratito más.', 'Let’s stay like this a little longer.']),
    ],
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
