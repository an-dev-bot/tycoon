/* Pláticas del estudio de arte: temas de siempre, los de cada una, el plan del grupo y lo que acaban de hacer ahí. */
(function (root) {
  'use strict';
  const BB = root.BB, PL = BB.PLATICAS, pz = PL.piezas;
  const t = (es, en) => ({ es, en });
  const tm = (es, en, d, c, q) => ({ dice: t(es, en), op: { dulce: t(d[0], d[1]), chistosa: t(c[0], c[1]), tranquila: t(q[0], q[1]) } });
  pz.tema = pz.tema || {};
  pz.temaDe = pz.temaDe || {};

  // temas de siempre en el estudio de arte: lo que dice ella y una respuesta de cada tono
  pz.tema.estudio = [
    tm('Huele a pintura fresca y a barro mojado. Me encanta este olor. 🎨', 'It smells like fresh paint and wet clay. I love this smell. 🎨',
      ['Y contigo aquí huele a tarde bonita.', 'And with you here, it smells like a lovely afternoon.'], ['Yo ya huelo igual. Soy parte del estudio.', 'I already smell the same. I’m part of the studio now.'], ['Sí, es un olor que calma.', 'Yes, it’s such a calming smell.']),
    tm('Mira la tela del piso: tiene manchitas de todos los colores. Parece un cuadro ella solita. 🖌️', 'Look at the floor cloth: it has little splatters of every color. It’s a painting all on its own. 🖌️',
      ['Seguro alguna manchita es de alguien que pintó feliz.', 'I bet some of those splatters came from someone painting happily.'], ['Si le ponemos marco, es la obra más grande del estudio.', 'If we frame it, it’s the biggest piece in the studio.'], ['Es bonito ver todo lo que se ha pintado aquí.', 'It’s lovely to see everything that’s been painted here.']),
    tm('La luz de los ventanales es tan suave que todo se ve como acuarela. ☀️', 'The light from the big windows is so soft everything looks like watercolor. ☀️',
      ['Y tú te ves más bonita con esa luz.', 'And you look even lovelier in that light.'], ['Yo me pongo aquí para volverme acuarela también.', 'I’ll stand right here so I turn into watercolor too.'], ['Es la luz perfecta para pintar con calma.', 'It’s the perfect light for calm painting.']),
    tm('¿Viste los estantes de tacitas y jarroncitos? Cada uno está chueco a su manera. 🏺', 'Did you see the shelves of little mugs and vases? Each one is wonky in its own way. 🏺',
      ['Por eso son tan lindos. Están hechos con cariño.', 'That’s why they’re so sweet. They were made with love.'], ['Ese jarroncito de ahí está chueco con mucho estilo.', 'That little vase over there is wonky with real style.'], ['Me gusta que ninguno sea igual.', 'I like that no two are the same.']),
    tm('La maestra del estudio dice que no hay errores, solo «manchas felices». 😊', 'The studio teacher says there are no mistakes, only “happy splotches.” 😊',
      ['Me encanta. Contigo todo se vuelve feliz.', 'I love that. With you, everything turns happy.'], ['Entonces mi cuadro está lleno de felicidad.', 'Then my painting is full of happiness.'], ['Es una forma muy bonita de verlo.', 'That’s a lovely way to see it.']),
    tm('¿Qué te gusta más: pintar, dibujar o hacer cositas de barro? 🎨', 'What do you like best: painting, drawing or making little clay things? 🎨',
      ['Lo que sea, mientras sea a tu lado.', 'Anything, as long as it’s next to you.'], ['El barro. Ensuciarme las manos es mi talento oculto.', 'Clay. Getting my hands messy is my hidden talent.'], ['Pintar. Me ayuda a pensar despacio.', 'Painting. It helps me think slowly.']),
    tm('El torno da vueltas tan despacito que me dan ganas de mirarlo toda la tarde. 🌀', 'The pottery wheel spins so gently I could watch it all afternoon. 🌀',
      ['Lo miramos juntas, sin prisa.', 'Let’s watch it together, no rush.'], ['Yo lo miré tanto que ya me mareé un poquito.', 'I’ve watched it so long I’m a little dizzy.'], ['Sí, tiene algo que tranquiliza.', 'Yes, there’s something soothing about it.']),
    tm('Traje un delantal para no mancharme… y ya tengo pintura en la nariz. 😅', 'I brought an apron so I wouldn’t get paint on me… and there’s already paint on my nose. 😅',
      ['Te ves adorable así, no te la quites.', 'You look adorable like that, leave it.'], ['Es la moda del estudio. Yo tengo en el codo.', 'It’s studio fashion. I’ve got some on my elbow.'], ['Ven, te ayudo a limpiarla con un trapito.', 'Come here, I’ll help you wipe it off with a little cloth.']),
  ];

  // los temas de cada una en el estudio de arte (las respuestas son tuyas)
  for (const [id, l] of Object.entries({
    amelie: [
      tm('¡Mezclé blanco con rojo y me quedó rosita! 🌸 Es mi color favorito del mundo.', 'I mixed white with red and got pale pink! 🌸 It’s my favorite color in the world.',
        ['Es tan dulce como tú.', 'It’s as sweet as you.'], ['Ahora todo tu cuadro va a ser rosa, ¿verdad?', 'Now your whole painting is going to be pink, right?'], ['Qué bonito tono. Se ve muy suave.', 'What a pretty shade. It looks so soft.']),
      tm('Estoy pintando florecitas en una tacita de barro. 🌼 ¿Le pongo un corazoncito también?', 'I’m painting little flowers on a clay mug. 🌼 Should I add a little heart too?',
        ['Sí, y que sea igual de tierno que tú.', 'Yes, and make it as sweet as you.'], ['Ponle tres. Los corazones nunca sobran.', 'Put three. You can never have too many hearts.'], ['Uno chiquito, junto al asa, se vería lindo.', 'A tiny one by the handle would look lovely.']),
      tm('Quiero hacer un cuadrito para regalártelo. Pero no lo veas hasta que esté listo. 🎀', 'I want to make a little painting to give you. But don’t peek until it’s ready. 🎀',
        ['Prometo esperar. Ya me encanta.', 'I promise to wait. I already love it.'], ['Me tapo los ojos… pero dejo un huequito.', 'I’m covering my eyes… but leaving a tiny gap.'], ['Tómate tu tiempo, no hay prisa.', 'Take your time, there’s no rush.']),
      tm('El barro está fresquito y suavecito. Se siente como hacer pan de mentiritas. 🫶', 'The clay is cool and soft. It feels like making pretend bread. 🫶',
        ['Contigo hasta el barro se siente tierno.', 'With you, even clay feels sweet.'], ['Pero este pan no se come, ¿eh? Te conozco.', 'But this bread isn’t for eating, okay? I know you.'], ['Sí, da mucha calma amasarlo.', 'Yes, kneading it is so calming.']),
    ],
    giulia: [
      tm('Chisme del estudio: alguien pintó un gato con sombrero y nadie sabe quién fue. ¡Misterio! 🕵️', 'Studio gossip: someone painted a cat in a hat and nobody knows who. Mystery! 🕵️',
        ['Contigo hasta el estudio tiene chismes bonitos.', 'With you, even the studio has sweet gossip.'], ['Fui yo. No, mentira. ¿O sí?', 'It was me. Just kidding. Or was it?'], ['Sea quien sea, pinta muy bonito.', 'Whoever it was paints beautifully.']),
      tm('Le voy a hacer una maceta de barro a Doña Rosa. Se merece una casa nueva. 🌱', 'I’m making Lady Rose a clay pot. She deserves a new home. 🌱',
        ['Va a ser la planta más consentida del mundo.', 'She’ll be the most spoiled plant in the world.'], ['Con su nombre grabado, como una reina.', 'With her name carved on it, like a queen.'], ['Qué buena idea. Hazle un hoyito abajo para el agua.', 'Great idea. Make a little hole at the bottom for the water.']),
      tm('Mi horóscopo dice que hoy despierto mi lado artístico. ¡Las estrellas no mienten! 🔮', 'My horoscope says today I awaken my artistic side. The stars don’t lie! 🔮',
        ['Para mí siempre has tenido alma de artista.', 'To me you’ve always had an artist’s soul.'], ['Pues tu lado artístico ya te pintó la mejilla.', 'Well, your artistic side already painted your cheek.'], ['Entonces vamos a pintar con calma.', 'Then let’s paint, nice and calm.']),
      tm('Estoy pintando una escena dramática: una tormenta, un barco y una gaviota muy indignada. 🎭', 'I’m painting a dramatic scene: a storm, a ship and a very offended seagull. 🎭',
        ['Me encanta todo lo que imaginas.', 'I love everything you imagine.'], ['¿Y por qué está indignada la gaviota? Quiero el chisme completo.', 'And why is the seagull offended? I want the full story.'], ['Se ve emocionante. Me gustan esos azules.', 'It looks exciting. I like those blues.']),
    ],
    freja: [
      tm('Siempre dibujo con lápiz. Hoy me atreví con acuarelas y estoy nerviosa. 🌿', 'I always draw in pencil. Today I dared to try watercolors and I’m nervous. 🌿',
        ['Todo lo que tú haces tiene algo especial.', 'Everything you make has something special.'], ['Si se te corre el color, decimos que fue a propósito.', 'If the color runs, we’ll say it was on purpose.'], ['Ve despacito. El agua sabe lo que hace.', 'Go slowly. The water knows what it’s doing.']),
      tm('Estoy haciendo bocetos de la gente que pinta. Todas ponen una cara muy concentrada. ✏️', 'I’m sketching the people who are painting. They all make such focused faces. ✏️',
        ['¿Me dibujas a mí también? Me encantaría.', 'Will you draw me too? I’d love that.'], ['Yo pongo cara de concentrada, pero estoy pensando en galletas.', 'I make a focused face, but I’m thinking about cookies.'], ['Me gusta cómo ves los pequeños detalles.', 'I like how you notice the little details.']),
      tm('Esta luz de ventanal es la que siempre busco para dibujar. Aquí está toda junta. ✨', 'This big-window light is the kind I always look for when I draw. Here it’s all in one place. ✨',
        ['Entonces este estudio está hecho para ti.', 'Then this studio was made for you.'], ['Vamos a mudarnos aquí. Yo traigo un cojín.', 'Let’s move in here. I’ll bring a cushion.'], ['Sí, se siente muy clara y tranquila.', 'Yes, it feels so clear and calm.']),
      tm('Me gusta el barro porque no hay que pensar. Solo las manos y el silencio. 🤍', 'I like clay because you don’t have to think. Just your hands and the quiet. 🤍',
        ['Me gusta acompañarte en ese silencio.', 'I like keeping you company in that quiet.'], ['Mis manos sí piensan. Piensan en desastres.', 'My hands do think. They think about disasters.'], ['Es como tu yoga, pero con las manos.', 'It’s like your yoga, but with your hands.']),
    ],
    kasia: [
      tm('Sinceramente: un delantal con manchas de pintura es el accesorio más chic que existe. 🧐', 'Honestly: an apron with paint stains is the chicest accessory there is. 🧐',
        ['Y a ti te queda como de pasarela.', 'And on you it looks straight off the runway.'], ['Entonces yo voy a la última moda. Mírame la manga.', 'Then I’m wearing the latest trend. Look at my sleeve.'], ['Tiene su encanto, la verdad.', 'It does have its charm, honestly.']),
      tm('Estoy pintando un vestido que diseñé en mi cabeza. Mangas abullonadas, obvio. 👗', 'I’m painting a dress I designed in my head. Puffy sleeves, obviously. 👗',
        ['Algún día te lo vas a poner y te vas a ver hermosa.', 'Someday you’ll wear it and look beautiful.'], ['Ya sabía. Tus mangas tienen fans.', 'I knew it. Your sleeves have fans.'], ['Se ve muy elegante. Me gusta el color.', 'It looks so elegant. I like the color.']),
      tm('Dime la verdad: ¿este verde va con este rosa? Yo digo que sí, pero quiero tu opinión.', 'Tell me the truth: does this green go with this pink? I say yes, but I want your opinion.',
        ['Si tú lo escoges, siempre combina.', 'If you pick it, it always matches.'], ['Combinan tanto que parece sandía.', 'They match so well it looks like watermelon.'], ['Sí, se ven bonitos juntos.', 'Yes, they look lovely together.']),
      tm('Hice un jarroncito de barro. Está chueco, pero chueco con intención. 😌', 'I made a little clay vase. It’s wonky, but wonky on purpose. 😌',
        ['Todo lo que haces tiene tu estilo.', 'Everything you make has your style.'], ['Chueco de diseñadora. Es lo más elegante.', 'Designer wonky. The most elegant kind.'], ['Se ve muy lindo así, con personalidad.', 'It looks lovely like that, with personality.']),
    ],
    liesel: [
      tm('Voy a hacer un florero de barro para la florería. Que las flores tengan una casa hecha a mano. 🌷', 'I’m making a clay vase for the flower shop. So the flowers have a handmade home. 🌷',
        ['Tus flores van a estar felices en algo hecho por ti.', 'Your flowers will be happy in something you made.'], ['Y le pones un letrero: «solo tulipanes educados».', 'And put a sign on it: “polite tulips only.”'], ['Qué bonita idea. Va a quedar lindo en el mostrador.', 'What a lovely idea. It’ll look sweet on the counter.']),
      tm('Estoy pintando un ramo de girasoles. Los pinto de memoria, me los sé de tanto verlos. 🌻', 'I’m painting a bunch of sunflowers. I’m painting them from memory, I know them so well. 🌻',
        ['Se nota cuánto los quieres.', 'You can tell how much you love them.'], ['Ahora ya tienes girasoles que no hay que regar.', 'Now you have sunflowers that don’t need watering.'], ['Se ven llenos de sol. Me gustan mucho.', 'They look full of sunshine. I really like them.']),
      tm('Mi abuela pintaba flores en tazas viejas para que parecieran nuevas. 💜', 'My grandma used to paint flowers on old cups so they’d look new. 💜',
        ['Qué bonito que hoy hagas lo mismo que ella.', 'How lovely that today you’re doing what she did.'], ['Entonces el talento te viene de familia. Qué suerte.', 'So the talent runs in the family. Lucky you.'], ['Es un recuerdo muy tierno.', 'That’s such a sweet memory.']),
      tm('El barro me recuerda a la tierra de las macetas. Me siento como en casa. 🌱', 'The clay reminds me of potting soil. I feel right at home. 🌱',
        ['Contigo, cualquier lugar se siente como casa.', 'With you, anywhere feels like home.'], ['No vas a sembrar nada en tu tacita, ¿verdad?', 'You’re not going to plant something in your little mug, are you?'], ['Tiene sentido. Las dos vienen de la tierra.', 'Makes sense. They both come from the earth.']),
    ],
    saskia: [
      tm('Foto rápida: tú frente al caballete, con el pincel en el aire. ¡No te muevas! 📸', 'Quick photo: you at the easel, brush in the air. Don’t move! 📸',
        ['Solo si después pintamos juntas la foto.', 'Only if we paint the photo together afterward.'], ['Pongo cara de artista famosa. ¿Así?', 'I’m making a famous artist face. Like this?'], ['Listo, pero no te acerques mucho a la pintura.', 'Okay, but don’t get too close to the paint.']),
      tm('Aposté conmigo misma a que terminaba la tacita sin mancharme. Ya perdí. 🤭', 'I bet myself I’d finish the mug without getting messy. I’ve already lost. 🤭',
        ['Así manchadita te ves adorable.', 'You look adorable all messy like that.'], ['Nadie gana esa apuesta. Ni la maestra.', 'Nobody wins that bet. Not even the teacher.'], ['Lo importante es la tacita. Te está quedando bien.', 'What matters is the mug. It’s turning out well.']),
      tm('Llegué temprano para ganar el caballete junto al ventanal. ¡Lo logré! 🌅', 'I came early to get the easel by the big window. I did it! 🌅',
        ['¿Y hay un lugarcito para mí a tu lado?', 'And is there a little spot for me beside you?'], ['Eres la campeona oficial de llegar temprano.', 'You’re the official champion of showing up early.'], ['Qué buen lugar. Con esa luz vas a pintar feliz.', 'Great spot. With that light you’ll paint happily.']),
      tm('Quiero pintar una de mis fotos: la del atardecer en el lago. ¿Me ayudas con los colores? 🎨', 'I want to paint one of my photos: the sunset at the lake. Will you help me with the colors? 🎨',
        ['Claro. Me encanta ver el mundo como tú lo ves.', 'Of course. I love seeing the world the way you see it.'], ['Yo me encargo del naranja. Soy experta en naranja.', 'I’ll handle the orange. I’m an orange expert.'], ['Sí. Empecemos por el cielo, despacito.', 'Yes. Let’s start with the sky, slowly.']),
    ],
    alina: [
      tm('Pintar se parece a tocar el piano: hay colores fuertes y colores que susurran. 🎹', 'Painting is a lot like playing piano: some colors are loud and some whisper. 🎹',
        ['Contigo hasta los colores suenan bonito.', 'With you, even colors sound lovely.'], ['Los míos gritan todos. Es un concierto de rock.', 'Mine all shout. It’s a rock concert.'], ['Qué bonita forma de verlo.', 'What a lovely way to see it.']),
      tm('El torno gira con su propio compás. Si lo escuchas, casi tararea. 🎼', 'The wheel turns with its own rhythm. If you listen, it almost hums. 🎼',
        ['Me gusta escucharlo contigo.', 'I like listening to it with you.'], ['El mío tararea desafinado. Como yo.', 'Mine hums out of tune. Like me.'], ['Sí, es un sonido muy suave.', 'Yes, it’s such a soft sound.']),
      tm('Estoy pintando un piano entre flores. No sé si me quedó bien la tapa. 🌸', 'I’m painting a piano among flowers. I’m not sure I got the lid right. 🌸',
        ['A mí me parece perfecto, como cuando tocas.', 'It looks perfect to me, like when you play.'], ['Si se ve raro, decimos que es un piano mágico.', 'If it looks odd, we’ll say it’s a magic piano.'], ['Se ve muy bien. Las flores le quedan lindas.', 'It looks great. The flowers suit it.']),
      tm('Hice una tacita para mi té de antes de los conciertos. Ahora los nervios van a tener casa. 🍵', 'I made a little mug for my pre-concert tea. Now my nerves will have a home. 🍵',
        ['Ojalá te dé mucha calma cada vez que la uses.', 'I hope it brings you lots of calm every time you use it.'], ['Los nervios van a estar muy cómodos ahí.', 'Your nerves will be very comfy in there.'], ['Qué bonito detalle para ti misma.', 'What a sweet thing to make for yourself.']),
    ],
    mama: [
      tm('Hija, ¿te acuerdas de cuando de niña pintaste la pared de la cocina con crayones?', 'Sweetheart, do you remember when you were little and drew on the kitchen wall with crayons?',
        ['Y tú lo dejaste un tiempito porque te gustaba, mamá. 🤍', 'And you left it there a while because you liked it, Mom. 🤍'], ['Era un mural. Yo era una artista incomprendida. 😂', 'It was a mural. I was a misunderstood artist. 😂'], ['Claro que me acuerdo, mamá.', 'Of course I remember, Mom.']),
      tm('Hija, hazme una tacita de barro. La voy a usar todas las mañanas.', 'Sweetheart, make me a little clay mug. I’ll use it every morning.',
        ['Con todo mi cariño, mamá. 🤍', 'With all my love, Mom. 🤍'], ['Va a estar chueca, pero el café sabe igual. 😂', 'It’ll be wonky, but the coffee will taste the same. 😂'], ['Sí, mamá. Te la hago con florecitas.', 'Yes, Mom. I’ll make it with little flowers.']),
      tm('Todavía guardo tus dibujos de la escuela en una caja, hija. Todos.', 'I still keep your school drawings in a box, sweetheart. Every one.',
        ['Eso me llena el corazón, mamá. 🤍', 'That fills my heart, Mom. 🤍'], ['¿Hasta el caballo que parecía papa? 😂', 'Even the horse that looked like a potato? 😂'], ['Qué bonito, mamá. Un día los vemos juntas.', 'How lovely, Mom. Let’s look through them together someday.']),
      tm('Ponte el delantal, hija. Esa blusa es nueva y no quiero que la manches.', 'Put on the apron, sweetheart. That blouse is new and I don’t want you to stain it.',
        ['Siempre cuidándome, mamá. 🤍', 'Always looking after me, Mom. 🤍'], ['Demasiado tarde. Ya tiene un puntito azul. 😂', 'Too late. It already has a little blue dot. 😂'], ['Sí, mamá. Ya me lo pongo.', 'Yes, Mom. Putting it on now.']),
    ],
    mentora: [
      tm('Un cuadro no tiene que ser perfecto, querida. Tiene que ser sincero.', 'A painting doesn’t have to be perfect, dear. It has to be honest.',
        ['Gracias. Me quitas un peso de encima. 🤍', 'Thank you. That takes a weight off me. 🤍'], ['Entonces el mío es sincerísimo. Y muy chueco.', 'Then mine is very honest. And very wonky.'], ['Lo voy a recordar mientras pinto.', 'I’ll remember that while I paint.']),
      tm('El barro enseña paciencia, querida. Si lo apuras, se cae.', 'Clay teaches patience, dear. If you rush it, it collapses.',
        ['Contigo aprendo a ir más despacio. 🤍', 'With you I’m learning to slow down. 🤍'], ['Lo aprendí hoy. Tres veces.', 'I learned that today. Three times.'], ['Sí, voy a tomarme mi tiempo.', 'Yes, I’ll take my time.']),
      tm('A veces hay que dar un paso atrás para ver el cuadro completo, querida. En el arte y en la vida.', 'Sometimes you have to step back to see the whole picture, dear. In art and in life.',
        ['Gracias por ayudarme a verlo. 🤍', 'Thank you for helping me see it. 🤍'], ['Di un paso atrás y pisé una paleta.', 'I took a step back and landed on a palette.'], ['Tiene mucho sentido.', 'That makes a lot of sense.']),
      tm('Me gusta empezar con un lienzo en blanco, querida. Todavía todo es posible.', 'I like starting with a blank canvas, dear. Everything is still possible.',
        ['Me das ganas de empezar algo nuevo. 🤍', 'You make me want to start something new. 🤍'], ['A mí el blanco me da miedito. Le pongo un puntito y listo.', 'Blank scares me a little. I add one dot and that’s that.'], ['Es un buen momento para pensar con calma.', 'It’s a good moment to think calmly.']),
    ],
  })) (pz.temaDe[id] = pz.temaDe[id] || {}).estudio = l;

  // chat de grupo: invitación al estudio de arte (vive en PL.piezas.grupo.plan)
  if (pz.grupo && pz.grupo.plan) {
    pz.grupo.plan.estudio = [
      t('¿Vamos hoy al estudio de arte? Hay caballetes esperándonos y muchísima luz. 🎨', 'Art studio today? There are easels waiting for us and so much light. 🎨'),
      t('¡Plan! Tarde de barro en el estudio: cada una hace una tacita y nos la llevamos a casa. ¿Quién viene? 🏺', 'Plan! Clay afternoon at the studio: everyone makes a little mug and takes it home. Who’s in? 🏺'),
    ];
  }

  // pláticas sobre lo que acaban de hacer en el estudio de arte (se suman a las que ya hay)
  pz.temaAct = pz.temaAct || {};
  Object.assign(pz.temaAct, {
    pintarCuadro: [
      tm('¡Tu cuadrito quedó lindísimo! Me encantan los colores que escogiste. 🎨', 'Your little painting turned out so lovely! I love the colors you chose. 🎨',
        ['Los escogí pensando en días bonitos contigo.', 'I picked them thinking of lovely days with you.'], ['El secreto: no sabía lo que hacía. Y funcionó.', 'The secret: I had no idea what I was doing. And it worked.'], ['Gracias. Me gustó pintarlo sin prisa.', 'Thanks. I liked painting it slowly.']),
      tm('Te vi tan concentrada en tu lienzo que hasta sacabas la lengüita. 😄', 'You were so focused on your canvas you were even sticking your tongue out. 😄',
        ['Es que quería que te gustara.', 'Because I wanted you to like it.'], ['La lengua ayuda a pintar derecho. Es ciencia.', 'Sticking your tongue out helps you paint straight. It’s science.'], ['Sí, me perdí un rato en los colores.', 'Yes, I got lost in the colors for a while.']),
      tm('¿Dónde vas a colgar tu cuadrito? Yo digo que donde lo veas cada mañana. 🖼️', 'Where will you hang your little painting? I say somewhere you’ll see it every morning. 🖼️',
        ['Junto a la ventana, para acordarme de esta tarde contigo.', 'By the window, so I remember this afternoon with you.'], ['En el refri, como los dibujos de la escuela.', 'On the fridge, like school drawings.'], ['En mi sala, donde le dé la luz.', 'In my living room, where the light hits it.']),
    ],
    ceramica: [
      tm('¡Hiciste una tacita en el torno! Y no se te cayó ni una vez. 🏺', 'You made a little mug on the wheel! And it didn’t collapse once. 🏺',
        ['Fue porque me estabas echando porras.', 'That’s because you were cheering me on.'], ['Bueno… se cayó dos veces, pero no lo viste.', 'Well… it collapsed twice, but you didn’t see.'], ['Fui despacito, como dijo la maestra.', 'I went slowly, like the teacher said.']),
      tm('Tu tacita está un poquito chueca y eso la hace perfecta. ☕', 'Your little mug is a bit wonky and that makes it perfect. ☕',
        ['Mi primer té en ella va a ser contigo.', 'My first tea in it will be with you.'], ['Es chueca a propósito. Es mi estilo.', 'It’s wonky on purpose. It’s my style.'], ['Me gusta así, se nota hecha a mano.', 'I like it that way, you can tell it’s handmade.']),
      tm('Tenías barro hasta los codos, pero qué carita tan feliz cuando terminaste tu tacita. 😊', 'You had clay up to your elbows, but what a happy face when you finished your little mug. 😊',
        ['Es que tú estabas ahí conmigo.', 'Because you were there with me.'], ['Los codos también querían ser artistas.', 'My elbows wanted to be artists too.'], ['Fue muy relajante. Me gustó mucho.', 'It was so relaxing. I really enjoyed it.']),
    ],
    dibujarBoceto: [
      tm('¡Hiciste ese boceto en un ratito y quedó muy bien! ✏️', 'You made that sketch in no time and it looks great! ✏️',
        ['Me ayudó tenerte al lado.', 'Having you beside me helped.'], ['Fue rápido porque el lápiz tenía prisa.', 'It was quick because the pencil was in a hurry.'], ['Gracias. Fueron solo unas líneas sueltas.', 'Thanks. It was just a few loose lines.']),
      tm('Me encantó tu boceto de los jarroncitos del estante. Hasta se ven chuecos igualito. 🏺', 'I loved your sketch of the little vases on the shelf. They even look wonky the same way. 🏺',
        ['Quería guardar algo bonito de este lugar para recordarlo contigo.', 'I wanted to keep something pretty from this place to remember it with you.'], ['Los dibujé chuecos por respeto.', 'I drew them wonky out of respect.'], ['Me gustó mirarlos con calma.', 'I liked looking at them calmly.']),
      tm('¿Me regalas tu boceto? Lo quiero guardar en mi cuaderno. 📒', 'Can I have your sketch? I want to keep it in my notebook. 📒',
        ['Claro, es tuyo. Lo hice pensando en ti.', 'Of course, it’s yours. I made it thinking of you.'], ['Solo si tú me firmas mi cuaderno.', 'Only if you sign my notebook in return.'], ['Sí, te lo doy. Me alegra que te guste.', 'Yes, here you go. I’m glad you like it.']),
    ],
    pintarJuntas: [
      tm('Pintar a tu lado fue lo mejor del día. A cada rato me asomaba a ver tu lienzo. 🎨', 'Painting beside you was the best part of my day. I kept peeking at your canvas. 🎨',
        ['Y yo al tuyo. Me encanta cómo pintas.', 'And I kept peeking at yours. I love how you paint.'], ['Ya decía yo que alguien me copiaba los azules.', 'I knew someone was copying my blues.'], ['Fue muy bonito pintar juntas en silencio.', 'It was so nice to paint together quietly.']),
      tm('¡Pintamos el mismo florero y nos quedaron súper distintos! 😄', 'We painted the same vase and ours came out totally different! 😄',
        ['Me gustan los dos, como nosotras.', 'I like both, just like us.'], ['El tuyo es un florero. El mío es… una interpretación.', 'Yours is a vase. Mine is… an interpretation.'], ['Es lo bonito: cada una lo ve a su manera.', 'That’s the lovely part: each of us sees it her own way.']),
      tm('Compartimos paleta y terminamos con los mismos colores en las manos. 🖌️', 'We shared a palette and ended up with the same colors on our hands. 🖌️',
        ['Así hasta las manchas nos combinan.', 'That way even our smudges match.'], ['Ahora somos gemelas de pintura.', 'Now we’re paint twins.'], ['Fue muy agradable pintar así, juntitas.', 'It was so nice painting like that, side by side.']),
    ],
    ceramicaJuntas: [
      tm('¡Terminamos llenas de barro! Tienes una manchita en la frente, por cierto. 😂', 'We ended up covered in clay! You have a little smudge on your forehead, by the way. 😂',
        ['Y tú una en la mejilla. Te ves adorable.', 'And you have one on your cheek. You look adorable.'], ['Es mi tercer ojo. Es de barro.', 'It’s my third eye. It’s made of clay.'], ['Ahorita nos lavamos las manos con calma.', 'We’ll wash our hands in a moment, no rush.']),
      tm('Hicimos un jarroncito entre las dos y quedó chueco por los dos lados. ¡Es perfecto! 🏺', 'We made one little vase together and it came out wonky on both sides. It’s perfect! 🏺',
        ['Lo hicimos juntas, por eso es perfecto.', 'We made it together, that’s why it’s perfect.'], ['Cada una lo jaló para su lado. Se nota.', 'Each of us pulled it her own way. You can tell.'], ['Me gusta. Tiene un poquito de cada una.', 'I like it. It has a little of each of us.']),
      tm('Cuando el barro salpicó, nos reímos tanto que la maestra también se rio. 🤭', 'When the clay splattered, we laughed so hard the teacher laughed too. 🤭',
        ['Me encanta reírme contigo así.', 'I love laughing with you like that.'], ['Fue arte moderno. Arte de salpicón.', 'It was modern art. Splatter art.'], ['Fue un desastre muy bonito.', 'It was a very lovely mess.']),
    ],

    // ── estudio de arte, citas con tu novia ──
    retratoNovia: [
      tm('¿Me pintaste a mí? Amor, me pintaste con la sonrisa que pongo cuando te veo. 💗', 'You painted me? Love, you painted me with the smile I get when I see you. 💗',
        ['Es la sonrisa más bonita que conozco.', 'It’s the loveliest smile I know.'], ['Me tardé más en tu sonrisa que en todo lo demás.', 'I spent longer on your smile than on everything else.'], ['Quería guardar ese momento para siempre, amor.', 'I wanted to keep that moment forever, love.']),
      tm('Me quedé quietita todo el rato para que me pintaras. Lo más difícil fue no reírme. 🥰', 'I sat still the whole time so you could paint me. The hardest part was not laughing. 🥰',
        ['Y aun así te veías hermosa.', 'And you still looked beautiful.'], ['Te reíste tres veces. Las pinté todas.', 'You laughed three times. I painted them all.'], ['Lo hiciste muy bien, amor. Gracias por tu paciencia.', 'You did so well, love. Thanks for your patience.']),
      tm('Voy a colgar mi retrato en la sala para que todas vean cómo me miras tú. 🖼️', 'I’m hanging my portrait in the living room so everyone sees how you see me. 🖼️',
        ['Así te veo siempre: con mucho cariño.', 'That’s how I always see you: with so much love.'], ['Entonces pinto otro para mi cuarto. Uno no basta.', 'Then I’ll paint another one for my room. One isn’t enough.'], ['Me hace muy feliz que te guste, amor. Dame tu mano.', 'It makes me so happy that you like it, love. Give me your hand.']),
    ],
    tazasIguales: [
      tm('Ahora tenemos tazas iguales, amor. Cada mañana voy a tomar mi té pensando en ti. ☕', 'Now we have matching mugs, love. Every morning I’ll drink my tea thinking of you. ☕',
        ['Y yo con la mía, pensando en ti.', 'And I’ll be thinking of you with mine.'], ['Si se nos confunden, mejor. Así compartimos.', 'If we mix them up, even better. That way we share.'], ['Qué bonito, amor. Así estamos juntas cada mañana.', 'How lovely, love. That way we’re together every morning.']),
      tm('Le pintaste un corazoncito a la mía y yo una estrellita a la tuya. Somos un equipo. 💕', 'You painted a little heart on mine and I painted a little star on yours. We’re a team. 💕',
        ['El mejor equipo que existe.', 'The best team there is.'], ['Tu estrellita parece galleta. La amo igual.', 'Your little star looks like a cookie. I love it anyway.'], ['Me encanta tener algo hecho por tus manos.', 'I love having something made by your hands.']),
      tm('Nuestras tacitas quedaron un poquito chuecas, pero juntas en el estante parecen tomadas de la mano. 🤍', 'Our little mugs came out a bit wonky, but side by side on the shelf they look like they’re holding hands. 🤍',
        ['Como nosotras, siempre juntitas.', 'Like us, always close together.'], ['Mira, hasta las asas se buscan.', 'Look, even the handles are reaching for each other.'], ['Son perfectas así, amor. Dame tu mano.', 'They’re perfect like that, love. Give me your hand.']),
    ],
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
