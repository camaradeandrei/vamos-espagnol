// Niveau A2 — raconter le passé, donner son avis, la vie quotidienne.
// Format : [espagnol, français, exemple ES, exemple FR, astuce, (sens piège pour les faux amis)]
// Conjugaison : [infinitif, français, [yo, tú, él, nosotros, vosotros, ellos], astuce]
window.DECKS = window.DECKS || {};
(() => {
const perf = p => ['he', 'has', 'ha', 'hemos', 'habéis', 'han'].map(h => h + ' ' + p);
window.DECKS.A2 = {
  topics: [
    {
      id: "pasado", name: "Parler du passé", icon: "🕰️",
      cards: [
        ["anoche", "hier soir", "Anoche vi una película.", "Hier soir, j'ai vu un film.", ""],
        ["anteayer", "avant-hier", "Anteayer llovió mucho.", "Avant-hier, il a beaucoup plu.", ""],
        ["la semana pasada", "la semaine dernière", "La semana pasada fui a Toledo.", "La semaine dernière, je suis allé à Tolède.", "« pasado » = dernier, passé."],
        ["el año pasado", "l'année dernière", "El año pasado viví en Lisboa.", "L'année dernière, j'ai vécu à Lisbonne.", ""],
        ["hace dos días", "il y a deux jours", "Llegué hace dos días.", "Je suis arrivé il y a deux jours.", "« Hace » + durée = il y a."],
        ["ya", "déjà", "Ya he comido.", "J'ai déjà mangé.", "« Ya » veut aussi dire « ça y est » : ¡ya está!"],
        ["todavía", "encore / toujours", "Todavía vivo en Madrid.", "J'habite toujours à Madrid.", "« Todavía no » = pas encore."],
        ["alguna vez", "déjà (une fois)", "¿Has estado alguna vez en México?", "Es-tu déjà allé au Mexique ?", "Pour les questions sur l'expérience."],
        ["antes", "avant", "Antes fumaba mucho.", "Avant, je fumais beaucoup.", ""],
        ["después", "après", "Después de comer, descanso.", "Après manger, je me repose.", "Après + verbe : después de + infinitif."],
        ["luego", "ensuite / plus tard", "Primero estudio y luego salgo.", "D'abord j'étudie, ensuite je sors.", ""],
        ["primero", "d'abord", "Primero, abre la puerta.", "D'abord, ouvre la porte.", ""],
        ["de repente", "soudain", "De repente, empezó a llover.", "Soudain, il s'est mis à pleuvoir.", ""],
        ["mientras", "pendant que", "Leo mientras como.", "Je lis pendant que je mange.", ""],
        ["al final", "finalement / à la fin", "Al final, no vino.", "Finalement, il n'est pas venu.", ""],
        ["desde", "depuis", "Vivo aquí desde 2020.", "J'habite ici depuis 2020.", "Depuis + durée : desde hace tres años."],
        ["durante", "pendant (durée)", "Viví allí durante cinco años.", "J'ai vécu là-bas pendant cinq ans.", ""],
        ["cuando era niño", "quand j'étais enfant", "Cuando era niño, vivía en el campo.", "Quand j'étais enfant, je vivais à la campagne.", "Souvenirs et habitudes passées → imparfait."],
        ["de pequeño", "petit (quand j'étais enfant)", "De pequeño, jugaba al fútbol.", "Petit, je jouais au foot.", ""],
        ["acabar de", "venir de (+ infinitif)", "Acabo de llegar.", "Je viens d'arriver.", "Le passé récent : acabo de comer = je viens de manger."],
        ["soler", "avoir l'habitude de", "Suelo cenar a las nueve.", "D'habitude, je dîne à neuf heures.", "Très courant : suelo, sueles, suele..."],
        ["la vez", "la fois", "Es la primera vez.", "C'est la première fois.", "« A veces » = parfois. « Otra vez » = encore une fois."]
      ]
    },
    {
      id: "gustos", name: "Goûts & opinions", icon: "💬",
      cards: [
        ["encantar", "adorer", "Me encanta la paella.", "J'adore la paella.", "Se construit comme gustar : me encantan los libros."],
        ["interesar", "intéresser", "Me interesa la historia.", "L'histoire m'intéresse.", ""],
        ["preferir", "préférer", "Prefiero el té.", "Je préfère le thé.", "e → ie : prefiero, prefieres..."],
        ["odiar", "détester", "Odio madrugar.", "Je déteste me lever tôt.", ""],
        ["me apetece", "j'ai envie de", "¿Te apetece un café?", "Tu as envie d'un café ?", "Très espagnol. Se construit comme gustar."],
        ["me da igual", "ça m'est égal", "—¿Cine o teatro? —Me da igual.", "— Cinéma ou théâtre ? — Ça m'est égal.", ""],
        ["me parece", "je trouve / il me semble", "Me parece una buena idea.", "Je trouve que c'est une bonne idée.", ""],
        ["creo que", "je crois que", "Creo que tienes razón.", "Je crois que tu as raison.", ""],
        ["en mi opinión", "à mon avis", "En mi opinión, es demasiado caro.", "À mon avis, c'est trop cher.", ""],
        ["estar de acuerdo", "être d'accord", "Estoy de acuerdo contigo.", "Je suis d'accord avec toi.", "Avec estar !"],
        ["tener razón", "avoir raison", "Tienes razón.", "Tu as raison.", "Avec tener, comme en français."],
        ["depende", "ça dépend", "—¿Vienes? —Depende.", "— Tu viens ? — Ça dépend.", ""],
        ["la verdad", "la vérité / franchement", "La verdad, no me gusta.", "Franchement, je n'aime pas.", ""],
        ["divertido", "amusant / drôle", "Una película muy divertida.", "Un film très drôle.", ""],
        ["aburrido", "ennuyeux / qui s'ennuie", "Estoy aburrido.", "Je m'ennuie.", "ser aburrido = être ennuyeux ; estar aburrido = s'ennuyer."],
        ["interesante", "intéressant", "Un libro interesante.", "Un livre intéressant.", ""],
        ["genial", "génial", "¡Qué genial!", "Trop bien !", ""],
        ["increíble", "incroyable", "Es increíble.", "C'est incroyable.", ""],
        ["el tiempo libre", "le temps libre", "¿Qué haces en tu tiempo libre?", "Que fais-tu de ton temps libre ?", ""],
        ["la afición", "le passe-temps / la passion", "Mi afición es la fotografía.", "Ma passion, c'est la photo.", ""],
        ["quedar", "se donner rendez-vous", "¿Quedamos a las ocho?", "On se retrouve à huit heures ?", "Très courant en Espagne."]
      ]
    },
    {
      id: "perfecto", name: "Passé composé (perfecto)", icon: "🔁", tense: "au passé composé (perfecto)",
      cards: [
        ["hablar", "parler", perf("hablado"), "haber + participe. En Espagne, pour un passé lié à aujourd'hui : hoy he hablado con Lucía."],
        ["comer", "manger", perf("comido"), "Participe en -ido pour les verbes en -er et -ir."],
        ["vivir", "vivre", perf("vivido"), "Le participe ne s'accorde jamais : ella ha vivido."],
        ["ir", "aller", perf("ido"), "Toujours avec haber, jamais ser : he ido = je suis allé(e)."],
        ["hacer", "faire", perf("hecho"), "Participe irrégulier : hecho."],
        ["ver", "voir", perf("visto"), "Participe irrégulier : visto."],
        ["decir", "dire", perf("dicho"), "Participe irrégulier : dicho."],
        ["escribir", "écrire", perf("escrito"), "Participe irrégulier : escrito."],
        ["volver", "revenir", perf("vuelto"), "Participe irrégulier : vuelto."],
        ["poner", "mettre", perf("puesto"), "Participe irrégulier : puesto."],
        ["abrir", "ouvrir", perf("abierto"), "Participe irrégulier : abierto."]
      ]
    },
    {
      id: "patrones2", name: "Ponts FR → ES (niveau 2)", icon: "🌉", type: "pattern",
      cards: [
        ["-isme", "-ismo", [["tourisme", "turismo"], ["réalisme", "realismo"], ["optimisme", "optimismo"], ["racisme", "racismo"], ["capitalisme", "capitalismo"], ["organisme", "organismo"], ["mécanisme", "mecanismo"], ["égoïsme", "egoísmo"]], "Toujours masculin : el turismo."],
        ["-oire", "-oria / -orio", [["histoire", "historia"], ["mémoire", "memoria"], ["victoire", "victoria"], ["gloire", "gloria"], ["laboratoire", "laboratorio"], ["territoire", "territorio"], ["obligatoire", "obligatorio"], ["observatoire", "observatorio"]], "Noms féminins en -oria, le reste souvent en -orio."],
        ["-ure", "-ura", [["culture", "cultura"], ["aventure", "aventura"], ["température", "temperatura"], ["littérature", "literatura"], ["figure", "figura"], ["architecture", "arquitectura"], ["peinture", "pintura"], ["censure", "censura"]], "Féminin, comme en français : la cultura."],
        ["-if / -ive", "-ivo / -iva", [["actif", "activo"], ["positif", "positivo"], ["négatif", "negativo"], ["créatif", "creativo"], ["définitif", "definitivo"], ["impulsif", "impulsivo"], ["exclusif", "exclusivo"], ["passif", "pasivo"], ["collectif", "colectivo"]], "Au féminin : -iva (una persona creativa)."],
        ["-el", "-al", [["naturel", "natural"], ["réel", "real"], ["culturel", "cultural"], ["personnel", "personal"], ["professionnel", "profesional"], ["traditionnel", "tradicional"], ["sensationnel", "sensacional"], ["essentiel", "esencial"], ["officiel", "oficial"]], "Une seule forme au masculin et au féminin. Les doubles consonnes se simplifient : -nn- → -n-."],
        ["-aire", "-ario", [["vocabulaire", "vocabulario"], ["dictionnaire", "diccionario"], ["nécessaire", "necesario"], ["ordinaire", "ordinario"], ["anniversaire", "aniversario"], ["contraire", "contrario"], ["secrétaire", "secretario"], ["extraordinaire", "extraordinario"]], "Attention : « dictionnaire » garde deux c : diccionario."],
        ["-é (participe)", "-ado", [["organisé", "organizado"], ["préparé", "preparado"], ["invité", "invitado"], ["réservé", "reservado"], ["accepté", "aceptado"], ["terminé", "terminado"], ["visité", "visitado"], ["occupé", "ocupado"], ["imaginé", "imaginado"]], "Les verbes en -ir donnent -ido : servi → servido."],
        ["-ain", "-ano", [["humain", "humano"], ["américain", "americano"], ["urbain", "urbano"], ["africain", "africano"], ["mexicain", "mexicano"], ["romain", "romano"], ["républicain", "republicano"], ["souverain", "soberano"]], "Au féminin : -ana (una ciudad romana)."],
        ["doubles consonnes", "consonnes simples", [["communauté", "comunidad"], ["commission", "comisión"], ["appartement", "apartamento"], ["professeur", "profesor"], ["efficace", "eficaz"], ["différent", "diferente"], ["possible", "posible"], ["intelligent", "inteligente"], ["collection", "colección"]], "L'espagnol ne double que c, r, l et n : acción, perro, llave, innovar."]
      ]
    },
    {
      id: "compras", name: "Vêtements & achats", icon: "🛍️",
      cards: [
        ["la camiseta", "le t-shirt", "Una camiseta blanca.", "Un t-shirt blanc.", ""],
        ["los pantalones", "le pantalon", "Unos pantalones negros.", "Un pantalon noir.", "Pluriel en espagnol."],
        ["la falda", "la jupe", "Una falda larga.", "Une jupe longue.", ""],
        ["el vestido", "la robe", "Un vestido rojo.", "Une robe rouge.", "Masculin : EL vestido."],
        ["los zapatos", "les chaussures", "Zapatos de cuero.", "Des chaussures en cuir.", ""],
        ["la chaqueta", "la veste", "Llevo una chaqueta.", "Je porte une veste.", ""],
        ["el abrigo", "le manteau", "Ponte el abrigo, hace frío.", "Mets ton manteau, il fait froid.", ""],
        ["el jersey", "le pull", "Un jersey de lana.", "Un pull en laine.", "En Espagne. Aussi : el suéter."],
        ["la talla", "la taille (vêtement)", "¿Qué talla tiene?", "Quelle taille faites-vous ?", "Pour les chaussures : el número."],
        ["probarse", "essayer (un vêtement)", "¿Puedo probármelo?", "Je peux l'essayer ?", ""],
        ["el probador", "la cabine d'essayage", "El probador está al fondo.", "La cabine est au fond.", ""],
        ["quedar bien", "aller bien (vêtement)", "Te queda muy bien.", "Ça te va très bien.", ""],
        ["las rebajas", "les soldes", "Las rebajas empiezan en enero.", "Les soldes commencent en janvier.", ""],
        ["el precio", "le prix", "¿Cuál es el precio?", "Quel est le prix ?", ""],
        ["costar", "coûter", "¿Cuánto cuesta esto?", "Combien coûte ceci ?", "o → ue : cuesta, cuestan."],
        ["en efectivo", "en espèces", "¿Paga en efectivo o con tarjeta?", "Vous payez en espèces ou par carte ?", ""],
        ["la tarjeta", "la carte (bancaire)", "Pago con tarjeta.", "Je paie par carte.", ""],
        ["devolver", "rendre / rembourser", "Quiero devolver estos zapatos.", "Je veux rendre ces chaussures.", ""],
        ["el bolso", "le sac à main", "Un bolso de piel.", "Un sac en cuir.", ""],
        ["las gafas", "les lunettes", "Gafas de sol.", "Des lunettes de soleil.", "En Amérique latine : los lentes, los anteojos."],
        ["el centro comercial", "le centre commercial", "Vamos al centro comercial.", "Allons au centre commercial.", ""],
        ["el escaparate", "la vitrine", "Me gusta ese escaparate.", "J'aime cette vitrine.", ""]
      ]
    },
    {
      id: "indefinido", name: "Passé simple (indefinido)", icon: "🔁", tense: "au passé (indefinido)",
      cards: [
        ["hablar", "parler", ["hablé", "hablaste", "habló", "hablamos", "hablasteis", "hablaron"], "Action terminée à un moment précis : ayer hablé con él. Attention : hablamos = présent ET passé."],
        ["comer", "manger", ["comí", "comiste", "comió", "comimos", "comisteis", "comieron"], "Modèle -ER / -IR : -í, -iste, -ió, -imos, -isteis, -ieron."],
        ["vivir", "vivre", ["viví", "viviste", "vivió", "vivimos", "vivisteis", "vivieron"], "Mêmes terminaisons que comer."],
        ["ser / ir", "être / aller", ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"], "Mêmes formes pour ser et ir ! Le contexte décide : fui a Roma / fue genial."],
        ["estar", "être (état, lieu)", ["estuve", "estuviste", "estuvo", "estuvimos", "estuvisteis", "estuvieron"], "Radical irrégulier estuv- et terminaisons sans accent."],
        ["tener", "avoir", ["tuve", "tuviste", "tuvo", "tuvimos", "tuvisteis", "tuvieron"], "Radical tuv- : tuve, tuviste..."],
        ["hacer", "faire", ["hice", "hiciste", "hizo", "hicimos", "hicisteis", "hicieron"], "Radical hic-, et hizo avec un z."],
        ["poder", "pouvoir", ["pude", "pudiste", "pudo", "pudimos", "pudisteis", "pudieron"], "Radical pud- : pude, pudiste..."],
        ["poner", "mettre", ["puse", "pusiste", "puso", "pusimos", "pusisteis", "pusieron"], "Radical pus- : puse, pusiste..."],
        ["decir", "dire", ["dije", "dijiste", "dijo", "dijimos", "dijisteis", "dijeron"], "Radical dij- et -eron (pas -ieron) : dijeron."],
        ["venir", "venir", ["vine", "viniste", "vino", "vinimos", "vinisteis", "vinieron"], "Radical vin- : vine, viniste..."],
        ["querer", "vouloir", ["quise", "quisiste", "quiso", "quisimos", "quisisteis", "quisieron"], "Radical quis- : quise, quisiste..."],
        ["saber", "savoir", ["supe", "supiste", "supo", "supimos", "supisteis", "supieron"], "Au passé, « supe » = j'ai appris (la nouvelle)."],
        ["dar", "donner", ["di", "diste", "dio", "dimos", "disteis", "dieron"], "Terminaisons des verbes en -er, sans accent : di, dio."],
        ["ver", "voir", ["vi", "viste", "vio", "vimos", "visteis", "vieron"], "Sans accent : vi, vio."],
        ["leer", "lire", ["leí", "leíste", "leyó", "leímos", "leísteis", "leyeron"], "i → y à la 3e personne : leyó, leyeron."],
        ["dormir", "dormir", ["dormí", "dormiste", "durmió", "dormimos", "dormisteis", "durmieron"], "o → u à la 3e personne : durmió, durmieron."],
        ["pedir", "demander (commander)", ["pedí", "pediste", "pidió", "pedimos", "pedisteis", "pidieron"], "e → i à la 3e personne : pidió, pidieron."]
      ]
    },
    {
      id: "viajes", name: "Voyages", icon: "✈️",
      cards: [
        ["el viaje", "le voyage", "¡Buen viaje!", "Bon voyage !", ""],
        ["la maleta", "la valise", "Hago la maleta.", "Je fais ma valise.", ""],
        ["el pasaporte", "le passeport", "No olvides el pasaporte.", "N'oublie pas ton passeport.", ""],
        ["el vuelo", "le vol", "El vuelo sale a las seis.", "Le vol part à six heures.", ""],
        ["reservar", "réserver", "Quiero reservar una mesa.", "Je voudrais réserver une table.", ""],
        ["la habitación doble", "la chambre double", "Una habitación doble, por favor.", "Une chambre double, s'il vous plaît.", ""],
        ["el equipaje", "les bagages", "Mi equipaje no ha llegado.", "Mes bagages ne sont pas arrivés.", "Singulier en espagnol."],
        ["el mapa", "la carte (géographique)", "Mira el mapa.", "Regarde la carte.", "Masculin malgré le -a : EL mapa."],
        ["perderse", "se perdre", "Me he perdido.", "Je me suis perdu.", ""],
        ["alquilar", "louer", "Alquilamos un coche.", "Nous louons une voiture.", ""],
        ["la excursión", "l'excursion", "Una excursión a la montaña.", "Une excursion à la montagne.", ""],
        ["la montaña", "la montagne", "Vivo cerca de la montaña.", "J'habite près de la montagne.", ""],
        ["el río", "le fleuve / la rivière", "El río pasa por la ciudad.", "Le fleuve traverse la ville.", ""],
        ["el lago", "le lac", "Un lago precioso.", "Un lac magnifique.", ""],
        ["la isla", "l'île", "Las islas Canarias.", "Les îles Canaries.", ""],
        ["el extranjero", "l'étranger", "Trabajo en el extranjero.", "Je travaille à l'étranger.", "Aussi « l'étranger » (la personne)."],
        ["hacer turismo", "faire du tourisme", "Hacemos turismo por Andalucía.", "Nous faisons du tourisme en Andalousie.", ""],
        ["el recuerdo", "le souvenir", "Un recuerdo de Granada.", "Un souvenir de Grenade.", ""],
        ["de ida y vuelta", "aller-retour", "Un billete de ida y vuelta.", "Un billet aller-retour.", "Aller simple : solo de ida."],
        ["el retraso", "le retard", "El tren tiene retraso.", "Le train a du retard.", ""],
        ["el paisaje", "le paysage", "Un paisaje increíble.", "Un paysage incroyable.", "-age → -aje, et masculin."]
      ]
    },
    {
      id: "falsos2", name: "Faux amis (niveau 2)", icon: "⚠️",
      cards: [
        ["exprimir", "presser (un fruit)", "Exprimo una naranja.", "Je presse une orange.", "Faux ami ! « Exprimer » = expresar.", "exprimer"],
        ["atender", "s'occuper de / servir", "¿Ya le atienden?", "On s'occupe déjà de vous ?", "Faux ami ! « Attendre » = esperar.", "attendre"],
        ["el colegio", "l'école", "Los niños van al colegio.", "Les enfants vont à l'école.", "Faux ami ! « Le collège » = el instituto.", "le collège"],
        ["el apellido", "le nom de famille", "¿Cuál es tu apellido?", "Quel est ton nom de famille ?", "Faux ami ! Les Espagnols ont deux apellidos : celui du père et celui de la mère.", "l'appellation"],
        ["la rueda", "la roue", "Una rueda pinchada.", "Une roue crevée.", "Faux ami ! « La rue » = la calle.", "la rue"],
        ["el mantel", "la nappe", "Pon el mantel, vamos a comer.", "Mets la nappe, on va manger.", "Faux ami ! « Le manteau » = el abrigo.", "le manteau"],
        ["la manta", "la couverture", "Una manta de lana.", "Une couverture en laine.", "Faux ami ! « La menthe » = la menta.", "la menthe"],
        ["la cana", "le cheveu blanc", "Ya tengo canas.", "J'ai déjà des cheveux blancs.", "Faux ami ! « La canne » = el bastón.", "la canne"],
        ["la cadena", "la chaîne", "Una cadena de oro.", "Une chaîne en or.", "Faux ami ! « Le cadenas » = el candado.", "le cadenas"],
        ["el ramo", "le bouquet", "Un ramo de flores.", "Un bouquet de fleurs.", "Faux ami ! « La rame » = el remo.", "la rame"],
        ["el bufete", "le cabinet d'avocats", "Trabaja en un bufete.", "Il travaille dans un cabinet d'avocats.", "Faux ami ! « Le buffet » = el bufé.", "le buffet"],
        ["el sobre", "l'enveloppe", "Mete la carta en el sobre.", "Mets la lettre dans l'enveloppe.", "Faux ami ! « Sobre » (adjectif) = sobrio. Et « sobre la mesa » = sur la table.", "sobre (modéré)"],
        ["el carné", "la carte (d'identité, permis)", "El carné de conducir.", "Le permis de conduire.", "Faux ami ! « Le carnet » = la libreta.", "le carnet"],
        ["salado", "salé", "Este plato está muy salado.", "Ce plat est très salé.", "Faux ami ! « La salade » = la ensalada.", "la salade"]
      ]
    },
    {
      id: "trabajo", name: "Travail & études", icon: "💼",
      cards: [
        ["el trabajo", "le travail", "Busco trabajo.", "Je cherche du travail.", ""],
        ["la empresa", "l'entreprise", "Trabajo en una empresa pequeña.", "Je travaille dans une petite entreprise.", ""],
        ["el jefe", "le chef / le patron", "Mi jefe es muy simpático.", "Mon patron est très sympa.", "Féminin : la jefa."],
        ["el compañero", "le collègue / le camarade", "Mis compañeros de trabajo.", "Mes collègues de travail.", ""],
        ["la reunión", "la réunion", "Tengo una reunión a las diez.", "J'ai une réunion à dix heures.", ""],
        ["el sueldo", "le salaire", "Un buen sueldo.", "Un bon salaire.", ""],
        ["el horario", "les horaires", "Tengo un horario flexible.", "J'ai des horaires flexibles.", ""],
        ["estar en paro", "être au chômage", "Mi hermano está en paro.", "Mon frère est au chômage.", "Le chômage = el paro (Espagne)."],
        ["la entrevista", "l'entretien", "Mañana tengo una entrevista.", "Demain, j'ai un entretien.", ""],
        ["el currículum", "le CV", "Envío mi currículum.", "J'envoie mon CV.", ""],
        ["ganar", "gagner", "Gana mucho dinero.", "Il gagne beaucoup d'argent.", ""],
        ["el dinero", "l'argent", "No tengo dinero.", "Je n'ai pas d'argent.", "L'argent (métal) = la plata."],
        ["la asignatura", "la matière (scolaire)", "Mi asignatura favorita es historia.", "Ma matière préférée, c'est l'histoire.", ""],
        ["el examen", "l'examen", "Mañana tengo un examen.", "Demain, j'ai un examen.", ""],
        ["aprobar", "réussir (un examen)", "¡He aprobado!", "J'ai réussi !", "Rater un examen = suspender."],
        ["suspender", "rater (un examen)", "Suspendí matemáticas.", "J'ai raté les maths.", ""],
        ["la carrera", "les études supérieures / la course", "Estudio la carrera de Derecho.", "Je fais des études de droit.", "Faux ami partiel : pas « la carrière » (= la trayectoria profesional)."],
        ["el ordenador", "l'ordinateur", "Trabajo con el ordenador.", "Je travaille sur l'ordinateur.", "En Amérique latine : la computadora."],
        ["el correo", "le courrier / l'e-mail", "Te mando un correo.", "Je t'envoie un mail.", ""],
        ["jubilarse", "prendre sa retraite", "Mi padre se jubila este año.", "Mon père prend sa retraite cette année.", "Faux ami ! Rien à voir avec « jubiler »."],
        ["el camarero", "le serveur", "El camarero es muy rápido.", "Le serveur est très rapide.", ""]
      ]
    },
    {
      id: "rutina", name: "Routine & maison", icon: "🧺",
      cards: [
        ["levantarse", "se lever", "Me levanto a las siete.", "Je me lève à sept heures.", "Verbe pronominal : me levanto, te levantas..."],
        ["despertarse", "se réveiller", "Me despierto temprano.", "Je me réveille tôt.", "e → ie : me despierto."],
        ["ducharse", "se doucher", "Me ducho por la mañana.", "Je me douche le matin.", ""],
        ["vestirse", "s'habiller", "Me visto rápido.", "Je m'habille vite.", "e → i : me visto."],
        ["acostarse", "se coucher", "Me acuesto a las doce.", "Je me couche à minuit.", "o → ue : me acuesto."],
        ["lavarse los dientes", "se brosser les dents", "Me lavo los dientes.", "Je me brosse les dents.", ""],
        ["desayunar", "prendre le petit-déjeuner", "Desayuno café con tostadas.", "Au petit-déjeuner, je prends un café et des tartines.", ""],
        ["la rutina", "la routine", "Mi rutina diaria.", "Ma routine quotidienne.", ""],
        ["limpiar", "nettoyer", "Limpio la casa los sábados.", "Je nettoie la maison le samedi.", ""],
        ["fregar los platos", "faire la vaisselle", "Yo friego los platos.", "C'est moi qui fais la vaisselle.", "e → ie : friego."],
        ["poner la lavadora", "lancer une machine", "Voy a poner la lavadora.", "Je vais lancer une machine.", ""],
        ["planchar", "repasser", "No me gusta planchar.", "Je n'aime pas repasser.", ""],
        ["hacer la cama", "faire le lit", "Hago la cama cada día.", "Je fais mon lit chaque jour.", ""],
        ["la basura", "la poubelle / les ordures", "Saca la basura, por favor.", "Sors la poubelle, s'il te plaît.", ""],
        ["el alquiler", "le loyer / la location", "El alquiler es muy caro.", "Le loyer est très cher.", ""],
        ["la nevera", "le frigo", "La leche está en la nevera.", "Le lait est dans le frigo.", ""],
        ["el armario", "l'armoire / le placard", "La ropa está en el armario.", "Les vêtements sont dans l'armoire.", ""],
        ["la lavadora", "la machine à laver", "La lavadora es nueva.", "La machine à laver est neuve.", ""],
        ["el suelo", "le sol", "El suelo está mojado.", "Le sol est mouillé.", ""],
        ["la escalera", "l'escalier", "Subo por la escalera.", "Je monte par l'escalier.", ""],
        ["el ascensor", "l'ascenseur", "El ascensor no funciona.", "L'ascenseur ne marche pas.", ""]
      ]
    },
    {
      id: "imperfecto", name: "Imparfait (imperfecto)", icon: "🔁", tense: "à l'imparfait",
      cards: [
        ["hablar", "parler", ["hablaba", "hablabas", "hablaba", "hablábamos", "hablabais", "hablaban"], "Verbes en -AR : -aba, -abas, -aba, -ábamos, -abais, -aban."],
        ["comer", "manger", ["comía", "comías", "comía", "comíamos", "comíais", "comían"], "Verbes en -ER / -IR : -ía, -ías, -ía, -íamos, -íais, -ían."],
        ["vivir", "vivre", ["vivía", "vivías", "vivía", "vivíamos", "vivíais", "vivían"], "Comme comer."],
        ["ser", "être", ["era", "eras", "era", "éramos", "erais", "eran"], "Irrégulier (1 sur 3) : era, eras..."],
        ["ir", "aller", ["iba", "ibas", "iba", "íbamos", "ibais", "iban"], "Irrégulier (2 sur 3) : iba, ibas..."],
        ["ver", "voir", ["veía", "veías", "veía", "veíamos", "veíais", "veían"], "Irrégulier (3 sur 3). Tous les autres verbes sont réguliers à l'imparfait !"],
        ["tener", "avoir", ["tenía", "tenías", "tenía", "teníamos", "teníais", "tenían"], "Régulier à l'imparfait : tenía."],
        ["estar", "être (état, lieu)", ["estaba", "estabas", "estaba", "estábamos", "estabais", "estaban"], "Régulier : estaba."],
        ["hacer", "faire", ["hacía", "hacías", "hacía", "hacíamos", "hacíais", "hacían"], "Régulier : hacía. « Hacía frío » = il faisait froid."],
        ["jugar", "jouer", ["jugaba", "jugabas", "jugaba", "jugábamos", "jugabais", "jugaban"], "Régulier à l'imparfait, sans le ue du présent : jugaba."]
      ]
    },
    {
      id: "moverse", name: "Se déplacer en ville", icon: "🚇",
      cards: [
        ["girar", "tourner", "Gira a la derecha.", "Tourne à droite.", ""],
        ["cruzar", "traverser", "Cruza la calle.", "Traverse la rue.", ""],
        ["la esquina", "le coin (de rue)", "En la esquina hay un bar.", "Au coin, il y a un bar.", ""],
        ["el semáforo", "le feu (de circulation)", "Para en el semáforo.", "Arrête-toi au feu.", ""],
        ["la parada", "l'arrêt", "La parada del autobús.", "L'arrêt de bus.", ""],
        ["coger", "prendre (un transport)", "Cojo el metro cada día.", "Je prends le métro tous les jours.", "Normal en Espagne, mais vulgaire en Amérique latine : là-bas, dis « tomar »."],
        ["el andén", "le quai", "El tren sale del andén 3.", "Le train part du quai 3.", ""],
        ["perder", "perdre / rater", "He perdido el autobús.", "J'ai raté le bus.", ""],
        ["el atasco", "l'embouteillage", "Hay un atasco enorme.", "Il y a un énorme bouchon.", ""],
        ["aparcar", "se garer", "No hay sitio para aparcar.", "Il n'y a pas de place pour se garer.", ""],
        ["la acera", "le trottoir", "Camina por la acera.", "Marche sur le trottoir.", ""],
        ["el puente", "le pont", "Un puente romano.", "Un pont romain.", ""],
        ["el barrio", "le quartier", "Vivo en un barrio tranquilo.", "J'habite dans un quartier calme.", ""],
        ["las afueras", "la banlieue / les environs", "Vive en las afueras.", "Il habite en banlieue.", ""],
        ["el centro", "le centre-ville", "Vamos al centro.", "Allons en centre-ville.", ""],
        ["la plaza", "la place", "Nos vemos en la plaza.", "On se voit sur la place.", ""],
        ["andando", "à pied", "Voy andando.", "J'y vais à pied.", "Aussi : a pie."],
        ["el ayuntamiento", "la mairie", "El ayuntamiento está en la plaza.", "La mairie est sur la place.", ""],
        ["la gasolinera", "la station-service", "Busco una gasolinera.", "Je cherche une station-service.", ""],
        ["el aparcamiento", "le parking", "El aparcamiento está lleno.", "Le parking est plein.", ""]
      ]
    },
    {
      id: "clima", name: "Météo & nature", icon: "🌦️",
      cards: [
        ["hace sol", "il y a du soleil", "Hoy hace sol.", "Aujourd'hui, il y a du soleil.", "Météo avec hacer : hace sol, hace frío, hace calor."],
        ["hace frío", "il fait froid", "En invierno hace frío.", "En hiver, il fait froid.", ""],
        ["hace calor", "il fait chaud", "En Sevilla hace mucho calor.", "À Séville, il fait très chaud.", "« Mucho » et pas « muy » : hace mucho calor."],
        ["hace viento", "il y a du vent", "Hace mucho viento.", "Il y a beaucoup de vent.", ""],
        ["llover", "pleuvoir", "Está lloviendo.", "Il pleut (en ce moment).", "o → ue : llueve."],
        ["nevar", "neiger", "En la sierra nieva.", "Il neige dans la montagne.", "e → ie : nieva."],
        ["está nublado", "c'est nuageux", "Hoy está nublado.", "Aujourd'hui, c'est nuageux.", ""],
        ["la tormenta", "l'orage / la tempête", "Viene una tormenta.", "Un orage arrive.", ""],
        ["el tiempo", "le temps (météo, durée)", "¿Qué tiempo hace?", "Quel temps fait-il ?", "Une fois = una vez (pas « tiempo »)."],
        ["la temperatura", "la température", "La temperatura es de veinte grados.", "Il fait vingt degrés.", ""],
        ["la primavera", "le printemps", "En primavera hay muchas flores.", "Au printemps, il y a beaucoup de fleurs.", ""],
        ["el verano", "l'été", "En verano vamos a la playa.", "En été, nous allons à la plage.", ""],
        ["el otoño", "l'automne", "Me encanta el otoño.", "J'adore l'automne.", ""],
        ["el invierno", "l'hiver", "El invierno es largo.", "L'hiver est long.", ""],
        ["el bosque", "la forêt", "Paseamos por el bosque.", "Nous nous promenons en forêt.", ""],
        ["la flor", "la fleur", "Una flor amarilla.", "Une fleur jaune.", ""],
        ["el árbol", "l'arbre", "Un árbol muy alto.", "Un arbre très grand.", ""],
        ["el pájaro", "l'oiseau", "Un pájaro canta.", "Un oiseau chante.", ""],
        ["el perro", "le chien", "Tengo un perro.", "J'ai un chien.", ""],
        ["el cielo", "le ciel", "El cielo está despejado.", "Le ciel est dégagé.", ""],
        ["la luna", "la lune", "Hoy hay luna llena.", "Ce soir, c'est la pleine lune.", ""],
        ["el sol", "le soleil", "El sol sale a las siete.", "Le soleil se lève à sept heures.", ""]
      ]
    },
    {
      id: "emociones", name: "Émotions & caractère", icon: "💛",
      cards: [
        ["alegre", "joyeux", "Es una persona alegre.", "C'est une personne joyeuse.", ""],
        ["triste", "triste", "Estoy un poco triste.", "Je suis un peu triste.", ""],
        ["nervioso", "nerveux / stressé", "Estoy nervioso por el examen.", "Je suis stressé pour l'examen.", ""],
        ["preocupado", "inquiet", "Estoy preocupado por ti.", "Je m'inquiète pour toi.", ""],
        ["enfadado", "fâché / en colère", "¿Estás enfadado conmigo?", "Tu es fâché contre moi ?", "En Amérique latine : enojado."],
        ["tranquilo", "calme / tranquille", "Tranquilo, no pasa nada.", "T'inquiète, ce n'est rien.", ""],
        ["tímido", "timide", "Mi hijo es muy tímido.", "Mon fils est très timide.", ""],
        ["vago", "paresseux", "No seas vago.", "Ne sois pas paresseux.", "Au quotidien, c'est « paresseux » (« vague » = impreciso)."],
        ["trabajador", "travailleur", "Es muy trabajadora.", "Elle est très travailleuse.", ""],
        ["orgulloso", "fier", "Estoy orgulloso de ti.", "Je suis fier de toi.", ""],
        ["celoso", "jaloux", "Es un poco celoso.", "Il est un peu jaloux.", ""],
        ["sorprendido", "surpris", "Estoy sorprendido.", "Je suis surpris.", ""],
        ["echar de menos", "manquer (à quelqu'un)", "Te echo de menos.", "Tu me manques.", "Construction inversée : c'est moi qui « te mets en moins »."],
        ["tener miedo", "avoir peur", "Tengo miedo de los perros.", "J'ai peur des chiens.", ""],
        ["tener ganas de", "avoir envie de", "Tengo ganas de verte.", "J'ai envie de te voir.", ""],
        ["enamorarse", "tomber amoureux", "Se enamoró de ella.", "Il est tombé amoureux d'elle.", "Amoureux DE : enamorado DE."],
        ["aburrirse", "s'ennuyer", "Me aburro en casa.", "Je m'ennuie à la maison.", ""],
        ["reírse", "rire", "Nos reímos mucho.", "Nous avons beaucoup ri.", ""],
        ["llorar", "pleurer", "El bebé llora.", "Le bébé pleure.", ""],
        ["la vergüenza", "la honte / la gêne", "¡Qué vergüenza!", "Quelle honte !", "« Embarrassé » = avergonzado (et surtout pas embarazada !)."]
      ]
    },
    {
      id: "conectores", name: "Connecteurs & expressions", icon: "🔗",
      cards: [
        ["además", "en plus", "Además, es barato.", "En plus, c'est bon marché.", ""],
        ["por eso", "c'est pour ça que", "Estaba cansado; por eso me fui.", "J'étais fatigué, c'est pour ça que je suis parti.", ""],
        ["entonces", "alors", "Entonces, ¿vienes o no?", "Alors, tu viens ou pas ?", ""],
        ["así que", "donc", "Llovía, así que me quedé en casa.", "Il pleuvait, donc je suis resté à la maison.", ""],
        ["aunque", "même si / bien que", "Aunque llueve, salgo.", "Même s'il pleut, je sors.", ""],
        ["como", "comme (cause)", "Como no tenía dinero, no fui.", "Comme je n'avais pas d'argent, je n'y suis pas allé.", ""],
        ["o sea", "c'est-à-dire / bref", "O sea, que no vienes.", "Bref, tu ne viens pas.", "Très oral."],
        ["por ejemplo", "par exemple", "Por ejemplo, el lunes.", "Par exemple, lundi.", ""],
        ["por supuesto", "bien sûr", "¡Por supuesto!", "Bien sûr !", ""],
        ["a veces", "parfois", "A veces voy al cine.", "Parfois, je vais au cinéma.", ""],
        ["a menudo", "souvent", "Viajo a menudo.", "Je voyage souvent.", ""],
        ["casi", "presque", "Casi nunca.", "Presque jamais.", ""],
        ["sobre todo", "surtout", "Me gusta el deporte, sobre todo el tenis.", "J'aime le sport, surtout le tennis.", ""],
        ["en cambio", "par contre", "Yo soy alto; en cambio, mi hermano es bajo.", "Moi, je suis grand ; par contre, mon frère est petit.", ""],
        ["quizás", "peut-être", "Quizás mañana.", "Peut-être demain.", ""],
        ["a lo mejor", "peut-être (à l'oral)", "A lo mejor llueve.", "Il va peut-être pleuvoir.", "Suivi de l'indicatif : a lo mejor viene."],
        ["de todas formas", "de toute façon", "De todas formas, gracias.", "De toute façon, merci.", ""],
        ["por cierto", "au fait", "Por cierto, ¿qué tal tu madre?", "Au fait, comment va ta mère ?", ""],
        ["¡qué va!", "mais non ! / pas du tout !", "—¿Estás cansado? —¡Qué va!", "— Tu es fatigué ? — Mais non !", ""],
        ["vale la pena", "ça vaut la peine", "Vale la pena visitarlo.", "Ça vaut la peine de le visiter.", ""],
        ["tener que", "devoir (+ infinitif)", "Tengo que trabajar.", "Je dois travailler.", "Obligation personnelle : tener que + infinitif."],
        ["hay que", "il faut", "Hay que ser paciente.", "Il faut être patient.", "Impersonnel : hay que + infinitif."]
      ]
    }
  ]
};
})();
