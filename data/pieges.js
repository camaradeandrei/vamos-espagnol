/* Pièges typiques des francophones.
   Chaque exercice : [phrase avec ___, bonne réponse, [mauvaises réponses], explication].
   « ∅ » = rien (pas de préposition). */
window.PIEGES = [
  {
    id: 'ser_estar', icon: '🪞', name: 'Ser ou estar',
    rule: "<b>Ser</b> = ce qu'on est : identité, origine, métier, caractère, heure, événement. <b>Estar</b> = où l'on est et comment on est : lieu, état passager, résultat.",
    items: [
      ["Mi hermano ___ médico.", "es", ["está"], "Un métier → ser."],
      ["Madrid ___ en el centro de España.", "está", ["es"], "Où se trouve quelque chose → estar."],
      ["Hoy ___ muy cansada.", "estoy", ["soy"], "Un état passager → estar."],
      ["Lucía ___ de Sevilla.", "es", ["está"], "L'origine → ser."],
      ["La sopa ___ fría, caliéntala.", "está", ["es"], "L'état du moment → estar."],
      ["___ las tres y media.", "Son", ["Están"], "L'heure → ser."],
      ["La reunión ___ en la sala 2.", "es", ["está"], "Un événement « a lieu » → ser, même avec un lieu !"],
      ["¡Qué guapa ___ hoy con ese vestido!", "estás", ["eres"], "Une impression du moment → estar."],
      ["Este chico ___ muy listo, saca buenas notas.", "es", ["está"], "Ser listo = être intelligent ; estar listo = être prêt."],
      ["Ya ___ listos, ¡vámonos!", "estamos", ["somos"], "Estar listo = être prêt."],
      ["La tienda ___ cerrada los domingos.", "está", ["es"], "Le résultat d'une action (fermé) → estar."],
      ["Mi casa ___ grande y luminosa.", "es", ["está"], "Une caractéristique durable → ser."]
    ]
  },
  {
    id: 'por_para', icon: '🎯', name: 'Por ou para',
    rule: "<b>Para</b> = but, destination, destinataire, échéance, opinion. <b>Por</b> = cause, échange, prix, moyen, lieu traversé, fréquence, agent (par).",
    items: [
      ["Este regalo es ___ ti.", "para", ["por"], "Le destinataire → para."],
      ["Gracias ___ tu ayuda.", "por", ["para"], "Remercier pour quelque chose (la cause) → por."],
      ["Estudio español ___ trabajar en Madrid.", "para", ["por"], "Le but (pour + infinitif) → para."],
      ["Pagué 20 euros ___ el libro.", "por", ["para"], "Un échange, un prix → por."],
      ["Paseamos ___ el parque.", "por", ["para"], "Le lieu qu'on parcourt (dans, à travers) → por."],
      ["Mañana salgo ___ Barcelona.", "para", ["por"], "La destination → para."],
      ["Te llamo ___ teléfono esta tarde.", "por", ["para"], "Le moyen → por."],
      ["Necesito el informe ___ el lunes.", "para", ["por"], "L'échéance (pour lundi) → para."],
      ["No salimos ___ la lluvia.", "por", ["para"], "La cause (à cause de) → por."],
      ["Voy al gimnasio dos veces ___ semana.", "por", ["para"], "La fréquence (par semaine) → por."],
      ["___ mí, es la mejor película del año.", "Para", ["Por"], "L'opinion (selon moi) → para mí."],
      ["El Quijote fue escrito ___ Cervantes.", "por", ["para"], "L'agent du passif (par) → por."]
    ]
  },
  {
    id: 'a_pers', icon: '👤', name: 'Le « a » devant les personnes',
    rule: "Quand le complément direct est une <b>personne</b> (ou un animal aimé), on ajoute <b>a</b> : <i>veo a Lucía</i>. Jamais devant une chose. Exception : <i>tengo dos hermanos</i>.",
    items: [
      ["Veo ___ Lucía todos los días.", "a", ["∅"], "Une personne → a."],
      ["Busco ___ mi perro, se ha perdido.", "a", ["∅"], "Un animal familier → a."],
      ["Busco ___ un piso en el centro.", "∅", ["a"], "Une chose → pas de a."],
      ["¿Conoces ___ mi hermana?", "a", ["∅"], "Une personne → a."],
      ["Este verano visitamos ___ el Museo del Prado.", "∅", ["a"], "Un lieu, une chose → pas de a."],
      ["Quiero mucho ___ mis abuelos.", "a", ["∅"], "Des personnes → a."],
      ["Ayer llamé ___ médico.", "al", ["el"], "a + el = al, devant une personne."],
      ["Tengo ___ dos hermanos.", "∅", ["a"], "Exception : avec tener, pas de a."],
      ["Escucho ___ la radio por la mañana.", "∅", ["a"], "Une chose → pas de a."],
      ["Espero ___ Marta en la estación.", "a", ["∅"], "Une personne → a."],
      ["Invité ___ todos mis amigos.", "a", ["∅"], "Des personnes → a."]
    ]
  },
  {
    id: 'gustar', icon: '❤️', name: 'Gustar & co.',
    rule: "<b>Gustar</b> se construit comme « plaire » : ce qui plaît est le sujet. <i>Me gusta</i> + singulier ou infinitif, <i>me gustan</i> + pluriel. Pareil pour encantar, doler, interesar.",
    items: [
      ["Me ___ el chocolate.", "gusta", ["gustan", "gusto"], "Le chocolat (singulier) me plaît → gusta."],
      ["Me ___ los gatos.", "gustan", ["gusta", "gusto"], "Les chats (pluriel) me plaisent → gustan."],
      ["A Lucía le ___ bailar.", "gusta", ["gustan"], "Un infinitif → singulier."],
      ["¿Te ___ estas gafas?", "gustan", ["gusta"], "Gafas est pluriel → gustan."],
      ["A nosotros ___ encanta la playa.", "nos", ["nosotros"], "Pronom complément indirect → nos."],
      ["Me ___ la cabeza.", "duele", ["duelen", "dolo"], "Doler marche comme gustar : la tête me fait mal."],
      ["A mis padres ___ gusta el cine.", "les", ["los", "se"], "Complément indirect pluriel → les."],
      ["No me ___ nada las películas de terror.", "gustan", ["gusta"], "Las películas (pluriel) → gustan."],
      ["___ el fútbol.", "Me gusta", ["Yo gusto", "Me gustan"], "« Yo gusto » voudrait dire « je plais » ! On dit me gusta."],
      ["¿A ti te ___ los idiomas?", "interesan", ["interesa"], "Los idiomas (pluriel) → interesan."]
    ]
  },
  {
    id: 'subj', icon: '🔮', name: 'Subjonctif',
    rule: "Deux pièges : <b>cuando + futur</b> en français devient <b>cuando + subjonctif</b> (<i>cuando llegues</i>), et <b>esperar que</b> demande le subjonctif (<i>espero que estés bien</i>). Aussi après quiero que, ojalá, para que, no creo que.",
    items: [
      ["Cuando ___ a Madrid, llámame.", "llegues", ["llegarás", "llegas"], "Futur après « quand » en français → subjonctif en espagnol."],
      ["Espero que ___ bien.", "estés", ["estás", "estarás"], "Esperar que + subjonctif (alors qu'en français : j'espère que tu vas bien)."],
      ["Quiero que ___ conmigo.", "vengas", ["vienes", "venir"], "Querer que + subjonctif, comme en français."],
      ["Ojalá ___ buen tiempo mañana.", "haga", ["hace", "hará"], "Ojalá + subjonctif."],
      ["Creo que ___ razón.", "tienes", ["tengas"], "Creer que à l'affirmatif → indicatif."],
      ["No creo que ___ razón.", "tengas", ["tienes"], "No creer que → subjonctif."],
      ["Cuando ___ pequeño, vivía en Lyon.", "era", ["sea", "fuera"], "Une époque passée → indicatif (imparfait)."],
      ["Te lo explico para que lo ___.", "entiendas", ["entiendes", "entender"], "Para que + subjonctif."],
      ["Me alegro de que ___ aquí.", "estés", ["estás"], "Une émotion + que → subjonctif."],
      ["Cuando ___ tiempo, leo mucho.", "tengo", ["tenga"], "Une habitude (chaque fois que) → indicatif."],
      ["Es importante que ___ cada día.", "practiques", ["practicas"], "Es importante que + subjonctif."]
    ]
  },
  {
    id: 'muy_mucho', icon: '📏', name: 'Muy ou mucho',
    rule: "<b>Muy</b> + adjectif ou adverbe (<i>muy caro, muy bien</i>). <b>Mucho</b> avec un verbe ou un nom (<i>trabajo mucho, mucho trabajo</i>) ; devant un nom il s'accorde : <i>mucha gente, muchos libros</i>. Devant mejor, peor, más, menos → <b>mucho</b>.",
    items: [
      ["Este hotel es ___ caro.", "muy", ["mucho"], "Un adjectif → muy."],
      ["Trabajo ___.", "mucho", ["muy"], "Un verbe → mucho."],
      ["Hay ___ gente en la playa.", "mucha", ["mucho", "muy"], "Gente est féminin singulier → mucha."],
      ["Tengo ___ amigos en Barcelona.", "muchos", ["mucho", "muy"], "Amigos est masculin pluriel → muchos."],
      ["Hablas español ___ bien.", "muy", ["mucho"], "Un adverbe → muy."],
      ["Me gusta ___ esta canción.", "mucho", ["muy"], "Un verbe → mucho."],
      ["Tengo ___ hambre.", "mucha", ["mucho", "muy"], "Avoir faim = tener hambre (un nom féminin) → mucha hambre."],
      ["Está ___ lejos de aquí.", "muy", ["mucho"], "Un adverbe → muy."],
      ["Hoy hace ___ calor.", "mucho", ["muy"], "Hacer calor (un nom) → mucho calor."],
      ["Hay ___ cosas que hacer.", "muchas", ["muchos", "muy"], "Cosas est féminin pluriel → muchas."],
      ["Así es ___ mejor.", "mucho", ["muy"], "Devant mejor, peor, más, menos → mucho."]
    ]
  },
  {
    id: 'hay_estar', icon: '📍', name: 'Hay ou está',
    rule: "<b>Hay</b> = il y a : pour présenter quelque chose de nouveau (un, des, un nombre, rien). <b>Está / están</b> = se trouve(nt) : pour situer quelque chose de connu (el, la, mi, tu…).",
    items: [
      ["___ un supermercado cerca de aquí.", "Hay", ["Está"], "Un supermarché (indéfini) → hay."],
      ["El supermercado ___ al final de la calle.", "está", ["hay"], "Le supermarché (connu) → está."],
      ["¿Dónde ___ los servicios?", "están", ["hay"], "Les toilettes (connues) → están."],
      ["En mi calle ___ tres bares.", "hay", ["están"], "Un nombre → hay."],
      ["Tus llaves ___ en la mesa.", "están", ["hay"], "Tes clés (connues) → están."],
      ["¿___ leche en la nevera?", "Hay", ["Está"], "Du lait (sans article) → hay."],
      ["La leche ___ en la nevera.", "está", ["hay"], "Le lait (connu) → está."],
      ["No ___ nadie en casa.", "hay", ["está"], "Personne → hay."],
      ["Perdone, ¿___ un banco por aquí?", "hay", ["está"], "Une banque (indéfini) → hay."],
      ["Mi hotel ___ cerca de la playa.", "está", ["hay"], "Mon hôtel (connu) → está."]
    ]
  },
  {
    id: 'preps', icon: '🔗', name: 'Prépositions piégeuses',
    rule: "Beaucoup de verbes changent de préposition : <i>pensar <b>en</b></i> (penser à), <i>soñar <b>con</b></i> (rêver de), <i>casarse <b>con</b></i> (épouser), <i>ir <b>en</b> coche</i> mais <i>a pie</i>, <i>ir <b>a</b> casa de</i> (aller chez).",
    items: [
      ["Pienso mucho ___ ti.", "en", ["a", "de"], "Penser à quelqu'un → pensar en."],
      ["Anoche soñé ___ mi abuela.", "con", ["de", "a"], "Rêver de → soñar con."],
      ["Me casé ___ Lucía en 2020.", "con", ["a", "∅"], "Épouser quelqu'un → casarse con."],
      ["Voy al trabajo ___ coche.", "en", ["a", "con"], "Un moyen de transport → en."],
      ["Vamos ___ pie, está cerca.", "a", ["en", "de"], "À pied → a pie (exception)."],
      ["Depende ___ ti.", "de", ["a", "en"], "Dépendre de → depender de."],
      ["Esta tarde voy ___ casa de Lucía.", "a", ["en", "donde"], "Aller chez quelqu'un → ir a casa de."],
      ["Hoy estoy ___ casa todo el día.", "en", ["a"], "Être à la maison → estar en casa."],
      ["Tardé dos horas ___ llegar.", "en", ["a", "de"], "Mettre du temps à → tardar en."],
      ["Mi hermana ha aprendido ___ nadar.", "a", ["∅", "de"], "Aprender a, empezar a, ayudar a + infinitif."],
      ["Trata ___ llegar pronto.", "de", ["a", "en"], "Essayer de → tratar de."],
      ["Nos vemos ___ las ocho.", "a", ["en", "∅"], "À huit heures → a las ocho."]
    ]
  },
  {
    id: 'ortho', icon: '✍️', name: 'Orthographe : accents & doubles lettres',
    rule: "L'espagnol ne double presque jamais les consonnes (seulement <b>cc, ll, rr</b> et rarement nn) : <i>comunicación, posible</i>. <b>ph → f, th → t, y → i</b>. Et l'accent écrit compte : <i>sí</i> (oui) ≠ <i>si</i> (si).",
    items: [
      ["« la communication » en espagnol ?", "la comunicación", ["la communicación", "la comunicacion"], "Un seul m, et un accent sur -ción."],
      ["« possible » en espagnol ?", "posible", ["possible", "posíble"], "Un seul s."],
      ["« la philosophie » en espagnol ?", "la filosofía", ["la philosofía", "la filosofia"], "ph → f, et un accent sur le í."],
      ["« le théâtre » en espagnol ?", "el teatro", ["el theatro", "el téatro"], "th → t, et pas d'accent."],
      ["« l'application » en espagnol ?", "la aplicación", ["la applicación", "la aplicacion"], "Un seul p, et un accent sur -ción."],
      ["« le café » en espagnol ?", "el café", ["el cafe", "el caffé"], "L'accent marque la syllabe forte : ca-FÉ."],
      ["« la différence » en espagnol ?", "la diferencia", ["la differencia", "la diferéncia"], "Un seul f ; -ence → -encia."],
      ["« l'adresse » en espagnol ?", "la dirección", ["la adresse", "la direción"], "Adresse = dirección, avec cc : direc-ción."],
      ["« oui » en espagnol ?", "sí", ["si", "sì"], "Sí (oui) prend un accent ; si (condition) n'en a pas."],
      ["« le professeur » en espagnol ?", "el profesor", ["el proffesor", "el professor"], "Un seul f et un seul s."],
      ["« la commission » en espagnol ?", "la comisión", ["la commisión", "la comission"], "Ni double m ni double s."],
      ["« le symbole » en espagnol ?", "el símbolo", ["el symbolo", "el simbolo"], "y → i, et un accent : SÍM-bo-lo."]
    ]
  }
];
