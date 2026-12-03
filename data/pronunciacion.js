/* Prononciation : les sons difficiles pour les francophones (espagnol d'Espagne).
   items : [espagnol, français, { mot_entendu: "conseil si la reconnaissance entend ce mot" }]
   strict : true = les accents écrits comptent (accent tonique : hablo ≠ habló). */
window.PRONUNCIACION = [
  {
    id: 'r', icon: '🌀', name: 'Le r roulé (r / rr)',
    rule: "Le r espagnol ne se fait <b>jamais dans la gorge</b> comme en français. Entre deux voyelles, <b>r</b> = un seul petit coup de langue juste derrière les dents du haut. <b>rr</b>, et le r en début de mot, = la langue <b>vibre</b> plusieurs fois.",
    tip: "Dis « tdtdtd » très vite, langue détendue : c'est déjà un r espagnol. Pour le rr, garde la vibration plus longtemps.",
    items: [
      ['pero', 'mais', { perro: "On a entendu « perro » (chien) : pour pero, un seul petit coup de langue." }],
      ['perro', 'chien', { pero: "On a entendu « pero » (mais) : fais vibrer plus longtemps le rr de perro !" }],
      ['caro', 'cher', { carro: "On a entendu « carro » : pour caro, un r bref." }],
      ['carro', 'chariot', { caro: "On a entendu « caro » (cher) : roule davantage le rr !" }],
      ['rojo', 'rouge'],
      ['arroz', 'riz'],
      ['El perro de Rosa corre rápido.', 'Le chien de Rosa court vite.']
    ]
  },
  {
    id: 'jota', icon: '🔥', name: 'La jota (j, ge, gi)',
    rule: "<b>j</b>, et <b>g</b> devant e / i, se prononcent <b>au fond de la gorge</b>, comme un souffle rauque — proche du « ch » allemand de <i>Bach</i>, ou du r français mais sans voix. Jamais comme le j français de « jour ».",
    tip: "Souffle comme pour embuer une vitre, en serrant le fond de la gorge.",
    items: [
      ['jamón', 'jambon'],
      ['ajo', 'ail'],
      ['gente', 'les gens'],
      ['joven', 'jeune'],
      ['jirafa', 'girafe'],
      ['Mi hijo Jorge juega en el jardín.', 'Mon fils Jorge joue dans le jardin.']
    ]
  },
  {
    id: 'theta', icon: '👅', name: 'Le « th » d’Espagne (z, ce, ci)',
    rule: "En Espagne, <b>z</b> et <b>c devant e / i</b> se prononcent la <b>langue entre les dents</b>, comme le « th » anglais de <i>think</i>. (En Amérique latine et aux Canaries, on dit simplement « s ».)",
    tip: "Pose le bout de la langue entre les dents et souffle doucement.",
    items: [
      ['cerveza', 'bière'],
      ['zapato', 'chaussure'],
      ['gracias', 'merci'],
      ['cinco', 'cinq'],
      ['caza', 'chasse', { casa: "On a entendu « casa » (maison) : pour caza (chasse), la langue entre les dents !" }],
      ['Cien cervezas en la plaza.', 'Cent bières sur la place.']
    ]
  },
  {
    id: 'bv', icon: '🅱️', name: 'B = V',
    rule: "En espagnol, <b>b et v se prononcent pareil</b> ! En début de phrase ou après m / n : un b franc (<i>vino</i> ≈ « bino »). Entre deux voyelles : un b très doux, les lèvres se touchent à peine. Le v français (dents sur la lèvre) n'existe pas.",
    tip: "Interdit de poser les dents sur la lèvre : les deux lèvres seulement.",
    items: [
      ['vino', 'vin'],
      ['vaso', 'verre'],
      ['uva', 'raisin'],
      ['beber', 'boire'],
      ['Valencia', 'Valence'],
      ['Bebo vino en Valencia.', 'Je bois du vin à Valence.']
    ]
  },
  {
    id: 'nasal', icon: '👃', name: 'Pas de voyelles nasales',
    rule: "« an, en, in, on, un » ne sont <b>jamais nasalisés</b> : on dit la voyelle bien claire, <b>puis</b> on prononce le n. <i>bien</i> = « bi-èn », pas « bi-un » ; <i>pan</i> = « pa-n », pas « pan » comme en français.",
    tip: "Exagère au début : sépare la voyelle et le n (« ta-m-bi-è-n »).",
    items: [
      ['bien', 'bien'],
      ['también', 'aussi'],
      ['pan', 'pain'],
      ['un momento', 'un moment'],
      ['canción', 'chanson'],
      ['Un tren en Santander.', 'Un train à Santander.']
    ]
  },
  {
    id: 'u', icon: '🔵', name: 'Le u se dit « ou »',
    rule: "Le <b>u</b> espagnol se dit toujours <b>« ou »</b> : <i>luna</i> = « louna ». Le son français « u » de <i>lune</i> n'existe pas en espagnol.",
    tip: "Arrondis bien les lèvres vers l'avant, comme pour « loup ».",
    items: [
      ['luna', 'lune'],
      ['mucho', 'beaucoup'],
      ['música', 'musique'],
      ['usted', 'vous'],
      ['Uruguay', 'Uruguay'],
      ['Una luna muy pura.', 'Une lune très pure.']
    ]
  },
  {
    id: 'll', icon: '🎈', name: 'll et y',
    rule: "<b>ll</b> et <b>y</b> se prononcent comme le <b>« y » de <i>yaourt</i></b> (parfois plus fort, presque « dj »). Jamais « l », ni « ill » à la française.",
    tip: "Pense à « yo-yo » : <i>pollo</i> = « po-yo », <i>calle</i> = « ca-yé ».",
    items: [
      ['llamar', 'appeler'],
      ['calle', 'rue'],
      ['pollo', 'poulet'],
      ['playa', 'plage'],
      ['lluvia', 'pluie'],
      ['Me llamo Guillermo y vivo en Sevilla.', "Je m'appelle Guillermo et j'habite à Séville."]
    ]
  },
  {
    id: 'acento', icon: '🎯', name: "L'accent tonique", strict: true,
    rule: "Chaque mot a <b>une syllabe plus forte</b>, et les francophones ont tendance à tout accentuer à la fin. Règle : mot terminé par une voyelle, n ou s → l'<b>avant-dernière</b> syllabe (<i>CA-sa, HA-blan</i>) ; sinon → la <b>dernière</b> (<i>ha-BLAR, Ma-DRID</i>). L'accent écrit marque une exception (<i>MÉ-di-co, can-CIÓN</i>). Il peut changer le sens !",
    tip: "Tape dans tes mains sur la syllabe forte en disant le mot.",
    items: [
      ['hablo', 'je parle', { 'habló': "On a entendu « habló » (il a parlé) : appuie sur le début, HA-blo." }],
      ['habló', 'il a parlé', { hablo: "On a entendu « hablo » (je parle) : appuie sur la fin, ha-BLÓ !" }],
      ['papá', 'papa', { papa: "On a entendu « papa » (le pape, ou la pomme de terre en Amérique) : appuie sur la fin, pa-PÁ !" }],
      ['médico', 'médecin'],
      ['teléfono', 'téléphone'],
      ['Mi médico habló por teléfono.', 'Mon médecin a parlé au téléphone.']
    ]
  },
  {
    id: 'trab', icon: '🌪️', name: 'Trabalenguas (virelangues)',
    rule: "Pour tout combiner : r roulé, jota, « th »… Commence <b>lentement</b> en articulant chaque son, puis accélère.",
    tip: "Écoute d'abord en mode 🐢, puis répète par petits morceaux.",
    items: [
      ['Tres tristes tigres tragaban trigo en un trigal.', 'Trois tristes tigres avalaient du blé dans un champ de blé.'],
      ['El perro de San Roque no tiene rabo.', "Le chien de San Roque n'a pas de queue."],
      ['Erre con erre, cigarro; erre con erre, barril.', 'R avec r, cigare ; r avec r, baril.'],
      ['Pablito clavó un clavito.', 'Le petit Pablo a planté un petit clou.']
    ]
  }
];
