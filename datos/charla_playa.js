/* Pláticas de la playa: temas de siempre, los de cada una, el plan del grupo y lo que acaban de hacer ahí. */
(function (root) {
  'use strict';
  const BB = root.BB, PL = BB.PLATICAS, pz = PL.piezas;
  const t = (es, en) => ({ es, en });
  const tm = (es, en, d, c, q) => ({ dice: t(es, en), op: { dulce: t(d[0], d[1]), chistosa: t(c[0], c[1]), tranquila: t(q[0], q[1]) } });
  pz.tema = pz.tema || {};
  pz.temaDe = pz.temaDe || {};

  // temas de siempre en la playa: lo que dice ella y una respuesta de cada tono
  pz.tema.playa = [
    tm('La arena está suavecita y tibia. Da gusto caminar descalza. 🏖️', 'The sand is so soft and warm. It feels lovely to walk barefoot. 🏖️',
      ['Y caminar contigo la hace todavía más bonita.', 'And walking with you makes it even lovelier.'], ['Yo ya dejé mis huellitas en toda la playa.', 'I’ve already left my little footprints all over the beach.'], ['Sí, se siente muy rico.', 'Yes, it feels so nice.']),
    tm('Las olitas llegan despacito a la orilla, como si saludaran. 🌊', 'The little waves roll in slowly to the shore, like they’re waving hello. 🌊',
      ['Y yo te saludo a ti igual de bonito.', 'And I wave hello to you just as sweetly.'], ['Yo ya les contesté el saludo. Tres veces.', 'I already waved back. Three times.'], ['Sí, da mucha paz verlas.', 'Yes, it’s so peaceful to watch them.']),
    tm('La sombrilla rosa de rayas con su toalla abajo es el rincón más acogedor de la playa. ⛱️', 'The striped pink umbrella with its towel underneath is the coziest corner of the beach. ⛱️',
      ['Sobre todo si nos sentamos juntas ahí.', 'Especially if we sit there together.'], ['Ya la aparté. La toalla dice mi nombre. Bueno, casi.', 'I already claimed it. The towel says my name. Well, almost.'], ['Sí, ahí se está muy a gusto.', 'Yes, it’s so comfy there.']),
    tm('Alguien dejó un castillo de arena con torrecitas y un caminito de conchitas. 🏰', 'Someone left a sandcastle with little towers and a path of seashells. 🏰',
      ['Hagamos uno juntas, con una torrecita para cada una.', 'Let’s build one together, with a little tower for each of us.'], ['Yo quiero vivir ahí. Ya escogí mi torre.', 'I want to live there. I already picked my tower.'], ['Qué bonito quedó.', 'It came out so lovely.']),
    tm('En la orilla hay conchitas rosas, blancas y con rayitas. 🐚', 'On the shore there are little shells in pink, white and with tiny stripes. 🐚',
      ['La más bonita es para ti.', 'The prettiest one is for you.'], ['Ya les puse nombre a seis. Me faltan como mil.', 'I already named six. Only about a thousand to go.'], ['Sí, cada una es distinta.', 'Yes, each one is different.']),
    tm('La palmera se mece con el vientito y hace sombrita a rayas en la arena. 🌴', 'The palm tree sways in the breeze and makes striped shade on the sand. 🌴',
      ['Me encanta compartir la sombrita contigo.', 'I love sharing the shade with you.'], ['La palmera baila mejor que yo.', 'The palm tree dances better than I do.'], ['Sí, se ve muy tranquila.', 'Yes, it looks so peaceful.']),
    tm('Cuando se mete el sol, el mar se pinta de rosa y naranja. 🌅', 'When the sun goes down, the sea turns pink and orange. 🌅',
      ['Y verlo contigo es lo más bonito del día.', 'And watching it with you is the loveliest part of the day.'], ['Yo siempre le pido al sol cinco minutitos más.', 'I always ask the sun for five more little minutes.'], ['Sí, es un momento muy bonito.', 'Yes, it’s such a lovely moment.']),
    tm('Me encanta el olor a mar y el ruidito de las olas: shhh, shhh. 🎶', 'I love the smell of the sea and the little sound of the waves: shhh, shhh. 🎶',
      ['Y tu risa suena todavía más bonita aquí.', 'And your laugh sounds even lovelier here.'], ['Las olas me están pidiendo silencio. Con cariño.', 'The waves are asking me to hush. Lovingly.'], ['Sí, es un ruido que da mucha paz.', 'Yes, it’s such a peaceful sound.']),
  ];

  // los temas de cada una en la playa (las respuestas son tuyas)
  for (const [id, l] of Object.entries({
    amelie: [
      tm('¡Encontré una conchita rosa con forma de corazón! 💗 Le puse nombre: Perlita.', 'I found a little pink shell shaped like a heart! 💗 I named her Pearly.',
        ['Perlita tiene suerte de que la encontraras tú.', 'Pearly is lucky you were the one who found her.'], ['Perlita ya se ve muy cómoda en tu mano.', 'Pearly already looks very comfy in your hand.'], ['Qué nombre tan bonito.', 'What a lovely name.']),
      tm('La sombrilla rosa de rayas parece un caramelo gigante. ¡Me quiero quedar debajo todo el día! 🍬', 'The striped pink umbrella looks like a giant candy. I want to stay under it all day! 🍬',
        ['Y yo me quedo contigo.', 'And I’ll stay with you.'], ['Con cuidado, no le vayas a dar una mordidita.', 'Careful, don’t go taking a little bite.'], ['Sí, se ve muy dulce.', 'Yes, it looks so sweet.']),
      tm('Las olitas me hacen cosquillas en los pies. ¡Se ríen conmigo! 🌊', 'The little waves tickle my feet. They’re laughing with me! 🌊',
        ['Y yo me río contigo también.', 'And I’m laughing with you too.'], ['Las olas te quieren mucho. Ya se nota.', 'The waves really love you. It shows.'], ['Qué sensación tan bonita.', 'Such a lovely feeling.']),
      tm('¡El cielo del atardecer está rosa y lila! Parece un helado de fresa derritiéndose. 🍓', 'The sunset sky is pink and lilac! It looks like strawberry ice cream melting. 🍓',
        ['Y tú eres lo más dulce de esta playa.', 'And you’re the sweetest thing on this beach.'], ['Ahora tengo antojo. Gracias.', 'Now I’m craving some. Thanks.'], ['Sí, son colores muy suavecitos.', 'Yes, they’re such soft colors.']),
    ],
    giulia: [
      tm('Chisme de playa: alguien dejó un castillo de arena con banderita y nadie sabe quién fue. Yo tengo mis sospechas. 🕵️', 'Beach gossip: someone left a sandcastle with a little flag and nobody knows who. I have my suspicions. 🕵️',
        ['Contigo hasta los misterios son tiernos.', 'With you, even mysteries are sweet.'], ['Tienes arena en las manos. Muy sospechoso.', 'You have sand on your hands. Very suspicious.'], ['Pues quien haya sido, quedó hermoso.', 'Well, whoever it was, it’s beautiful.']),
      tm('Mi horóscopo dice que hoy voy a encontrar una conchita única. ¡Las estrellas no mienten! 🔮', 'My horoscope says I’ll find a one-of-a-kind seashell today. The stars don’t lie! 🔮',
        ['Contigo, cualquier día trae sorpresas bonitas.', 'With you, every day brings lovely surprises.'], ['Seguro las estrellas ya hablaron con el mar.', 'I bet the stars already had a word with the sea.'], ['Pues vamos a buscarla con calma.', 'Then let’s look for it nice and slow.']),
      tm('Le quiero llevar a Doña Rosa una conchita para su maceta. Se va a sentir de vacaciones. 🌱', 'I want to bring Lady Rose a little shell for her pot. She’ll feel like she’s on vacation. 🌱',
        ['Doña Rosa sabe que es tu favorita.', 'Lady Rose knows she’s your favorite.'], ['Doña Rosa va a presumir con todas las plantas.', 'Lady Rose is going to show off to all the plants.'], ['Qué detalle tan bonito.', 'What a lovely gesture.']),
      tm('El momento más dramático: cuando una ola llega justo hasta el castillo de arena y… ¡se detiene! 🎭', 'The most dramatic moment: when a wave reaches right up to the sandcastle and… stops! 🎭',
        ['Me encanta verte tan emocionada.', 'I love seeing you so excited.'], ['Y tú siempre gritas antes de tiempo.', 'And you always gasp too early.'], ['Sí, es un momento muy emocionante.', 'Yes, it’s such an exciting moment.']),
    ],
    freja: [
      tm('Me gusta cómo brilla el mar con el sol. Parecen estrellitas bailando en el agua. ✏️', 'I like how the sea sparkles in the sun. It looks like little stars dancing on the water. ✏️',
        ['Me encanta cómo ves las cosas.', 'I love the way you see things.'], ['Las estrellitas te están invitando a bailar.', 'The little stars are inviting you to dance.'], ['Sí, es una luz muy bonita.', 'Yes, it’s such pretty light.']),
      tm('Bajo la sombrilla nadie me mira. Puedo dibujar tranquila, con el ruidito de las olas. 🤍', 'Under the umbrella nobody watches me. I can draw calmly, with the sound of the waves. 🤍',
        ['Conmigo tampoco tienes que tener pena. Me encanta verte dibujar.', 'You don’t have to feel shy with me either. I love watching you draw.'], ['Yo me quedo quietita para no espantar a tu inspiración.', 'I’ll stay very still so I don’t scare off your inspiration.'], ['Sí, es un rincón muy cómodo.', 'Yes, it’s such a comfy little corner.']),
      tm('Dibujé las conchitas en mi libreta. A una le puse carita dormida. ¿La quieres ver? ✨', 'I drew the seashells in my notebook. I gave one a sleepy face. Want to see? ✨',
        ['Sí, me encantaría. Seguro quedó linda.', 'Yes, I’d love to. I bet it’s lovely.'], ['Por fin alguien deja descansar a las conchitas.', 'Finally someone lets the shells get some rest.'], ['Claro, enséñamela con calma.', 'Of course, show me whenever you’re ready.']),
      tm('Los colores del atardecer se reflejan en la arena mojada: rosa, durazno, lila. Quiero pintarlos. 🎨', 'The sunset colors reflect on the wet sand: pink, peach, lilac. I want to paint them. 🎨',
        ['Y yo quiero verte pintarlos.', 'And I want to watch you paint them.'], ['Yo me paro en medio para salir en el cuadro.', 'I’ll stand in the middle so I’m in the painting.'], ['Sí, son colores muy suaves.', 'Yes, they’re such gentle colors.']),
    ],
    kasia: [
      tm('Sinceramente: la playa también es para combinar colores. Puse mi toalla a juego con la sombrilla de rayas. 🧐', 'Honestly: the beach is also a reason to coordinate. I matched my towel to the striped umbrella. 🧐',
        ['Tienes un ojo divino para los colores.', 'You have such a lovely eye for colors.'], ['La sombrilla debería darte las gracias.', 'The umbrella should thank you.'], ['Combinan muy bien, se ve muy lindo.', 'They go so well together, it looks so cute.']),
      tm('Sinceramente, tu kimono de waffle es la prenda más acogedora de toda la playa. Buena elección. 😌', 'Honestly, your waffle kimono is the coziest piece on the whole beach. Good choice. 😌',
        ['Viniendo de ti, eso me hace muy feliz.', 'Coming from you, that makes me so happy.'], ['Es como traer una toallita puesta. Muy práctico.', 'It’s like wearing a little towel. Very practical.'], ['Gracias. Es muy suavecito.', 'Thank you. It’s so soft.']),
      tm('Dime la verdad: ¿la conchita rosa o la de rayitas? Yo digo la rosa, obvio.', 'Tell me the truth: the pink shell or the striped one? I say the pink one, obviously.',
        ['La que tú escojas, porque tienes muy buen ojo.', 'Whichever you pick, you have such a good eye.'], ['Las dos. Soy diplomática.', 'Both. I’m a diplomat.'], ['La rosa, sí. Se ve muy delicada.', 'The pink one, yes. It looks so delicate.']),
      tm('Ordené mis conchitas por colores: de la más clarita a la más rosita. Es una paleta perfecta. ✨', 'I sorted my seashells by color: from the palest to the pinkest. It’s a perfect palette. ✨',
        ['Tienes mucho estilo hasta con las conchitas.', 'You have so much style, even with seashells.'], ['Yo las ordené por tamaño. También es un estilo.', 'I sorted mine by size. That’s a style too.'], ['Suena muy lindo. Los colores combinan.', 'Sounds lovely. The colors go well together.']),
    ],
    liesel: [
      tm('El atardecer tiene color de tulipán: rosa por arriba y naranja por abajo. 🌷', 'The sunset is tulip-colored: pink on top and orange below. 🌷',
        ['Me encanta que veas flores en todos lados.', 'I love that you see flowers everywhere.'], ['El cielo te copió la idea.', 'The sky copied your idea.'], ['Sí, se ve muy bonito.', 'Yes, it looks so pretty.']),
      tm('Mi abuela y yo juntábamos conchitas en una playa así. Ella guardaba las más chuecas porque decía que nadie más las quería. 💜', 'My grandma and I used to collect seashells on a beach like this. She kept the most crooked ones because she said nobody else wanted them. 💜',
        ['Qué bonito que hoy lo vivas conmigo.', 'How lovely that today you’re sharing it with me.'], ['Entonces voy a buscarte las más chuecas.', 'Then I’ll find you the most crooked ones.'], ['Es un recuerdo muy tierno.', 'That’s such a sweet memory.']),
      tm('Una conchita tiene forma de pétalo. Si junto cinco, hago una flor en la arena. 🌼', 'One little shell is shaped like a petal. If I gather five, I can make a flower in the sand. 🌼',
        ['Nadie las ve como tú.', 'Nobody sees them the way you do.'], ['Eres la florista oficial de la playa.', 'You’re the beach’s official florist.'], ['Qué idea tan bonita.', 'What a lovely idea.']),
      tm('La palmera se ve muy contenta aquí. Tiene sol, brisa y nadie se olvida de regarla. 🌱', 'The palm tree looks so happy here. It has sun, a breeze and nobody forgets to water it. 🌱',
        ['Claro, tú cuidarías así a cualquier plantita.', 'Of course, you’d look after any little plant like that.'], ['La riega el mar. Es muy atento.', 'The sea waters it. It’s very thoughtful.'], ['Sí, se ve muy feliz.', 'Yes, it looks so happy.']),
    ],
    saskia: [
      tm('Foto rápida: tú frente al mar con la sombrilla rosa atrás. ¡Sonríe! 📸', 'Quick photo: you in front of the sea with the pink umbrella behind you. Smile! 📸',
        ['Solo si sales conmigo en la foto.', 'Only if you’re in the photo with me.'], ['Pongo cara de olita. ¿Así?', 'I’m doing my little-wave face. Like this?'], ['Listo. Aquí la luz está muy bonita.', 'Ready. The light is so pretty here.']),
      tm('Llegué temprano para ver la playa vacía, con la arena lisita y sin huellas. ¡Lo logré! 🌅', 'I came early to see the beach empty, with smooth sand and no footprints. I did it! 🌅',
        ['¿Y me guardaste una foto de eso?', 'And did you save me a photo of it?'], ['Y luego llegué yo y la llené de huellitas.', 'And then I showed up and covered it in footprints.'], ['Debió verse muy bonito.', 'It must have looked so lovely.']),
      tm('Aposté conmigo misma a recoger solo tres conchitas. Ya llevo como veinte. 🤭', 'I bet myself I’d pick up just three shells. I’m already at about twenty. 🤭',
        ['Te ayudo a cargarlas, no te preocupes.', 'I’ll help you carry them, don’t worry.'], ['Nadie gana esa apuesta. Nadie en la historia.', 'Nobody wins that bet. Nobody in history.'], ['Pasa siempre. Son muy bonitas.', 'It always happens. They’re too pretty.']),
      tm('Quiero una foto de la palmera a contraluz con el atardecer. Va a quedar de película. 🎞️', 'I want a photo of the palm tree backlit by the sunset. It’ll look like a movie. 🎞️',
        ['Y yo quiero estar ahí contigo.', 'And I want to be there with you.'], ['Yo te detengo la toalla. Tú tomas las fotos.', 'I’ll hold the towel. You take the photos.'], ['Sí, esa luz se ve muy bonita.', 'Yes, that light looks so pretty.']),
    ],
    alina: [
      tm('Las olas tienen ritmo: suben, bajan, suben. Ya les inventé una melodía. 🎹', 'The waves have a rhythm: up, down, up. I already made up a melody for them. 🎹',
        ['Contigo hasta el mar suena a música.', 'With you, even the sea sounds like music.'], ['Si la tocas en el piano, el mar se va a poner celoso.', 'If you play it on the piano, the sea will get jealous.'], ['Qué bonito oído tienes.', 'What a lovely ear you have.']),
      tm('El viento entre las hojas de la palmera suena como un arpa chiquita. ¿Lo oyes? 🎼', 'The wind in the palm leaves sounds like a tiny harp. Can you hear it? 🎼',
        ['Sí, y escucharlo contigo es más bonito.', 'Yes, and hearing it with you is even lovelier.'], ['Yo solo oigo a la palmera pidiendo aplausos.', 'I only hear the palm tree asking for applause.'], ['Sí, es un sonido muy suave.', 'Yes, it’s such a soft sound.']),
      tm('Si te pones una conchita en el oído, se escucha el mar. Ya le inventé una letra. ¿Te la tarareo? 🎵', 'If you hold a shell to your ear, you can hear the sea. I already wrote words for it. Want me to hum it? 🎵',
        ['Sí, me encanta escucharte tararear.', 'Yes, I love hearing you hum.'], ['Solo si yo hago el ruidito de las olas.', 'Only if I get to make the wave sounds.'], ['Claro, tararéala despacito.', 'Of course, hum it softly.']),
      tm('Mientras se metía el sol, toqué en mi cabeza una pieza lenta de piano. Le quedaba perfecta. 🌸', 'While the sun went down, I played a slow piano piece in my head. It fit perfectly. 🌸',
        ['Claro, tienes alma de pianista.', 'Of course, you have a pianist’s soul.'], ['El sol se fue despacito para escucharla completa.', 'The sun went down slowly so it could hear the whole thing.'], ['Qué bonito. Me imagino cómo sonaba.', 'How lovely. I can imagine how it sounded.']),
    ],
    mama: [
      tm('Hija, ¿te acuerdas que de chiquita hacías castillos de arena con tu cubetita roja?', 'Sweetheart, do you remember making sandcastles with your little red bucket when you were small?',
        ['Y tú me ayudabas con las torres, mamá. 🤍', 'And you helped me with the towers, Mom. 🤍'], ['Y luego me sentaba encima. Muy arquitecta. 😂', 'And then I sat on top of them. A true architect. 😂'], ['Claro que me acuerdo, mamá.', 'Of course I remember, Mom.']),
      tm('Hija, quédate un ratito a la sombrita de la sombrilla y toma agua, ¿sí?', 'Sweetheart, stay in the umbrella’s shade for a little while and drink some water, okay?',
        ['Siempre cuidándome, mamá. 🤍', 'Always looking after me, Mom. 🤍'], ['Ya estoy aquí. La sombrilla y yo somos inseparables. 😂', 'I’m already here. The umbrella and I are inseparable. 😂'], ['Sí, mamá. Ya me voy a la sombrita.', 'Yes, Mom. Heading to the shade now.']),
      tm('Todavía guardo el frasquito de conchitas que juntamos cuando eras chiquita, hija.', 'I still keep the little jar of seashells we collected when you were small, sweetheart.',
        ['Qué bonito que lo guardes, mamá. 🤍', 'It means so much that you kept it, Mom. 🤍'], ['La mitad eran piedritas, ¿verdad? 😂', 'Half of them were pebbles, right? 😂'], ['Me encantaría volver a verlo, mamá.', 'I’d love to see it again, Mom.']),
      tm('Hija, ¿vamos juntas a la orilla a ver el atardecer, como cuando eras chiquita?', 'Sweetheart, shall we go to the shore together to watch the sunset, like when you were little?',
        ['Me encantaría, mamá. Eso me llena el corazón. 🤍', 'I’d love that, Mom. That fills my heart. 🤍'], ['Solo si me cargas de caballito. 😂', 'Only if you give me a piggyback ride. 😂'], ['Sí, mamá. Vamos juntas.', 'Yes, Mom. Let’s go together.']),
    ],
    mentora: [
      tm('Descansar también es parte del trabajo, querida. El mar nunca tiene prisa.', 'Resting is part of the work too, dear. The sea is never in a hurry.',
        ['Contigo aprendo a disfrutar sin prisa. 🤍', 'With you I’m learning to enjoy things without hurry. 🤍'], ['Entonces hoy trabajé muchísimo.', 'Then I worked a whole lot today.'], ['Lo voy a recordar mientras miro las olas.', 'I’ll remember that while I watch the waves.']),
      tm('Un castillo de arena enseña algo bonito, querida: se disfruta mientras dura.', 'A sandcastle teaches something lovely, dear: you enjoy it while it lasts.',
        ['Gracias por enseñarme a verlo así. 🤍', 'Thank you for teaching me to see it that way. 🤍'], ['Entonces el mío me enseñó mucho. Duró poquito.', 'Then mine taught me a lot. It didn’t last long.'], ['Tiene mucho sentido.', 'That makes a lot of sense.']),
      tm('Las conchitas más bonitas no siempre son las perfectas, querida. A veces son las que tienen historia.', 'The loveliest shells aren’t always the perfect ones, dear. Sometimes they’re the ones with a story.',
        ['Me ayudas a ver lo bonito de lo sencillo. 🤍', 'You help me see the beauty in simple things. 🤍'], ['Entonces las mías tienen muchísima historia.', 'Then mine have loads of history.'], ['Sí, eso es muy cierto.', 'Yes, that’s so true.']),
      tm('Las olas siempre regresan, querida. Igual que las buenas ideas: no hay que perseguirlas.', 'The waves always come back, dear. Just like good ideas: there’s no need to chase them.',
        ['Y tenerte cerca me da mucha calma. 🤍', 'And having you near gives me so much calm. 🤍'], ['Yo sí corrí detrás de una ola. No la alcancé.', 'I did chase a wave. I didn’t catch it.'], ['Sí, así se disfruta más.', 'Yes, that way it’s even nicer.']),
    ],
  })) (pz.temaDe[id] = pz.temaDe[id] || {}).playa = l;

  // chat de grupo: invitación a la playa (vive en PL.piezas.grupo.plan)
  if (pz.grupo && pz.grupo.plan) {
    pz.grupo.plan.playa = [
      t('¿Playa hoy? Dicen que el mar está tranquilito y la orilla está llena de conchitas. 🌊', 'Beach today? They say the sea is calm and the shore is full of little shells. 🌊'),
      t('¡Plan! Tarde de playa: castillo de arena, olitas y ver el atardecer juntas. ¿Quién viene? 🌅', 'Plan! Beach afternoon: a sandcastle, little waves and watching the sunset together. Who’s in? 🌅'),
    ];
  }

  // pláticas sobre lo que acaban de hacer en la playa (se suman a las que ya hay)
  pz.temaAct = pz.temaAct || {};
  Object.assign(pz.temaAct, {
    nadar: [
      tm('¿Qué tal el mar? Se te nota la carita de sirena feliz. 🌊', 'How was the sea? I can see that happy mermaid face of yours. 🌊',
        ['Me encantó, y ahora me gusta más contártelo.', 'I loved it, and now I love telling you about it even more.'], ['Las olitas y yo somos un gran equipo.', 'The little waves and I make a great team.'], ['Muy rico. El agua estaba fresquita.', 'So nice. The water was so refreshing.']),
      tm('¡Te vi flotar como estrellita de mar! Te veías tan tranquila. ⭐', 'I saw you floating like a little starfish! You seemed so calm. ⭐',
        ['Y lo primero que quise fue contártelo a ti.', 'And the first thing I wanted was to tell you.'], ['Era mi pose oficial de estrellita.', 'That was my official starfish pose.'], ['Sí, el mar me arrullaba despacito.', 'Yes, the sea was gently rocking me.']),
      tm('Nadar un ratito en el mar es de los planes más bonitos. ✨', 'Swimming in the sea for a little while is one of the loveliest plans. ✨',
        ['Y más si después te lo platico a ti.', 'Even better when I tell you all about it after.'], ['Yo ya me sé el ritmo de cada olita.', 'I know every little wave’s rhythm by now.'], ['Sí, deja el corazón muy en calma.', 'Yes, it leaves your heart so calm.']),
    ],
    castilloArena: [
      tm('¡Hiciste un castillo de arena con cuatro torrecitas! 🏰 ¿Cómo se llama?', 'You built a sandcastle with four little towers! 🏰 What’s it called?',
        ['Le voy a poner un nombre tan bonito como tú.', 'I’ll give it a name as lovely as you.'], ['Castillo Arenita. Muy elegante.', 'Castle Sandy. Very elegant.'], ['Algo sencillito. Ya lo pensaré con calma.', 'Something simple. I’ll think about it slowly.']),
      tm('Le pusiste conchitas de ventanas y un caminito de piedritas. ¡Qué detalle! 🐚', 'You gave it seashell windows and a little pebble path. What a lovely touch! 🐚',
        ['Y lo mejor fue que me estabas viendo.', 'And the best part was that you were watching.'], ['Las conchitas ya pidieron vista al mar.', 'The shells already asked for a sea view.'], ['Sí, me quedó muy bonito.', 'Yes, it turned out so lovely.']),
      tm('Tu castillo quedó tan bonito que hasta las olitas se detuvieron a verlo. 💗', 'Your castle came out so lovely that even the little waves stopped to look. 💗',
        ['Te lo dedico a ti.', 'I dedicate it to you.'], ['Ya tiene fans. Muy famosas, muy mojadas.', 'It already has fans. Very famous, very wet.'], ['Sí, me dejó muy contenta.', 'Yes, it left me so happy.']),
    ],
    conchitas: [
      tm('¡Encontraste un montón de conchitas en la orilla! ¿Cuál es tu favorita? 🐚', 'You found a bunch of little shells on the shore! Which one’s your favorite? 🐚',
        ['La rosita. Me recordó a ti.', 'The pink one. It reminded me of you.'], ['Todas. No me pidas escoger.', 'All of them. Don’t make me choose.'], ['Una blanquita con rayitas.', 'A little white one with stripes.']),
      tm('Caminaste despacito por la orilla buscando conchitas mientras las olitas te mojaban los pies. 🌊', 'You walked slowly along the shore looking for shells while the little waves splashed your feet. 🌊',
        ['Y pensé en ti con cada conchita.', 'And I thought of you with every shell.'], ['Las olitas me querían ayudar a buscar.', 'The little waves wanted to help me look.'], ['Sí, fue un rato muy tranquilo.', 'Yes, it was such a calm little while.']),
      tm('Una conchita guarda el ruidito del mar para cuando ya estés en casa. ✨', 'A little shell keeps the sound of the sea for when you’re back home. ✨',
        ['Entonces te guardo una a ti.', 'Then I’ll save one for you.'], ['La mía ya me contó tres chismes del mar.', 'Mine already told me three bits of sea gossip.'], ['Qué bonito pensarlo así.', 'What a lovely way to think of it.']),
    ],
    voleibolJuntas: [
      tm('¡Jugamos voleibol sin contar puntos! Así es más divertido. 🏐', 'We played volleyball without keeping score! It’s more fun that way. 🏐',
        ['Contigo siempre siento que gano.', 'With you I always feel like I win.'], ['Igual yo iba ganando. Creo.', 'I was still winning, though. I think.'], ['Sí, así se disfruta más.', 'Yes, it’s even nicer that way.']),
      tm('La pelota se fue a la orilla y corrimos las dos riéndonos a buscarla. 😄', 'The ball rolled to the shore and we both ran after it laughing. 😄',
        ['Así me gusta: llegar juntas.', 'That’s how I like it: getting there together.'], ['La pelota quería nadar un ratito.', 'The ball wanted a little swim.'], ['Sí, me dio mucha risa.', 'Yes, it made me laugh so much.']),
      tm('Nos pasamos la pelota como diez veces sin que cayera. ⭐', 'We passed the ball back and forth about ten times without dropping it. ⭐',
        ['Es que nos entendemos sin hablar.', 'Because we understand each other without words.'], ['Récord oficial de la playa. Lo escribo en la arena.', 'Official beach record. I’m writing it in the sand.'], ['Sí, nos salió muy bonito.', 'Yes, we did so well together.']),
    ],
    olasJuntas: [
      tm('¡Brincamos las olas tomadas de la mano! Cada vez que llegaba una, gritábamos «¡ahora!». 🌊', 'We jumped the waves holding hands! Every time one came, we shouted “now!” 🌊',
        ['Contigo de la mano me siento muy contenta.', 'With your hand in mine I feel so happy.'], ['Yo siempre grité «¡ahora!» una ola tarde.', 'I always shouted “now!” one wave too late.'], ['Fue muy divertido.', 'It was so much fun.']),
      tm('Una olita nos salpicó a las dos al mismo tiempo. ¡Quedamos igualitas! 😄', 'A little wave splashed us both at the same time. We ended up matching! 😄',
        ['Me encanta reírme así contigo.', 'I love laughing like that with you.'], ['Somos gemelas de agua salada.', 'We’re saltwater twins.'], ['Sí, me dio mucha risa.', 'Yes, it made me laugh so much.']),
      tm('Contamos las olas que brincamos: ¡dieciocho! O eso creemos. 🤍', 'We counted the waves we jumped: eighteen! Or so we think. 🤍',
        ['Con cada una me reí más contigo.', 'With each one I laughed more with you.'], ['Yo conté dos veces la misma. Era muy bonita.', 'I counted the same one twice. It was very pretty.'], ['Qué bonito recuerdo de hoy.', 'What a lovely memory of today.']),
    ],

    // ── playa, citas con tu novia ──
    orillaDos: [
      tm('Amor, caminamos por la orilla tomadas de la mano mientras se metía el sol. 💗', 'Love, we walked along the shore holding hands while the sun went down. 💗',
        ['No quería que el camino se acabara nunca.', 'I never wanted that walk to end.'], ['Ni las olitas nos pudieron soltar las manos.', 'Not even the little waves could part our hands.'], ['Me sentía muy tranquila así, amor.', 'I felt so peaceful like that, love.']),
      tm('Nuestras huellitas quedaron juntas en la arena mojada, amor. 🥰', 'Our little footprints stayed side by side in the wet sand, love. 🥰',
        ['Así quiero caminar siempre: a tu lado.', 'That’s how I always want to walk: by your side.'], ['Las tuyas iban dando saltitos. Yo vi.', 'Yours were doing little hops. I saw.'], ['Me encantó verlas, amor.', 'I loved seeing them, love.']),
      tm('El cielo se puso rosa y tú me apretaste la mano, amor. Fue perfecto. 💕', 'The sky turned pink and you squeezed my hand, love. It was perfect. 💕',
        ['Porque ese atardecer era para nosotras.', 'Because that sunset was just for us.'], ['El sol se puso rojo de ternura.', 'The sun turned red from all the sweetness.'], ['Me encantó, amor. Ven, recárgate en mi hombro.', 'I loved it, love. Come, rest your head on my shoulder.']),
    ],
    castilloDos: [
      tm('Amor, nuestro castillo de arena tiene un corazón en la puerta. 💗', 'Love, our sandcastle has a heart on the door. 💗',
        ['Porque ahí adentro vivimos tú y yo.', 'Because that’s where you and I live.'], ['Y una torre para cada una. Sin pelear.', 'And a tower for each of us. No arguing.'], ['Quedó muy tierno, amor.', 'It came out so sweet, love.']),
      tm('Pusimos conchitas alrededor del corazón, una tuya y una mía, amor. 🥰', 'We put little shells around the heart, one from you and one from me, love. 🥰',
        ['Y cada conchita era para ti, amor.', 'And every little shell was for you, love.'], ['Tú pusiste diez. Yo conté.', 'You put ten. I counted.'], ['Me encantó hacerlo contigo, amor.', 'I loved doing it with you, love.']),
      tm('Le tomé una foto a nuestro castillo, amor, para tenerlo siempre aunque el mar se lo lleve. 💕', 'I took a photo of our castle, love, so we’ll always have it even if the sea carries it away. 💕',
        ['Y yo voy a verla cada vez que te extrañe.', 'And I’ll look at it every time I miss you.'], ['El mar se lo lleva para presumirlo.', 'The sea just wants to show it off.'], ['Me encanta, amor. Ven, siéntate conmigo en la toalla.', 'I love it, love. Come, sit with me on the towel.']),
    ],
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
