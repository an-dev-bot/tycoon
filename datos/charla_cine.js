/* Pláticas del cine: temas de siempre, los de cada una, el plan del grupo y lo que acaban de hacer ahí. */
(function (root) {
  'use strict';
  const BB = root.BB, PL = BB.PLATICAS, pz = PL.piezas;
  const t = (es, en) => ({ es, en });
  const tm = (es, en, d, c, q) => ({ dice: t(es, en), op: { dulce: t(d[0], d[1]), chistosa: t(c[0], c[1]), tranquila: t(q[0], q[1]) } });
  pz.tema = pz.tema || {};
  pz.temaDe = pz.temaDe || {};

  // temas de siempre en el cine: lo que dice ella y una respuesta de cada tono
  pz.tema.cine = [
    tm('Apenas entras, huele a palomitas recién hechas. Me encanta este olor. 🍿', 'The moment you walk in, it smells like fresh popcorn. I love this smell. 🍿',
      ['Y contigo aquí huele a tarde bonita.', 'And with you here, it smells like a lovely afternoon.'], ['Yo vengo solo a olerlo. Ya soy parte del cine.', 'I’d come just to smell it. I’m part of the cinema now.'], ['Sí, es un olor que se siente muy acogedor.', 'Yes, it’s such a cozy smell.']),
    tm('Las butacas son rojas y acolchonaditas. Me hundo y ya no me quiero levantar. 🎬', 'The seats are red and so cushy. I sink in and never want to get up. 🎬',
      ['Me quedo aquí contigo todo lo que quieras.', 'I’ll stay right here with you as long as you like.'], ['Si me quedo dormida, me despiertas en los créditos.', 'If I fall asleep, wake me up at the credits.'], ['Sí, son muy cómodas.', 'Yes, they’re so comfy.']),
    tm('Cuando bajan las luces y se ilumina la pantalla, siento cosquillitas en la panza. ✨', 'When the lights go down and the screen lights up, I get butterflies in my tummy. ✨',
      ['Yo también, y más si estás a mi lado.', 'Me too, especially with you beside me.'], ['Son las palomitas, que también están emocionadas.', 'That’s the popcorn, it’s excited too.'], ['Es un momento muy bonito, como un respiro.', 'It’s such a lovely moment, like a deep breath.']),
    tm('¿Qué te gusta más: las caricaturas, las comedias o las de aventuras? 🎞️', 'What do you like best: cartoons, comedies or adventures? 🎞️',
      ['La que sea, mientras la veamos juntas.', 'Any of them, as long as we watch together.'], ['Las caricaturas. Me río más fuerte que las niñas.', 'Cartoons. I laugh louder than the kids.'], ['Las de aventuras tranquilas, con paisajes bonitos.', 'Gentle adventures, with pretty scenery.']),
    tm('Me gusta sentarme en medio: ni muy cerca ni muy lejos de la pantalla. 😌', 'I like sitting in the middle: not too close, not too far from the screen. 😌',
      ['Y yo me siento junto a ti, donde sea.', 'And I’ll sit next to you, wherever that is.'], ['Yo me siento hasta adelante y veo todo gigante.', 'I sit right up front and see everything giant.'], ['Sí, desde ahí se ve todo perfecto.', 'Yes, everything looks perfect from there.']),
    tm('A veces los cortos de antes de la película me gustan más que la película. 😄', 'Sometimes the short films before the movie are my favorite part. 😄',
      ['Contigo hasta los cortos se sienten especiales.', 'With you, even the shorts feel special.'], ['Deberían hacer una película solo de cortos. Larguísima.', 'They should make a movie made only of shorts. A really long one.'], ['Sí, algunos son muy tiernos.', 'Yes, some of them are so sweet.']),
    tm('Me encanta cuando toda la sala se ríe al mismo tiempo. Se siente como una familia grandota. 🤭', 'I love it when the whole theater laughs at the same time. It feels like one big family. 🤭',
      ['Y tu risa es la que más me gusta escuchar.', 'And your laugh is my favorite one to hear.'], ['Yo siempre me río un segundito tarde.', 'I always laugh one second too late.'], ['Sí, es una sensación muy bonita.', 'Yes, it’s such a lovely feeling.']),
    tm('Siempre me quedo a ver los créditos con la música del final. 🎶', 'I always stay for the credits with the music at the end. 🎶',
      ['Me quedo contigo hasta la última nota.', 'I’ll stay with you until the very last note.'], ['Yo me quedo por si hay una escena escondida.', 'I stay in case there’s a hidden scene.'], ['Es un buen momento para quedarse quietita.', 'It’s a nice moment to just sit still.']),
  ];

  // los temas de cada una en el cine (las respuestas son tuyas)
  for (const [id, l] of Object.entries({
    amelie: [
      tm('¡Vi el cartel de una caricatura de un conejito que hornea pastelitos rosas! 🌸 Tenemos que verla.', 'I saw a poster for a cartoon about a little bunny who bakes pink cupcakes! 🌸 We have to watch it.',
        ['Claro que sí. Es perfecta para ti.', 'Of course. It’s perfect for you.'], ['Seguro sales con antojo de pastelitos.', 'You’ll definitely walk out craving cupcakes.'], ['Se ve muy tierna. La vemos juntas.', 'It looks so sweet. Let’s watch it together.']),
      tm('Traje mi cobijita rosa por si hace fresquito en la sala. 🎀 ¿Quieres un pedacito?', 'I brought my little pink blanket in case the theater gets chilly. 🎀 Want a corner?',
        ['Sí, y así estamos más juntitas.', 'Yes, and that way we’re closer together.'], ['Solo si es el pedacito con más rosa.', 'Only if it’s the pinkest corner.'], ['Gracias, qué detalle tan lindo.', 'Thank you, that’s so thoughtful.']),
      tm('Me encantan las películas donde al final todas se abrazan. 🫶', 'I love movies where everyone hugs at the end. 🫶',
        ['Entonces al final te doy un abrazo yo también.', 'Then I’ll give you a hug at the end too.'], ['Yo abrazo hasta a la de la butaca de al lado.', 'I hug even the person in the next seat.'], ['Son los finales más bonitos.', 'Those are the loveliest endings.']),
      tm('Siempre guardo las palomitas más blanditas para el final. Son las más tiernas. 🍿', 'I always save the softest popcorn for last. They’re the sweetest ones. 🍿',
        ['Eres la persona más dulce que conozco.', 'You’re the sweetest person I know.'], ['Las palomitas tiernas existen solo para ti.', 'Sweet popcorn only exists for you.'], ['Qué bonita costumbre.', 'What a lovely little habit.']),
    ],
    giulia: [
      tm('Chisme de cine: la señora de la fila de atrás se sabe todos los diálogos de memoria. ¡Todos! 🕵️', 'Cinema gossip: the lady in the row behind us knows every line by heart. Every single one! 🕵️',
        ['Contigo hasta el cine tiene chismes bonitos.', 'With you, even the cinema has sweet gossip.'], ['Seguro ya la vio veinte veces. Es su película.', 'She’s seen it twenty times for sure. It’s her movie.'], ['Qué bonito que le guste tanto.', 'How sweet that she loves it so much.']),
      tm('Mi horóscopo dice que hoy me toca una película con final feliz. ¡Las estrellas no mienten! 🔮', 'My horoscope says today I get a movie with a happy ending. The stars don’t lie! 🔮',
        ['Contigo al lado, el final siempre es feliz.', 'With you beside me, the ending is always happy.'], ['Entonces escogemos una de caricaturas. Para ayudar a las estrellas.', 'Then let’s pick a cartoon. To help the stars out.'], ['Pues vamos a verla con calma.', 'Then let’s watch it nice and calm.']),
      tm('Si hicieran una película de Doña Rosa, sería la aventura de una maceta valiente. 🌱', 'If they made a movie about Lady Rose, it’d be the adventure of a very brave flowerpot. 🌱',
        ['Y tú serías la protagonista que la cuida.', 'And you’d be the heroine who looks after her.'], ['Con música épica cada vez que la riegas.', 'With epic music every time you water her.'], ['Sería una película muy tierna.', 'It would be such a sweet movie.']),
      tm('Me encanta la parte dramática, cuando la música sube y toda la sala se queda calladita. 🎭', 'I love the dramatic part, when the music swells and the whole theater goes quiet. 🎭',
        ['Me encanta verte tan emocionada.', 'I love seeing you so excited.'], ['Y tú siempre dices «¡ay!» en voz alta.', 'And you always say “oh!” out loud.'], ['Sí, es un momento muy bonito.', 'Yes, it’s such a lovely moment.']),
    ],
    freja: [
      tm('En las caricaturas me fijo en los fondos. Cada uno es una pintura entera. ✏️', 'In cartoons I always look at the backgrounds. Each one is a whole painting. ✏️',
        ['Me encanta cómo ves las cosas.', 'I love the way you see things.'], ['Yo me fijo en los gatitos. Cada quien su arte.', 'I look at the kittens. To each her own art.'], ['Sí, tienen muchísimo detalle.', 'Yes, they have so much detail.']),
      tm('Aquí, en lo oscurito, puedo estar callada y nadie lo nota. Me gusta. 🤍', 'Here in the dark I can be quiet and nobody notices. I like that. 🤍',
        ['Conmigo nunca es raro. Me gusta tu silencio.', 'It’s never strange with me. I like your quiet.'], ['Aquí la rara es la que habla. Que soy yo.', 'Here the odd one out is whoever talks. That’s me.'], ['Sí, es un silencio muy cómodo.', 'Yes, it’s a very comfortable quiet.']),
      tm('Hice un dibujito del gatito de la película en una servilleta. ¿Lo quieres ver? ✨', 'I drew the movie’s little kitten on a napkin. Want to see it? ✨',
        ['Sí, me encantaría. Seguro quedó lindo.', 'Yes, I’d love to. I bet it’s lovely.'], ['¿En la oscuridad? Eres una artista de verdad.', 'In the dark? You’re a real artist.'], ['Claro, enséñamelo con calma.', 'Of course, show me whenever you’re ready.']),
      tm('Me gusta llegar temprano y ver la sala vacía, con todas las butacas esperando. 🌿', 'I like arriving early and seeing the empty theater, with all the seats waiting. 🌿',
        ['Me gusta llegar temprano contigo.', 'I like arriving early with you.'], ['Parecen público muy bien portado.', 'They look like a very well-behaved audience.'], ['Sí, se siente muy tranquilo.', 'Yes, it feels so peaceful.']),
    ],
    kasia: [
      tm('Sinceramente: ir al cine también es para arreglarse. Me puse mi suéter de mangas abullonadas. 🧐', 'Honestly: going to the cinema is also a reason to dress up. I wore my puffy-sleeve sweater. 🧐',
        ['Y te ves hermosa, como siempre.', 'And you look beautiful, as always.'], ['Tus mangas ocupan su propia butaca.', 'Your sleeves need their own seat.'], ['Te queda muy bien, se ve calientito.', 'It looks great on you, and so warm.']),
      tm('Los vestidos de la película de época eran divinos. Ya estoy diseñando uno igual en mi cabeza. 👗', 'The dresses in the period movie were divine. I’m already designing one in my head. 👗',
        ['Algún día te lo vas a poner y te vas a ver hermosa.', 'Someday you’ll wear it and look lovely.'], ['Con mangas abullonadas, obvio.', 'With puffy sleeves, obviously.'], ['Sí, tenían colores muy elegantes.', 'Yes, they had such elegant colors.']),
      tm('Dime la verdad: ¿palomitas con mantequilla o con caramelo? Yo digo caramelo, obvio.', 'Tell me the truth: buttered popcorn or caramel? I say caramel, obviously.',
        ['La que tú escojas, para compartir.', 'Whichever you pick, so we can share.'], ['Mitad y mitad. Soy diplomática.', 'Half and half. I’m a diplomat.'], ['Mantequilla, pero el caramelo también es rico.', 'Butter, but caramel is tasty too.']),
      tm('La protagonista usó un abrigo amarillo en toda la película. Decisión valiente. Me encantó. 😌', 'The lead wore a yellow coat the whole movie. Brave choice. I loved it. 😌',
        ['A ti también te quedaría hermoso.', 'It would look beautiful on you too.'], ['Ahora quieres uno igual, ¿verdad? Te conozco.', 'Now you want one just like it, right? I know you.'], ['Sí, se veía muy alegre.', 'Yes, it looked so cheerful.']),
    ],
    liesel: [
      tm('En la película había un jardín lleno de flores. Yo nada más me fijaba si eran tulipanes. 🌷', 'The movie had a garden full of flowers. I just kept checking if they were tulips. 🌷',
        ['Me encanta que veas flores en todos lados.', 'I love that you see flowers everywhere.'], ['¿Y? ¿Eran tulipanes educados?', 'And? Were they polite tulips?'], ['Era un jardín muy bonito.', 'It was such a lovely garden.']),
      tm('Mi abuela me traía al cine los domingos y compartíamos un cono de palomitas. 💜', 'My grandma used to bring me to the cinema on Sundays and we shared a cone of popcorn. 💜',
        ['Qué bonito que hoy lo compartas conmigo.', 'How lovely that today you’re sharing it with me.'], ['Seguro ella te dejaba las más grandes.', 'I bet she always left you the biggest ones.'], ['Es un recuerdo muy tierno.', 'That’s such a sweet memory.']),
      tm('Quiero ver la de la florista que hace ramos mágicos. Dicen que es muy tierna. 🌻', 'I want to see the one about the florist who makes magic bouquets. They say it’s so sweet. 🌻',
        ['Es como si la hubieran hecho pensando en ti.', 'It’s like they made it thinking of you.'], ['Vas a salir haciendo ramos mágicos tú también.', 'You’ll come out making magic bouquets too.'], ['Suena muy bonita. La vemos juntas.', 'It sounds lovely. Let’s watch it together.']),
      tm('El cine huele a palomitas y la florería a rosas. Son mis dos olores favoritos. 🌱', 'The cinema smells like popcorn and the flower shop like roses. Those are my two favorite smells. 🌱',
        ['Contigo, cualquier lugar huele bonito.', 'With you, anywhere smells lovely.'], ['Inventa un ramo de palomitas. Sería un éxito.', 'Invent a popcorn bouquet. It’d be a hit.'], ['Dos olores muy acogedores.', 'Two very cozy smells.']),
    ],
    saskia: [
      tm('Foto rápida: tú con tus palomitas frente a los carteles. ¡Sonríe! 📸', 'Quick photo: you with your popcorn in front of the posters. Smile! 📸',
        ['Solo si sales conmigo en la foto.', 'Only if you’re in the photo with me.'], ['Pongo cara de estrella de cine. ¿Así?', 'I’m making a movie star face. Like this?'], ['Listo. Sin flash, que ya van a empezar.', 'Okay. No flash, it’s about to start.']),
      tm('Llegué temprano para ganar los mejores lugares: justo al centro. ¡Lo logré! 🌅', 'I came early to get the best seats: right in the middle. I did it! 🌅',
        ['¿Y me guardaste uno a tu lado?', 'And did you save me one next to you?'], ['Eres la campeona oficial de llegar temprano.', 'You’re the official champion of showing up early.'], ['Qué buenos lugares. Se ve todo perfecto.', 'Great seats. You can see everything perfectly.']),
      tm('Aposté conmigo misma a no comerme las palomitas antes de la película. Ya perdí. 🤭', 'I bet myself I wouldn’t eat my popcorn before the movie started. I’ve already lost. 🤭',
        ['Te comparto de las mías, no te preocupes.', 'I’ll share mine with you, don’t worry.'], ['Nadie gana esa apuesta. Nadie en la historia.', 'Nobody wins that bet. Nobody in history.'], ['Pasa siempre. Son demasiado ricas.', 'It always happens. They’re too tasty.']),
      tm('Me fijo mucho en los paisajes de las películas. Quiero fotografiar lugares así. 🎞️', 'I really notice the scenery in movies. I want to photograph places like that. 🎞️',
        ['Y yo quiero acompañarte a todos.', 'And I want to come with you to every one.'], ['Yo cargo la mochila. Tú tomas las fotos.', 'I’ll carry the backpack. You take the photos.'], ['Sí, tenían una luz muy bonita.', 'Yes, they had such lovely light.']),
    ],
    alina: [
      tm('La música de las películas es mi parte favorita. A veces cierro los ojos solo para escucharla. 🎹', 'Movie music is my favorite part. Sometimes I close my eyes just to listen. 🎹',
        ['Contigo hasta la música suena más bonita.', 'With you, even the music sounds lovelier.'], ['Yo cierro los ojos y me pierdo la película.', 'I close my eyes and miss the whole movie.'], ['Qué bonita forma de disfrutarla.', 'What a lovely way to enjoy it.']),
      tm('Cuando la orquesta de la película sube, siento que estoy otra vez en un concierto. 🎼', 'When the movie’s orchestra swells, I feel like I’m at a concert again. 🎼',
        ['Me encanta verte así de emocionada.', 'I love seeing you that excited.'], ['Casi te vi dirigir con la palomita.', 'I almost saw you conducting with a piece of popcorn.'], ['Sí, se siente muy grande y bonito.', 'Yes, it feels so big and beautiful.']),
      tm('Ya me aprendí la melodía del final de la de los dos astronautas. ¿Te la tarareo? 🎵', 'I’ve already learned the ending melody from the one with the two astronauts. Want me to hum it? 🎵',
        ['Sí, me encanta escucharte.', 'Yes, I love listening to you.'], ['Solo si yo hago los ruiditos de cohete.', 'Only if I get to make the rocket noises.'], ['Claro, tararéala despacito.', 'Of course, hum it softly.']),
      tm('Quiero ver la caricatura del pianito que despierta de noche y toca solito. 🌸', 'I want to see the cartoon about the little piano that wakes up at night and plays by itself. 🌸',
        ['Es perfecta para ti. La vemos juntas.', 'It’s perfect for you. Let’s watch it together.'], ['Seguro toca mejor que yo. No es difícil.', 'I bet it plays better than me. That’s not hard.'], ['Suena muy tierna.', 'It sounds so sweet.']),
    ],
    mama: [
      tm('Hija, ¿te acuerdas de tu primera vez en el cine? Te quedaste dormida antes de que terminara la caricatura.', 'Sweetheart, do you remember your first time at the cinema? You fell asleep before the cartoon ended.',
        ['Porque me sentía segura a tu lado, mamá. 🤍', 'Because I felt safe next to you, Mom. 🤍'], ['Estaba descansando los ojos. Muy concentrada. 😂', 'I was resting my eyes. Very focused. 😂'], ['Claro que me acuerdo, mamá.', 'Of course I remember, Mom.']),
      tm('Hija, ponte el suéter. En las salas de cine siempre hace fresquito.', 'Sweetheart, put on your sweater. Movie theaters are always chilly.',
        ['Siempre cuidándome, mamá. 🤍', 'Always looking after me, Mom. 🤍'], ['Ya lo traigo puesto. Y una bufanda. 😂', 'I’m already wearing it. And a scarf. 😂'], ['Sí, mamá. Ya me lo pongo.', 'Yes, Mom. Putting it on now.']),
      tm('Te guardé las palomitas con más mantequilla, hija. Como te gustan desde chiquita.', 'I saved you the most buttery popcorn, sweetheart. The way you’ve liked it since you were little.',
        ['Eso me llena el corazón, mamá. 🤍', 'That fills my heart, Mom. 🤍'], ['Te las robo todas, entonces. 😂', 'Then I’m stealing them all. 😂'], ['Gracias, mamá. Las compartimos.', 'Thanks, Mom. Let’s share them.']),
      tm('Cuando eras chiquita veías la misma caricatura veinte veces seguidas, hija. Todavía me la sé de memoria.', 'When you were little you watched the same cartoon twenty times in a row, sweetheart. I still know it by heart.',
        ['Gracias por verla conmigo todas esas veces, mamá. 🤍', 'Thanks for watching it with me all those times, Mom. 🤍'], ['¿Y si la volvemos a ver? Por los viejos tiempos. 😂', 'What if we watch it again? For old times’ sake. 😂'], ['Qué bonito, mamá. Un día la vemos juntas.', 'How lovely, Mom. Let’s watch it together someday.']),
    ],
    mentora: [
      tm('Las buenas historias no tienen prisa, querida. Se disfrutan escena por escena.', 'Good stories are never in a hurry, dear. You enjoy them scene by scene.',
        ['Contigo aprendo a ir más despacio. 🤍', 'With you I’m learning to slow down. 🤍'], ['Yo quiero saber el final desde el principio.', 'I want to know the ending from the very start.'], ['Lo voy a recordar mientras veo la película.', 'I’ll remember that while I watch.']),
      tm('Una película te deja ver el mundo con otros ojos, querida. Eso es un regalo.', 'A movie lets you see the world through other eyes, dear. That’s a gift.',
        ['Gracias por enseñarme a verlo así. 🤍', 'Thank you for teaching me to see it that way. 🤍'], ['Hoy lo vi con ojos de pingüino.', 'Today I saw it through a penguin’s eyes.'], ['Tiene mucho sentido.', 'That makes a lot of sense.']),
      tm('Hasta las mejores películas tienen escenas tranquilas, querida. También importan.', 'Even the best movies have quiet scenes, dear. They matter too.',
        ['Me ayudas a ver lo bonito de lo tranquilo. 🤍', 'You help me see the beauty in quiet things. 🤍'], ['En esas escenas yo me como las palomitas.', 'That’s when I eat my popcorn.'], ['Sí, son las que dejan respirar.', 'Yes, they’re the ones that let you breathe.']),
      tm('Lo mejor de una película es platicarla después, querida.', 'The best part of a movie is talking about it afterward, dear.',
        ['Y platicarla contigo es lo que más me gusta. 🤍', 'And talking it over with you is my favorite part. 🤍'], ['Entonces tengo como tres horas de plática.', 'Then I have about three hours of talking to do.'], ['Sí, así la vuelvo a disfrutar.', 'Yes, that way I get to enjoy it again.']),
    ],
  })) (pz.temaDe[id] = pz.temaDe[id] || {}).cine = l;

  // chat de grupo: invitación al cine (vive en PL.piezas.grupo.plan)
  if (pz.grupo && pz.grupo.plan) {
    pz.grupo.plan.cine = [
      t('¿Cine hoy? Dicen que la caricatura nueva del pingüino cartero es chistosísima. 🎬', 'Cinema today? They say the new cartoon about the mail-carrier penguin is hilarious. 🎬'),
      t('¡Plan! Tarde de cine: palomitas, butacas juntitas y la comedia de las abuelitas piratas. ¿Quién viene? 🍿', 'Plan! Movie afternoon: popcorn, seats side by side and the comedy about the pirate grannies. Who’s in? 🍿'),
    ];
  }

  // pláticas sobre lo que acaban de hacer en el cine (se suman a las que ya hay)
  pz.temaAct = pz.temaAct || {};
  Object.assign(pz.temaAct, {
    verPelicula: [
      tm('¿Qué tal la película? Saliste con una sonrisa enorme. 🎬', 'How was the movie? You came out with a huge smile. 🎬',
        ['Me gustó mucho, y ahora me gusta más platicarla contigo.', 'I loved it, and now I love talking about it with you even more.'], ['Era de un perrito que viaja en globo. ¿Cómo no sonreír?', 'It was about a puppy who travels by balloon. How could I not smile?'], ['Muy bonita. Me dejó muy tranquila.', 'Really lovely. It left me feeling so calm.']),
      tm('Cuéntame de la película… pero sin decirme el final, ¿eh? 🙈', 'Tell me about the movie… but don’t tell me the ending, okay? 🙈',
        ['Te cuento lo bonito y el final lo vemos juntas.', 'I’ll tell you the lovely parts and we’ll watch the ending together.'], ['Solo te digo que hay una ballena que canta. Y ya.', 'All I’ll say is there’s a whale who sings. That’s it.'], ['Es una aventura tranquila, con paisajes hermosos.', 'It’s a gentle adventure, with gorgeous scenery.']),
      tm('Se te nota que te gustó: vienes tarareando la canción del final. 🎶', 'I can tell you liked it: you’re humming the song from the ending. 🎶',
        ['Es que la canción me hizo pensar en ti.', 'Because the song made me think of you.'], ['Se me pegó. Ahora la vas a escuchar todo el día.', 'It’s stuck in my head. Now you’ll hear it all day.'], ['Sí, era una melodía muy bonita.', 'Yes, it was such a lovely melody.']),
    ],
    palomitas: [
      tm('¡Esas palomitas huelen riquísimo! ¿Me regalas una? 🍿', 'That popcorn smells amazing! Can I have one? 🍿',
        ['Toma todas las que quieras.', 'Take as many as you like.'], ['Una. Solo una. Y la más chiquita.', 'One. Just one. And the tiniest.'], ['Claro, ten. Están calientitas.', 'Of course, here. They’re still warm.']),
      tm('Tienes una palomita atorada en el pelo. 😄', 'You have a piece of popcorn stuck in your hair. 😄',
        ['¿Me la quitas tú?', 'Will you take it out for me?'], ['La estoy guardando para después.', 'I’m saving it for later.'], ['Ay, gracias por decirme.', 'Oh, thanks for telling me.']),
      tm('Las palomitas recién hechas, calientitas y crujientes, son lo mejor del cine. 🍿', 'Fresh popcorn, warm and crunchy, is the best thing about the cinema. 🍿',
        ['Y más si las compartimos.', 'Even better when we share.'], ['Después de la película, claro. Bueno… también antes.', 'After the movie, of course. Well… before it too.'], ['Sí, son un gustito muy rico.', 'Yes, they’re such a nice little treat.']),
    ],
    verCartelera: [
      tm('¿Ya viste todos los carteles? Hay uno de una jirafa bailarina que se ve chistosísimo. 🦒', 'Did you see all the posters? There’s one about a ballerina giraffe that looks hilarious. 🦒',
        ['La vemos juntas, ¿sí?', 'Let’s watch it together, okay?'], ['Con esas piernas, seguro baila increíble.', 'With those legs, she must dance amazingly.'], ['Se ve muy divertida.', 'It looks like so much fun.']),
      tm('Te quedaste un buen rato mirando los carteles. ¿Ya escogiste cuál vemos la próxima vez? 🎞️', 'You spent a good while looking at the posters. Have you picked which one we watch next time? 🎞️',
        ['La que tú quieras, mientras sea contigo.', 'Whichever you want, as long as it’s with you.'], ['Todas. Nos mudamos al cine.', 'All of them. We’re moving into the cinema.'], ['Me gustó la de los dos astronautas.', 'I liked the one with the two astronauts.']),
      tm('El cartel de la de los dos astronautas está lindísimo. Tiene estrellitas brillantes. ✨', 'The poster for the one with the two astronauts is so pretty. It has sparkly little stars. ✨',
        ['Me recuerda a las noches contigo.', 'It reminds me of evenings with you.'], ['Yo quiero ser la tercera astronauta.', 'I want to be the third astronaut.'], ['Sí, tiene unos colores muy bonitos.', 'Yes, it has such lovely colors.']),
    ],
    peliJuntas: [
      tm('Ver la película a tu lado fue lo mejor. A cada rato te volteaba a ver para ver tu cara. 🎬', 'Watching the movie next to you was the best. I kept turning to see your face. 🎬',
        ['Y yo a ti. Me encanta ver películas contigo.', 'And I kept looking at you. I love watching movies with you.'], ['Ya decía yo que alguien me observaba en lo oscurito.', 'I knew someone was watching me in the dark.'], ['Fue muy bonito verla juntas.', 'It was so nice watching it together.']),
      tm('Las dos suspiramos al mismo tiempo cuando el perrito encontró su casa. 🐶', 'We both sighed at the same time when the puppy found his home. 🐶',
        ['Es que sentimos bonito las dos igual.', 'Because we feel things the same way.'], ['Fue un suspiro en dueto. Muy afinado.', 'It was a sigh duet. Perfectly in tune.'], ['Fue un final muy tierno.', 'It was such a sweet ending.']),
      tm('Nos encantó la misma parte: cuando el robot aprende a hornear pan. 🤖', 'We loved the same part: when the robot learns to bake bread. 🤖',
        ['Me encanta que nos gusten las mismas cosas.', 'I love that we like the same things.'], ['Ahora quiero un robot panadero.', 'Now I want a baker robot.'], ['Sí, fue la parte más bonita.', 'Yes, that was the loveliest part.']),
    ],
    comediaJuntas: [
      tm('¡Me reí tanto que tengo las mejillas cansadas! 😂', 'I laughed so much my cheeks are tired! 😂',
        ['Reírme contigo es de lo que más me gusta.', 'Laughing with you is one of my favorite things.'], ['Yo creo que me reí hasta en los créditos.', 'I think I laughed even during the credits.'], ['Fue una comedia muy divertida.', 'It was such a fun comedy.']),
      tm('Cuando la abuelita pirata se resbaló con el pastel, toda la sala se rio. Y tú más que nadie. 🤭', 'When the pirate granny slipped on the cake, the whole theater laughed. And you most of all. 🤭',
        ['Es que contigo todo me da más risa.', 'Everything is funnier with you.'], ['Ese pastel merece un premio de actuación.', 'That cake deserves an acting award.'], ['Fue la escena más chistosa.', 'It was the funniest scene.']),
      tm('Tu risa era más chistosa que la película. Hasta la señora de al lado se rio contigo. 😄', 'Your laugh was funnier than the movie. Even the lady next to us laughed with you. 😄',
        ['Me encanta reírme así a tu lado.', 'I love laughing like that beside you.'], ['Es mi talento oculto. Risa contagiosa.', 'It’s my hidden talent. A contagious laugh.'], ['Qué bonito cuando la risa se comparte.', 'It’s lovely when laughter gets shared.']),
    ],

    // ── cine, citas con tu novia ──
    peliRomantica: [
      tm('Amor, no me soltaste la mano en toda la película. 💗', 'Love, you didn’t let go of my hand the whole movie. 💗',
        ['Es que no quería soltarla nunca.', 'Because I never wanted to let go.'], ['Ni para agarrar palomitas. Eso es amor.', 'Not even to grab popcorn. That’s love.'], ['Me sentía muy tranquila así, amor.', 'I felt so peaceful like that, love.']),
      tm('En la parte más bonita recargué la cabeza en tu hombro. ¿Lo sentiste? 🥰', 'During the loveliest part I rested my head on your shoulder. Did you feel it? 🥰',
        ['Sí, y fue lo mejor de toda la película.', 'Yes, and it was the best part of the whole movie.'], ['Lo sentí. Me quedé quietita como estatua.', 'I felt it. I stayed still as a statue.'], ['Sí, amor. Me encantó tenerte así de cerca.', 'Yes, love. I loved having you that close.']),
      tm('Me gustó la película, pero me gustó más verla tomadas de la mano. 🤍', 'I liked the movie, but I liked watching it holding hands even more. 🤍',
        ['A mí también, amor. Dame tu mano otra vez.', 'Me too, love. Give me your hand again.'], ['La película quedó en segundo lugar. Lo siento, película.', 'The movie came in second place. Sorry, movie.'], ['Fue una tarde muy bonita contigo, amor.', 'It was such a lovely afternoon with you, love.']),
    ],
    palomitasDos: [
      tm('Una sola cubeta de palomitas para las dos, amor. Nuestras manos se encontraban a cada rato. 🍿', 'One bucket of popcorn for the two of us, love. Our hands kept bumping into each other. 🍿',
        ['Y cada vez me daba gusto encontrarte.', 'And every time I was happy to find you.'], ['Yo lo hacía a propósito. Ya lo sabes.', 'I was doing it on purpose. You know that.'], ['Fue muy tierno compartirlas así, amor.', 'It was so sweet sharing it like that, love.']),
      tm('Me guardaste la última palomita. Eso es cariño del bueno. 💗', 'You saved me the last piece of popcorn. That’s true love. 💗',
        ['Todas las últimas son para ti, amor.', 'Every last one is yours, love.'], ['Era la más crujiente. Fue un sacrificio enorme.', 'It was the crunchiest one. A huge sacrifice.'], ['Quería que tú la disfrutaras, amor.', 'I wanted you to enjoy it, love.']),
      tm('Compartir palomitas contigo es lo más bonito del cine, amor. 💕', 'Sharing popcorn with you is the best thing about the cinema, love. 💕',
        ['Y abrazarte después de la película también.', 'And a big hug for you after the movie too.'], ['Tú te comes las de caramelo y yo te veo feliz.', 'You eat the caramel ones and I watch you be happy.'], ['Me encanta, amor. Ven, recárgate en mi hombro.', 'I love it, love. Come, rest your head on my shoulder.']),
    ],
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
