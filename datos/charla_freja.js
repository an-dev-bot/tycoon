/* Lo que dice Freja: sus temas por lugar, reacciones, despedidas, abrazo, piropo, coqueta (y sus citas). */
(function (root) {
  'use strict';
  const BB = root.BB, PL = BB.PLATICAS, pz = PL.piezas;
  const t = (es, en) => ({ es, en });
  const tm = (es, en, d, c, q) => ({ dice: t(es, en), op: { dulce: t(d[0], d[1]), chistosa: t(c[0], c[1]), tranquila: t(q[0], q[1]) } });
  const o = (tono, es, en, res, ren, broma) => ({ tono, es, en, responde: t(res, ren), ...(broma ? { broma } : {}) });
  const paso = (es, en, ...opciones) => ({ dice: t(es, en), opciones });
  for (const k of ['temaDe', 'reaccionDe', 'despuesDe', 'extranoDe', 'abrazoDe', 'piropoDe', 'coquetaDe', 'temaNovia', 'saludoDe']) pz[k] = pz[k] || {};
  pz.pareja = pz.pareja || {};
  pz.pareja.termina = pz.pareja.termina || {};
  pz.pareja.regalos = pz.pareja.regalos || {};
  const ID = 'freja';

  pz.temaDe[ID] = {
    cafe: [
      tm('Me gusta cómo se enfría el café despacito mientras dibujo.', 'I like how the coffee cools down slowly while I draw.',
        ['Yo me quedo mirándote dibujar. 💗', 'I just sit and watch you draw. 💗'], ['El mío se enfría en dos minutos, soy muy impaciente.', 'Mine goes cold in two minutes, I’m very impatient.'], ['Es un buen ritmo para la tarde.', 'It’s a good rhythm for the afternoon.']),
      tm('Dibujé la espuma de tu taza. Perdón, me distraje. 🌿', 'I sketched the foam on your cup. Sorry, I got distracted. 🌿',
        ['Qué ternura. Quiero verlo.', 'How sweet. I want to see it.'], ['¿Mi espuma ya es modelo profesional?', 'Is my foam a professional model now?'], ['No te disculpes, me gusta.', 'Don’t apologize, I like it.']),
      tm('Aquí hay un silencio rico, ¿lo sientes? Como en una biblioteca, pero con pan.', 'There’s a nice quiet here, can you feel it? Like a library, but with bread.',
        ['Contigo hasta el silencio sabe rico.', 'With you even the quiet tastes good.'], ['Shhh, que las galletas se asustan. 🍪', 'Shhh, the cookies will get scared. 🍪'], ['Sí. Es muy tranquilo.', 'Yes. It’s very peaceful.']),
      tm('Hoy pedí té de jazmín. Huele a primavera.', 'Today I ordered jasmine tea. It smells like spring.',
        ['Déjame olerlo, por favor. 🌼', 'Let me smell it, please. 🌼'], ['Yo huelo a café con canela, la otra estación.', 'I smell like cinnamon coffee, the other season.'], ['Suena a una buena elección.', 'Sounds like a good choice.']),
      tm('La luz de esa ventana está perfecta para dibujar. Solo me falta una hoja.', 'The light from that window is perfect for drawing. I just need a sheet of paper.',
        ['Te presto la servilleta, con cariño.', 'I’ll lend you the napkin, with love.'], ['Dibuja en la servilleta, será arte de café. ☕', 'Draw on the napkin, it’ll be café art. ☕'], ['Aprovecha la luz, se va rápido.', 'Make the most of the light, it goes fast.']),
      tm('A veces vengo solo a mirar a la gente. Cada quien trae una historia en la cara.', 'Sometimes I come just to watch people. Everyone carries a story on their face.',
        ['¿Y qué historia ves en la mía? 💗', 'And what story do you see in mine? 💗'], ['Yo veo a un señor peleando con un cruasán.', 'I see a man fighting with a croissant.'], ['Me gusta imaginarlas contigo.', 'I like imagining them with you.']),
    ],
    parque: [
      tm('Hoy hice mis saludos al sol bajo ese árbol. Tuve muchos pajaritos de público. 🐦', 'Today I did my sun salutations under that tree. I had lots of little birds for an audience. 🐦',
        ['Ojalá hubiera visto. Qué bonito.', 'I wish I’d seen it. How lovely.'], ['¿Aplaudieron o solo piaron?', 'Did they clap or just chirp?'], ['Qué linda forma de empezar el día.', 'What a lovely way to start the day.']),
      tm('Los árboles respiran muy despacio. Estoy aprendiendo de ellos.', 'Trees breathe so slowly. I’m learning from them.',
        ['Y tú de mí, ¿verdad? Jeje.', 'And you learn from me too, right? Hehe.'], ['Yo respiro rápido y a veces con estornudo.', 'I breathe fast and sometimes with a sneeze.'], ['Respiremos así un ratito.', 'Let’s breathe like that for a little while.']),
      tm('Intento dibujar el viento en las hojas, pero no se deja.', 'I’m trying to draw the wind in the leaves, but it won’t let me.',
        ['Seguro te queda hermoso.', 'I’m sure it’ll turn out beautiful.'], ['Pídele permiso al viento. 🍃', 'Ask the wind for permission. 🍃'], ['Quizás basta con mirarlo.', 'Maybe just watching it is enough.']),
      tm('¿Hacemos yoga juntas? Empezamos con la postura del árbol. 🌳', 'Shall we do yoga together? We start with tree pose. 🌳',
        ['¡Sí! Me agarro de ti si me caigo.', 'Yes! I’ll hold on to you if I fall.'], ['Yo soy un árbol… con mucho viento. 😂', 'I’m a tree… in a lot of wind. 😂'], ['Me gustaría mucho.', 'I’d really like that.']),
      tm('Ahí anda el pato ladrón. Guarda bien tu pan. 🦆', 'There goes the thief duck. Keep your bread safe. 🦆',
        ['Yo le doy un poquito, pobre.', 'I’ll give him a little, poor thing.'], ['Ese pato ya tiene mi dirección.', 'That duck already has my address.'], ['Lo vigilo con un ojo.', 'I’ll keep one eye on him.']),
      tm('Me gusta sentarme descalza en el pasto y no pensar en nada.', 'I like sitting barefoot on the grass and thinking about nothing.',
        ['Me siento contigo, descalza también.', 'I’ll sit with you, barefoot too.'], ['Yo pienso en todo, hasta en las hormigas. 🐜', 'I think about everything, even the ants. 🐜'], ['Qué buen plan de tarde.', 'What a good plan for the afternoon.']),
    ],
    probador: [
      tm('Me gustan las telas suaves, como el lino. Respiran contigo.', 'I like soft fabrics, like linen. They breathe with you.',
        ['Y a ti te quedan hermosas.', 'And they look beautiful on you.'], ['Yo respiro mejor con elástico. 😂', 'I breathe better with stretch fabric. 😂'], ['El lino es muy agradable.', 'Linen is really nice.']),
      tm('No sé escoger ropa. Elijo los colores como si fueran pintura.', 'I never know how to pick clothes. I choose colors as if they were paint.',
        ['Entonces hoy eres un cuadro hermoso.', 'Then today you’re a beautiful painting.'], ['Yo elijo como si fuera lotería. 🎲', 'I choose as if it were a lottery. 🎲'], ['Me parece una buena forma.', 'That sounds like a good way.']),
      tm('Este verde salvia parece una acuarela. ¿Me lo pruebo?', 'This sage green looks like a watercolor. Should I try it on?',
        ['Pruébatelo, te va a iluminar.', 'Try it, it’ll light you up.'], ['Sí, y salimos juntas a hacer arte. 🎨', 'Yes, and we’ll walk out together as art. 🎨'], ['Claro, ese color es muy tú.', 'Sure, that color is so you.']),
      tm('Me da un poco de pena salir del probador. Tú ve primero, ¿sí?', 'I get a little shy walking out of the fitting room. You go first, okay?',
        ['Salimos de la mano, juntas.', 'We’ll walk out hand in hand, together.'], ['¡Con pasarela y todo! 💃', 'With a runway and everything! 💃'], ['Está bien, voy yo.', 'Okay, I’ll go.']),
      tm('Este cuello me recuerda a un dibujo que hice. Qué casualidad.', 'This collar reminds me of a drawing I made. What a coincidence.',
        ['¡Tienes que enseñármelo!', 'You have to show it to me!'], ['Eres la diseñadora y no lo sabías.', 'You’re the designer and you didn’t know it.'], ['Qué bonito cuando pasa eso.', 'It’s lovely when that happens.']),
      tm('Normalmente uso ropa de yoga, pero hoy me dieron ganas de arreglarme. 🌿', 'I usually wear yoga clothes, but today I felt like dressing up. 🌿',
        ['Hoy te ves hermosa, de verdad.', 'You look gorgeous today, truly.'], ['Aquí viene la nueva Freja. ✨', 'Here comes the new Freja. ✨'], ['Te sienta muy bien.', 'It suits you very well.']),
    ],
    salon: [
      tm('Aquí huele a lavanda. Me da un sueño bonito.', 'It smells like lavender in here. It makes me sleepy in a nice way.',
        ['Apóyate en mi hombro si quieres.', 'Lean on my shoulder if you like.'], ['No te duermas con el esmalte puesto. 😴', 'Don’t fall asleep with the polish on. 😴'], ['Es un olor muy calmante.', 'It’s a very calming scent.']),
      tm('Quiero pintarme una sola uña de azul cielo. Solo una, como detalle.', 'I want to paint just one nail sky blue. Only one, as a little detail.',
        ['Qué idea tan linda. 💙', 'What a sweet idea. 💙'], ['Yo me pinto nueve y dejo una libre. 😂', 'I’ll paint nine and leave one bare. 😂'], ['Me parece perfecto.', 'That sounds perfect.']),
      tm('Cuando me peinan cierro los ojos y escucho. Es como meditar.', 'When someone does my hair I close my eyes and listen. It’s like meditating.',
        ['Yo me quedo a tu lado, calladita.', 'I’ll stay beside you, nice and quiet.'], ['Yo medito pensando en qué voy a cenar.', 'I meditate thinking about what to have for dinner.'], ['Se siente muy en paz.', 'It feels very peaceful.']),
      tm('Mis manos siempre andan manchadas de tinta. Hoy merecen mimos.', 'My hands are always stained with ink. Today they deserve some pampering.',
        ['Tus manos hacen cosas hermosas.', 'Your hands make beautiful things.'], ['Son manos de artista, con toda su mancha.', 'They’re artist’s hands, stains and all.'], ['Se las ve cansadas. Descansen, manos.', 'They look tired. Rest up, hands.']),
      tm('Me gustaría un peinado nuevo, pero mi chongo y yo somos inseparables.', 'I’d love a new hairstyle, but my bun and I are inseparable.',
        ['Tu chongo te queda hermoso.', 'Your bun looks lovely on you.'], ['Pobre chongo, qué pegajosa eres. 😂', 'Poor bun, you’re so clingy. 😂'], ['Si te sientes bien así, perfecto.', 'If you feel good like that, perfect.']),
      tm('Voy a pedir el esmalte color nube. Se parece al cielo de mi dibujo.', 'I’m going to ask for the cloud-colored polish. It looks like the sky in my drawing.',
        ['Yo quiero uno igual, para estar a juego.', 'I want the same one, so we match.'], ['Uñas de nube, ahora sí ando en las nubes. ☁️', 'Cloud nails, now I’m really in the clouds. ☁️'], ['Qué lindo nombre para un color.', 'What a lovely name for a color.']),
    ],
    telefono: [
      tm('Acabo de terminar un dibujo. No sé si me gusta, pero lo terminé. 🌿', 'I just finished a drawing. I don’t know if I like it, but it’s done. 🌿',
        ['¡Mándame una foto! Seguro es hermoso.', 'Send me a photo! I’m sure it’s beautiful.'], ['Terminar ya es un logro, aplausos. 👏', 'Finishing is already an achievement, applause. 👏'], ['Terminarlo es lo importante.', 'Finishing it is what matters.']),
      tm('Hice yoga con la lluvia de fondo. Qué paz.', 'I did yoga with the rain in the background. So peaceful.',
        ['Me imagino lo bonito que se escuchaba.', 'I can imagine how lovely it sounded.'], ['Yo con lluvia solo hago siesta. 😂', 'With rain I only take naps. 😂'], ['Suena a una mañana perfecta.', 'Sounds like a perfect morning.']),
      tm('Hoy me manché el suéter de acuarela. Ahora es un suéter de arte.', 'I got watercolor on my sweater today. Now it’s an art sweater.',
        ['Te queda más bonito así.', 'It looks even prettier that way.'], ['Edición limitada, firmada por Freja. ✍️', 'Limited edition, signed by Freja. ✍️'], ['Las manchas cuentan historias.', 'Stains tell stories.']),
      tm('Estoy viendo el atardecer desde mi ventana. Luego te lo dibujo. 🌅', 'I’m watching the sunset from my window. I’ll draw it for you later. 🌅',
        ['Qué lindo detalle. Gracias.', 'What a lovely gesture. Thank you.'], ['Dibújalo con el pato ladrón en una esquina. 🦆', 'Draw it with the thief duck in a corner. 🦆'], ['Lo voy a esperar con ganas.', 'I’ll look forward to it.']),
      tm('No me da sueño todavía. ¿Tú qué haces?', 'I’m not sleepy yet. What are you up to?',
        ['Pensando en ti, y en nada más.', 'Thinking of you, and nothing else.'], ['Planeando cómo vencer al pato. 🦆', 'Planning how to defeat the duck. 🦆'], ['Aquí, descansando. Platícame.', 'Here, resting. Tell me about it.']),
      tm('Hoy vi una nube con forma de pato. Pensé en ti. ☁️', 'Today I saw a cloud shaped like a duck. I thought of you. ☁️',
        ['Qué bonito que pienses en mí.', 'It’s lovely that you think of me.'], ['Seguro era el mismo ladrón, pero en el cielo.', 'It must’ve been the same thief, but in the sky.'], ['Me hubiera gustado verla contigo.', 'I’d have liked to see it with you.']),
    ],
  };

  pz.reaccionDe[ID] = {
    gusta: [
      t('Justo eso quería oír. Qué bien nos entendemos. 🌿', 'That’s exactly what I wanted to hear. We understand each other so well. 🌿'),
      t('Me encanta cómo lo dices. Tan tranquila.', 'I love how you say it. So calm.'),
      t('Contigo todo se acomoda, ¿sabías?', 'With you everything falls into place, did you know?'),
      t('Gracias. Me dejas el corazón en paz.', 'Thank you. You leave my heart at peace.'),
      t('Eso fue como un respiro bonito. 🍃', 'That was like a lovely deep breath. 🍃'),
      t('Qué suerte haberte encontrado en esa banca.', 'How lucky I am to have found you on that bench.'),
      t('Siento que no tengo que explicar nada contigo. Me gusta.', 'I feel like I don’t have to explain anything with you. I like that.'),
      t('Hablamos poquito y aun así llega todo. 🌿', 'We talk little and yet it all gets across. 🌿'),
    ],
    otra: [
      t('Jaja, me hiciste sonreír. 🌿', 'Haha, you made me smile. 🌿'),
      t('Qué bonito lo que dices.', 'That’s such a lovely thing to say.'),
      t('Me gusta cómo eres tú, siempre.', 'I like how you are, always.'),
      t('Ay, me caíste bien desde el primer día, ¿eh?', 'You know, I liked you from the very first day.'),
      t('Me dejaste con ganas de dibujarte así, riendo.', 'You’ve made me want to draw you just like this, laughing.'),
      t('Qué lindura. Gracias por contármelo.', 'How sweet. Thank you for telling me.'),
      t('Contigo hasta lo chiquito se vuelve bonito.', 'With you even the small things turn lovely.'),
      t('Me alegraste la tarde. De verdad. 🌿', 'You brightened my afternoon. Really. 🌿'),
    ],
  };

  pz.despuesDe[ID] = [
    t('Qué bonito día. Gracias por salir conmigo. 🌿', 'What a lovely day. Thank you for going out with me. 🌿'),
    t('Llegué a casa y me quedé dibujando lo de hoy. Salió bonito.', 'I got home and sat drawing today. It came out lovely.'),
    t('Todavía me dura la sonrisa de la tarde.', 'The smile from this afternoon is still with me.'),
    t('Gracias por no tener prisa conmigo. Me hace muy bien.', 'Thank you for never rushing me. It does me so much good.'),
    t('Hoy me sentí en paz. Contigo se me hace fácil. 🍃', 'I felt at peace today. With you it’s easy. 🍃'),
    t('Buenas noches. Hoy soñaré con nuestro paseo. 🌙', 'Good night. Tonight I’ll dream about our outing. 🌙'),
  ];

  pz.extranoDe[ID] = [
    t('Hace días que no te veo. ¿Salimos un ratito? 🌿', 'It’s been days since I saw you. Shall we go out for a bit? 🌿'),
    t('Te extraño. Mi banca está muy vacía sin ti.', 'I miss you. My bench feels so empty without you.'),
    t('Dibujé tu silueta sin querer. Ya te extraño. ✏️', 'I drew your silhouette without meaning to. I miss you already. ✏️'),
    t('Hoy el pato se robó mi pan y no tuve con quién reírme. 🦆', 'The duck stole my bread today and I had no one to laugh with. 🦆'),
    t('¿Cómo estás? Pienso en ti. Cuando quieras, aquí estoy.', 'How are you? I’m thinking of you. Whenever you want, I’m here.'),
    t('Se me antoja un café contigo y un silencio bonito. ☕', 'I’m craving a coffee with you and a nice quiet. ☕'),
  ];

  pz.abrazoDe[ID] = [
    t('Mmm… qué abrazo tan calientito. 🌿', 'Mmm… what a warm hug. 🌿'),
    t('Me gusta tu abrazo. Se siente como casa.', 'I like your hug. It feels like home.'),
    t('Ay… gracias. Me hacía falta uno así.', 'Oh… thank you. I needed one like this.'),
    t('Quédate un ratito más, ¿sí? Respiremos juntas.', 'Stay a little longer, okay? Let’s breathe together.'),
  ];

  pz.piropoDe[ID] = [
    t('Gracias… me puse roja, ¿se nota? 🙈', 'Thank you… I’m blushing, can you tell? 🙈'),
    t('Qué bonito me lo dices. Lo voy a guardar.', 'That’s so lovely of you to say. I’ll keep it.'),
    t('No sé qué decir… pero me hiciste feliz. 🌿', 'I don’t know what to say… but you made me happy. 🌿'),
    t('Tú también eres hermosa. Aunque yo hablo poquito, lo pienso.', 'You’re beautiful too. I speak little, but I think it.'),
  ];

  pz.coquetaDe[ID] = [
    t('¿Me estás coqueteando? 😳 …Me gusta.', 'Are you flirting with me? 😳 …I like it.'),
    t('Ay… me dejaste sin palabras. Y eso que hablo poquito. 🙈', 'Oh… you left me speechless. And I barely talk anyway. 🙈'),
    t('Se me aceleró el corazón. Respiro, respiro… 🍃', 'My heart sped up. Breathing, breathing… 🍃'),
    t('Me sonrojé hasta las pecas. 😊', 'I blushed all the way to my freckles. 😊'),
    t('Dibujaría este momento, pero me tiembla la mano. 🌿', 'I’d draw this moment, but my hand is shaking. 🌿'),
    t('Eso fue muy lindo. Dilo otra vez, bajito. 💙', 'That was very sweet. Say it again, softly. 💙'),
  ];

  pz.pareja.termina[ID] = t(
    'Gracias por decírmelo con calma y con cariño. Seguimos siendo amigas, ¿sí? Siempre habrá un lugar para ti en mi banca. 🌿',
    'Thank you for telling me so calmly and kindly. We’re still friends, okay? There’ll always be a spot for you on my bench. 🌿');

  pz.pareja.regalos[ID] = [
    { nombre: t('Un dibujo de las dos en la banca', 'A drawing of us on the bench'), dice: t('Nos dibujé en nuestra banca. Para que te acuerdes del primer día. 🌿', 'I drew us on our bench. So you remember the first day. 🌿') },
    { nombre: t('Una acuarela pintada con café', 'A coffee-painted watercolor'), dice: t('Pinté esto con café, como aquella vez. Huele rico. ☕🎨', 'I painted this with coffee, like that time. It smells nice. ☕🎨') },
    { nombre: t('Una piedrita con forma de corazón', 'A heart-shaped pebble'), dice: t('La encontré en el parque. Pensé en ti de inmediato. 🤍', 'I found it at the park. I thought of you right away. 🤍') },
    { nombre: t('Una hoja prensada del árbol favorito', 'A pressed leaf from our favorite tree'), dice: t('Es del árbol donde hacemos yoga. La guardé para ti. 🍃', 'It’s from the tree where we do yoga. I saved it for you. 🍃') },
    { nombre: t('La pluma del pato ladrón', 'The thief duck’s feather'), dice: t('Se le cayó una pluma al pato. Te la traje, como trofeo. 🦆', 'The duck dropped a feather. I brought it to you, as a trophy. 🦆') },
  ];

  /* ---------- sus citas ---------- */
  Object.assign(PL.escritas, {
    'freja.cita': { pasos: [
      paso('Hola… ¿esto es una cita? Traje mi cuaderno, pero creo que hoy prefiero mirarte. 🌿', 'Hi… is this a date? I brought my sketchbook, but I think I’d rather look at you today. 🌿',
        o('dulce', 'Sí, es una cita. Y te ves hermosa.', 'Yes, it’s a date. And you look lovely.', 'Gracias… se me aceleró el corazón. 🙈', 'Thank you… my heart sped up. 🙈'),
        o('chistosa', 'Cita oficial, con cuaderno y todo.', 'Official date, sketchbook and all.', 'Jaja, entonces dibujo tu cara de nervios.', 'Haha, then I’ll draw your nervous face.'),
        o('tranquila', 'Sí. Tenía muchas ganas de invitarte.', 'Yes. I really wanted to ask you out.', 'Yo también esperaba que lo hicieras.', 'I was hoping you would.')),
      paso('Estoy un poquito nerviosa. Me tiemblan las manos, y las manos son lo mío.', 'I’m a little nervous. My hands are shaking, and hands are my thing.',
        o('dulce', 'Yo también. Pero son nervios bonitos.', 'Me too. But it’s the nice kind of nervous.', 'Sí… los más lindos. 💙', 'Yes… the loveliest kind. 💙'),
        o('chistosa', 'Yo ya tiré mi té dos veces.', 'I’ve already spilled my tea twice.', 'Jaja, qué alivio. No soy la única.', 'Haha, what a relief. I’m not the only one.'),
        o('tranquila', 'Respiremos juntas, despacito.', 'Let’s breathe together, slowly.', 'Ya me siento mejor contigo.', 'I already feel better with you.')),
      paso('Me gustó mucho. ¿Podemos tener otra cita pronto? 🌿', 'I liked this so much. Can we have another date soon? 🌿',
        o('dulce', 'Todas las que quieras.', 'As many as you want.', 'Entonces ya quiero la próxima. 💙', 'Then I already want the next one. 💙'),
        o('chistosa', 'Solo si dibujas al pato ladrón de fondo.', 'Only if you draw the thief duck in the background.', 'Jaja, será el invitado sorpresa. 🦆', 'Haha, he’ll be the surprise guest. 🦆'),
        o('tranquila', 'Sí, me encantaría.', 'Yes, I’d love that.', 'Qué bonito. Te escribo mañana.', 'Lovely. I’ll text you tomorrow.')),
    ] },
    'freja.si': { pasos: [
      paso('Te veo con cara de querer decirme algo. Te escucho. 🌿', 'You look like you want to tell me something. I’m listening. 🌿',
        o('dulce', '¿Quieres ser mi novia, Freja?', 'Will you be my girlfriend, Freja?', 'Sí. Sí, quiero. 💙', 'Yes. Yes, I do. 💙'),
        o('chistosa', 'Propuesta oficial: ¿novias, con pato incluido?', 'Official proposal: girlfriends, duck included?', 'Jaja, sí. Acepto con todo y pato. 🦆', 'Haha, yes. I accept, duck and all. 🦆'),
        o('tranquila', 'Me gustas mucho. ¿Quieres ser mi novia?', 'I like you a lot. Will you be my girlfriend?', 'Sí. Lo estaba esperando, en silencio.', 'Yes. I was hoping for it, quietly.')),
      paso('Creo que voy a dibujar este momento toda la noche. No me va a salir, pero lo voy a intentar.', 'I think I’ll draw this moment all night. It won’t come out right, but I’ll try.',
        o('dulce', 'Me encantaría verlo cuando esté listo.', 'I’d love to see it when it’s ready.', 'Serás la primera. Siempre. 🌿', 'You’ll be the first. Always. 🌿'),
        o('chistosa', 'Ponme guapa, que soy tu novia.', 'Make me look good, I’m your girlfriend.', 'Jaja, no necesito exagerar nada.', 'Haha, I don’t need to exaggerate anything.'),
        o('tranquila', 'Tómate el tiempo que quieras.', 'Take all the time you want.', 'Contigo no tengo prisa.', 'With you I’m never in a rush.')),
      paso('¿Me tomas de la mano? Un ratito. Para que sea real. 🌿', 'Will you hold my hand? Just for a little while. So it feels real. 🌿',
        o('dulce', 'Toda la tarde, si quieres. 💗', 'All afternoon, if you want. 💗', 'Es el mejor día de todos. 💙', 'It’s the best day of all. 💙'),
        o('chistosa', 'Mano, abrazo y chongo incluidos.', 'Hand, hug and bun included.', 'Jaja, el chongo no se toca.', 'Haha, the bun is off-limits.'),
        o('tranquila', 'Claro. Aquí estoy.', 'Of course. I’m here.', 'Gracias. Se siente tan bien.', 'Thank you. It feels so right.')),
    ] },
    'freja.todavia': { pasos: [
      paso('Ay… todavía no, pero me encantas, de verdad. Necesito ir despacito. 🌿', 'Oh… not yet, but I really like you, truly. I need to go slowly. 🌿',
        o('dulce', 'Está bien. Me encanta ir a tu paso.', 'That’s okay. I love going at your pace.', 'Gracias por entenderme. 💙', 'Thank you for understanding me. 💙'),
        o('chistosa', 'Despacito, como tortuga con chongo.', 'Slowly, like a turtle with a bun.', 'Jaja, una tortuga muy artística.', 'Haha, a very artistic turtle.'),
        o('tranquila', 'No hay prisa. Aquí sigo.', 'No rush. I’m still here.', 'Eso me da mucha paz.', 'That gives me so much peace.')),
      paso('Es que cuando algo me importa mucho, lo cuido con calma. Y tú me importas.', 'It’s that when something matters a lot to me, I treat it gently. And you matter to me.',
        o('dulce', 'Qué bonito que lo digas así.', 'It’s lovely that you say it like that.', 'Es la verdad. Siempre. 🌿', 'It’s the truth. Always. 🌿'),
        o('chistosa', 'Soy como una planta delicada, entiendo.', 'I’m like a delicate plant, I get it.', 'Jaja, la más bonita del jardín.', 'Haha, the prettiest in the garden.'),
        o('tranquila', 'Gracias por decírmelo. Lo entiendo.', 'Thank you for telling me. I understand.', 'Gracias a ti por esperarme.', 'Thank you for waiting for me.')),
      paso('Seguimos teniendo citas bonitas, ¿sí? Yo traigo el cuaderno.', 'We keep having lovely dates, okay? I’ll bring the sketchbook.',
        o('dulce', 'Todas las que quieras.', 'As many as you want.', 'Qué suerte tengo. 💙', 'I’m so lucky. 💙'),
        o('chistosa', 'Yo traigo galletas para el pato.', 'I’ll bring cookies for the duck.', 'Jaja, eso lo convertirá en amigo.', 'Haha, that’ll make him a friend.'),
        o('tranquila', 'Claro que sí.', 'Of course.', 'Me encantas, ¿sabes? No lo olvides.', 'I really like you, you know? Don’t forget.')),
    ] },
    'freja.celos': { pasos: [
      paso('Te vi con otra chica… No es nada, de verdad. Solo sentí algo raro en el pecho. 🍃', 'I saw you with another girl… It’s nothing, really. I just felt something funny in my chest. 🍃',
        o('dulce', 'Tú eres mi novia, Freja. Solo tú.', 'You’re my girlfriend, Freja. Only you.', 'Lo sé… gracias por decírmelo bonito. 💙', 'I know… thank you for saying it so sweetly. 💙'),
        o('chistosa', '¿Celosa tú? ¿La reina de la calma?', 'Jealous, you? The queen of calm?', 'Jaja, hasta las tranquilas, a veces.', 'Haha, even the calm ones, sometimes.'),
        o('tranquila', 'Es una amiga. Te cuento lo que quieras.', 'She’s a friend. I’ll tell you whatever you want.', 'Gracias. Ya respiré y me siento mejor.', 'Thank you. I took a breath and I feel better.')),
      paso('Dibujé un rato para que se me pasara. Salió un árbol con cara enojada. Me dio risa.', 'I drew for a while to let it pass. I ended up with a tree with a grumpy face. It made me laugh.',
        o('dulce', 'Quiero ver a ese arbolito. Lo adopto.', 'I want to see that little tree. I’ll adopt it.', 'Jaja, te lo regalo. 🌳', 'Haha, I’ll give it to you. 🌳'),
        o('chistosa', 'Ese árbol se parece mucho al pato ladrón.', 'That tree looks a lot like the thief duck.', '¡Jaja! Tienes razón, qué ojo. 🦆', 'Haha! You’re right, what an eye. 🦆'),
        o('tranquila', 'Dibujar siempre te ayuda.', 'Drawing always helps you.', 'Sí. Y platicar contigo también.', 'Yes. And talking with you too.')),
      paso('¿Me das un abrazo? Con eso se me quita. 🌿', 'Can I have a hug? That makes it go away. 🌿',
        o('dulce', 'El más grande del mundo.', 'The biggest one in the world.', 'Ya, ya se me quitó. 💙', 'There, it’s gone. 💙'),
        o('chistosa', 'Abrazo de oso, nivel máximo.', 'Bear hug, max level.', 'Jaja, me dejaste sin aire. 🌿', 'Haha, you took my breath away. 🌿'),
        o('tranquila', 'Claro. Ven.', 'Of course. Come here.', 'Gracias por ser así conmigo.', 'Thank you for being like this with me.')),
    ] },
    'freja.bajo': { pasos: [
      paso('Siento que estuvimos un poco lejos estos días. Me hizo falta tu risa. 🌿', 'I feel like we were a little far apart these days. I missed your laugh. 🌿',
        o('dulce', 'Perdón por no estar. Yo también te extrañé.', 'Sorry I wasn’t around. I missed you too.', 'Gracias por decírmelo. Me alegra. 💙', 'Thank you for telling me. I’m glad. 💙'),
        o('chistosa', 'Me desaparecí como pato en invierno.', 'I vanished like a duck in winter.', 'Jaja, pero ya volviste. 🦆', 'Haha, but you’re back now. 🦆'),
        o('tranquila', 'Tienes razón. Quiero estar más.', 'You’re right. I want to be around more.', 'Qué bonito. Yo también.', 'That’s lovely. Me too.')),
      paso('No estoy enojada, ¿eh? Solo quería decírtelo, con calma.', 'I’m not upset, okay? I just wanted to tell you, calmly.',
        o('dulce', 'Gracias por ser tan buena conmigo.', 'Thank you for being so good to me.', 'Contigo es fácil. 🌿', 'With you it’s easy. 🌿'),
        o('chistosa', 'Prometo salir más seguido contigo.', 'I promise to go out with you more often.', 'Jaja, lo anoto en mi cuaderno.', 'Haha, I’ll write it in my sketchbook.'),
        o('tranquila', 'Lo sé. Lo hablamos con calma.', 'I know. We’ll talk it through calmly.', 'Así me gusta.', 'That’s how I like it.')),
      paso('¿Salimos mañana a dibujar al parque? Sin prisa, como siempre.', 'Shall we go draw at the park tomorrow? No rush, like always.',
        o('dulce', 'Sí, y llevo té para las dos.', 'Yes, and I’ll bring tea for both of us.', 'Perfecto. Te espero en la banca. 🌿', 'Perfect. I’ll wait for you on the bench. 🌿'),
        o('chistosa', 'Voy, pero no dibujo patos.', 'I’ll come, but I’m not drawing ducks.', 'Jaja, el pato igual saldrá.', 'Haha, the duck will show up anyway.'),
        o('tranquila', 'Claro que sí.', 'Of course.', 'Gracias. Nos hace bien.', 'Thank you. It does us good.')),
    ] },
    'freja.aniversario': { pasos: [
      paso('Hoy cumplimos un mes. 🌿 Hice un dibujito por cada cita. Mira.', 'Today it’s been one month. 🌿 I made a little drawing for every date. Look.',
        o('dulce', 'Es lo más bonito que me han regalado.', 'It’s the loveliest thing anyone’s given me.', 'Es para que nos recuerdes. 💙', 'It’s so you remember us. 💙'),
        o('chistosa', 'Necesito un museo para colgarlos.', 'I need a museum to hang them in.', 'Jaja, en tu cuarto cabe uno chiquito.', 'Haha, a small one fits in your room.'),
        o('tranquila', 'Feliz aniversario, Freja.', 'Happy anniversary, Freja.', 'Qué bonito llevar este tiempo contigo.', 'How lovely to have this time with you.')),
      paso('¿Te acuerdas de la primera vez que me preguntaste si podías sentarte en mi banca?', 'Remember the first time you asked if you could sit on my bench?',
        o('dulce', 'Fue el mejor lugar para conocerte.', 'It was the best place to meet you.', 'Mi banca favorita del mundo. 🌿', 'My favorite bench in the world. 🌿'),
        o('chistosa', 'Casi me siento encima del pato.', 'I almost sat on top of the duck.', 'Jaja, el pato lo sigue negando. 🦆', 'Haha, the duck still denies it. 🦆'),
        o('tranquila', 'Me acuerdo de todo.', 'I remember all of it.', 'Yo también. Cada detalle.', 'Me too. Every detail.')),
      paso('Por muchos meses más, ¿sí? Con yoga, dibujos y silencios bonitos.', 'To many more months, okay? With yoga, drawings and nice quiet.',
        o('dulce', 'Muchos, muchos más.', 'Many, many more.', '🌿💙', '🌿💙'),
        o('chistosa', 'Y con muchos más patos ladrones.', 'And lots more thief ducks.', '¡Prometido! Jaja.', 'Promised! Haha.'),
        o('tranquila', 'Sí. Contigo, sí.', 'Yes. With you, yes.', 'Te quiero mucho. 🌿', 'I care about you so much. 🌿')),
    ] },
  });

  /* En casa de la jugadora (su depa) y mudarse juntas. */
  pz.temaDe[ID].casa = [
    tm('Tu depa se siente tibio. Como si las paredes te abrazaran. 🌿', 'Your place feels warm. Like the walls are hugging you. 🌿',
      ['Es que hoy viniste tú. 💗', 'That’s because you came today. 💗'], ['Son paredes muy cariñosas, ya las conocerás.', 'They’re very affectionate walls, you’ll get to know them.'], ['Qué bueno que se sienta así.', 'I’m glad it feels that way.']),
    tm('Tus plantas están contentas. Se nota en cómo estiran las hojas.', 'Your plants are happy. You can tell by how they stretch their leaves.',
      ['Les hablo todas las mañanas.', 'I talk to them every morning.'], ['Les pongo música. Una es muy fan del jazz. 🌱', 'I play them music. One is a huge jazz fan. 🌱'], ['Les da bien la luz de aquí.', 'They get good light here.']),
    tm('¿Puedo sentarme en el suelo, junto a la ventana? Ahí dibujo mejor.', 'Can I sit on the floor by the window? I draw better there.',
      ['Claro, te llevo una cobija.', 'Of course, I’ll bring you a blanket.'], ['Es tu silla oficial desde hoy. 🪟', 'It’s your official chair from today on. 🪟'], ['Pues ahí estás perfecta.', 'You look perfect right there.']),
    tm('Preparé té de jazmín en tu cocina. Espero que no te moleste que la use.', 'I made jasmine tea in your kitchen. I hope you don’t mind me using it.',
      ['Esta cocina también es tuya.', 'This kitchen is yours too.'], ['Mientras no uses mis tazas buenas. Mentira, úsalas. 😂', 'As long as you don’t use my good mugs. Kidding, use them. 😂'], ['Huele rico, gracias.', 'It smells lovely, thank you.']),
    tm('Hagamos una tarde de peli con cobija y sin hacer nada más. 🎬', 'Let’s have a movie afternoon with a blanket and nothing else. 🎬',
      ['La mejor idea del mundo.', 'The best idea in the world.'], ['Yo pongo la peli, tú pones el pato. 🦆', 'I’ll pick the movie, you bring the duck. 🦆'], ['Me gusta el plan.', 'I like that plan.']),
    tm('Me encanta cómo huele tu casa. A ti, un poquito, y a algo recién hecho.', 'I love how your home smells. Like you, a little, and something freshly made.',
      ['Qué lindo que me lo digas. 💗', 'How lovely of you to say that. 💗'], ['Es el olor a “no he lavado los trastes”. 😅', 'It’s the smell of “I haven’t done the dishes”. 😅'], ['Gracias, a mí también me gusta.', 'Thank you, I like it too.']),
  ];
  Object.assign(PL.escritas, {
    'freja.mudanza': { pasos: [
      paso('¿De verdad quieres que viva contigo? Sí. Mil veces sí. 🌿 Estoy tan contenta que no sé dónde poner las manos.', 'Do you really want me to live with you? Yes. A thousand times yes. 🌿 I’m so happy I don’t know where to put my hands.',
        o('dulce', 'Quiero despertar y verte dibujando en la ventana.', 'I want to wake up and see you drawing at the window.', 'Qué bonito me lo pintas. 💙', 'What a lovely picture you paint. 💙'),
        o('chistosa', 'Ponlas aquí, conmigo, como un abrazo.', 'Put them here, with me, like a hug.', 'Jaja, listo. Ya tienen lugar. 🌿', 'Haha, done. They have a place now. 🌿'),
        o('tranquila', 'Me da mucha alegría. Vamos con calma.', 'It makes me very happy. Let’s take it slowly.', 'Sí, sin prisa, como nos gusta.', 'Yes, no rush, just how we like it.')),
      paso('Voy a llevar mi tapete de yoga, mis cuadernos de dibujo y una planta chiquita. ¿Dónde ponemos todo?', 'I’ll bring my yoga mat, my sketchbooks and a little plant. Where should we put everything?',
        o('dulce', 'Tu tapete junto a la ventana, y la planta con las mías.', 'Your mat by the window, and the plant with mine.', 'Así se va a sentir como mi casa también. 💙', 'That way it’ll feel like my home too. 💙'),
        o('chistosa', 'El tapete en la sala. Yo hago yoga contigo, de lejitos. 😂', 'The mat in the living room. I’ll do yoga with you, from far away. 😂', 'Aceptada, aunque seas un árbol con viento.', 'Accepted, even if you’re a tree in the wind.'),
        o('tranquila', 'Lo vamos acomodando juntas.', 'We’ll set it up together.', 'Me gusta cómo suena eso.', 'I like the sound of that.')),
      paso('Y la primera noche, ¿hacemos peli con cobija y té de jazmín? Nuestra primera noche en casa. 🎬', 'And the first night, can we have a movie with a blanket and jasmine tea? Our first night at home. 🎬',
        o('dulce', 'Sí. Una peli, una cobija y tú.', 'Yes. A movie, a blanket and you.', 'Ya estoy lista para acurrucarme contigo. 💙', 'I’m ready to cuddle up next to you. 💙'),
        o('chistosa', 'Con palomitas y sin dormirnos antes del final.', 'With popcorn and no falling asleep before the end.', 'Imposible, pero lo intento. 😂', 'Impossible, but I’ll try. 😂'),
        o('tranquila', 'Suena perfecta. Yo escojo la peli.', 'It sounds perfect. I’ll pick the movie.', 'Trato hecho. Qué ganas.', 'Deal. I can’t wait.')),
    ] },
  });
  /* Parte 7: su cita sorpresa (ella planeó todo). */
  PL.escritas['freja.sorpresa'] = { pasos: [
    paso('Hoy quise darte algo yo. Planeé un rato tranquilo, solo para las dos. 🌿 Estoy un poco nerviosa.', 'Today I wanted to give you something. I planned a quiet moment, just for the two of us. 🌿 I’m a little nervous.',
      o('dulce', 'No te pongas nerviosa, ya me encanta.', 'Don’t be nervous, I already love it.', 'Gracias. Eso me quita el peso. 💙', 'Thank you. That takes the weight off. 💙'),
      o('chistosa', '¿Freja nerviosa? Esto es histórico.', 'Freja, nervous? This is historic.', 'Jaja, apúntalo. Pasa poco. 🌿', 'Haha, write it down. It doesn’t happen often. 🌿'),
      o('tranquila', 'Me gusta todo lo que planeas.', 'I like everything you plan.', 'Entonces vamos despacio. 💙', 'Then let’s go slowly. 💙')),
    paso('Te pinté una acuarela pequeñita: tus manos y las mías. Los dedos me tomaron tres tardes. 🎨', 'I painted you a tiny watercolor: your hands and mine. The fingers took me three afternoons. 🎨',
      o('dulce', 'Es hermosa, Freja.', 'It’s beautiful, Freja.', 'Me alegra. La pinté pensando en ti. 💙', 'I’m glad. I painted it thinking of you. 💙'),
      o('chistosa', 'Mis dedos nunca se vieron tan elegantes.', 'My fingers have never looked so elegant.', 'Les puse un poquito de cariño extra. 😌', 'I gave them a little extra love. 😌'),
      o('tranquila', 'La voy a colgar donde la vea cada día.', 'I’ll hang it where I can see it every day.', 'Qué bonito lugar para ella. 🌿', 'What a lovely place for it. 🌿')),
    paso('También traje té de jazmín. Pensé: un té, un rato de silencio y tú. No necesito más.', 'I also brought jasmine tea. I thought: tea, a little silence, and you. I don’t need anything else.',
      o('dulce', 'Yo tampoco. Contigo me basta.', 'Me neither. You’re all I need.', 'Lo mismo siento yo. 💙', 'I feel the same. 💙'),
      o('chistosa', 'Yo aguanto el silencio… unos dos minutos.', 'I can handle silence… for about two minutes.', 'Jaja, con dos me basta. 🌿', 'Haha, two is plenty. 🌿'),
      o('tranquila', 'Respiremos juntas un ratito.', 'Let’s breathe together for a bit.', 'Sí. Inhala… y aquí estamos. 💙', 'Yes. Breathe in… and here we are. 💙')),
  ] };
})(typeof globalThis !== 'undefined' ? globalThis : this);
