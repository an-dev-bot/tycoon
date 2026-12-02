/* Pláticas del arcade: temas de siempre, los de cada una, el plan del grupo y lo que acaban de hacer ahí. */
(function (root) {
  'use strict';
  const BB = root.BB, PL = BB.PLATICAS, pz = PL.piezas;
  const t = (es, en) => ({ es, en });
  const tm = (es, en, d, c, q) => ({ dice: t(es, en), op: { dulce: t(d[0], d[1]), chistosa: t(c[0], c[1]), tranquila: t(q[0], q[1]) } });
  pz.tema = pz.tema || {};
  pz.temaDe = pz.temaDe || {};

  // temas de siempre en el arcade: lo que dice ella y una respuesta de cada tono
  pz.tema.arcade = [
    tm('Las lucecitas de colores del arcade parecen un arcoíris de neón suavecito. 🌈', 'The arcade’s colorful little lights look like a soft neon rainbow. 🌈',
      ['Y tú le das más color que todas.', 'And you bring more color than all of them.'], ['Yo ya escogí mi color favorito: todos.', 'I already picked my favorite color: all of them.'], ['Sí, se siente muy alegre aquí.', 'Yes, it feels so cheerful in here.']),
    tm('La máquina de la garra está llena de peluchitos. Todos me miran con carita de «escógeme». 🧸', 'The claw machine is full of little plushies. They all look at me like “pick me.” 🧸',
      ['Seguro alguno se va a ir a casa contigo.', 'I bet one of them is going home with you.'], ['El osito de la esquina me guiñó el ojo. Lo vi.', 'The teddy in the corner winked at me. I saw it.'], ['Sí, se ven muy suavecitos.', 'Yes, they look so soft.']),
    tm('La cabina de fotos tiene una cortina rosa y tiras de ejemplo con caritas chistosas. 📸', 'The photo booth has a pink curtain and sample strips with silly faces. 📸',
      ['Quiero una tira contigo para guardarla siempre.', 'I want a strip with you to keep forever.'], ['Ya estoy ensayando mi cara de pez.', 'I’m already practicing my fish face.'], ['Sí, se ve muy acogedora.', 'Yes, it looks so cozy.']),
    tm('En la pantalla de récords hay nombres con corazoncitos y estrellitas. ⭐', 'The high-score screen has names with little hearts and stars. ⭐',
      ['Algún día pongo el tuyo con el corazón más grande.', 'Someday I’ll put yours there with the biggest heart.'], ['Yo pondría mi nombre con tres estrellas. Por si acaso.', 'I’d put my name with three stars. Just in case.'], ['Qué bonito que todas dejen su huellita ahí.', 'How sweet that everyone leaves their little mark there.']),
    tm('Aquí nada más aprietas el botón y la maquinita empieza a cantar. 🎮', 'Here you just press the button and the little machine starts singing. 🎮',
      ['Y jugar contigo la hace todavía más alegre.', 'And playing with you makes it even more cheerful.'], ['Yo le aprieto con mucho cariño, para que me deje ganar.', 'I press it very lovingly, so it lets me win.'], ['Sí, es muy sencillo y muy divertido.', 'Yes, it’s so simple and so much fun.']),
    tm('La máquina de baile tiene flechitas que brillan cuando las pisas. 💃', 'The dance machine has little arrows that light up when you step on them. 💃',
      ['Bailemos juntas, aunque nos equivoquemos.', 'Let’s dance together, even if we mix up the steps.'], ['Mis pies tienen su propio ritmo. Uno muy creativo.', 'My feet have their own rhythm. A very creative one.'], ['Sí, se ve muy divertida.', 'Yes, it looks like so much fun.']),
    tm('Me encantan los ruiditos del arcade: tilín, tilín, pío, pío. 🎶', 'I love the little arcade sounds: ding, ding, beep, beep. 🎶',
      ['Y tu risa es el ruidito que más me gusta.', 'And your laugh is my favorite sound of all.'], ['Yo ya me sé la canción de cada maquinita.', 'I know every little machine’s song by heart now.'], ['Sí, es un ruido muy alegre.', 'Yes, it’s such a happy sound.']),
    tm('Las dos maquinitas de la esquina tienen pantallas que brillan como lámparas. Da gusto sentarse ahí. ✨', 'The two cabinets in the corner have screens that glow like lamps. It’s so nice to sit there. ✨',
      ['Sobre todo si me siento a tu lado.', 'Especially if I sit next to you.'], ['Una es mía y la otra también. Tú escoge.', 'One is mine and the other one too. You pick.'], ['Sí, es una luz muy calientita.', 'Yes, it’s such a warm light.']),
  ];

  // los temas de cada una en el arcade (las respuestas son tuyas)
  for (const [id, l] of Object.entries({
    amelie: [
      tm('¡En la máquina de la garra hay un conejito rosa con moñito! 🎀 Me está esperando a mí.', 'There’s a pink bunny with a little bow in the claw machine! 🎀 It’s waiting for me.',
        ['Seguro se va a ir contigo, se nota que te quiere.', 'I’m sure it’ll go home with you, it clearly loves you.'], ['Ya se apartó un lugar en tu repisa.', 'It already saved itself a spot on your shelf.'], ['Qué tierno. Vamos a intentarlo con calma.', 'How sweet. Let’s give it a try nice and slow.']),
      tm('La cabina de fotos pone marquitos de corazones y estrellitas. ¡Quiero todas las tiras del mundo! 💖', 'The photo booth adds little frames with hearts and stars. I want every strip in the world! 💖',
        ['Y yo quiero salir contigo en todas.', 'And I want to be in every single one with you.'], ['Llenamos tu cuarto de tiras. Pared por pared.', 'We’ll cover your room in strips. Wall by wall.'], ['Se ven muy lindas. Hagamos una.', 'They look so cute. Let’s make one.']),
      tm('En una maquinita hay una ovejita que salta nubes. 🐑 ¡Le puse nombre: Algodón!', 'One of the games has a little sheep that jumps over clouds. 🐑 I named her Cotton!',
        ['Me encanta que le pongas nombre a todo lo tierno.', 'I love that you name everything sweet.'], ['Algodón salta mejor que yo. Por mucho.', 'Cotton jumps better than me. By a lot.'], ['Qué nombre tan bonito.', 'What a lovely name.']),
      tm('Las luces del arcade son rosas y lilas. ¡Es como estar dentro de un algodón de azúcar! 🍬', 'The arcade lights are pink and lilac. It’s like being inside cotton candy! 🍬',
        ['Y tú eres lo más dulce de aquí adentro.', 'And you’re the sweetest thing in here.'], ['Con cuidado, no te vayas a comer la pared.', 'Careful, don’t go nibbling the walls.'], ['Sí, son colores muy suavecitos.', 'Yes, they’re such soft colors.']),
    ],
    giulia: [
      tm('Chisme del arcade: alguien escribió «GIU» en la pantalla de récords y no fui yo. ¿O sí? 🕵️', 'Arcade gossip: someone wrote “GIU” on the high-score screen and it wasn’t me. Or was it? 🕵️',
        ['Contigo hasta los misterios son tiernos.', 'With you, even mysteries are sweet.'], ['Tienes cara de culpable. Muy bonita, pero culpable.', 'You have a guilty face. A very pretty one, but guilty.'], ['Pues quedó muy bonito ahí.', 'Well, it looks lovely up there.']),
      tm('Mi horóscopo dice que hoy la garra me va a regalar un peluche. ¡Las estrellas no mienten! 🔮', 'My horoscope says the claw will give me a plushie today. The stars don’t lie! 🔮',
        ['Contigo, cualquier día trae sorpresas bonitas.', 'With you, every day brings lovely surprises.'], ['Seguro las estrellas ya hablaron con la garra.', 'I bet the stars already had a word with the claw.'], ['Pues vamos a intentarlo con calma.', 'Then let’s give it a try nice and slow.']),
      tm('Vi un peluche de macetita en la garra. Doña Rosa se pondría celosa… o feliz. 🌱', 'I saw a little flowerpot plushie in the claw machine. Lady Rose would be jealous… or happy. 🌱',
        ['Doña Rosa sabe que es tu favorita.', 'Lady Rose knows she’s your favorite.'], ['Le presentamos a su gemela de peluche.', 'We’ll introduce her to her plush twin.'], ['Feliz, seguro. Se verían bonitas juntas.', 'Happy, for sure. They’d look lovely together.']),
      tm('El momento más dramático: cuando la garra sube despacito con un peluche y todo el arcade aguanta la respiración. 🎭', 'The most dramatic moment: when the claw rises slowly with a plushie and the whole arcade holds its breath. 🎭',
        ['Me encanta verte tan emocionada.', 'I love seeing you so excited.'], ['Y tú siempre aplaudes antes de tiempo.', 'And you always clap too early.'], ['Sí, es un momento muy emocionante.', 'Yes, it’s such an exciting moment.']),
    ],
    freja: [
      tm('Me gusta cómo brillan las pantallas en lo oscurito. Parecen ventanitas a otro mundo. ✏️', 'I like how the screens glow in the dim light. They look like little windows to another world. ✏️',
        ['Me encanta cómo ves las cosas.', 'I love the way you see things.'], ['En ese otro mundo hay una ovejita que salta nubes.', 'In that other world there’s a little sheep jumping clouds.'], ['Sí, es una luz muy bonita.', 'Yes, it’s such pretty light.']),
      tm('En la cabina de fotos nadie te mira. Puedo sonreír tranquila, sin pena. 🤍', 'In the photo booth nobody watches you. I can smile calmly, without feeling shy. 🤍',
        ['Conmigo tampoco tienes que tener pena. Me encanta tu sonrisa.', 'You don’t have to feel shy with me either. I love your smile.'], ['Yo ahí adentro hago caras que nadie debe ver.', 'In there I make faces nobody should ever see.'], ['Sí, es un rincón muy cómodo.', 'Yes, it’s such a comfy little corner.']),
      tm('Dibujé a los peluchitos de la garra en mi libreta. Les puse caritas dormidas. ¿Los quieres ver? ✨', 'I drew the claw machine plushies in my notebook. I gave them sleepy faces. Want to see? ✨',
        ['Sí, me encantaría. Seguro quedaron lindos.', 'Yes, I’d love to. I bet they’re lovely.'], ['Por fin alguien los deja descansar.', 'Finally someone lets them rest.'], ['Claro, enséñamelos con calma.', 'Of course, show me whenever you’re ready.']),
      tm('Los colores de las luces se mezclan en el piso: rosa, menta, lila. Quiero pintarlos. 🎨', 'The light colors blend on the floor: pink, mint, lilac. I want to paint them. 🎨',
        ['Y yo quiero verte pintarlos.', 'And I want to watch you paint them.'], ['Yo me paro en medio para salir en el cuadro.', 'I’ll stand in the middle so I’m in the painting.'], ['Sí, son colores muy suaves.', 'Yes, they’re such gentle colors.']),
    ],
    kasia: [
      tm('Sinceramente: venir al arcade también es para arreglarse. Me puse mi chaleco de rombos. 🧐', 'Honestly: coming to the arcade is also a reason to dress up. I wore my argyle vest. 🧐',
        ['Y te ves hermosa, como siempre.', 'And you look beautiful, as always.'], ['La pantalla de récords debería tener una sección de estilo.', 'The high-score screen should have a style section.'], ['Te queda muy bien, se ve muy lindo.', 'It looks great on you, so cute.']),
      tm('En la cabina de fotos hay que pensar el look: yo voy con lentes de corazón y pose de revista. 📸', 'In the photo booth you have to plan your look: I’m going with heart sunglasses and a magazine pose. 📸',
        ['Vas a salir divina, como siempre.', 'You’ll look divine, as always.'], ['Yo voy con pose de papa. Es un estilo.', 'I’m going with a potato pose. It’s a style.'], ['Suena muy lindo. Van a quedar bonitas.', 'Sounds lovely. They’ll come out so pretty.']),
      tm('Dime la verdad: ¿el conejito blanco o el osito café de la garra? Yo digo el conejito, obvio.', 'Tell me the truth: the white bunny or the brown teddy in the claw machine? I say the bunny, obviously.',
        ['El que tú escojas, porque tienes muy buen ojo.', 'Whichever you pick, you have such a good eye.'], ['El de en medio. Soy diplomática.', 'The one in the middle. I’m a diplomat.'], ['El conejito, sí. Se ve muy suavecito.', 'The bunny, yes. It looks so soft.']),
      tm('Para la máquina de baile hay que usar tenis cómodos. Ya combiné los míos con mis calcetas de rayas. 😌', 'For the dance machine you need comfy sneakers. I already matched mine with my striped socks. 😌',
        ['Seguro se te ven divinos. Tienes mucho estilo.', 'I bet they look divine on you. You have so much style.'], ['Tus calcetas bailan mejor que yo.', 'Your socks dance better than me.'], ['Suena muy lindo. Los colores combinan.', 'Sounds lovely. The colors go well together.']),
    ],
    liesel: [
      tm('Hay un peluche de girasol en la garra. Ya revisé: ninguno es tulipán. 🌷', 'There’s a sunflower plushie in the claw machine. I already checked: none of them are tulips. 🌷',
        ['Me encanta que veas flores en todos lados.', 'I love that you see flowers everywhere.'], ['Les falta una florista como tú.', 'They need a florist like you.'], ['Igual se ve muy bonito.', 'It still looks so pretty.']),
      tm('Mi abuela y yo nos tomábamos fotos en una cabina así. Ella siempre salía con los ojos cerrados. 💜', 'My grandma and I used to take pictures in a booth like this. She always came out with her eyes closed. 💜',
        ['Qué bonito que hoy lo vivas conmigo.', 'How lovely that today you’re sharing it with me.'], ['Seguro lo hacía a propósito para hacerte reír.', 'I bet she did it on purpose to make you laugh.'], ['Es un recuerdo muy tierno.', 'That’s such a sweet memory.']),
      tm('La cabina tiene un marquito de flores. Reconocí margaritas, lavanda y una rosita. 🌼', 'The booth has a little flower frame. I spotted daisies, lavender and a little rose. 🌼',
        ['Nadie las reconoce como tú.', 'Nobody spots them like you do.'], ['Eres la detective oficial de flores dibujadas.', 'You’re the official drawn-flower detective.'], ['Qué bonitos detalles.', 'Such lovely details.']),
      tm('En una maquinita hay un jardín donde riegas florecitas y crecen. ¡Ya llené toda la pantalla! 🌱', 'One of the games has a garden where you water little flowers and they grow. I already filled the whole screen! 🌱',
        ['Claro, si tienes mano de florista.', 'Of course, you have a florist’s touch.'], ['La maquinita ya te pidió consejos.', 'The machine already asked you for advice.'], ['Qué juego tan tranquilo y bonito.', 'What a calm, lovely game.']),
    ],
    saskia: [
      tm('Foto rápida: tú frente a las lucecitas de colores del arcade. ¡Sonríe! 📸', 'Quick photo: you in front of the arcade’s colorful lights. Smile! 📸',
        ['Solo si sales conmigo en la foto.', 'Only if you’re in the photo with me.'], ['Pongo cara de récord. ¿Así?', 'I’m doing my high-score face. Like this?'], ['Listo. Aquí la luz está muy bonita.', 'Ready. The light is so pretty here.']),
      tm('Llegué temprano para ver el arcade recién abierto, con todas las pantallas prendiéndose. ¡Lo logré! 🌅', 'I came early to see the arcade just opening, with all the screens lighting up. I did it! 🌅',
        ['¿Y me guardaste una foto de eso?', 'And did you save me a photo of it?'], ['Eres la campeona oficial de llegar temprano.', 'You’re the official champion of showing up early.'], ['Debió verse muy bonito.', 'It must have looked so lovely.']),
      tm('Aposté conmigo misma a jugar solo una vez en la garra. Ya voy en la quinta. 🤭', 'I bet myself I’d play the claw just once. I’m already on my fifth try. 🤭',
        ['Te acompaño en la sexta, no te preocupes.', 'I’ll join you for the sixth, don’t worry.'], ['Nadie gana esa apuesta. Nadie en la historia.', 'Nobody wins that bet. Nobody in history.'], ['Pasa siempre. Es muy divertida.', 'It always happens. It’s too much fun.']),
      tm('Quiero una foto de la cabina con la cortina rosa a contraluz. Va a quedar de película. 🎞️', 'I want a photo of the booth with the pink curtain backlit. It’ll look like a movie. 🎞️',
        ['Y yo quiero estar ahí contigo.', 'And I want to be there with you.'], ['Yo te detengo la mochila. Tú tomas las fotos.', 'I’ll hold the backpack. You take the photos.'], ['Sí, esa luz se ve muy bonita.', 'Yes, that light looks so pretty.']),
    ],
    alina: [
      tm('Cada maquinita tiene su cancioncita. Ya me aprendí tres de oído. 🎹', 'Every little machine has its own little tune. I’ve already learned three by ear. 🎹',
        ['Contigo hasta los ruiditos suenan a música.', 'With you, even little beeps sound like music.'], ['Si las tocas en el piano, las maquinitas se van a poner celosas.', 'If you play them on the piano, the machines will get jealous.'], ['Qué bonito oído tienes.', 'What a lovely ear you have.']),
      tm('La máquina de baile tiene una canción con violines. ¿Me acompañas mientras la bailo despacito? 🎼', 'The dance machine has a song with violins. Will you stay with me while I dance to it slowly? 🎼',
        ['Sí, me encanta verte bailar.', 'Yes, I love watching you dance.'], ['Yo hago los violines con la boca.', 'I’ll do the violins with my mouth.'], ['Claro, aquí me quedo a verte.', 'Of course, I’ll stay right here and watch.']),
      tm('Los tilines de la garra llevan un ritmito. Ya le inventé una melodía. ¿Te la tarareo? 🎵', 'The claw machine’s little dings have a rhythm. I already made up a melody for it. Want me to hum it? 🎵',
        ['Sí, me encanta escucharte tararear.', 'Yes, I love hearing you hum.'], ['Solo si yo hago el ruidito de la garra.', 'Only if I get to make the claw sound.'], ['Claro, tararéala despacito.', 'Of course, hum it softly.']),
      tm('En una maquinita tocas notas con estrellitas que caen. 🌸 Saqué la canción completa sin fallar.', 'In one game you play notes with little falling stars. 🌸 I got the whole song without missing one.',
        ['Claro, tienes manos de pianista.', 'Of course, you have a pianist’s hands.'], ['Las estrellitas ya te piden autógrafo.', 'The little stars are asking for your autograph.'], ['Qué bonito. Se escuchaba muy lindo.', 'How lovely. It sounded so nice.']),
    ],
    mama: [
      tm('Hija, ¿te acuerdas que de chiquita te subías a una sillita para alcanzar los botones de las maquinitas?', 'Sweetheart, do you remember climbing on a little chair to reach the arcade buttons when you were small?',
        ['Y tú me detenías para que no me cayera, mamá. 🤍', 'And you held me so I wouldn’t fall, Mom. 🤍'], ['Y apretaba todos a la vez. Muy estratégico. 😂', 'And I pressed all of them at once. Very strategic. 😂'], ['Claro que me acuerdo, mamá.', 'Of course I remember, Mom.']),
      tm('Hija, no te desveles jugando. Las maquinitas ahí van a estar mañana.', 'Sweetheart, don’t stay out too late playing. The machines will still be there tomorrow.',
        ['Siempre cuidándome, mamá. 🤍', 'Always looking after me, Mom. 🤍'], ['Ya les di las buenas noches. A cada una. 😂', 'I already said good night to them. Each one. 😂'], ['Sí, mamá. Ya casi me voy a casa.', 'Yes, Mom. I’m heading home soon.']),
      tm('Todavía guardo la tira de fotos que nos tomamos cuando eras chiquita, hija. Salías haciendo bizcos.', 'I still keep the photo strip we took when you were little, sweetheart. You were making cross-eyed faces.',
        ['Qué bonito que la guardes, mamá. 🤍', 'It means so much that you kept it, Mom. 🤍'], ['Era mi pose oficial. Muy elegante. 😂', 'That was my official pose. Very elegant. 😂'], ['Me encantaría volver a verla, mamá.', 'I’d love to see it again, Mom.']),
      tm('Hija, ¿vamos juntas a la cabina de fotos y hacemos caras chistosas, como antes?', 'Sweetheart, shall we go to the photo booth together and make silly faces, like before?',
        ['Me encantaría, mamá. Eso me llena el corazón. 🤍', 'I’d love that, Mom. That fills my heart. 🤍'], ['Solo si tú haces la cara de pez. 😂', 'Only if you do the fish face. 😂'], ['Sí, mamá. Vamos juntas.', 'Yes, Mom. Let’s go together.']),
    ],
    mentora: [
      tm('Jugar también es un arte, querida. No todo tiene que ser productivo.', 'Playing is an art too, dear. Not everything has to be productive.',
        ['Contigo aprendo a disfrutar sin prisa. 🤍', 'With you I’m learning to enjoy things without hurry. 🤍'], ['Entonces hoy fui muy artista.', 'Then today I was a great artist.'], ['Lo voy a recordar mientras juego.', 'I’ll remember that while I play.']),
      tm('La máquina de la garra enseña paciencia, querida. A veces el peluche llega cuando menos lo esperas.', 'The claw machine teaches patience, dear. Sometimes the plushie comes when you least expect it.',
        ['Gracias por enseñarme a verlo así. 🤍', 'Thank you for teaching me to see it that way. 🤍'], ['El mío llegó mientras yo miraba al osito de al lado.', 'Mine came while I was looking at the teddy next to it.'], ['Tiene mucho sentido.', 'That makes a lot of sense.']),
      tm('Una foto chistosa guarda más alegría que una foto perfecta, querida.', 'A silly photo holds more joy than a perfect one, dear.',
        ['Me ayudas a ver lo bonito de lo sencillo. 🤍', 'You help me see the beauty in simple things. 🤍'], ['Entonces mis fotos están llenísimas de alegría.', 'Then my photos are absolutely full of joy.'], ['Sí, eso es muy cierto.', 'Yes, that’s so true.']),
      tm('Equivocarse de paso en la máquina de baile también es parte del baile, querida.', 'Missing a step on the dance machine is part of the dance too, dear.',
        ['Y bailar contigo cerca me da confianza. 🤍', 'And dancing with you nearby gives me confidence. 🤍'], ['Entonces hoy bailé muchísimo.', 'Then I danced a whole lot today.'], ['Sí, así se disfruta más.', 'Yes, that way it’s even nicer.']),
    ],
  })) (pz.temaDe[id] = pz.temaDe[id] || {}).arcade = l;

  // chat de grupo: invitación al arcade (vive en PL.piezas.grupo.plan)
  if (pz.grupo && pz.grupo.plan) {
    pz.grupo.plan.arcade = [
      t('¿Arcade hoy? Dicen que la garra tiene peluchitos nuevos y la cabina de fotos estrenó marquitos. ✨', 'Arcade today? They say the claw machine has new plushies and the photo booth has new little frames. ✨'),
      t('¡Plan! Tarde de arcade: maquinitas, máquina de baile y una tira de fotos con caras chistosas. ¿Quién viene? 📸', 'Plan! Arcade afternoon: games, the dance machine and a photo strip with silly faces. Who’s in? 📸'),
    ];
  }

  // pláticas sobre lo que acaban de hacer en el arcade (se suman a las que ya hay)
  pz.temaAct = pz.temaAct || {};
  Object.assign(pz.temaAct, {
    jugarMaquinitas: [
      tm('¿Qué tal las maquinitas? Se te nota la carita de campeona. 🎮', 'How were the games? I can see that champion face of yours. 🎮',
        ['Me encantaron, y ahora me gusta más contártelo.', 'I loved them, and now I love telling you about it even more.'], ['La ovejita y yo somos un gran equipo.', 'The little sheep and I make a great team.'], ['Muy divertidas. Me dejaron muy contenta.', 'So much fun. They left me so happy.']),
      tm('¡Pasaste el nivel de las nubes! Te vi brincar de alegría. ⭐', 'You beat the cloud level! I saw you jump for joy. ⭐',
        ['Y lo primero que quise fue contártelo a ti.', 'And the first thing I wanted was to tell you.'], ['Brinqué más alto que la ovejita.', 'I jumped higher than the little sheep.'], ['Sí, lo intenté con calma y salió.', 'Yes, I took it slow and it worked.']),
      tm('Jugar un ratito en las maquinitas es de los planes más alegres. ✨', 'Playing the games for a little while is one of the happiest plans. ✨',
        ['Y más si después te lo platico a ti.', 'Even better when I tell you all about it after.'], ['Yo ya me sé todas las cancioncitas de memoria.', 'I know all the little tunes by heart now.'], ['Sí, es un rato muy divertido.', 'Yes, it’s such a fun little while.']),
    ],
    garra: [
      tm('¡Sacaste un conejito de peluche de la garra! 🐰 ¿Cómo le vas a poner?', 'You got a plush bunny from the claw machine! 🐰 What will you name it?',
        ['Le voy a poner un nombre tan bonito como tú.', 'I’ll give it a name as lovely as you.'], ['Señorita Orejas. Muy elegante.', 'Miss Ears. Very elegant.'], ['Algo sencillito. Ya lo pensaré con calma.', 'Something simple. I’ll think about it slowly.']),
      tm('La garra subió despacito y el conejito no se soltó. ¡Qué emoción! 🧸', 'The claw rose slowly and the bunny held on. How exciting! 🧸',
        ['Y lo mejor fue que me estabas viendo.', 'And the best part was that you were watching.'], ['Se agarró fuerte. Ya sabía que se venía conmigo.', 'It held on tight. It knew it was coming home with me.'], ['Sí, fue un momento muy bonito.', 'Yes, it was such a lovely moment.']),
      tm('Tu conejito nuevo es suavecito, ¿verdad? Tiene las orejitas caídas. 💗', 'Your new bunny is so soft, isn’t it? It has floppy little ears. 💗',
        ['Te lo presto para que lo abraces.', 'I’ll lend it to you so you can hug it.'], ['Ya le hice lugar en mi repisa. En primera fila.', 'I already made room for it on my shelf. Front row.'], ['Sí, es suavecito y muy tierno.', 'Yes, it’s soft and so sweet.']),
    ],
    fotoCabina: [
      tm('¡Te tomaste una tira de fotos tú sola! ¿Qué caras hiciste? 📸', 'You took a photo strip all by yourself! What faces did you make? 📸',
        ['Una sonriendo, pensando en ti.', 'One smiling, thinking of you.'], ['Cara de pez, cara de sorpresa y cara de pez otra vez.', 'Fish face, surprised face and fish face again.'], ['Unas tranquilitas y una chistosa.', 'A few calm ones and a silly one.']),
      tm('En la última foto de tu tira saliste con los cachetes inflados. 😄', 'In the last photo of your strip you puffed out your cheeks. 😄',
        ['Esa te la regalo a ti.', 'That one’s for you.'], ['Era mi cara de globo. Muy artística.', 'That was my balloon face. Very artistic.'], ['Sí, me dio mucha risa verla.', 'Yes, it made me laugh so much.']),
      tm('Detrás de la cortina rosa una se siente como estrella de cine. ✨', 'Behind the pink curtain you feel like a movie star. ✨',
        ['Y tú eres mi estrella favorita.', 'And you’re my favorite star.'], ['Yo ya practiqué mi saludo de alfombra roja.', 'I already practiced my red carpet wave.'], ['Sí, es un rinconcito muy divertido.', 'Yes, it’s such a fun little corner.']),
    ],
    carreritasJuntas: [
      tm('¡Quedamos empatadas en las carreritas! Las dos cruzamos la meta al mismo tiempo. 🏁', 'We tied in the racing game! We both crossed the finish line at the same time. 🏁',
        ['Así me gusta: llegar juntas.', 'That’s how I like it: arriving together.'], ['Exijo ver la repetición. Muy despacito.', 'I demand to see the replay. Very slowly.'], ['Fue una carrera muy divertida.', 'It was such a fun race.']),
      tm('Tu carrito rosa y mi carrito menta iban lado a lado todo el camino. 🚗', 'Your pink car and my mint car were side by side the whole way. 🚗',
        ['Porque no quería adelantarme sin ti.', 'Because I didn’t want to go ahead without you.'], ['Mi carrito le iba platicando al tuyo.', 'My car was chatting with yours the whole time.'], ['Sí, fue muy bonito ir parejitas.', 'Yes, it was so nice to stay neck and neck.']),
      tm('Un empate es lo mejor: ganamos las dos. ⭐', 'A tie is the best: we both win. ⭐',
        ['Contigo siempre siento que gano.', 'With you I always feel like I win.'], ['Quiero nuestros nombres juntitos en la pantalla de récords.', 'I want our names side by side on the high-score screen.'], ['Sí, así es más bonito.', 'Yes, it’s lovelier that way.']),
    ],
    fotosJuntas: [
      tm('¡Cupimos las dos en la cabina de fotos! Bueno… casi. 📸', 'We both fit in the photo booth! Well… almost. 📸',
        ['Así de cerquita me gusta salir contigo.', 'I love being this close to you in photos.'], ['Mi codo salió en todas. Es la estrella.', 'My elbow is in every one. It’s the star.'], ['Quedaron muy bonitas igual.', 'They came out so lovely anyway.']),
      tm('En la tira salimos haciendo la misma cara de sorpresa. ¡Sin ponernos de acuerdo! 😄', 'In the strip we made the same surprised face. Without even planning it! 😄',
        ['Es que nos entendemos sin hablar.', 'Because we understand each other without words.'], ['Somos gemelas de cara chistosa.', 'We’re silly-face twins.'], ['Sí, me dio mucha risa.', 'Yes, it made me laugh so much.']),
      tm('Partimos la tira a la mitad: dos fotos para ti y dos para mí. 🤍', 'We split the strip in half: two photos for you and two for me. 🤍',
        ['Voy a guardar las mías en un lugar muy especial.', 'I’ll keep mine somewhere very special.'], ['Yo me quedé con la que sales parpadeando. Es mi favorita.', 'I kept the one where you’re blinking. It’s my favorite.'], ['Qué bonito recuerdo de hoy.', 'What a lovely memory of today.']),
    ],

    // ── arcade, citas con tu novia ──
    cabinaDos: [
      tm('Amor, en todas las fotos de la cabina salimos abrazadas. 💗', 'Love, we’re wrapped in a hug in every photo from the booth. 💗',
        ['Es que no quería soltarte nunca.', 'Because I never wanted to let you go.'], ['Ni para hacer cara chistosa. Eso es amor.', 'Not even to make a silly face. That’s love.'], ['Me sentía muy tranquila así, amor.', 'I felt so peaceful like that, love.']),
      tm('Dibujamos corazoncitos en la tira con la plumita de la cabina. Me encantó. 🥰', 'We drew little hearts on the strip with the booth’s little pen. I loved it. 🥰',
        ['Y cada corazoncito era para ti, amor.', 'And every little heart was for you, love.'], ['Tú dibujaste diez. Yo conté.', 'You drew ten. I counted.'], ['A mí también, amor. Quedó muy tierna.', 'Me too, love. It came out so sweet.']),
      tm('Voy a poner nuestra tira junto a mi espejo, amor, para verla todas las mañanas. 💕', 'I’m putting our strip by my mirror, love, so I can see it every morning. 💕',
        ['Y yo voy a ver la mía cada vez que te extrañe.', 'And I’ll look at mine every time I miss you.'], ['La mía ya tiene marco. Lo hice de cartoncito.', 'Mine already has a frame. I made it out of cardboard.'], ['Me encanta, amor. Ven, recárgate en mi hombro.', 'I love it, love. Come, rest your head on my shoulder.']),
    ],
    baileDos: [
      tm('Amor, bailamos en la máquina tomadas de la mano. ¡Y casi no nos equivocamos! 💃', 'Love, we danced on the machine holding hands. And we barely missed a step! 💃',
        ['Contigo de la mano todo me queda bonito.', 'With your hand in mine, everything turns out lovely.'], ['Bueno, yo pisé tu flechita dos veces.', 'Well, I stepped on your arrow twice.'], ['Fue muy divertido, amor.', 'It was so much fun, love.']),
      tm('Cuando acabó la canción me abrazaste toda sonriente, amor. 🥰', 'When the song ended you gave me a hug, all smiles, love. 🥰',
        ['Es que bailar contigo me hace muy feliz.', 'Because dancing with you makes me so happy.'], ['Era un abrazo de campeonas. Oficial.', 'It was a champions’ hug. Official.'], ['Fue un momento muy bonito, amor.', 'It was such a lovely moment, love.']),
      tm('Las flechitas brillaban y tú no me soltaste la mano ni un segundo. 💗', 'The little arrows were glowing and you didn’t let go of my hand for a second. 💗',
        ['Ni pienso soltarla, amor.', 'And I never plan to, love.'], ['Las flechitas se pusieron celosas.', 'The little arrows got jealous.'], ['Me sentía muy feliz así, amor.', 'I felt so happy like that, love.']),
    ],
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
