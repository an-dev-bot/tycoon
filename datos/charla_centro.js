/* Pláticas del centro comercial: temas de siempre, los de cada una, el plan del grupo y lo que acaban de hacer ahí. */
(function (root) {
  'use strict';
  const BB = root.BB, PL = BB.PLATICAS, pz = PL.piezas;
  const t = (es, en) => ({ es, en });
  const tm = (es, en, d, c, q) => ({ dice: t(es, en), op: { dulce: t(d[0], d[1]), chistosa: t(c[0], c[1]), tranquila: t(q[0], q[1]) } });
  pz.tema = pz.tema || {};
  pz.temaDe = pz.temaDe || {};

  // temas de siempre en el centro comercial: lo que dice ella y una respuesta de cada tono
  pz.tema.centro = [
    tm('Adentro todo brilla: las lucecitas del techo parecen estrellitas. ✨', 'Inside everything sparkles: the little ceiling lights look like stars. ✨',
      ['Y tú brillas más que todas.', 'And you sparkle more than all of them.'], ['Yo voy contando cuántas son. Voy en tres.', 'I’m counting them. I’m on three.'], ['Sí, se siente muy acogedor aquí.', 'Yes, it feels so cozy in here.']),
    tm('Los maniquíes del aparador estrenaron vestidos. Hay uno lila lindísimo. 👗', 'The mannequins in the window have new dresses. There’s a lilac one that’s so lovely. 👗',
      ['A ti te quedaría todavía más bonito.', 'It would look even prettier on you.'], ['El maniquí posa muy seria. Le falta sonreír.', 'The mannequin is posing so seriously. She needs to smile.'], ['Sí, me gusta mucho ese color.', 'Yes, I really like that color.']),
    tm('A veces alguien toca el piano junto a la fuente. Hoy suena una canción suavecita. 🎹', 'Sometimes someone plays the piano by the fountain. Today it’s a soft little song. 🎹',
      ['Escucharla contigo la hace más bonita.', 'Listening to it with you makes it lovelier.'], ['Yo solo sé tocar una canción con dos dedos.', 'I can only play one song with two fingers.'], ['Sí, me dan ganas de sentarme a escucharla.', 'Yes, it makes me want to sit and listen.']),
    tm('La fuente de en medio hace un ruidito que me relaja muchísimo. ⛲', 'The fountain in the middle makes a little sound that relaxes me so much. ⛲',
      ['Sentémonos un ratito juntas a escucharla.', 'Let’s sit together for a bit and listen.'], ['Le pido un deseo nada más con mirarla. Funciona igual.', 'I make a wish just by looking at it. Works the same.'], ['Sí, es un sonido muy tranquilo.', 'Yes, it’s such a calm sound.']),
    tm('Hay plantas enormes por todos lados. Parece un jardín bajo techo. 🌿', 'There are huge plants everywhere. It’s like an indoor garden. 🌿',
      ['Y caminar contigo entre ellas es lo mejor.', 'And walking among them with you is the best.'], ['Una me saludó con una hoja. Te lo juro.', 'One of them waved at me with a leaf. I swear.'], ['Sí, se ven muy bien cuidadas.', 'Yes, they look so well cared for.']),
    tm('Me encanta ver aparadores sin prisa. Solo mirar ya es un plan bonito. 👀', 'I love looking at shop windows with no hurry. Just looking is a lovely plan already. 👀',
      ['Y mirar contigo es mi plan favorito.', 'And looking with you is my favorite plan.'], ['Yo miro tanto que el aparador ya me reconoce.', 'I look so much the window knows me by now.'], ['Sí, es un paseo muy relajado.', 'Yes, it’s such a relaxed stroll.']),
    tm('Las escaleras eléctricas me dan risa: te quedas quietita y ellas te llevan. 😄', 'The escalators make me laugh: you stand still and they carry you. 😄',
      ['Me gusta subir contigo, escalón por escalón.', 'I like riding up with you, step by step.'], ['Son como una alfombra mágica, pero con escalones.', 'They’re like a magic carpet, but with steps.'], ['Sí, son un descansito para los pies.', 'Yes, they’re a little rest for your feet.']),
    tm('Desde aquí huele a cono de galleta recién hecho. Viene de la heladería. 🍦', 'From here it smells like a fresh waffle cone. It’s coming from the ice cream counter. 🍦',
      ['Vamos por uno y lo disfrutamos juntas.', 'Let’s go get one and enjoy it together.'], ['Mi nariz ya se fue sola. Yo la alcanzo.', 'My nose already went ahead. I’ll catch up.'], ['Sí, es un olor muy dulce.', 'Yes, it’s such a sweet smell.']),
  ];

  // los temas de cada una en el centro comercial (las respuestas son tuyas)
  for (const [id, l] of Object.entries({
    amelie: [
      tm('¡En el aparador hay un vestido rosa con moñitos en los hombros! 🎀 Es lo más tierno que he visto.', 'There’s a pink dress with little bows on the shoulders in the window! 🎀 It’s the sweetest thing I’ve ever seen.',
        ['Y a ti te quedaría hermoso.', 'It would look beautiful on you.'], ['Ese vestido grita tu nombre. Lo escuché.', 'That dress is shouting your name. I heard it.'], ['Sí, está muy lindo. Me gustan los moñitos.', 'Yes, it’s so cute. I like the little bows.']),
      tm('Pedí mi helado de fresa con chispitas de colores. Se ve como un pastelito. 🍓', 'I got my strawberry ice cream with rainbow sprinkles. It looks like a little cupcake. 🍓',
        ['Le queda perfecto a alguien tan dulce como tú.', 'Perfect for someone as sweet as you.'], ['Las chispitas están más felices que nadie.', 'The sprinkles are happier than anyone.'], ['Se ve riquísimo. Disfrútalo.', 'It looks delicious. Enjoy it.']),
      tm('Vi un aparador con conejitos de peluche sentados en fila. 🐰 ¡Parecía que esperaban el autobús!', 'I saw a window with plush bunnies sitting in a row. 🐰 They looked like they were waiting for the bus!',
        ['Me encanta cómo ves ternura en todo.', 'I love how you see sweetness in everything.'], ['Seguro van a la heladería. Igual que nosotras.', 'I bet they’re going to the ice cream counter. Just like us.'], ['Qué tierno. Vamos a verlos otra vez.', 'How sweet. Let’s go see them again.']),
      tm('Cuando suena el piano junto a la fuente, me dan ganas de abrazar a todo el mundo. 🫶', 'When the piano plays by the fountain, I want to hug everyone. 🫶',
        ['Empieza conmigo, que yo te abrazo de vuelta.', 'Start with me, I’ll hug you right back.'], ['Hasta a la señora del piano. Sin que deje de tocar.', 'Even the lady at the piano. Without her missing a note.'], ['Sí, es una música muy tierna.', 'Yes, it’s such sweet music.']),
    ],
    giulia: [
      tm('Chisme del centro comercial: la señora de la heladería se sabe el sabor favorito de todas. ¡De todas! 🕵️', 'Mall gossip: the lady at the ice cream counter knows everyone’s favorite flavor. Everyone’s! 🕵️',
        ['Contigo hasta los chismes son tiernos.', 'With you, even gossip is sweet.'], ['Ya sabe el tuyo. Te vio venir desde la fuente.', 'She already knows yours. She saw you coming from the fountain.'], ['Qué bonito que se fije tanto.', 'How lovely that she notices so much.']),
      tm('Mi horóscopo dice que hoy un aparador me va a dar una sorpresa. ¡Las estrellas no mienten! 🔮', 'My horoscope says a shop window will surprise me today. The stars don’t lie! 🔮',
        ['Contigo, cualquier día trae sorpresas bonitas.', 'With you, every day brings lovely surprises.'], ['Seguro es el maniquí que cambió de peinado.', 'It’s probably the mannequin with a new hairdo.'], ['Pues vamos a ver aparadores con calma.', 'Then let’s look at the windows nice and slow.']),
      tm('Vi una maceta divina en un aparador. Doña Rosa se vería como reina ahí. 🌱', 'I saw a gorgeous flowerpot in a window. Lady Rose would look like a queen in it. 🌱',
        ['Y tú la cuidas como a una reina, de verdad.', 'And you really do look after her like a queen.'], ['Doña Rosa ya merece su propio aparador.', 'Lady Rose deserves her own shop window.'], ['Se vería muy bonita, sí.', 'She’d look so pretty, yes.']),
      tm('El momento más dramático: cuando el piano hace una pausa y todo el centro comercial se queda calladito. 🎭', 'The most dramatic moment: when the piano pauses and the whole mall goes quiet. 🎭',
        ['Me encanta verte tan emocionada.', 'I love seeing you so excited.'], ['Y tú siempre aplaudes antes de tiempo.', 'And you always clap too early.'], ['Sí, es un momento muy bonito.', 'Yes, it’s such a lovely moment.']),
    ],
    freja: [
      tm('Me fijo en cómo acomodan los aparadores. Cada uno es como un cuadro. ✏️', 'I notice how they arrange the windows. Each one is like a painting. ✏️',
        ['Me encanta cómo ves las cosas.', 'I love the way you see things.'], ['Yo me fijo en el maniquí que parece dormido.', 'I notice the mannequin that looks asleep.'], ['Sí, tienen muchísimo detalle.', 'Yes, they have so much detail.']),
      tm('Junto a la fuente nadie te pide hablar. Puedo estar callada y escuchar el agua. 🤍', 'By the fountain nobody asks you to talk. I can be quiet and listen to the water. 🤍',
        ['Conmigo nunca es raro. Me gusta tu silencio.', 'It’s never strange with me. I like your quiet.'], ['Yo me callo también. Bueno… lo intento.', 'I’ll be quiet too. Well… I’ll try.'], ['Sí, es un silencio muy cómodo.', 'Yes, it’s a very comfortable quiet.']),
      tm('Hice un dibujito de los maniquíes en mi libreta. Les puse caritas sonrientes. ¿Lo quieres ver? ✨', 'I sketched the mannequins in my notebook. I gave them smiley faces. Want to see? ✨',
        ['Sí, me encantaría. Seguro quedó lindo.', 'Yes, I’d love to. I bet it’s lovely.'], ['Por fin alguien los hace sonreír.', 'Finally someone made them smile.'], ['Claro, enséñamelo con calma.', 'Of course, show me whenever you’re ready.']),
      tm('La luz que entra por el techo de vidrio cae bonito sobre las plantas. Quiero pintarla. 🌿', 'The light coming through the glass roof falls so softly on the plants. I want to paint it. 🌿',
        ['Y yo quiero verte pintarla.', 'And I want to watch you paint it.'], ['Yo poso junto a la planta. Muy quietita.', 'I’ll pose next to the plant. Very still.'], ['Sí, es una luz muy suave.', 'Yes, it’s such gentle light.']),
    ],
    kasia: [
      tm('Sinceramente: venir a ver aparadores también es para arreglarse. Me puse mi falda de cuadritos. 🧐', 'Honestly: coming to look at shop windows is also a reason to dress up. I wore my plaid skirt. 🧐',
        ['Y te ves hermosa, como siempre.', 'And you look beautiful, as always.'], ['Los maniquíes quieren tu falda.', 'The mannequins want your skirt.'], ['Te queda muy bien, se ve muy linda.', 'It looks great on you, so cute.']),
      tm('El vestido verde del aparador tiene mangas abullonadas. Mangas. Abullonadas. 👗', 'The green dress in the window has puffy sleeves. Puffy. Sleeves. 👗',
        ['Algún día vas a diseñar uno igual y te vas a ver hermosa.', 'Someday you’ll design one just like it and look lovely.'], ['Ya sabía que te ibas a quedar pegada a ese vidrio.', 'I knew you’d end up glued to that glass.'], ['Sí, tiene un color muy elegante.', 'Yes, it’s such an elegant color.']),
      tm('Dime la verdad: ¿el maniquí de la izquierda o el de la derecha? Yo digo el del abrigo amarillo, obvio.', 'Tell me the truth: the mannequin on the left or the one on the right? I say the yellow coat, obviously.',
        ['El que tú escojas, porque tienes muy buen ojo.', 'Whichever you pick, you have such a good eye.'], ['El del medio. Soy diplomática.', 'The one in the middle. I’m a diplomat.'], ['El del abrigo, sí. Se ve muy alegre.', 'The coat one, yes. It looks so cheerful.']),
      tm('Ya estoy armando un outfit en mi cabeza con la blusa de ese aparador y mis botitas cafés. 😌', 'I’m already putting together an outfit in my head with the blouse from that window and my little brown boots. 😌',
        ['Seguro se te ve divino. Tienes mucho estilo.', 'I bet it looks divine on you. You have so much style.'], ['Tu cabeza es el aparador más bonito del centro.', 'Your head is the prettiest window in the mall.'], ['Suena muy lindo. Los colores combinan.', 'Sounds lovely. The colors go well together.']),
    ],
    liesel: [
      tm('Hay macetas con flores en medio de los pasillos. Ya revisé: ninguna es tulipán. 🌷', 'There are flowerpots in the middle of the halls. I already checked: none of them are tulips. 🌷',
        ['Me encanta que veas flores en todos lados.', 'I love that you see flowers everywhere.'], ['Les falta una florista como tú.', 'They need a florist like you.'], ['Igual se ven muy bonitas.', 'They still look so pretty.']),
      tm('Mi abuela me traía a ver aparadores y nos sentábamos junto a la fuente con un helado de vainilla. 💜', 'My grandma used to bring me to look at shop windows and we’d sit by the fountain with a vanilla ice cream. 💜',
        ['Qué bonito que hoy lo vivas conmigo.', 'How lovely that today you’re sharing it with me.'], ['Seguro ella te dejaba la última cucharada.', 'I bet she always left you the last spoonful.'], ['Es un recuerdo muy tierno.', 'That’s such a sweet memory.']),
      tm('Un aparador tiene vestidos con flores bordadas. Reconocí margaritas, lavanda y una rosita. 🌼', 'One window has dresses with embroidered flowers. I spotted daisies, lavender and a little rose. 🌼',
        ['Nadie las reconoce como tú.', 'Nobody spots them like you do.'], ['Eres la detective oficial de flores bordadas.', 'You’re the official embroidered-flower detective.'], ['Qué bonitos detalles.', 'Such lovely details.']),
      tm('Las plantas de aquí están muy bien cuidadas. Me dan ganas de platicar con quien las riega. 🌱', 'The plants here are so well looked after. I want to chat with whoever waters them. 🌱',
        ['Seguro se llevarían de maravilla.', 'I bet you’d get along wonderfully.'], ['Seguro le dices el nombre de cada hoja.', 'You’d probably tell her the name of every leaf.'], ['Sí, se nota el cariño.', 'Yes, you can tell they’re loved.']),
    ],
    saskia: [
      tm('Foto rápida: tú frente a la fuente, con todas las lucecitas atrás. ¡Sonríe! 📸', 'Quick photo: you in front of the fountain, with all the little lights behind you. Smile! 📸',
        ['Solo si sales conmigo en la foto.', 'Only if you’re in the photo with me.'], ['Pongo cara de maniquí. ¿Así?', 'I’m doing my mannequin face. Like this?'], ['Listo. Aquí la luz está muy bonita.', 'Ready. The light is so pretty here.']),
      tm('Llegué temprano para ver el centro comercial vacío, con las luces recién prendidas. ¡Lo logré! 🌅', 'I came early to see the mall empty, with the lights just turned on. I did it! 🌅',
        ['¿Y me guardaste una foto de eso?', 'And did you save me a photo of it?'], ['Eres la campeona oficial de llegar temprano.', 'You’re the official champion of showing up early.'], ['Debió verse muy tranquilo.', 'It must have looked so peaceful.']),
      tm('Aposté conmigo misma a subir por las escaleras normales. Ya voy en las eléctricas. 🤭', 'I bet myself I’d take the regular stairs. I’m already on the escalator. 🤭',
        ['Me subo contigo, no te preocupes.', 'I’ll ride up with you, don’t worry.'], ['Nadie gana esa apuesta. Nadie en la historia.', 'Nobody wins that bet. Nobody in history.'], ['Pasa siempre. Son muy cómodas.', 'It always happens. They’re too comfy.']),
      tm('Desde el último piso se ve todo: la fuente, las plantas, las lucecitas. Quiero fotografiarlo al atardecer. 🎞️', 'From the top floor you can see everything: the fountain, the plants, the little lights. I want to photograph it at sunset. 🎞️',
        ['Y yo quiero estar ahí contigo.', 'And I want to be there with you.'], ['Yo te detengo la mochila. Tú tomas las fotos.', 'I’ll hold the backpack. You take the photos.'], ['Sí, se ve todo muy bonito desde arriba.', 'Yes, everything looks so lovely from up there.']),
    ],
    alina: [
      tm('Hay un piano junto a la fuente y hoy alguien está tocando un vals. Me quedé hipnotizada. 🎹', 'There’s a piano by the fountain and today someone is playing a waltz. I’m mesmerized. 🎹',
        ['Contigo hasta la música suena más bonita.', 'With you, even the music sounds lovelier.'], ['Si te descuidas, terminas bailándolo.', 'Careful, you’ll end up dancing to it.'], ['Qué bonita forma de pasar la tarde.', 'What a lovely way to spend the afternoon.']),
      tm('Me dan muchas ganas de sentarme a tocar ese piano. ¿Me acompañas mientras toco algo suavecito? 🎼', 'I really want to sit and play that piano. Will you stay with me while I play something soft? 🎼',
        ['Sí, me encanta escucharte.', 'Yes, I love listening to you.'], ['Yo paso las hojas. Aunque no haya hojas.', 'I’ll turn the pages. Even if there aren’t any.'], ['Claro, aquí me siento a escucharte.', 'Of course, I’ll sit right here and listen.']),
      tm('El agua de la fuente lleva un ritmito. Ya le inventé una melodía. ¿Te la tarareo? 🎵', 'The fountain water has a little rhythm. I already made up a melody for it. Want me to hum it? 🎵',
        ['Sí, me encanta escucharte tararear.', 'Yes, I love hearing you hum.'], ['Solo si yo hago el ruidito del agua.', 'Only if I get to make the water sounds.'], ['Claro, tararéala despacito.', 'Of course, hum it softly.']),
      tm('En un aparador hay una cajita musical con una bailarina que gira. 🌸 La escuché tres veces.', 'In one window there’s a little music box with a spinning ballerina. 🌸 I listened to it three times.',
        ['Es perfecta para ti. Vamos a escucharla otra vez.', 'It’s perfect for you. Let’s go listen again.'], ['La bailarina ya se mareó. Tú no.', 'The ballerina is dizzy by now. You’re not.'], ['Suena muy tierna.', 'It sounds so sweet.']),
    ],
    mama: [
      tm('Hija, ¿te acuerdas que de chiquita te subías a las escaleras eléctricas agarrada de mi mano?', 'Sweetheart, do you remember holding my hand on the escalators when you were little?',
        ['Porque contigo me sentía segura, mamá. 🤍', 'Because I felt safe with you, Mom. 🤍'], ['Y me quería subir otra vez. Y otra. Y otra. 😂', 'And I wanted to ride again. And again. And again. 😂'], ['Claro que me acuerdo, mamá.', 'Of course I remember, Mom.']),
      tm('Hija, llévate el suéter. Adentro del centro comercial siempre hace fresquito.', 'Sweetheart, bring your sweater. It’s always chilly inside the mall.',
        ['Siempre cuidándome, mamá. 🤍', 'Always looking after me, Mom. 🤍'], ['Ya lo traigo puesto. Y una bufanda. 😂', 'I’m already wearing it. And a scarf. 😂'], ['Sí, mamá. Ya me lo pongo.', 'Yes, Mom. Putting it on now.']),
      tm('Cuando eras chiquita te quedabas pegada a los aparadores, hija. Dejabas la marca de tu nariz en el vidrio.', 'When you were little you’d stick to the shop windows, sweetheart. You left your nose print on the glass.',
        ['Y tú siempre me esperabas con paciencia, mamá. 🤍', 'And you always waited for me so patiently, Mom. 🤍'], ['Era mi firma. Muy artística. 😂', 'That was my signature. Very artistic. 😂'], ['Qué bonito que te acuerdes, mamá.', 'How lovely that you remember, Mom.']),
      tm('Hija, ¿vamos por un helado y nos sentamos junto a la fuente, como antes?', 'Sweetheart, shall we get an ice cream and sit by the fountain, like before?',
        ['Me encantaría, mamá. Eso me llena el corazón. 🤍', 'I’d love that, Mom. That fills my heart. 🤍'], ['Solo si me dejas la galleta del cono. 😂', 'Only if you let me have the cone. 😂'], ['Sí, mamá. Vamos juntas.', 'Yes, Mom. Let’s go together.']),
    ],
    mentora: [
      tm('Mirar sin prisa también es un arte, querida. No todo se tiene que llevar a casa.', 'Looking without hurry is an art too, dear. Not everything has to come home with you.',
        ['Contigo aprendo a disfrutar lo que veo. 🤍', 'With you I’m learning to enjoy what I see. 🤍'], ['Yo me llevo las ideas. Esas no pesan.', 'I take the ideas home. Those weigh nothing.'], ['Lo voy a recordar mientras paseo.', 'I’ll remember that while I stroll.']),
      tm('Un buen aparador es como un cuento, querida. Fíjate en los detalles.', 'A good shop window is like a story, dear. Look at the details.',
        ['Gracias por enseñarme a verlo así. 🤍', 'Thank you for teaching me to see it that way. 🤍'], ['Este cuento es de un maniquí con sombrero.', 'This story is about a mannequin in a hat.'], ['Tiene mucho sentido.', 'That makes a lot of sense.']),
      tm('Las escaleras eléctricas te enseñan algo, querida: a veces está bien dejarse llevar.', 'Escalators teach you something, dear: sometimes it’s fine to let yourself be carried.',
        ['Me ayudas a ver lo bonito de lo sencillo. 🤍', 'You help me see the beauty in simple things. 🤍'], ['Yo me dejo llevar hasta el último piso.', 'I let myself be carried all the way to the top floor.'], ['Sí, a veces hace falta.', 'Yes, sometimes we need that.']),
      tm('Sentarse un rato junto a la fuente también es parte del paseo, querida.', 'Sitting by the fountain for a while is part of the stroll too, dear.',
        ['Y sentarme contigo es lo que más me gusta. 🤍', 'And sitting with you is my favorite part. 🤍'], ['Entonces hoy paseé muchísimo.', 'Then I strolled a whole lot today.'], ['Sí, así se disfruta más.', 'Yes, that way it’s even nicer.']),
    ],
  })) (pz.temaDe[id] = pz.temaDe[id] || {}).centro = l;

  // chat de grupo: invitación al centro comercial (vive en PL.piezas.grupo.plan)
  if (pz.grupo && pz.grupo.plan) {
    pz.grupo.plan.centro = [
      t('¿Centro comercial hoy? Dicen que cambiaron los aparadores y que el piano de la fuente suena bonito. ✨', 'Mall today? They say the windows are all new and the piano by the fountain sounds lovely. ✨'),
      t('¡Plan! Tarde de aparadores: escaleras eléctricas, un heladito y mirar vestidos sin prisa. ¿Quién viene? 🍦', 'Plan! Window-shopping afternoon: escalators, a little ice cream and looking at dresses with no hurry. Who’s in? 🍦'),
    ];
  }

  // pláticas sobre lo que acaban de hacer en el centro comercial (se suman a las que ya hay)
  pz.temaAct = pz.temaAct || {};
  Object.assign(pz.temaAct, {
    verAparadores: [
      tm('¿Qué tal los aparadores? Se te nota la carita de ilusión. 👀', 'How were the shop windows? I can see the excitement on your face. 👀',
        ['Me gustaron mucho, y ahora me gusta más contártelo.', 'I loved them, and now I love telling you about them even more.'], ['Había un maniquí con sombrero de frutas. ¿Cómo no ilusionarme?', 'There was a mannequin in a fruit hat. How could I not be excited?'], ['Muy bonitos. Me dejaron muy tranquila.', 'Really lovely. They left me feeling so calm.']),
      tm('Cuéntame del vestido que más te gustó. Te quedaste un buen rato frente a ese vidrio. 👗', 'Tell me about the dress you liked best. You stood in front of that window for a good while. 👗',
        ['Era azul cielo, y pensé que te encantaría.', 'It was sky blue, and I thought you’d love it.'], ['El vidrio y yo ya somos amigas.', 'The glass and I are friends now.'], ['Era uno lila con florecitas. Muy sencillo.', 'It was a lilac one with little flowers. Very simple.']),
      tm('Mirar aparadores sin prisa es de los paseos más bonitos. ✨', 'Looking at shop windows with no hurry is one of the loveliest strolls. ✨',
        ['Y más si después te lo platico a ti.', 'Even better when I tell you all about it after.'], ['Yo ya me sé todos los maniquíes de memoria.', 'I know all the mannequins by heart now.'], ['Sí, es un paseo muy relajado.', 'Yes, it’s such a relaxed stroll.']),
    ],
    helado: [
      tm('¡Ese helado se ve riquísimo! ¿De qué sabor es? 🍦', 'That ice cream looks delicious! What flavor is it? 🍦',
        ['De fresa. ¿Quieres probarlo?', 'Strawberry. Want a taste?'], ['De todos. Bueno, de tres. Casi todos.', 'All of them. Well, three. Almost all.'], ['De vainilla. Sencillo y rico.', 'Vanilla. Simple and tasty.']),
      tm('Tienes una gotita de helado en la nariz. 😄', 'You have a little drop of ice cream on your nose. 😄',
        ['¿Me la quitas tú?', 'Will you get it for me?'], ['La estoy guardando para después.', 'I’m saving it for later.'], ['Ay, gracias por decirme.', 'Oh, thanks for telling me.']),
      tm('Un helado en cono de galleta, recién servido, es lo mejor del centro comercial. 🍨', 'An ice cream in a waffle cone, freshly served, is the best thing about the mall. 🍨',
        ['Y más si lo disfrutamos juntas.', 'Even better when we enjoy it together.'], ['Después de ver aparadores, claro. Bueno… también antes.', 'After looking at the windows, of course. Well… before it too.'], ['Sí, es un gustito muy rico.', 'Yes, it’s such a nice little treat.']),
    ],
    escaleras: [
      tm('¡Te vi subir y bajar las escaleras eléctricas como cuatro veces! 😄', 'I saw you ride the escalators up and down like four times! 😄',
        ['Es que desde arriba te veía a ti.', 'Because from up top I could see you.'], ['Cinco. La quinta fue de bajada, pero también vale.', 'Five. The fifth was going down, but it still counts.'], ['Sí, es muy relajante dejarse llevar.', 'Yes, it’s so relaxing to just ride along.']),
      tm('Desde las escaleras eléctricas se ve todo desde arriba: la fuente, las plantas, las lucecitas. ✨', 'From the escalators you can see everything from above: the fountain, the plants, the little lights. ✨',
        ['Y lo más bonito era verte abajo saludándome.', 'And the loveliest part was seeing you down below waving at me.'], ['Me sentí como reina en su carroza.', 'I felt like a queen in her carriage.'], ['Sí, desde ahí se ve todo muy bonito.', 'Yes, everything looks so lovely from there.']),
      tm('Subir por las escaleras eléctricas es como un paseíto mágico, ¿verdad? 🎠', 'Riding the escalators is like a little magic ride, isn’t it? 🎠',
        ['Sobre todo si me saludas desde el otro lado.', 'Especially when you wave at me from the other side.'], ['Yo ya pedí que la de bajada sea un tobogán.', 'I already asked for the down one to be a slide.'], ['Sí, es un ratito muy tranquilo.', 'Yes, it’s such a calm little moment.']),
    ],
    aparadoresJuntas: [
      tm('Ver aparadores contigo fue lo mejor. A cada rato me jalabas de la manga para enseñarme algo. 👀', 'Looking at shop windows with you was the best. You kept pulling my sleeve to show me something. 👀',
        ['Es que todo lo bonito te lo quería enseñar a ti.', 'Because I wanted to show you every pretty thing.'], ['Tu manga ya tiene la forma de mi mano.', 'Your sleeve is shaped like my hand now.'], ['Fue un paseo muy bonito juntas.', 'It was such a nice stroll together.']),
      tm('Las dos dijimos «¡ay, qué lindo!» al mismo tiempo frente al aparador de los suéteres. 🧶', 'We both said “aww, so cute!” at the same time in front of the sweater window. 🧶',
        ['Es que nos gustan las cosas igual.', 'Because we like things the same way.'], ['Fue un «ay» en dueto. Muy afinado.', 'It was an “aww” duet. Perfectly in tune.'], ['Sí, se veían muy calientitos.', 'Yes, they looked so cozy.']),
      tm('Nos gustó el mismo aparador: el de los vestidos con flores y las lucecitas. 🌸', 'We loved the same window: the one with the flowery dresses and the little lights. 🌸',
        ['Me encanta que nos gusten las mismas cosas.', 'I love that we like the same things.'], ['Ahora quiero vivir dentro de ese aparador.', 'Now I want to live inside that window.'], ['Sí, era el más bonito de todos.', 'Yes, it was the prettiest of all.']),
    ],
    outfitsJuntas: [
      tm('Armamos un outfit de mentiritas con la falda de un aparador y el suéter de otro. ¡Quedó perfecto! 👗', 'We put together a pretend outfit with the skirt from one window and the sweater from another. It came out perfect! 👗',
        ['Y en mi imaginación te veías hermosa.', 'And in my imagination you looked beautiful.'], ['Somos diseñadoras sin taller. Pero con mucho estilo.', 'We’re designers without a studio. But with lots of style.'], ['Sí, los colores combinaban muy bien.', 'Yes, the colors went together so well.']),
      tm('Tú escogiste el sombrero de flores para mí y yo las botitas rojas para ti. 🤭', 'You picked the flowery hat for me and I picked the little red boots for you. 🤭',
        ['Y te quedan perfectas, aunque sea de mentiritas.', 'And they suit you perfectly, even if it’s just pretend.'], ['Con ese sombrero hasta las plantas te saludan.', 'In that hat even the plants wave at you.'], ['Fue muy divertido imaginarlo.', 'It was so much fun to imagine.']),
      tm('Hicimos un outfit para cada estación: el de otoño con bufanda fue mi favorito. 🍂', 'We made an outfit for every season: the autumn one with the scarf was my favorite. 🍂',
        ['Contigo hasta jugar a vestirnos es especial.', 'With you, even playing dress-up is special.'], ['El de verano tenía tres sombreros. Muy práctico.', 'The summer one had three hats. Very practical.'], ['Sí, el de otoño se veía muy calientito.', 'Yes, the autumn one looked so cozy.']),
    ],

    // ── centro comercial, citas con tu novia ──
    paseoDeLaMano: [
      tm('Amor, no me soltaste la mano en todo el paseo. 💗', 'Love, you didn’t let go of my hand the whole stroll. 💗',
        ['Es que no quería soltarla nunca.', 'Because I never wanted to let go.'], ['Ni para señalar los aparadores. Eso es amor.', 'Not even to point at the windows. That’s love.'], ['Me sentía muy tranquila así, amor.', 'I felt so peaceful like that, love.']),
      tm('Nos vi reflejadas en el vidrio de un aparador, tomadas de la mano. Me encantó esa imagen. 🥰', 'I saw us reflected in a shop window, holding hands. I loved that picture. 🥰',
        ['Es el aparador más bonito de todo el centro.', 'That’s the prettiest window in the whole mall.'], ['Les ganamos a los maniquíes. Por mucho.', 'We beat the mannequins. By a mile.'], ['A mí también, amor. Nos veíamos muy felices.', 'Me too, love. We looked so happy.']),
      tm('Me gustaron los aparadores, pero me gustó más caminar contigo de la mano. 🤍', 'I liked the shop windows, but I liked walking hand in hand with you even more. 🤍',
        ['A mí también, amor. Dame tu mano otra vez.', 'Me too, love. Give me your hand again.'], ['Los aparadores quedaron en segundo lugar. Lo siento, aparadores.', 'The windows came in second place. Sorry, windows.'], ['Fue una tarde muy bonita contigo, amor.', 'It was such a lovely afternoon with you, love.']),
    ],
    heladoDos: [
      tm('Un solo helado con dos cucharitas, amor. Nuestras cucharitas chocaban a cada rato. 🍨', 'One ice cream with two little spoons, love. Our spoons kept bumping into each other. 🍨',
        ['Y cada vez me daba gusto encontrarte.', 'And every time I was happy to find you.'], ['Yo lo hacía a propósito. Ya lo sabes.', 'I was doing it on purpose. You know that.'], ['Fue muy tierno compartirlo así, amor.', 'It was so sweet sharing it like that, love.']),
      tm('Me dejaste la última cucharada. Eso es cariño del bueno. 💗', 'You left me the last spoonful. That’s true love. 💗',
        ['Todas las últimas son para ti, amor.', 'Every last one is yours, love.'], ['Era la más cremosa. Fue un sacrificio enorme.', 'It was the creamiest one. A huge sacrifice.'], ['Quería que tú la disfrutaras, amor.', 'I wanted you to enjoy it, love.']),
      tm('Compartir un helado contigo junto a la fuente es lo más bonito del centro comercial, amor. 💕', 'Sharing an ice cream with you by the fountain is the best thing about the mall, love. 💕',
        ['Y abrazarte después también.', 'And a big hug for you after too.'], ['Tú te comes la fresa y yo te veo feliz.', 'You eat the strawberry part and I watch you be happy.'], ['Me encanta, amor. Ven, recárgate en mi hombro.', 'I love it, love. Come, rest your head on my shoulder.']),
    ],
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
