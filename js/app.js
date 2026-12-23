(() => {
'use strict';

/* ---------- Utilitaires ---------- */
const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');
const modalRoot = $('#modal-root');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fold = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const clean = s => s.toLowerCase().replace(/[¿?¡!.,;:«»"()…—]/g, ' ').replace(/\s+/g, ' ').trim();
const ART = /^(el|la|los|las|un|una|unos|unas)\s+/;

const reducedMotion = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const buzz = p => { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) { /* ignore */ } };
function confetti() {
  if (reducedMotion() || !document.body.appendChild) return;
  const box = document.createElement('div');
  box.className = 'confetti';
  const colors = ['#c2410c', '#f2b705', '#15803d', '#1d4ed8', '#e05a1c', '#fbbf24'];
  for (let i = 0; i < 70; i++) {
    const s = document.createElement('i');
    s.style.left = Math.random() * 100 + '%';
    s.style.background = colors[i % colors.length];
    s.style.animationDelay = Math.random() * 0.6 + 's';
    s.style.animationDuration = 1.8 + Math.random() * 1.4 + 's';
    s.style.transform = `rotate(${Math.random() * 360}deg)`;
    box.appendChild(s);
  }
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 3600);
}
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2400);
}

/* ---------- Niveaux & cartes ---------- */
const LEVELS = [
  { id: 'A1', name: 'Débutant', desc: 'Se présenter, commander, s\'orienter' },
  { id: 'A2', name: 'Élémentaire', desc: 'Le passé, les goûts, la vie quotidienne' },
  { id: 'B1', name: 'Intermédiaire', desc: 'Subjonctif, futur, donner son avis' },
  { id: 'B2', name: 'Avancé', desc: 'Nuances, idiomes, débattre' },
  { id: 'C1', name: 'Autonome', desc: 'Presse, registres, littérature' },
  { id: 'C2', name: 'Maîtrise', desc: 'Comme un natif' }
];

const CARDS = {}, TOPICS = {};
for (const [lvl, deck] of Object.entries(window.DECKS || {})) {
  TOPICS[lvl] = deck.topics.map(t => ({
    id: t.id, name: t.name, icon: t.icon,
    ids: t.cards.map(c => {
      const id = `${lvl}:${t.id}:${c[0]}`;
      const base = { id, level: lvl, topic: t.id };
      CARDS[id] = t.type === 'pattern'
        ? { ...base, fr: c[0], es: c[1], examples: c[2], ex: '', exFr: '', note: c[3] || '', kind: 'pattern' }
        : Array.isArray(c[2])
        ? { ...base, es: c[0], fr: c[1], forms: c[2], ex: '', exFr: '', note: c[3] || '', kind: 'conj', tense: t.tense || 'au présent', persons: t.persons || null }
        : { ...base, es: c[0], fr: c[1], ex: c[2] || '', exFr: c[3] || '', note: c[4] || '', trap: c[5] || '' };
      return id;
    })
  }));
}
/* --- Ponts FR → ES : un mot espagnol ressemble-t-il au français ? ---
   clear = transparent (la familia ≈ la famille), near = cousin (escribir ≈ écrire), trap = faux ami. */
const COG_ES = [[/cion$/, 'tion'], [/sion$/, 'sion'], [/dad$/, 'te'], [/tad$/, 'te'], [/oso$/, 'eux'], [/osa$/, 'euse'], [/mente$/, 'ment'],
  [/ia$/, 'ie'], [/ico$/, 'ique'], [/ica$/, 'ique'], [/ivo$/, 'if'], [/iva$/, 'ive'], [/ario$/, 'aire'], [/ista$/, 'iste'], [/ismo$/, 'isme'],
  [/(ar|er|ir)$/, 'er'], [/o$/, ''], [/a$/, 'e']];
const levD = (a, b) => {
  let p = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
  return p[b.length];
};
const cogNorm = s => fold(s.toLowerCase()).replace(/\([^)]*\)/g, ' ').replace(/[¿?¡!.,;:«»"…]/g, ' ')
  .replace(/^\s*(el|la|los|las|un|una|le|les|l'|une|des|du|se |s')\s*/, '').replace(/\s+/g, ' ').trim();
const cogShape = s => s.replace(/ñ/g, 'gn').replace(/ll/g, 'l').replace(/b/g, 'v').replace(/z/g, 'c').replace(/ph/g, 'f').replace(/th/g, 't').replace(/y/g, 'i').replace(/(.)\1/g, '$1');
function cognate(card) {
  if (card.kind) return null;
  if (card.trap) return 'trap';
  const es = cogNorm(card.es);
  if (!es || es.split(' ').length > 2) return null;
  const esT = cogShape(es.split(' ').map(w => COG_ES.reduce((x, [r, to]) => r.test(x) ? x.replace(r, to) : x, w)).join(' '));
  let best = 0;
  for (const f of card.fr.split(/[\/,;]| ou /)) {
    const fr = cogShape(cogNorm(f));
    if (!fr) continue;
    for (const x of [cogShape(es), esT]) if (Math.min(x.length, fr.length) >= 3 || x === fr) best = Math.max(best, 1 - levD(x, fr) / Math.max(x.length, fr.length));
  }
  return best >= 0.75 ? 'clear' : best >= 0.5 ? 'near' : null;
}
for (const c of Object.values(CARDS)) c.cog = cognate(c);
const COG_STATS = (() => { const w = Object.values(CARDS).filter(c => !c.kind); return { words: w.length, clear: w.filter(c => c.cog === 'clear').length, near: w.filter(c => c.cog === 'near').length }; })();
const bridgeHTML = c => c.cog === 'clear' ? `<div class="bridge b-clear">🟢 <b>Mot transparent</b> — presque comme en français</div>`
  : c.cog === 'near' ? `<div class="bridge b-near">🟡 <b>Cousin du français</b> — la ressemblance t'aide à le retenir</div>` : '';

const scopeIds = (lvl, topicId) => (TOPICS[lvl] || []).filter(t => !topicId || t.id === topicId).flatMap(t => t.ids);
const topicOf = id => (TOPICS[CARDS[id].level] || []).find(t => t.id === CARDS[id].topic);

/* ---------- Sauvegarde ---------- */
const KEY = 'vamos.v1';
const defaults = () => ({
  cards: {}, xp: 0, level: 'A1',
  streak: { count: 0, last: null },
  days: {},
  badges: {}, best: { speed: 0 }, placement: null, name: '', onboarded: false, diag: {}, stories: {}, pron: {}, verbs: {}, dial: {}, ear: {}, act: {}, plan: null, plans: 0,
  settings: { newPerDay: 10, autoAudio: true, rate: 0.9, goal: 50, theme: 'auto', planLen: 10 }
});
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) { const d = JSON.parse(raw); const def = defaults(); return { ...def, ...d, settings: { ...def.settings, ...d.settings } }; }
  } catch (e) { /* stockage indisponible */ }
  return defaults();
}
let S = load();
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } }

const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const yesterdayKey = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayKey(d); };
function today() { const k = dayKey(); return S.days[k] || (S.days[k] = { reviews: 0, correct: 0, new: 0, xp: 0 }); }
function bumpStreak() {
  const k = dayKey();
  if (S.streak.last === k) return;
  S.streak.count = S.streak.last === yesterdayKey() ? S.streak.count + 1 : 1;
  S.streak.last = k;
}
const streakNow = () => (S.streak.last === dayKey() || S.streak.last === yesterdayKey()) ? S.streak.count : 0;

function levelStats(lvl, topicId) {
  const now = Date.now();
  let due = 0, seen = 0, mastered = 0, fresh = 0;
  const ids = scopeIds(lvl, topicId);
  for (const id of ids) {
    const c = S.cards[id];
    if (!c) { fresh++; continue; }
    seen++;
    if (c.due <= now) due++;
    if (c.s >= 21) mastered++;
  }
  return { total: ids.length, due, seen, mastered, fresh };
}
const newLeftToday = () => Math.max(0, S.settings.newPerDay - today().new);

/* ---------- Progression du joueur ---------- */
const TITLES = ['Turista', 'Viajero', 'Aprendiz', 'Estudiante', 'Conversador', 'Explorador', 'Hablante', 'Experto', 'Maestro', 'Nativo de honor'];
function playerLevel(xp = S.xp) {
  const n = Math.floor(Math.sqrt(xp / 30)) + 1, cur = 30 * (n - 1) ** 2, nxt = 30 * n ** 2;
  return { n, title: TITLES[Math.min(TITLES.length - 1, Math.floor((n - 1) / 2))], pct: (xp - cur) / (nxt - cur), toNext: nxt - xp };
}
function addXP(n) {
  const t = today(), before = t.xp;
  S.xp += n; t.xp += n;
  if (before < S.settings.goal && t.xp >= S.settings.goal) toast('🎯 Objectif du jour atteint ! ¡Olé!');
}
// Part estimée des mots d'une conversation courante couverte par le vocabulaire connu (courbe de fréquence de l'espagnol).
const COVERAGE = [[0, 0], [100, 45], [300, 60], [500, 68], [1000, 78], [2000, 86], [3000, 90], [5000, 94], [10000, 97]];
const knownWords = () => Object.entries(S.cards).filter(([id, c]) => CARDS[id] && !CARDS[id].kind && c.s >= 3 && (c.reps >= 2 || c.sorted)).length;
function coverage(n = knownWords()) {
  for (let i = 1; i < COVERAGE.length; i++) {
    const [x0, y0] = COVERAGE[i - 1], [x1, y1] = COVERAGE[i];
    if (n <= x1) return Math.round(y0 + (y1 - y0) * (n - x0) / (x1 - x0));
  }
  return 97;
}

const BADGES = [
  { id: 'first', icon: '👣', name: 'Premiers pas', desc: 'Terminer une première séance' },
  { id: 'streak3', icon: '🔥', name: 'En feu', desc: '3 jours de suite' },
  { id: 'streak7', icon: '📆', name: 'Une semaine', desc: '7 jours de suite' },
  { id: 'streak30', icon: '🏅', name: 'Inarrêtable', desc: '30 jours de suite' },
  { id: 'words50', icon: '🌱', name: '50 mots', desc: 'Découvrir 50 mots' },
  { id: 'words150', icon: '🌿', name: '150 mots', desc: 'Découvrir 150 mots' },
  { id: 'words300', icon: '🌳', name: '300 mots', desc: 'Découvrir 300 mots' },
  { id: 'master50', icon: '🧠', name: 'Mémoire d\'éléphant', desc: '50 mots maîtrisés (révision à 3 semaines et plus)' },
  { id: 'perfect', icon: '💯', name: 'Sans faute', desc: 'Une séance de 10 réponses ou plus à 100 %' },
  { id: 'goal', icon: '🎯', name: 'Objectif atteint', desc: 'Atteindre son objectif du jour' },
  { id: 'conj', icon: '🔁', name: 'Conjugueur', desc: 'Découvrir les 18 verbes' },
  { id: 'bridges', icon: '🌉', name: 'Bâtisseur de ponts', desc: 'Découvrir les 13 règles FR → ES' },
  { id: 'traps', icon: '🕵️', name: 'Détective', desc: 'Découvrir tous les faux amis' },
  { id: 'speed20', icon: '⚡', name: 'Éclair', desc: '20 points en Contrarreloj' },
  { id: 'test', icon: '🧭', name: 'Boussole', desc: 'Passer le test de niveau' },
  { id: 'reader', icon: '📖', name: 'Lecteur', desc: 'Lire une première histoire' },
  { id: 'reader5', icon: '📚', name: 'Rat de bibliothèque', desc: 'Lire 5 histoires' },
  { id: 'talk', icon: '💬', name: 'Débrouille', desc: 'Terminer 3 dialogues' },
  { id: 'talk5', icon: '🎭', name: 'Sans filet', desc: 'Réussir 3 dialogues sans filet (2 étoiles et plus)' },
  { id: 'plan1', icon: '🗓️', name: 'Bien parti', desc: 'Terminer un premier plan du jour' },
  { id: 'plan7', icon: '🧱', name: 'Pierre par pierre', desc: 'Terminer 7 plans du jour' },
  { id: 'ear', icon: '👂', name: 'Fine oreille', desc: 'Atteindre la vitesse « Naturel » dans 2 exercices d\'écoute' },
  { id: 'verbs', icon: '⚙️', name: 'Mécanicien', desc: '30 verbes-temps solides dans l\'atelier' },
  { id: 'voice', icon: '🎤', name: 'Bonne voix', desc: 'Réussir 80 % d\'un module de prononciation' }
];
const topicDone = topicId => Object.values(TOPICS).flat().filter(t => t.id === topicId).every(t => t.ids.every(id => S.cards[id]));
function checkBadges(ctx = {}) {
  const words = Object.keys(S.cards).filter(id => CARDS[id] && !CARDS[id].kind).length;
  const mastered = Object.values(S.cards).filter(c => c.s >= 21).length;
  const st = streakNow();
  const rules = {
    first: ctx.session, perfect: ctx.perfect,
    streak3: st >= 3, streak7: st >= 7, streak30: st >= 30,
    words50: words >= 50, words150: words >= 150, words300: words >= 300, master50: mastered >= 50,
    goal: today().xp >= S.settings.goal,
    verbs: Object.values(S.verbs || {}).filter(c => c.b >= 3).length >= 30, conj: topicDone('conjugacion'), bridges: topicDone('patrones'), traps: topicDone('falsos'),
    speed20: S.best.speed >= 20, test: !!S.placement,
    reader: Object.keys(S.stories || {}).length >= 1, reader5: Object.keys(S.stories || {}).length >= 5,
    talk: Object.values(S.dial || {}).filter(d => d.s || d.w).length >= 3, talk5: Object.values(S.dial || {}).filter(d => d.w >= 2).length >= 3,
    plan1: (S.plans || 0) >= 1, plan7: (S.plans || 0) >= 7,
    ear: Object.values(S.ear || {}).filter(e => e.v >= 2).length >= 2,
    voice: Object.values(S.pron || {}).some(p => p.pct >= 80)
  };
  const fresh = BADGES.filter(b => rules[b.id] && !S.badges[b.id]);
  for (const b of fresh) S.badges[b.id] = Date.now();
  if (fresh.length) { save(); toast(`🏅 Nouveau badge : ${fresh[0].icon} ${fresh[0].name}${fresh.length > 1 ? ` (+${fresh.length - 1})` : ''}`); }
  return fresh;
}
const badgeChips = list => list.length ? `<div class="new-badges">${list.map(b => `<span class="badge-chip">${b.icon} ${esc(b.name)}</span>`).join('')}</div>` : '';

/* ---------- Audio (synthèse vocale) ---------- */
let voice = null;
const isApple = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent || '');
function pickVoice() {
  const vs = speechSynthesis.getVoices().filter(v => /^es[-_]ES/i.test(v.lang));
  const all = vs.length ? vs : speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang));
  voice = all.find(v => /premium|enhanced|mónica|monica|google/i.test(v.name)) || all[0] || null;
}
const hasTTS = 'speechSynthesis' in window;
if (hasTTS) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function speak(text, rate, opt = {}) {
  if (!hasTTS) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/\s*\/\s*/g, ', ').replace(/—/g, ''));
  u.lang = 'es-ES'; u.rate = rate || S.settings.rate;
  const v = opt.voice || voice; if (v) u.voice = v;
  if (opt.pitch) u.pitch = opt.pitch;
  if (opt.onend) u.onend = opt.onend;
  speechSynthesis.speak(u);
}
// Une voix (ou au moins un ton) différente par personnage.
function speakerVoice(k) {
  const vs = hasTTS ? speechSynthesis.getVoices().filter(v => /^es[-_]ES/i.test(v.lang)) : [];
  const ordered = voice ? [voice, ...vs.filter(v => v !== voice)] : vs;
  return { voice: ordered.length ? ordered[k % ordered.length] : null, pitch: ordered.length > 1 ? 1 : [1, 0.8, 1.2, 0.9][k % 4] };
}

/* ---------- Vérification des réponses écrites ---------- */
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
const RANK = { exact: 5, accent: 4, article: 3, typo: 2, gender: 1, wrong: 0 };
function compare(inp, a) {
  if (inp === a) return 'exact';
  if (fold(inp) === fold(a)) return 'accent';
  const aArt = a.match(ART), iArt = inp.match(ART);
  const aCore = fold(a.replace(ART, '')), iCore = fold(inp.replace(ART, ''));
  if (aArt && !iArt && iCore === aCore) return 'article';
  if (aArt && iArt && aArt[1] !== iArt[1] && iCore === aCore) return 'gender';
  if (aCore.length >= 4 && lev(iCore, aCore) <= 1) return 'typo';
  return 'wrong';
}
function checkAnswer(input, answer) {
  const inp = clean(input);
  if (!inp) return 'wrong';
  let best = 'wrong';
  for (const a of answer.split('/').map(clean)) { const r = compare(inp, a); if (RANK[r] > RANK[best]) best = r; }
  return best;
}
const KIND_GRADE = { exact: 3, accent: 2, article: 2, typo: 2, gender: 1, wrong: 1 };
const FEEDBACK = {
  exact: () => '¡Perfecto! 🎉',
  accent: x => `Presque ! Attention aux accents : <b>${esc(x)}</b>`,
  article: x => `Bien ! N'oublie pas l'article : <b>${esc(x)}</b>`,
  typo: x => `Presque — petite faute : <b>${esc(x)}</b>`,
  gender: x => `Attention au genre ! On dit <b>${esc(x)}</b>`,
  wrong: x => `La bonne réponse : <b>${esc(x)}</b>`
};
// Conjugaison : seules les formes exactes (ou à un accent près) comptent — « habla » ≠ « hablas ».
const conjKind = (input, form) => { const k = compare(clean(input), clean(form)); return k === 'exact' || k === 'accent' ? k : 'wrong'; };
const PERSONS = ['yo', 'tú', 'él / ella / usted', 'nosotros', 'vosotros', 'ellos / ellas / ustedes'];
const PERSONS_SHORT = ['yo', 'tú', 'él', 'nosotros', 'vosotros', 'ellos'];

/* ---------- Fragments HTML ---------- */
// Trouve le mot de la carte dans la phrase d'exemple (sans article, insensible aux accents).
function findWord(ex, es) {
  const core = fold(clean(es.split('/')[0]).replace(ART, ''));
  if (core.length < 2) return null;
  const hay = fold(ex.toLowerCase());
  let i = hay.indexOf(core);
  while (i >= 0) {
    const before = hay[i - 1], after = hay[i + core.length];
    if (!(before && /\p{L}/u.test(before)) && !(after && /\p{L}/u.test(after))) return { i, len: core.length };
    i = hay.indexOf(core, i + 1);
  }
  return null;
}
function highlight(ex, es) {
  const f = findWord(ex, es);
  if (!f || f.len < 3) return esc(ex);
  return esc(ex.slice(0, f.i)) + '<mark>' + esc(ex.slice(f.i, f.i + f.len)) + '</mark>' + esc(ex.slice(f.i + f.len));
}
function clozeOf(c) {
  if (c.kind === 'conj' || !c.ex) return null;
  const f = findWord(c.ex, c.es);
  return f ? { before: c.ex.slice(0, f.i), answer: c.ex.slice(f.i, f.i + f.len), after: c.ex.slice(f.i + f.len) } : null;
}
// Une forme null = personne absente (ex. pas de « yo » à l'impératif) ; une table peut renommer les personnes.
const personLabel = (c, i) => (c.persons && c.persons[i]) || PERSONS[i];
const conjRows = c => c.forms.map((f, i) => [f, i]).filter(([f]) => f != null);
const conjSpeech = c => conjRows(c).map(([f, i]) => c.persons ? f : `${PERSONS_SHORT[i]} ${f}`).join(', ');
const conjTable = c => `<table class="conj">${conjRows(c).map(([f, i]) => `<tr><th>${personLabel(c, i)}</th><td>${esc(f)}</td></tr>`).join('')}</table>
  ${hasTTS ? `<button class="btn ghost" data-act="say" data-t="${esc(conjSpeech(c))}">🔊 Écouter la conjugaison</button>` : ''}`;
const accentsHTML = () => `<div class="accents">${['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'].map(ch => `<button class="acc" data-act="ins" data-ch="${ch}" tabindex="-1">${ch}</button>`).join('')}</div>`;
const answerInput = cur => `<input id="answer" class="answer ${cur.phase === 'answered' ? 'k-' + cur.kind : ''}" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"
  placeholder="Ta réponse…" value="${esc(cur.input || '')}" ${cur.phase === 'answered' ? 'disabled' : ''} aria-label="Réponse en espagnol">`;
const typedActions = (cur, expected) => cur.phase === 'answered'
  ? `<div class="feedback ${cur.g >= 2 ? 'ok' : 'ko'}">${FEEDBACK[cur.kind](expected)}</div>
     <button class="btn primary big" data-act="continue">Continuer <kbd>Entrée</kbd></button>`
  : `<div class="row"><button class="btn ghost" data-act="dunno">Je ne sais pas</button>
     <button class="btn primary" data-act="check">Vérifier <kbd>Entrée</kbd></button></div>`;
const audioBtn = (text, cls = '') => hasTTS ? `<button class="audio ${cls}" data-act="say" data-t="${esc(text)}" aria-label="Écouter">🔊</button>` : '';
const wordHTML = es => `<div class="word"><span>${esc(es)}</span>${audioBtn(es)}</div>`;
const exHTML = c => c.ex ? `<div class="example"><div class="ex-es">${highlight(c.ex, c.es)} ${audioBtn(c.ex, 'sm')}</div><div class="ex-fr">${esc(c.exFr)}</div></div>` : '';
const tipHTML = c => {
  if (!c.note) return '';
  const warn = /^Faux ami/.test(c.note);
  return `<div class="tip ${warn ? 'warn' : ''}"><b>${warn ? '⚠️ Piège' : '💡 Astuce'}</b> ${esc(c.note)}</div>`;
};
// Genre : « el / la » + nom. Un piège = genre différent du français (la leche / le lait).
function genderInfo(c) {
  if (c.kind || c.es.includes('/') || c.es === 'el agua') return null;
  const m = c.es.match(/^(el|la)\s+(.+)$/);
  return m ? { art: m[1], core: m[2] } : null;
}
function genderTrap(c) {
  const g = genderInfo(c), f = c.fr.match(/^(le|la)\s/);
  return !!(g && f && (f[1] === 'le') !== (g.art === 'el'));
}
const genderTip = c => genderTrap(c) && !/masculin|féminin/i.test(c.note)
  ? `<div class="tip gender"><b>🔀 Genre</b> ${genderInfo(c).art === 'el' ? 'Masculin' : 'Féminin'} en espagnol, ${genderInfo(c).art === 'el' ? 'féminin' : 'masculin'} en français !</div>` : '';
const patternRule = c => `<div class="rule"><span class="rule-fr">${esc(c.fr)}</span><span class="rule-arrow">→</span><span class="rule-es">${esc(c.es)}</span></div>`;
const patternPairs = (c, skip) => `<div class="pairs">${c.examples.map((p, i) => [p, i]).filter(([, i]) => i !== skip).slice(0, 6).map(([[f, e]]) =>
  `<button class="pair" data-act="say" data-t="${esc(e)}"><span>${esc(f)}</span><b>${esc(e)}</b></button>`).join('')}</div>`;
const tagHTML = (c, label) => { const t = topicOf(c.id); return `<div class="tag">${label ? `<span class="tag-mode">${label}</span>` : ''}<span>${t ? t.icon + ' ' + esc(t.name) : ''}</span></div>`; };

/* ---------- Accueil ---------- */
let screen = 'home', sess = null, showAllTopics = false;

/* ---------- Accueil d'un nouvel utilisateur : prénom puis test de niveau ---------- */
const hasProgress = () => Object.keys(S.cards).length > 0 || !!S.placement;
function renderWelcome(step = 'name') {
  stopGame();
  screen = 'welcome'; sess = null;
  if (step === 'name') {
    app.innerHTML = `<div class="welcome pop">
      <div class="w-logo">¡Vamos!</div>
      <p class="w-tag">L'espagnol d'Espagne, pensé pour les francophones.</p>
      <form class="w-card" data-form="name">
        <h1>¡Hola! 👋<br>Comment tu t'appelles ?</h1>
        <input id="w-name" class="w-input" type="text" maxlength="30" autocomplete="given-name" autocapitalize="words"
          placeholder="Ton prénom" value="${esc(S.name)}" aria-label="Ton prénom">
        <button class="btn primary big" type="submit">Continuer →</button>
      </form>
      <p class="muted small">Ton prénom reste sur cet appareil.</p>
    </div>`;
    const inp = $('#w-name'); setTimeout(() => inp && inp.focus(), 50);
    return;
  }
  if (step === 'bridge') {
    const pool = shuffle(Object.values(CARDS).filter(c => c.cog === 'clear' && ['A1', 'A2', 'B1'].includes(c.level)
      && !/\s/.test(c.es.replace(ART, '')) && c.es.replace(ART, '').length >= 6 && c.fr.length <= 22 && !/[\/(]/.test(c.fr))).slice(0, 9);
    app.innerHTML = `<div class="welcome pop">
      <h1>${esc(S.name)}, tu parles déjà espagnol 😉</h1>
      <p class="hero-sub">Tu n'as jamais appris ces mots. Tu les comprends quand même ? Touche-les pour vérifier.</p>
      <div class="w-words">${pool.map(c => `<button class="w-word" data-act="w-flip" data-t="${esc(c.es)}"><b>${esc(c.es)}</b><span>${esc(c.fr)}</span></button>`).join('')}</div>
      <div class="w-fact">Dans ¡Vamos!, <b>${(COG_STATS.clear + COG_STATS.near).toLocaleString('fr-FR')} mots sur ${COG_STATS.words.toLocaleString('fr-FR')}</b> ressemblent au français,
        et 13 règles (<span class="nw">-tion → -ción</span>, <span class="nw">-té → -dad</span>…) t'en ouvrent des milliers d'autres.
        Les mots transparents, on les valide en un clic : ton temps va à ce qui est vraiment nouveau.</div>
      <div class="actions"><button class="btn primary big" data-act="w-next">Continuer →</button></div>
    </div>`;
    return;
  }
  app.innerHTML = `<div class="welcome pop">
    <div class="sum-emoji">🧭</div>
    <h1>Encantado, ${esc(S.name)} !</h1>
    <p class="hero-sub">Pour ne pas perdre de temps avec ce que tu sais déjà, fais le <b>test de niveau</b> :
      3 minutes, de A1 à C1. On te placera directement au bon niveau.</p>
    <div class="w-steps">
      <div><b>~3 min</b><span>questions à choix</span></div>
      <div><b>A1 → C1</b><span>ça s'arrête à ta limite</span></div>
      <div><b>0 stress</b><span>« Je ne sais pas » est permis</span></div>
    </div>
    <div class="actions">
      <button class="btn primary big" data-act="w-test">🧭 Faire le test (3 min)</button>
      <button class="btn ghost" data-act="w-begin">Je débute complètement → A1</button>
    </div>
  </div>`;
}
function submitName() {
  const v = ($('#w-name')?.value || '').trim().replace(/\s+/g, ' ').slice(0, 30);
  if (!v) { const i = $('#w-name'); i.classList.remove('shake'); void i.offsetWidth; i.classList.add('shake'); i.focus(); return; }
  S.name = v.charAt(0).toUpperCase() + v.slice(1);
  // Utilisateur déjà en cours d'apprentissage : on ne lui repropose pas le test.
  if (hasProgress()) { S.onboarded = true; save(); renderHome(); toast(`¡Hola, ${S.name}! 👋`); return; }
  save(); renderWelcome('bridge');
}
const finishOnboarding = () => { S.onboarded = true; save(); };

function renderHome() {
  stopStory(); stopPron();
  if (!S.onboarded) return renderWelcome(S.name && !hasProgress() ? 'bridge' : 'name');
  stopGame();
  screen = 'home'; sess = null;
  const pl = playerLevel(), goal = S.settings.goal, goalPct = Math.min(100, Math.round(100 * today().xp / goal));
  const isNewUser = !Object.keys(S.cards).length && !S.placement;
  const lvl = TOPICS[S.level] ? S.level : 'A1';
  const t = today();
  const allCards = Object.values(S.cards);
  const mastered = allCards.filter(c => c.s >= 21).length;
  const acc = t.reviews ? Math.round(100 * t.correct / t.reviews) + '%' : '—';

  app.innerHTML = `
  <header class="topbar">
    <div class="brand">¡Vamos!<small>L'espagnol pour francophones</small></div>
    <div class="pills">
      <span class="pill" title="Série de jours">🔥 ${streakNow()}</span>
      <span class="pill" title="Points d'expérience">⭐ ${S.xp}</span>
      <button class="icon-btn" data-act="settings" aria-label="Réglages">⚙️</button>
    </div>
  </header>

  <section class="player">
    <div class="ring ${goalPct >= 100 ? 'done' : ''}" style="--p:${goalPct}" title="Objectif du jour">
      <span><b>${goalPct >= 100 ? '🎯' : today().xp}</b><small>${goalPct >= 100 ? 'objectif atteint' : `/ ${goal} XP`}</small></span>
    </div>
    <div class="p-main">
      <div class="p-title">Nv ${pl.n} · <b>${pl.title}</b></div>
      <div class="p-bar"><i style="width:${Math.round(100 * pl.pct)}%"></i></div>
      <div class="p-sub">${pl.toNext} XP avant le niveau ${pl.n + 1}</div>
      <div class="p-cov">Tu comprends ≈ <b>${coverage()} %</b> des mots d'une conversation courante <span class="muted">(estimation)</span></div>
    </div>
  </section>

  ${installBanner()}

  ${planHTML(isNewUser)}

  <section class="stats">
    <div class="stat"><b>${allCards.length}</b><span>mots vus</span></div>
    <div class="stat"><b>${mastered}</b><span>maîtrisés</span></div>
    <div class="stat"><b>${acc}</b><span>réussite du jour</span></div>
    <div class="stat"><b>${streakNow()}</b><span>jours de suite</span></div>
  </section>

  <section>
    <h2>Modes de jeu</h2>
    <div class="games">
      <button class="game g-verb" data-act="verbs"><span class="g-icon">⚙️</span><b>Atelier des verbes</b><span>${vDue() ? `${vDue()} à revoir · ` : ''}${VERBS.length} verbes, ${TENSES.length} temps et le duel « he comido / comí »</span></button>
      <button class="game g-dial" data-act="dials"><span class="g-icon">💬</span><b>Débrouille-toi en Espagne</b><span>${(() => { const d = nextDial(); return d ? `À toi de parler : ${esc(d.title)}` : 'Bar, médecin, logement… à toi de parler'; })()}</span></button>
      <button class="game" data-act="speed"><span class="g-icon">⚡</span><b>Contrarreloj</b><span>60 secondes, un max de mots. Record : ${S.best.speed}</span></button>
      <button class="game" data-act="placement"><span class="g-icon">🧭</span><b>Test de niveau</b><span>${S.placement ? `Dernier résultat : ${S.placement.level || 'Débutant'}` : '3 minutes pour situer ton niveau'}</span></button>
      <button class="game" data-act="sort"><span class="g-icon">🧹</span><b>Tri rapide</b><span>Déjà des bases ? Marque les mots que tu connais.</span></button>
      <button class="game g-story" data-act="stories"><span class="g-icon">📖</span><b>Histoires</b><span>${(() => { const n = nextStory(); return n ? `Prête pour toi : ${esc(n.title)}` : "L'aventure de Léa en Espagne"; })()}</span></button>
      <button class="game g-pron" data-act="pron"><span class="g-icon">🗣️</span><b>Prononciation</b><span>r roulé, jota, « th »… avec ton micro</span></button>
      <button class="game g-ear" data-act="ear"><span class="g-icon">👂</span><b>Écoute</b><span>Mots jumeaux, nombres, dictées, annonces</span></button>
      <button class="game g-diag" data-act="diag"><span class="g-icon">🩺</span><b>Diagnostic</b><span>${(() => { const t = diagTop()[0]; return t ? `Ton piège n°1 : ${esc(t.c.name)}` : diagTested() ? 'Aucun piège actif 🎉' : 'Tes pièges de francophone, en 2 min'; })()}</span></button>
    </div>
  </section>

  ${weekHTML()}

  <section>
    <h2>Niveaux</h2>
    <div class="levels">${LEVELS.map(l => {
      const has = !!TOPICS[l.id], s = has ? levelStats(l.id) : null;
      const p = has ? Math.round(100 * s.seen / s.total) : 0;
      return `<button class="level ${l.id === lvl ? 'active' : ''} ${has ? '' : 'locked'}" ${has ? `data-act="level" data-id="${l.id}"` : 'disabled'}>
        <span class="l-id">${l.id}</span>
        <span class="l-name">${l.name}</span>
        <span class="l-desc">${esc(l.desc)}</span>
        ${has ? `<span class="l-bar"><i style="width:${p}%"></i></span><span class="l-count">${s.seen} / ${s.total} mots</span>` : `<span class="l-soon">Bientôt</span>`}
      </button>`;
    }).join('')}</div>
  </section>

  <section>
    <h2>Thèmes ${lvl}</h2>
    <div class="topics">${(TOPICS[lvl] || []).slice(0, showAllTopics ? 99 : 6).map(tp => {
      const s = levelStats(lvl, tp.id), p = Math.round(100 * s.seen / s.total);
      return `<button class="topic" data-act="topic" data-id="${tp.id}">
        <span class="t-icon">${tp.icon}</span>
        <span class="t-main"><span class="t-name">${esc(tp.name)}</span><span class="t-bar"><i style="width:${p}%"></i></span></span>
        <span class="t-meta">${s.due ? `<b class="due" title="à réviser">${s.due}</b>` : ''}<span>${s.seen}/${s.total}</span></span>
      </button>`;
    }).join('')}</div>
    ${(TOPICS[lvl] || []).length > 6 ? `<button class="more-btn" data-act="all-topics">${showAllTopics ? 'Réduire ↑' : `Voir les ${TOPICS[lvl].length} thèmes ↓`}</button>` : ''}
  </section>

  <details class="fold">
    <summary><span>Badges · ${Object.keys(S.badges).length} / ${BADGES.length}</span>
      <span class="fold-icons">${BADGES.filter(b => S.badges[b.id]).slice(-6).map(b => b.icon).join('') || '<span class="muted small">aucun pour l\'instant</span>'}</span></summary>
    <div class="badges">${BADGES.map(b => `<div class="bdg ${S.badges[b.id] ? 'got' : ''}" title="${esc(b.desc)}"><span>${b.icon}</span><b>${esc(b.name)}</b><small>${esc(b.desc)}</small></div>`).join('')}</div>
  </details>

  <details class="method">
    <summary>Comment fonctionne la méthode ?</summary>
    <ul>
      <li><b>Répétition espacée (FSRS).</b> Chaque mot revient juste avant que tu l'oublies : 10 min, 1 jour, 4 jours, 2 semaines… Tu révises moins, tu retiens plus.</li>
      <li><b>Rappel actif.</b> On commence par reconnaître le mot, puis on doit s'en souvenir, et enfin l'écrire soi-même en espagnol.</li>
      <li><b>Contexte & oreille.</b> Phrases à compléter, dictées et tableaux de conjugaison : le mot s'ancre dans une vraie phrase et dans un vrai son.</li>
      <li><b>Apprentissage entrelacé.</b> Les nouveaux mots alternent entre plusieurs thèmes : le cerveau retient mieux ce qui est mélangé.</li>
      <li><b>Mots fréquents d'abord.</b> Les 1 000 mots les plus courants couvrent environ 85 % de la langue parlée.</li>
      <li><b>Le français comme tremplin.</b> Chaque mot est classé : 🟢 transparent, 🟡 cousin ou ⚠️ faux ami. Les mots transparents sont simplement à deviner et reviennent moins souvent.</li>
      <li><b>Pensé pour les francophones.</b> 13 « ponts » FR → ES (-tion → -ción, -té → -dad…) qui débloquent des milliers de mots, des exercices sur les genres piégeux (la leche, el color) et 32 faux amis où le sens trompeur est toujours proposé comme piège.</li>
      <li><b>15 minutes par jour.</b> La régularité bat l'intensité : garde ta série 🔥 !</li>
    </ul>
  </details>
  <footer class="foot">Raccourcis : <kbd>Espace</kbd> retourner · <kbd>1</kbd>–<kbd>4</kbd> répondre · <kbd>Entrée</kbd> continuer · <kbd>Échap</kbd> quitter</footer>`;
}

function weekHTML() {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    days.push({ label: 'DLMMJVS'[d.getDay()], n: (S.days[dayKey(d)] || {}).reviews || 0, today: i === 0 });
  }
  const max = Math.max(20, ...days.map(d => d.n));
  if (!days.some(d => d.n)) return `<section class="week"><h2>7 derniers jours</h2>
    <div class="week-empty">📈 Ta courbe démarre avec ta première séance. Objectif : un peu chaque jour, même 5 minutes.</div></section>`;
  return `<section class="week"><h2>7 derniers jours</h2><div class="bars">${days.map(d =>
    `<div class="bar ${d.today ? 'today' : ''}" title="${d.n} cartes"><em>${d.n || ''}</em><div class="track"><div class="fill" style="height:${Math.round(100 * d.n / max)}%"></div></div><span>${d.label}</span></div>`
  ).join('')}</div></section>`;
}

/* ---------- Séance ---------- */
// Le type d'exercice dépend de la solidité du souvenir : reconnaître → se rappeler → écouter → produire.
function pickMode(id) {
  const card = CARDS[id], c = S.cards[id];
  if (card.kind) return card.kind; // conj / pattern
  const g = genderInfo(card);
  const gProb = !g ? 0 : card.topic === 'generos' ? 0.5 : genderTrap(card) ? 0.3 : 0.1;
  if (!c || c.s < 2 || c.lastGrade === 1) return card.topic === 'generos' && Math.random() < 0.6 ? 'gender' : 'choice';
  if (Math.random() < gProb) return 'gender';
  const r = Math.random();
  // Proverbes et longues expressions : on ne demande pas de les écrire ou de les dicter en entier.
  const long = card.es.split(/\s+/).length > 4;
  if (long) return clozeOf(card) && c.s >= 7 && r < 0.5 ? 'cloze' : r < 0.7 ? 'flip' : 'choice';
  if (c.s < 7) return r < 0.5 ? 'flip' : r < 0.7 ? 'choice' : hasTTS ? 'listen' : 'flip';
  if (r < 0.35) return 'type';
  if (r < 0.7) return clozeOf(card) ? 'cloze' : 'type';
  if (r < 0.85 && hasTTS) return 'listen';
  return 'flip';
}
const testMode = id => CARDS[id].kind || (CARDS[id].topic === 'generos' ? 'gender' : 'choice');
const INPUT_MODES = ['type', 'listen', 'cloze', 'conj', 'pattern'];

// Nouveaux mots : on alterne entre 3 thèmes à la fois (apprentissage entrelacé).
function pickNew(lvl, topicId, n) {
  const lists = (TOPICS[lvl] || []).filter(t => !topicId || t.id === topicId)
    .map(t => t.ids.filter(id => !S.cards[id])).filter(a => a.length);
  const active = lists.splice(0, 3), out = [];
  while (out.length < n && active.length) {
    for (const a of active) if (out.length < n && a.length) out.push(a.shift());
    for (let i = active.length - 1; i >= 0; i--) if (!active[i].length) active.splice(i, 1);
    while (active.length < 3 && lists.length) active.push(lists.shift());
  }
  return out;
}

function startSession(lvl, topicId, extraNew = 0, cap = null) {
  getPlan();
  const now = Date.now();
  const ids = scopeIds(lvl, topicId);
  const due = shuffle(ids.filter(id => S.cards[id] && S.cards[id].due <= now)).slice(0, cap ? cap.due : 80);
  let nNew = cap ? cap.fresh : newLeftToday() + extraNew;
  if (topicId && nNew === 0 && !due.length) nNew = 5;
  const fresh = pickNew(lvl, topicId, nNew);

  const queue = [];
  let di = 0;
  for (const id of fresh) {
    // Mot transparent : pas de carte de présentation, on le fait deviner directement.
    queue.push(CARDS[id].cog === 'clear' && CARDS[id].topic !== 'generos' ? { id, mode: 'choice', guess: true } : { id, mode: 'intro' });
    for (let k = 0; k < 2 && di < due.length; k++) { const d = due[di++]; queue.push({ id: d, mode: pickMode(d) }); }
  }
  while (di < due.length) { const d = due[di++]; queue.push({ id: d, mode: pickMode(d) }); }

  if (!queue.length) { toast('Rien à réviser ici pour le moment ✨'); return; }
  sess = { lvl, topicId, queue, total: queue.length + queue.filter(q => q.mode === 'intro').length, startXp: S.xp, done: 0, graded: 0, correct: 0, xp: 0, newLearned: 0, retries: {} };
  screen = 'study';
  nextCard();
}

function nextCard() {
  if (!sess.queue.length) return renderSummary();
  const item = sess.queue.shift();
  const cur = sess.cur = { ...item, phase: 'question' };
  if (cur.mode === 'choice') cur.options = buildOptions(cur.id);
  if (cur.mode === 'cloze') { cur.cloze = clozeOf(CARDS[cur.id]); if (!cur.cloze) cur.mode = 'type'; }
  if (cur.mode === 'pattern') {
    // De préférence un exemple que l'intro n'a pas montré (les 6 premiers).
    const n = CARDS[cur.id].examples.length, unseen = n > 6 && Math.random() < 0.7;
    cur.pi = unseen ? 6 + Math.floor(Math.random() * (n - 6)) : Math.floor(Math.random() * n);
  }
  if (cur.mode === 'gender' && !genderInfo(CARDS[cur.id])) { cur.mode = 'choice'; cur.options = buildOptions(cur.id); }
  renderStudy(true);
}

// 3 distracteurs du même thème ; pour un faux ami, le sens piège est toujours proposé.
function buildOptions(id) {
  const c = CARDS[id];
  const seen = new Set([c.fr]);
  const pick = list => shuffle(list.filter(x => x !== id && !CARDS[x].kind).map(x => CARDS[x].fr)).filter(f => !seen.has(f) && seen.add(f));
  let opts = c.trap ? [c.trap] : [];
  if (c.trap) seen.add(c.trap);
  opts = opts.concat(pick(topicOf(id).ids)).slice(0, 3);
  if (opts.length < 3) opts = opts.concat(pick(scopeIds(c.level)).slice(0, 3 - opts.length));
  return shuffle([c.fr, ...opts]);
}

function applyGrade(id, g) {
  const prev = S.cards[id], isNew = !prev, now = Date.now();
  const next = FSRS.next(prev, g, now);
  const tp = CARDS[id].topic;
  if (SUBJ_TOPICS.has(tp)) diagNote('subj', g >= 3);
  else if (tp === 'verbos_prep') diagNote('preps', g >= 3);
  // 1re révision le lendemain ; un mot transparent deviné du premier coup peut attendre 3 jours.
  if (isNew && g > 1) next.due = Math.min(next.due, now + (g === 4 ? 3 : 1) * FSRS.DAY);
  S.cards[id] = next;
  const t = today();
  t.reviews++; if (g >= 2) t.correct++;
  if (isNew) { t.new++; sess.newLearned++; }
  const xp = [0, 2, 6, 10, 12][g] * (CARDS[id].kind === 'conj' ? 2 : 1);
  addXP(xp); sess.xp += xp;
  sess.graded++; if (g >= 2) sess.correct++;
  bumpStreak(); save();
  if (g === 1) buzz([30, 40, 30]);
  if (g === 1 && (sess.retries[id] = (sess.retries[id] || 0) + 1) <= 3) {
    sess.queue.splice(Math.min(3, sess.queue.length), 0, { id, mode: testMode(id) });
    sess.total++;
  }
}

function renderStudy(fresh) {
  const cur = sess.cur, c = CARDS[cur.id];
  const pct = Math.round(100 * sess.done / Math.max(1, sess.total));
  const body = { intro: introHTML, choice: choiceHTML, flip: flipHTML, type: typeHTML, listen: listenHTML, cloze: clozeHTML, conj: conjHTML, pattern: patternHTML, gender: genderHTML }[cur.mode](c, cur);
  app.innerHTML = `<div class="study">
    <div class="study-top">
      <button class="icon-btn" data-act="quit" aria-label="Quitter">✕</button>
      <div class="progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><div style="width:${pct}%"></div></div>
      <span class="pill xp">+${sess.xp} XP</span>
    </div>
    ${body}
  </div>`;
  // L'animation d'entrée ne joue que pour une nouvelle carte ; la carte retournée pivote.
  if (!fresh) { const cd = $('.card'); if (cd) { cd.classList.remove('pop'); if (cur.mode === 'flip') cd.classList.add('flip-in'); } }
  if (cur.phase === 'question') { const inp = $('#answer') || $('.conj-in'); if (inp) inp.focus(); }
  if (S.settings.autoAudio || cur.mode === 'listen') {
    const answered = cur.phase === 'answered';
    const silentIntro = cur.mode === 'intro' && c.kind === 'pattern';
    if (fresh && !silentIntro && !['type', 'cloze', 'conj', 'pattern', 'gender'].includes(cur.mode)) speak(c.es);
    else if (answered && ['type', 'listen', 'gender'].includes(cur.mode)) speak(c.es);
    else if (answered && cur.mode === 'cloze') speak(c.ex);
    else if (answered && cur.mode === 'pattern') speak(c.examples[cur.pi][1]);
  }
}

function introHTML(c) {
  if (c.kind === 'pattern') return `<div class="card pop">
    ${tagHTML(c, 'Nouvelle règle')}
    ${patternRule(c)}
    <p class="hint">Une règle = des centaines de mots que tu connais déjà. Touche un mot pour l'écouter.</p>
    ${patternPairs(c, -1)}${tipHTML(c)}
  </div>
  <div class="actions"><button class="btn primary big" data-act="continue">Compris ! <kbd>Espace</kbd></button></div>`;
  return `<div class="card pop">
    ${tagHTML(c, c.kind === 'conj' ? 'Nouveau verbe · ' + c.tense : c.trap ? 'Faux ami' : 'Nouveau mot')}
    ${wordHTML(c.es)}
    <div class="trans">${esc(c.fr)}</div>
    ${c.trap ? `<div class="trap-line">❌ ne veut pas dire « ${esc(c.trap)} »</div>` : bridgeHTML(c)}
    ${c.kind === 'conj' ? conjTable(c) : exHTML(c)}${genderTip(c)}${tipHTML(c)}
  </div>
  <div class="actions"><button class="btn primary big" data-act="continue">Compris ! <kbd>Espace</kbd></button></div>`;
}

function patternHTML(c, cur) {
  const ans = cur.phase === 'answered', [fr, es] = c.examples[cur.pi];
  return `<div class="card pop">
    ${tagHTML(c, 'Applique la règle')}
    ${patternRule(c)}
    <div class="prompt-fr">${esc(fr)}</div>
    ${answerInput(cur)}
    ${ans ? `<div class="reveal">${wordHTML(es)}${patternPairs(c, cur.pi)}${tipHTML(c)}</div>` : accentsHTML()}
  </div>
  <div class="actions">${typedActions(cur, es)}</div>`;
}

function genderHTML(c, cur) {
  const ans = cur.phase === 'answered', g = genderInfo(c);
  return `<div class="card pop">
    ${tagHTML(c, 'Masculin ou féminin ?')}
    <div class="word"><span>${ans ? esc(c.es) : '<i class="blank-art">…</i> ' + esc(g.core)}</span>${ans ? audioBtn(c.es) : ''}</div>
    <div class="trans">${esc(c.fr)}</div>
    <div class="genders">${['el', 'la'].map((a, i) => {
      let cls = '';
      if (ans) cls = a === g.art ? 'right' : a === cur.picked ? 'wrong' : 'dim';
      return `<button class="option gbtn ${cls}" data-act="gender" data-a="${a}" ${ans ? 'disabled' : ''}><kbd>${i + 1}</kbd><span>${a}</span></button>`;
    }).join('')}</div>
    ${ans ? `<div class="reveal">${exHTML(c)}${genderTip(c)}${tipHTML(c)}</div>` : ''}
  </div>
  ${ans ? `<div class="actions">
    <div class="feedback ${cur.ok ? 'ok' : 'ko'}">${cur.ok ? '¡Correcto! 🎉' : `On dit <b>${esc(c.es)}</b>`}</div>
    <button class="btn primary big" data-act="continue">Continuer <kbd>Entrée</kbd></button>
  </div>` : ''}`;
}

function choiceHTML(c, cur) {
  const ans = cur.phase === 'answered';
  return `<div class="card pop">
    ${tagHTML(c, cur.guess ? '🌉 Devine ! Ça ressemble au français' : 'Que veut dire… ?')}
    ${wordHTML(c.es)}
    <div class="options">${cur.options.map((o, i) => {
      let cls = '';
      if (ans) cls = o === c.fr ? 'right' : i === cur.picked ? 'wrong' : 'dim';
      return `<button class="option ${cls}" data-act="choose" data-i="${i}" ${ans ? 'disabled' : ''}><kbd>${i + 1}</kbd><span>${esc(o)}</span></button>`;
    }).join('')}</div>
    ${ans ? `<div class="reveal">${cur.guess ? bridgeHTML(c) : ''}${exHTML(c)}${genderTip(c)}${tipHTML(c)}</div>` : ''}
  </div>
  ${ans ? `<div class="actions">
    <div class="feedback ${cur.ok ? 'ok' : 'ko'}">${cur.ok && cur.guess ? 'Tu le savais déjà ! 🎉 Mot validé.' : cur.ok ? '¡Correcto! 🎉'
      : c.trap && cur.options[cur.picked] === c.trap ? `Piège ! « ${esc(c.es)} » ne veut pas dire « ${esc(c.trap)} ».`
      : 'Pas tout à fait — on la revoit dans un instant.'}</div>
    <button class="btn primary big" data-act="continue">Continuer <kbd>Entrée</kbd></button>
  </div>` : ''}`;
}

function flipHTML(c, cur) {
  const q = cur.phase === 'question';
  return `<div class="card pop">
    ${tagHTML(c, 'Tu t\'en souviens ?')}
    ${wordHTML(c.es)}
    ${q ? `<p class="hint">Pense à la traduction, puis retourne la carte.</p>`
        : `<div class="reveal"><div class="trans">${esc(c.fr)}</div>${exHTML(c)}${genderTip(c)}${tipHTML(c)}</div>`}
  </div>
  <div class="actions">${q
    ? `<button class="btn primary big" data-act="reveal">Voir la réponse <kbd>Espace</kbd></button>`
    : gradeButtons(S.cards[c.id])}</div>`;
}

function gradeButtons(prev) {
  const now = Date.now();
  const G = [[1, 'Oublié', 'bad'], [2, 'Difficile', 'hard'], [3, 'Bien', 'good'], [4, 'Facile', 'easy']];
  return `<div class="grades">${G.map(([g, label, cls]) =>
    `<button class="grade ${cls}" data-act="grade" data-g="${g}"><span>${label}</span><small>${FSRS.fmt(FSRS.next(prev, g, now).due - now)}</small><kbd>${g}</kbd></button>`
  ).join('')}</div>`;
}

function typeHTML(c, cur) {
  const ans = cur.phase === 'answered';
  return `<div class="card pop">
    ${tagHTML(c, 'Écris en espagnol')}
    <div class="prompt-fr">${esc(c.fr)}</div>
    ${answerInput(cur)}
    ${ans ? `<div class="reveal">${wordHTML(c.es)}${exHTML(c)}${genderTip(c)}${tipHTML(c)}</div>` : accentsHTML()}
  </div>
  <div class="actions">${typedActions(cur, c.es)}</div>`;
}

function listenHTML(c, cur) {
  const ans = cur.phase === 'answered';
  return `<div class="card pop">
    ${tagHTML(c, 'Dictée')}
    ${ans ? '' : `<p class="hint">Écoute et écris ce que tu entends.</p>
    <div class="listen">
      <button class="audio xl" data-act="say" data-t="${esc(c.es)}" aria-label="Réécouter">🔊</button>
      <button class="btn ghost" data-act="say-slow" data-t="${esc(c.es)}">🐢 Lentement</button>
    </div>`}
    ${answerInput(cur)}
    ${ans ? `<div class="reveal">${wordHTML(c.es)}<div class="trans">${esc(c.fr)}</div>${exHTML(c)}${genderTip(c)}${tipHTML(c)}</div>` : accentsHTML()}
  </div>
  <div class="actions">${typedActions(cur, c.es)}</div>`;
}

function clozeHTML(c, cur) {
  const ans = cur.phase === 'answered', z = cur.cloze;
  return `<div class="card pop">
    ${tagHTML(c, 'Complète la phrase')}
    <div class="cloze">${esc(z.before)}<span class="blank ${ans ? 'filled' : ''}">${ans ? esc(z.answer) : '?'}</span>${esc(z.after)}
      ${ans ? audioBtn(c.ex, 'sm') : ''}</div>
    <div class="ex-fr">${esc(c.exFr)}</div>
    ${answerInput(cur)}
    ${ans ? `<div class="reveal">${wordHTML(c.es)}<div class="trans">${esc(c.fr)}</div>${tipHTML(c)}</div>` : accentsHTML()}
  </div>
  <div class="actions">${typedActions(cur, z.answer)}</div>`;
}

function conjHTML(c, cur) {
  const ans = cur.phase === 'answered';
  const wrong = ans ? cur.results.filter(r => r === 'wrong').length : 0;
  const accents = ans ? cur.results.filter(r => r === 'accent').length : 0;
  const n = conjRows(c).length;
  return `<div class="card pop">
    ${tagHTML(c, 'Conjugue ' + c.tense)}
    ${wordHTML(c.es)}
    <div class="trans">${esc(c.fr)}</div>
    <div class="conj-grid">${conjRows(c).map(([f, i]) => { const p = personLabel(c, i); return `
      <label class="conj-row ${ans ? 'r-' + cur.results[i] : ''}">
        <span class="conj-p">${p}</span>
        <input class="conj-in" data-i="${i}" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"
          value="${esc(cur.inputs ? cur.inputs[i] : '')}" ${ans ? 'disabled' : ''} aria-label="${p}">
        ${ans ? `<span class="conj-fix">${cur.results[i] === 'exact' ? '✓' : esc(f)}</span>` : ''}
      </label>`; }).join('')}
    </div>
    ${ans ? `<div class="reveal">${hasTTS ? `<button class="btn ghost" data-act="say" data-t="${esc(conjSpeech(c))}">🔊 Écouter la conjugaison</button>` : ''}${tipHTML(c)}</div>` : accentsHTML()}
  </div>
  <div class="actions">${ans
    ? `<div class="feedback ${cur.g >= 2 ? 'ok' : 'ko'}">${wrong === 0 && accents === 0 ? `¡Perfecto! ${n}/${n} 🎉` : `${n - wrong}/${n} correctes${accents ? ' — attention aux accents' : ''}`}</div>
       <button class="btn primary big" data-act="continue">Continuer <kbd>Entrée</kbd></button>`
    : `<div class="row"><button class="btn ghost" data-act="dunno">Je ne sais pas</button>
       <button class="btn primary" data-act="check">Vérifier <kbd>Entrée</kbd></button></div>`}</div>`;
}

/* ---------- Actions de séance ---------- */
function cont() {
  const cur = sess.cur;
  if (cur.mode === 'intro') sess.queue.splice(Math.min(3, sess.queue.length), 0, { id: cur.id, mode: testMode(cur.id) });
  sess.done++;
  nextCard();
}
function choose(i) {
  const cur = sess.cur;
  if (cur.phase !== 'question' || !cur.options[i]) return;
  cur.picked = i; cur.ok = cur.options[i] === CARDS[cur.id].fr; cur.phase = 'answered';
  if (CARDS[cur.id].trap) diagNote('faux', cur.ok);
  applyGrade(cur.id, cur.ok ? (cur.guess ? 4 : 3) : 1);
  renderStudy(false);
}
function chooseGender(a) {
  const cur = sess.cur;
  if (cur.phase !== 'question' || cur.mode !== 'gender') return;
  cur.picked = a; cur.ok = a === genderInfo(CARDS[cur.id]).art; cur.phase = 'answered';
  diagNote('genres', cur.ok);
  applyGrade(cur.id, cur.ok ? 3 : 1);
  renderStudy(false);
}
function reveal() { sess.cur.phase = 'revealed'; renderStudy(false); }
function gradeFlip(g) { applyGrade(sess.cur.id, g); sess.done++; nextCard(); }
function checkType(giveUp) {
  const cur = sess.cur, c = CARDS[cur.id];
  if (cur.phase !== 'question') return;
  if (cur.mode === 'conj') return checkConj(giveUp);
  const input = giveUp ? '' : $('#answer').value;
  cur.input = input;
  const expected = cur.mode === 'cloze' ? cur.cloze.answer : cur.mode === 'pattern' ? c.examples[cur.pi][1] : c.es;
  cur.kind = giveUp ? 'wrong' : checkAnswer(input, expected);
  cur.g = KIND_GRADE[cur.kind];
  cur.phase = 'answered';
  // Orthographe : accent oublié, ou consonne doublée « à la française » (communicación).
  if (!giveUp) {
    if (cur.kind === 'accent' || (cur.kind !== 'exact' && fold(clean(input)) !== fold(clean(expected)) && collapse(input) === collapse(expected))) diagNote('ortho', false);
    else if (cur.kind === 'exact' && /[áéíóú]/.test(expected)) diagNote('ortho', true);
  }
  applyGrade(cur.id, cur.g);
  renderStudy(false);
}
function checkConj(giveUp) {
  const cur = sess.cur, c = CARDS[cur.id];
  cur.inputs = c.forms.map(() => '');
  document.querySelectorAll('.conj-in').forEach(el => { cur.inputs[+el.dataset.i] = giveUp ? '' : el.value; });
  cur.results = c.forms.map((f, i) => f == null ? null : conjKind(cur.inputs[i], f));
  const wrong = cur.results.filter(r => r === 'wrong').length, accents = cur.results.filter(r => r === 'accent').length;
  cur.g = wrong === 0 ? (accents ? 2 : 3) : wrong === 1 ? 2 : 1;
  cur.phase = 'answered';
  applyGrade(cur.id, cur.g);
  renderStudy(false);
}
let lastInput = null;
document.addEventListener('focusin', e => { if (e.target.matches('#answer, .conj-in')) lastInput = e.target; });
function insertChar(ch) {
  const el = lastInput && document.contains(lastInput) ? lastInput : $('#answer, .conj-in');
  if (!el || el.disabled) return;
  const s = el.selectionStart ?? el.value.length, e = el.selectionEnd ?? el.value.length;
  el.value = el.value.slice(0, s) + ch + el.value.slice(e);
  el.focus(); el.setSelectionRange(s + ch.length, s + ch.length);
}
function quit() { if (sess && sess.graded) renderSummary(); else renderHome(); }

/* ---------- Diagnostic de francophone ---------- */
const PIEGES = window.PIEGES || [];
const DIAG_CATS = [
  ...PIEGES, ...(window.DUELOS || []),
  { id: 'genres', icon: '🔀', name: 'Genres piégeux (el / la)', rule: "Beaucoup de noms changent de genre entre le français et l'espagnol : <i>la leche, el color, la sal, el árbol, la nariz</i>. On les entraîne dans le thème « Genres piégeux »." },
  { id: 'faux', icon: '⚠️', name: 'Faux amis', rule: "Des mots qui ressemblent au français mais veulent dire autre chose : <i>embarazada</i> = enceinte, <i>constipado</i> = enrhumé. On les entraîne dans le thème « Faux amis »." }
];
const SUBJ_TOPICS = new Set(['disparadores', 'subjuntivo', 'imp_subj', 'subj_pas', 'plusc_subj']);
const catById = id => DIAG_CATS.find(c => c.id === id);
// Les anciennes réponses comptent un peu moins que les récentes.
function diagNote(cat, ok) {
  if (!S.diag) S.diag = {};
  const d = S.diag[cat] || (S.diag[cat] = { ok: 0, ko: 0, at: 0 });
  d.ok *= 0.92; d.ko *= 0.92;
  if (ok) d.ok++; else d.ko++;
  d.at = Date.now();
}
function diagOf(cat) {
  const d = (S.diag || {})[cat] || { ok: 0, ko: 0 }, n = d.ok + d.ko, m = (d.ok + 0.5) / (n + 1);
  const status = n < 1.5 ? 'new' : m < 0.6 ? 'trap' : m < 0.8 ? 'watch' : 'ok';
  return { n, m, status };
}
const DIAG_LABEL = { new: '⚪ Pas encore testé', trap: '🔴 Piège actif', watch: '🟡 À surveiller', ok: '🟢 Maîtrisé' };
const diagTop = () => DIAG_CATS.map(c => ({ c, d: diagOf(c.id) })).filter(x => x.d.status === 'trap' || x.d.status === 'watch').sort((a, b) => a.d.m - b.d.m);
const diagTested = () => DIAG_CATS.some(c => diagOf(c.id).status !== 'new');
const collapse = s => fold(clean(s)).replace(/(.)\1/g, '$1');

/* ---------- Atelier des verbes ---------- */
const VERBS = (window.VERBOS || []).map(([inf, fr, o]) => ({ inf, fr, ...(o || {}) }));
const VERB = Object.fromEntries(VERBS.map(v => [v.inf, v]));
const TENSES = window.TIEMPOS || [];
const TENSE = Object.fromEntries(TENSES.map(t => [t.id, t]));
const DUELS = window.DUELOS || [];
const VP = ['yo', 'tú', 'ella', 'nosotros', 'vosotros', 'ellos'], VP_IMP = [null, 'tú', 'usted', 'nosotros', 'vosotros', 'ustedes'];
const VP_FR = ['je', 'tu', 'elle', 'nous', 'vous (amis)', 'ils'], VP_IMP_FR = [null, 'tu', 'vous (politesse)', 'nous', 'vous (amis)', 'vous (politesse, plusieurs)'];
const isImp = t => t === 'imper' || t === 'impneg';
const vPerson = (t, p) => (isImp(t) ? VP_IMP : VP)[p];
const vPersonFr = (t, p) => (isImp(t) ? VP_IMP_FR : VP_FR)[p];
const vForm = (inf, t, p) => { const f = CONJ.forms(VERB[inf], t); return f && f[p]; };
const VBOX_DAYS = [0, 1, 3, 7, 16, 35];
const vKey = (inf, t) => inf + '|' + t;
const vCell = (inf, t) => (S.verbs || {})[vKey(inf, t)];
const vSolid = t => VERBS.filter(v => { const c = vCell(v.inf, t); return c && c.b >= 3; }).length;
const vSeen = t => VERBS.filter(v => vCell(v.inf, t)).length;
const vDue = () => Object.entries(S.verbs || {}).filter(([k, c]) => c.due <= Date.now() && VERB[k.split('|')[0]]).length;
const vActive = () => { const L = LEVELS.map(l => l.id), i = L.indexOf(S.level); return TENSES.filter(t => L.indexOf(t.level) <= i).map(t => t.id); };
let vGame = null, vFrom = false;

function renderVerbs() {
  stopGame(); stopStory(); stopPron();
  screen = 'verbs'; sess = null; vFrom = false;
  const due = vDue(), active = vActive();
  app.innerHTML = `<div class="diag verbs pop">
    <div class="diag-head"><button class="icon-btn" data-act="home" aria-label="Retour">←</button><h1>⚙️ Atelier des verbes</h1></div>
    <section class="hero">
      <p>Les <b>${VERBS.length} verbes</b> les plus utiles à ${TENSES.length} temps. D'abord tu reconnais la forme, ensuite tu l'écris. Les erreurs reviennent plus vite que le reste.</p>
      <button class="btn primary big" data-act="v-start">${due ? `Réviser et avancer (${due} à revoir)` : 'Lancer une série de 10'}</button>
      <p class="muted small">Temps de ton niveau (${esc(S.level)}) : ${active.map(t => TENSE[t].name.toLowerCase()).join(', ')}.</p>
    </section>
    <h2>Duels de francophone</h2>
    <div class="d-list">${DUELS.map(c => { const d = diagOf(c.id); return `<button class="d-row ${d.status}" data-act="v-duel" data-id="${c.id}">
      <span class="t-icon">${c.icon}</span>
      <span class="t-main"><span class="t-name">${esc(c.name)}</span><span class="t-bar"><i style="width:${d.status === 'new' ? 0 : Math.round(100 * d.m)}%"></i></span></span>
      <span class="d-st">${DIAG_LABEL[d.status].split(' ')[0]}</span></button>`; }).join('')}
      ${catById('subj') ? `<button class="d-row ${diagOf('subj').status}" data-act="v-duel" data-id="subj"><span class="t-icon">${catById('subj').icon}</span><span class="t-main"><span class="t-name">${esc(catById('subj').name)}</span><span class="t-bar"><i style="width:${diagOf('subj').status === 'new' ? 0 : Math.round(100 * diagOf('subj').m)}%"></i></span></span><span class="d-st">${DIAG_LABEL[diagOf('subj').status].split(' ')[0]}</span></button>` : ''}
    </div>
    <h2>Un temps à la fois</h2>
    <div class="d-list">${TENSES.map(t => { const n = vSolid(t.id), s = vSeen(t.id); return `<button class="d-row ok" data-act="v-tense" data-id="${t.id}">
      <span class="t-icon">${t.icon}</span>
      <span class="t-main"><span class="t-name">${esc(t.name)} <small class="muted">· ${esc(t.es)}</small></span><span class="t-bar"><i style="width:${Math.round(100 * n / VERBS.length)}%"></i></span></span>
      <span class="v-count">${s ? `${s} vus` : t.level}</span></button>`; }).join('')}</div>
    <h2>Les ${VERBS.length} verbes</h2>
    <input id="v-search" class="answer v-search" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Chercher : tener, avoir…" aria-label="Chercher un verbe">
    <div class="v-list">${VERBS.map(v => `<button class="v-chip" data-act="v-open" data-id="${v.inf}" data-s="${esc(fold(v.inf + ' ' + v.fr).toLowerCase())}"><b>${v.inf}</b><small>${esc(v.fr)}</small></button>`).join('')}</div>
    <p class="muted small" id="v-none" hidden>Aucun verbe trouvé.</p>
  </div>`;
  scrollTo(0, 0);
}
document.addEventListener('input', e => {
  if (e.target.id !== 'v-search') return;
  const q = fold(e.target.value.trim().toLowerCase());
  let n = 0;
  document.querySelectorAll('.v-chip').forEach(b => { b.hidden = !!q && !b.dataset.s.includes(q); if (!b.hidden) n++; });
  $('#v-none').hidden = n > 0;
});

function renderVerbSheet(inf) {
  const v = VERB[inf]; if (!v) return;
  screen = 'verbs'; stopGame();
  const active = vActive();
  app.innerHTML = `<div class="diag verbs pop">
    <div class="diag-head"><button class="icon-btn" data-act="verbs" aria-label="Retour">←</button><h1>${inf} ${audioBtn(inf)}</h1></div>
    <p class="v-fr">${esc(v.fr)} · participe : <b>${esc(CONJ.participle(v))}</b></p>
    <button class="btn primary big" data-act="v-verb" data-id="${inf}">M'entraîner sur ${inf}</button>
    <p class="muted small">Les formes <mark>surlignées</mark> sont irrégulières ou changent d'orthographe.</p>
    ${TENSES.map(t => {
      const f = CONJ.forms(v, t.id); if (!f) return '';
      const reg = CONJ.regular(v, t.id);
      return `<details class="fold" ${t.id === 'pres' || t.id === active[active.length - 1] ? 'open' : ''}><summary>${t.icon} ${esc(t.name)}</summary>
        <table class="conj">${f.map((x, p) => x == null ? '' : `<tr><th>${vPerson(t.id, p)}</th><td>${reg[p] === x ? esc(x) : `<mark>${esc(x)}</mark>`}</td></tr>`).join('')}</table>
        ${hasTTS ? `<button class="btn ghost" data-act="say" data-t="${esc(f.filter(Boolean).join(', '))}">🔊 Écouter</button>` : ''}
      </details>`; }).join('')}
  </div>`;
  scrollTo(0, 0);
}

/* --- Choix des questions --- */
// vosotros sort deux fois plus souvent : c'est la personne que les autres applis oublient.
function vPick(inf, t) {
  const f = CONJ.forms(VERB[inf], t), ok = VERB[inf].p || [0, 1, 2, 3, 4, 4, 5];
  const ps = ok.filter(p => f && f[p] != null);
  return ps.length ? { inf, t, p: ps[Math.floor(Math.random() * ps.length)] } : null;
}
function startVerbs(opt = {}) {
  const N = 10, now = Date.now(), tenses = opt.t ? [opt.t] : opt.inf ? TENSES.map(t => t.id) : vActive();
  const cells = [];
  VERBS.forEach((v, vi) => { if (!opt.inf || opt.inf === v.inf) for (const t of tenses) { if (CONJ.forms(v, t)) cells.push({ inf: v.inf, t, vi, c: vCell(v.inf, t) }); } });
  const due = cells.filter(x => x.c && x.c.due <= now).sort((a, b) => a.c.due - b.c.due);
  const fresh = cells.filter(x => !x.c).map(x => ({ ...x, r: x.vi + Math.random() * (tenses.length > 1 ? 12 : 4) })).sort((a, b) => a.r - b.r).filter(((n) => x => opt.inf || (n[x.inf] = (n[x.inf] || 0) + 1) <= 2)({}));
  const later = shuffle(cells.filter(x => x.c && x.c.due > now));
  const d = due.slice(0, Math.max(6, N - fresh.length)), f = fresh.slice(0, N - d.length);
  const picked = [...d, ...f, ...due.slice(d.length), ...later].slice(0, N);
  const items = shuffle(picked).map(x => vPick(x.inf, x.t)).filter(Boolean);
  if (!items.length) return;
  stopGame();
  vGame = { opt, queue: items, i: 0, ok: 0, n: items.length, xp: 0, missed: [] };
  game = { type: 'verb' };
  screen = 'verbgame';
  vLoad();
}
function vLoad() {
  const g = vGame, it = g.queue[g.i], c = vCell(it.inf, it.t);
  it.a = vForm(it.inf, it.t, it.p);
  it.done = false; it.input = '';
  it.mode = c && c.b >= 1 ? 'type' : 'choice';
  if (it.mode === 'choice') it.opts = vOptions(it);
  renderVerbQ();
}
function vOptions({ inf, t, p, a }) {
  const v = VERB[inf], out = new Set(), add = x => { if (x && x !== a) out.add(x); };
  const reg = CONJ.regular(v, t), same = shuffle(CONJ.forms(v, t).filter(x => x && x !== a));
  if (t === 'impneg') { const im = vForm(inf, 'imper', p); add(im && 'no ' + im); }
  if (inf.length > 3) add(reg && reg[p]);
  add(p === 4 ? vForm(inf, t, 5) : p === 5 || p === 2 ? vForm(inf, t, 4) : same[0]);
  for (const x of [...shuffle(TENSES.filter(o => o.id !== t && !isImp(o.id) && !isImp(t) && (o.id === 'perf' || o.id === 'plus') === (t === 'perf' || t === 'plus')).map(o => vForm(inf, o.id, p))), ...same]) { if (out.size >= 3) break; add(x); }
  return shuffle([a, ...[...out].slice(0, 3)]);
}

/* --- Pourquoi cette forme ? --- */
function vWhy({ inf, t, p, a }) {
  const v = VERB[inf], T = CONJ.forms, strong = [0, 1, 2, 5].includes(p);
  const CH = { ie: 'e → ie', ue: inf === 'jugar' ? 'u → ue' : 'o → ue', i: 'e → i', 'í': 'i → í', 'ú': 'u → ú', y: 'un y apparaît' };
  const reg = CONJ.regular(v, t), isReg = reg && reg[p] === a, ar = CONJ.isAr(v);
  const etre = ['ir', 'venir', 'llegar', 'salir', 'entrar', 'volver', 'subir', 'nacer', 'morir', 'caer', 'quedar'].includes(inf);
  if (t === 'perf' || t === 'plus') return `${v.pp && inf !== 'ir' ? `Participe irrégulier : ${v.pp}. ` : ''}${etre ? 'En français « être », en espagnol toujours haber, et le participe ne s\'accorde pas.' : `${t === 'perf' ? 'he, has, ha…' : 'había, habías…'} + participe, qui ne s'accorde jamais.`}`;
  if (t === 'fut' || t === 'cond') return v.fut ? `Radical irrégulier : ${v.fut}-. Les terminaisons, elles, sont régulières.` : `Infinitif entier + ${t === 'fut' ? '-é, -ás, -á, -emos, -éis, -án' : '-ía, -ías, -ía, -íamos, -íais, -ían'}.`;
  if (t === 'impf') return v.impf ? 'Seuls trois verbes sont irréguliers à l\'imparfait : ser, ir et ver.' : ar ? 'Verbes en -ar : -aba, -abas, -aba, -ábamos, -abais, -aban.' : 'Verbes en -er / -ir : -ía, -ías, -ía, -íamos, -íais, -ían.';
  if (t === 'indef') {
    if (v.indef) return 'Irrégulier : à connaître par cœur.' + (inf === 'ir' || inf === 'ser' ? ' Ser et ir ont exactement les mêmes formes ici.' : '');
    if (v.ind) return `Radical fort ${v.ind}-, avec des terminaisons sans accent : -e, -iste, -o, -imos, -isteis, ${/j$/.test(v.ind) ? '-eron (pas -ieron après j)' : '-ieron'}.${a === 'hizo' ? ' Le c devient z devant o.' : ''}`;
    if (!isReg && ar) return 'L\'orthographe change devant é pour garder le même son : c → qu, g → gu, z → c.';
    if (!isReg && /y/.test(a)) return 'Entre deux voyelles, le i devient y : -yó, -yeron.';
    if (!isReg && (p === 2 || p === 5)) return `Le radical change à la 3e personne : ${v.ch === 'ue' ? 'o → u' : 'e → i'}.`;
    return ar ? 'Verbes en -ar : -é, -aste, -ó, -amos, -asteis, -aron.' : 'Verbes en -er / -ir : -í, -iste, -ió, -imos, -isteis, -ieron.';
  }
  if (t === 'simp') return `On part de « ellos ${T(v, 'indef')[5]} » : on enlève -ron et on ajoute -ra, -ras, -ra, -ramos, -rais, -ran.`;
  if (t === 'imper') {
    if (p === 4) return 'Vosotros : on remplace le -r de l\'infinitif par -d. Aucune exception !';
    if (p === 1) return v.tu && inf !== 'ser' ? `Impératif court irrégulier : ¡${v.tu}!` : inf === 'ser' ? 'Irrégulier : ¡sé! (avec un accent).' : 'Tú : la même forme que « él / ella » au présent.';
    if (inf === 'ir' && p === 3) return '¡Vamos! remplace « vayamos » dans l\'usage courant.';
    return 'Usted, nosotros et ustedes : on utilise le subjonctif.';
  }
  if (t === 'impneg') return 'À la forme négative, toutes les personnes passent au subjonctif : habla → no hables.';
  if (t === 'subj') {
    if (v.subj) return 'Irrégulier : à connaître par cœur.';
    if (v.yo) return `On part de « yo ${v.yo} » : ${v.yo.slice(0, -1)}- + ${ar ? '-e, -es, -e…' : '-a, -as, -a…'}`;
    if (v.ch && strong) return `${CH[v.ch]}, comme au présent. Et les terminaisons s'inversent : ${ar ? '-ar prend des e' : '-er / -ir prennent des a'}.`;
    if (v.ch && !isReg && !ar) return 'Même nosotros et vosotros changent au subjonctif pour ce verbe.';
    return ar ? 'Les terminaisons s\'inversent : les verbes en -ar prennent des e.' : 'Les terminaisons s\'inversent : les verbes en -er / -ir prennent des a.';
  }
  // Présent
  if (v.pres) return 'Irrégulier : à connaître par cœur.';
  if (v.yo && p === 0) return `« yo » irrégulier : ${v.yo}.`;
  if (v.ch && strong) return `${CH[v.ch]} partout sauf nosotros et vosotros.`;
  if (v.ch) return `Pas de changement (${CH[v.ch]}) avec nosotros et vosotros.`;
  return ar ? 'Verbes en -ar : -o, -as, -a, -amos, -áis, -an.' : inf.endsWith('ir') ? 'Verbes en -ir : -o, -es, -e, -imos, -ís, -en.' : 'Verbes en -er : -o, -es, -e, -emos, -éis, -en.';
}
// Explique l'erreur elle-même : autre personne, autre temps, « être » à la place de haber, verbe traité comme régulier.
function vDiagnose(x, { inf, t, p, a }) {
  const v = VERB[inf], s = clean(x);
  if (!s) return '';
  if ((t === 'perf' || t === 'plus') && /^(soy|eres|es|somos|sois|son|era|eras|éramos|erais|eran|estoy|está|están)\s/.test(s)) return 'Pas de « être » ici : l\'espagnol utilise toujours haber.';
  if (t === 'impneg' && !/^no /.test(s)) return 'Il manque « no » devant le verbe.';
  const f = CONJ.forms(v, t), q = f.findIndex((y, i) => i !== p && y === s);
  if (q >= 0) return `« ${s} », c'est la forme de « ${vPerson(t, q)} »${(p === 4 && q === 5) || (p === 5 && q === 4) ? '. Vosotros = on tutoie, ustedes / ellos = l\'autre forme' : ''}.`;
  if (t === 'impneg' && s === 'no ' + vForm(inf, 'imper', p)) return 'C\'est l\'impératif positif : avec « no », il faut le subjonctif.';
  for (const o of TENSES) { const g = o.id !== t && CONJ.forms(v, o.id); const k = g ? g.indexOf(s) : -1; if (k >= 0) return `« ${s} », c'est ${/^[aeiou]/i.test(o.name) ? 'l\'' : 'le '}${o.name.toLowerCase()} (${vPerson(o.id, k)}).`; }
  const r = CONJ.regular(v, t); if (r && r[p] !== a && fold(r[p]) === fold(s)) return `Tu l'as conjugué comme un verbe régulier, mais ${inf} ne l'est pas ici.`;
  return '';
}
function vKind(x, it) {
  let s = clean(x);
  const subj = [vPerson(it.t, it.p), 'él', 'ella', 'usted', 'ellos', 'ellas', 'ustedes', 'nosotras', 'vosotras'].find(w => s.startsWith(w + ' '));
  if (subj && (subj === vPerson(it.t, it.p) || ((it.p === 2 || it.p === 5) && !isImp(it.t)))) s = s.slice(subj.length + 1);
  if (s === it.a) return ['exact', s];
  // hablase = hablara
  if (it.t === 'simp' && s === it.a.replace(/r(a|as|amos|ais|an)$/, (m, e) => 's' + e.replace('a', 'e'))) return ['exact', s];
  // Un accent qui change le sens (hablo / habló) est une vraie erreur.
  if (fold(s) === fold(it.a)) return [it.mode === 'choice' || TENSES.some(o => (CONJ.forms(VERB[it.inf], o.id) || []).includes(s)) ? 'wrong' : 'accent', s];
  return ['wrong', s];
}

function vSentence(it) {
  const T = TENSE[it.t], who = vPerson(it.t, it.p), blank = `<span class="blank ${it.done ? 'filled' : ''}">${it.done ? esc(it.a) : '&nbsp;'}</span>`;
  if (isImp(it.t)) return `¡${blank}! <small class="v-who">(${who})</small>`;
  const sep = /que$/.test(T.cadre) ? '' : ',';
  return it.t === 'plus' ? `Para entonces, <b>${who}</b> ya ${blank}…` : `${T.cadre}${sep} <b>${who}</b> ${blank}…`;
}
const vSpoken = it => isImp(it.t) ? `¡${it.a}!` : `${vPerson(it.t, it.p)} ${it.a}`;
function renderVerbQ() {
  const g = vGame, it = g.queue[g.i], v = VERB[it.inf], T = TENSE[it.t], ans = it.done;
  const good = ans && it.kind !== 'wrong';
  app.innerHTML = `<div class="study">
    ${gameTop(`${g.i + 1}/${g.queue.length}`, Math.round(100 * (g.i + (ans ? 1 : 0)) / g.queue.length))}
    <div class="card pop">
      <div class="tag"><span class="tag-mode">${T.icon} ${esc(T.name)}</span><span>${it.retry ? '🔁 Encore une fois' : esc(T.es)}</span></div>
      <div class="v-verb"><b>${it.inf}</b> <span>${esc(v.fr)}</span></div>
      <div class="cloze">${vSentence(it)}</div>
      <p class="hint">${it.mode === 'choice' ? 'Choisis' : 'Écris'} la bonne forme · ${vPerson(it.t, it.p)} = ${vPersonFr(it.t, it.p)}</p>
      ${it.mode === 'choice'
        ? `<div class="options">${it.opts.map((o, i) => `<button class="option ${!ans ? '' : o === it.a ? 'right' : o === it.input ? 'wrong' : 'dim'}" data-act="v-pick" data-i="${i}" ${ans ? 'disabled' : ''}><kbd>${i + 1}</kbd><span>${esc(o)}</span></button>`).join('')}</div>`
        : `${answerInput({ phase: ans ? 'answered' : 'question', kind: it.kind, input: it.input })}${ans ? '' : accentsHTML()}`}
      ${ans ? `<div class="reveal">${it.diag ? `<div class="tip warn"><b>🔎</b>${esc(it.diag)}</div>` : ''}<div class="tip"><b>💡</b>${esc(vWhy(it))}</div>
        ${hasTTS ? `<button class="btn ghost" data-act="say" data-t="${esc(vSpoken(it))}">🔊 Écouter</button>` : ''}</div>` : ''}
    </div>
    <div class="actions">${ans
      ? `<div class="feedback ${good ? 'ok' : 'ko'}">${FEEDBACK[it.kind](it.a)}</div><button class="btn primary big" data-act="v-next">Continuer <kbd>Entrée</kbd></button>`
      : it.mode === 'choice' ? `<button class="btn ghost" data-act="v-dunno">Je ne sais pas</button>`
      : `<div class="row"><button class="btn ghost" data-act="v-dunno">Je ne sais pas</button><button class="btn primary" data-act="v-check">Vérifier <kbd>Entrée</kbd></button></div>`}</div>
  </div>`;
  if (!ans && it.mode === 'type') $('#answer').focus();
}
function vAnswer(x) {
  const g = vGame, it = g && g.queue[g.i];
  if (!it || it.done) return;
  const [kind, s] = vKind(x, it);
  it.done = true; it.input = x; it.kind = kind;
  it.diag = kind === 'wrong' ? vDiagnose(s, it) : '';
  if (!it.retry) {
    const k = vKey(it.inf, it.t), c = S.verbs[k] || { b: 0, due: 0 };
    if (kind === 'exact') c.b = Math.min(VBOX_DAYS.length - 1, c.b + 1); else if (kind === 'wrong') c.b = 0;
    c.due = Date.now() + (kind === 'wrong' ? 0 : Math.max(1, VBOX_DAYS[c.b]) * 864e5);
    S.verbs[k] = c;
    if (kind !== 'wrong') { g.ok++; const xp = it.mode === 'choice' ? 3 : 5; g.xp += xp; addXP(xp); }
    else { g.missed.push(it); g.queue.push({ inf: it.inf, t: it.t, p: it.p, retry: true }); }
    if (it.t === 'subj' && kind !== 'accent') diagNote('subj', kind === 'exact');
  }
  if (kind === 'wrong') buzz([30, 40, 30]);
  bumpStreak(); save();
  if (S.settings.autoAudio) speak(vSpoken(it));
  renderVerbQ();
}
function vNext() {
  const g = vGame;
  if (!g || !g.queue[g.i].done) return;
  if (++g.i < g.queue.length) return vLoad();
  const badges = checkBadges(), o = g.opt;
  vGame = null; game = null; screen = 'gameEnd';
  if (g.ok >= g.n - 1) setTimeout(confetti, 150);
  const act = o.t ? `data-act="v-tense" data-id="${o.t}"` : o.inf ? `data-act="v-verb" data-id="${o.inf}"` : 'data-act="v-start"';
  app.innerHTML = `<div class="summary pop">
    <div class="sum-emoji">${g.ok === g.n ? '🏆' : g.ok >= g.n * 0.7 ? '⚙️' : '💪'}</div>
    <h1>${o.t ? esc(TENSE[o.t].name) : o.inf ? esc(o.inf) : 'Verbes'} : ${g.ok}/${g.n}</h1>
    <p class="hero-sub"><b>+${g.xp} XP</b></p>
    ${g.missed.length ? `<div class="advice"><b>À retenir</b><ul class="v-miss">${g.missed.map(m => `<li><b>${esc(vSpoken(m))}</b> <span class="muted">(${esc(m.inf)}, ${esc(TENSE[m.t].name.toLowerCase())})</span></li>`).join('')}</ul></div>` : '<div class="advice">Sans faute ! Ces verbes reviendront dans quelques jours, à l\'écrit.</div>'}
    ${badgeChips(badges)}
    <div class="actions">
      <button class="btn primary big" ${act}>Encore une série</button>
      <button class="btn ghost" data-act="verbs">⚙️ Atelier des verbes</button>
      <button class="btn ghost" data-act="home">Retour à l'accueil <kbd>Entrée</kbd></button>
    </div>
  </div>`;
  planDone('verbs');
}

function renderDiag() {
  stopGame();
  screen = 'diag'; sess = null;
  const tested = diagTested(), top = diagTop().slice(0, 3);
  app.innerHTML = `<div class="diag pop">
    <div class="diag-head"><button class="icon-btn" data-act="home" aria-label="Retour">←</button><h1>🩺 Ton diagnostic</h1></div>
    ${!tested ? `<section class="hero">
      <p>Les francophones font tous les mêmes erreurs en espagnol : <b>ser / estar</b>, <b>por / para</b>, <i>cuando</i> + futur, <i>me gusta</i>… En 2 minutes, on repère <b>les tiennes</b>.
      Ensuite, ¡Vamos! les suit pendant tes séances et te propose un entraînement ciblé.</p>
      <button class="btn primary big" data-act="diag-express">Lancer le diagnostic express (2 min)</button>
    </section>`
    : `<h2>Tes pièges du moment</h2>
      ${top.length ? `<div class="d-top">${top.map(({ c, d }, k) => `<div class="d-card ${d.status}">
        <div class="d-rank">${k + 1}</div>
        <div class="d-main"><b>${c.icon} ${esc(c.name)}</b><span class="t-bar"><i style="width:${Math.round(100 * d.m)}%"></i></span><small>${DIAG_LABEL[d.status]} · ${Math.round(100 * d.m)} % de réussite</small></div>
        <button class="btn primary" data-act="drill" data-id="${c.id}">S'entraîner</button>
      </div>`).join('')}</div>`
      : `<div class="advice">🎉 Aucun piège actif pour l'instant. Continue tes séances : ¡Vamos! surveille tes erreurs en continu.</div>`}`}
    <h2>Tous les pièges</h2>
    <div class="d-list">${DIAG_CATS.map(c => { const d = diagOf(c.id); return `<button class="d-row ${d.status}" data-act="drill" data-id="${c.id}">
      <span class="t-icon">${c.icon}</span>
      <span class="t-main"><span class="t-name">${esc(c.name)}</span><span class="t-bar"><i style="width:${d.status === 'new' ? 0 : Math.round(100 * d.m)}%"></i></span></span>
      <span class="d-st">${DIAG_LABEL[d.status].split(' ')[0]}</span>
    </button>`; }).join('')}</div>
    <p class="muted small">🔴 piège actif · 🟡 à surveiller · 🟢 maîtrisé · ⚪ pas encore testé. Les erreurs faites pendant les séances (genres, faux amis, accents, subjonctif…) sont comptées automatiquement.</p>
    ${tested ? `<button class="btn ghost" data-act="diag-express">🔄 Refaire le diagnostic express</button>` : ''}
  </div>`;
}

function startDrill(catId) {
  const cat = catById(catId);
  if (!cat) return;
  if (!cat.items) {
    // Genres et faux amis : on lance une séance sur le thème correspondant.
    const find = pre => { for (const l of [S.level, 'A1']) { const t = (TOPICS[l] || []).find(x => x.id.startsWith(pre)); if (t) return [l, t.id]; } return null; };
    const lt = find(catId === 'genres' ? 'generos' : 'falsos');
    if (lt) startSession(lt[0], lt[1], 5);
    return;
  }
  const items = shuffle(cat.items.slice()).slice(0, 8).map(it => ({ cat: catId, it }));
  runDrill(items, false);
}
function startExpress() {
  const items = shuffle(PIEGES.flatMap(p => shuffle(p.items.slice()).slice(0, 2).map(it => ({ cat: p.id, it }))));
  runDrill(items, true);
}
function runDrill(items, express) {
  stopGame();
  game = { type: 'drill', express, items: items.map(({ cat, it: [q, a, w, why] }) => ({ cat, q, a, why, opts: shuffle([a, ...w]) })), i: 0, ok: 0, answered: false, picked: -1,
    before: express ? null : diagOf(items[0].cat).m };
  screen = 'drill';
  renderDrill();
}
const optLabel = o => o === '∅' ? '∅ (rien)' : o;
function renderDrill() {
  const g = game, it = g.items[g.i], cat = catById(it.cat), ans = g.answered, ok = ans && it.opts[g.picked] === it.a;
  const pct = Math.round(100 * (g.i + (ans ? 1 : 0)) / g.items.length);
  const blank = `<span class="blank ${ans ? 'filled' : ''}">${ans ? esc(it.a === '∅' ? '—' : it.a) : '&nbsp;'}</span>`;
  const q = it.q.includes('___') ? `<div class="cloze">${esc(it.q).replace('___', blank)}</div>` : `<div class="prompt-fr">${esc(it.q)}</div>`;
  app.innerHTML = `<div class="study">
    ${gameTop(`${g.i + 1}/${g.items.length}`, pct)}
    <div class="card pop">
      <div class="tag"><span class="tag-mode">${g.express ? '🩺 Diagnostic express' : '🎯 Entraînement ciblé'}</span><span>${cat.icon} ${esc(cat.name)}</span></div>
      ${q}
      <div class="options">${it.opts.map((o, i) => {
        const cls = !ans ? '' : o === it.a ? 'right' : i === g.picked ? 'wrong' : 'dim';
        return `<button class="option ${cls}" data-act="drill-pick" data-i="${i}" ${ans ? 'disabled' : ''}><kbd>${i + 1}</kbd><span>${esc(optLabel(o))}</span></button>`;
      }).join('')}</div>
      ${ans ? `<div class="reveal"><div class="tip"><b>💡</b>${esc(it.why)}</div>${!ok && !g.express ? `<div class="tip p-rule"><b>📌 La règle :</b> ${cat.rule}</div>` : ''}</div>` : ''}
    </div>
    <div class="actions">${ans
      ? `<div class="feedback ${ok ? 'ok' : 'ko'}">${ok ? '¡Correcto! 🎉' : g.picked < 0 ? `Réponse : ${esc(optLabel(it.a))}` : 'Piège ! Regarde l\'explication.'}</div>
         <button class="btn primary big" data-act="drill-next">Continuer <kbd>Entrée</kbd></button>`
      : `<button class="btn ghost" data-act="drill-pick" data-i="-1">Je ne sais pas</button>`}</div>
  </div>`;
}
function pickDrill(i) {
  const g = game;
  if (!g || g.type !== 'drill' || g.answered) return;
  const it = g.items[g.i], ok = i >= 0 && it.opts[i] === it.a;
  g.answered = true; g.picked = i;
  diagNote(it.cat, ok);
  if (ok) { g.ok++; addXP(4); } else buzz([30, 40, 30]);
  bumpStreak(); save();
  if (it.q.includes('___') && S.settings.autoAudio) speak(it.q.replace('___', it.a === '∅' ? '' : it.a).replace(/\s+/g, ' '));
  renderDrill();
}
function drillNext() {
  const g = game;
  if (!g || g.type !== 'drill' || !g.answered) return;
  g.i++; g.answered = false; g.picked = -1;
  if (g.i < g.items.length) return renderDrill();
  if (g.express) { game = null; renderDiag(); planDone('diag'); toast('🩺 Diagnostic prêt !'); return; }
  const cat = catById(g.items[0].cat), after = diagOf(cat.id), n = g.items.length;
  const badges = checkBadges();
  game = null; screen = 'gameEnd';
  if (g.ok >= n - 1) setTimeout(confetti, 150);
  app.innerHTML = `<div class="summary pop">
    <div class="sum-emoji">${g.ok === n ? '🏆' : g.ok >= n - 2 ? '🎯' : '💪'}</div>
    <h1>${cat.icon} ${esc(cat.name)} : ${g.ok}/${n}</h1>
    <p class="hero-sub">Réussite sur ce piège : <b>${Math.round(100 * g.before)} % → ${Math.round(100 * after.m)} %</b> · ${DIAG_LABEL[after.status]}</p>
    <div class="advice"><b>📌 À retenir :</b> ${cat.rule}</div>
    ${badgeChips(badges)}
    <div class="actions">
      <button class="btn primary big" data-act="drill" data-id="${cat.id}">Encore une série</button>
      <button class="btn ghost" data-act="diag">🩺 Mon diagnostic</button>
      <button class="btn ghost" data-act="home">Retour à l'accueil <kbd>Entrée</kbd></button>
    </div>
  </div>`;
  planDone('drill');
}

/* ---------- Mini-histoires : L'aventure de Léa ---------- */
const STORIES = window.HISTORIAS || [];
const tokens = s => fold(String(s).toLowerCase()).match(/[a-z]+/g) || [];
const FUNC = new Set(tokens('a al con de del el en es la las lo los no o para por que se un una y yo tu te me mi su sus ya muy mas pero si que como donde cuando este esta esto ese esa eso hay le les nos os ni tambien hola bien'));
// Un mot espagnol est « transparent » s'il ressemble à un mot de la traduction française de la même phrase.
function cogPair(es, fr) {
  if (es.length < 4 || fr.length < 4) return false;
  const a = cogShape(es), t = cogShape(COG_ES.reduce((x, [r, to]) => r.test(x) ? x.replace(r, to) : x, es)), b = cogShape(fr);
  return [a, t].some(x => 1 - levD(x, b) / Math.max(x.length, b.length) >= 0.75);
}
function knownForms() {
  const set = new Set(FUNC);
  for (const [id, st] of Object.entries(S.cards)) {
    const c = CARDS[id]; if (!c) continue;
    const add = x => tokens(x).forEach(w => set.add(w));
    if (c.kind === 'conj') { add(c.es); c.forms.forEach(f => f && add(f)); }
    else if (c.kind === 'pattern') c.examples.forEach(e => add(e[1]));
    else { add(c.es.replace(ART, '')); if (st.reps >= 2) add(c.ex); }
  }
  return set;
}
function storyCoverage(st, known) {
  const names = new Set(Object.values(st.cast).flatMap(n => tokens(n)).concat(tokens('Léa Lucía Pablo')));
  let tot = 0, ok = 0;
  for (const [, es, fr] of st.lines) {
    const frT = tokens(fr);
    for (const w of tokens(es)) {
      if (names.has(w)) continue;
      tot++;
      if (known.has(w) || frT.some(f => cogPair(w, f))) ok++;
    }
  }
  return tot ? Math.round(100 * ok / tot) : 100;
}
const STORY_READY = 85, STORY_CLOSE = 70;
// Niveau atteint : le plus haut niveau dont on a vu au moins 25 % des cartes (ou le résultat du test).
function reachedLevel() {
  let idx = -1;
  LEVELS.forEach((l, i) => { if (TOPICS[l.id] && levelStats(l.id).seen >= 0.25 * levelStats(l.id).total) idx = i; });
  const pl = S.placement && S.placement.level ? LEVELS.findIndex(l => l.id === S.placement.level) : -1;
  return Math.max(idx, pl);
}
const storyState = (st, known, reached = reachedLevel()) => {
  const done = (S.stories || {})[st.id], cov = storyCoverage(st, known);
  const lvlOk = LEVELS.findIndex(l => l.id === st.level) <= reached + 1;
  return { done, cov, tier: done ? 'done' : cov >= STORY_READY && lvlOk ? 'ready' : cov >= STORY_CLOSE ? 'close' : 'early' };
};
const STORY_TIER = { done: '✅ Lue', ready: '🟢 Prête pour toi', close: '🟡 Un petit défi', early: '🔴 Encore un peu tôt' };
function nextStory(known = knownForms()) {
  const reached = reachedLevel();
  return STORIES.find(st => storyState(st, known, reached).tier === 'ready') || null;
}

// Dictionnaire pour toucher un mot : cartes du jeu + lexique de l'histoire.
const DICT = (() => {
  const d = {};
  for (const c of Object.values(CARDS)) {
    if (c.kind === 'pattern') continue;
    if (c.kind === 'conj') { c.forms.forEach(f => { if (f) { const k = fold(f.toLowerCase()); if (!d[k]) d[k] = `${c.es} : ${c.fr} (${c.tense})`; } }); continue; }
    const w = c.es.replace(ART, '').replace(/[¿?¡!]/g, '').trim().toLowerCase();
    if (!/\s/.test(w)) { const k = fold(w); if (!d[k]) d[k] = c.fr; }
  }
  return d;
})();
function glossFor(st, li, raw) {
  const w = fold(raw.toLowerCase()), line = fold(st.lines[li][1].toLowerCase());
  const gl = Object.entries(st.gl || {}).map(([k, v]) => [fold(k.toLowerCase()), k, v]);
  const one = gl.find(([k]) => k === w);
  if (one) return { w: one[1], t: one[2] };
  const phrase = gl.find(([k]) => k.includes(' ') && tokens(k).includes(w) && line.includes(k));
  if (phrase) return { w: phrase[1], t: phrase[2] };
  if (DICT[w]) return { w: raw, t: DICT[w] };
  if (FUNC.has(w)) return { w: raw, t: 'petit mot grammatical — vois la traduction de la phrase' };
  const fr = tokens(st.lines[li][2]).find(f => cogPair(w, f));
  if (fr) return { w: raw, t: `≈ ${fr} (mot transparent)` };
  return { w: raw, t: 'touche 🇫🇷 pour la traduction de la phrase' };
}

let story = null;
const stopStory = () => { if (story && story.playing && hasTTS) speechSynthesis.cancel(); story = null; stopDial(); };

function renderStories() {
  stopGame(); stopStory();
  screen = 'stories'; sess = null;
  const known = knownForms(), reached = reachedLevel();
  const read = Object.keys(S.stories || {}).length;
  app.innerHTML = `<div class="diag pop">
    <div class="diag-head"><button class="icon-btn" data-act="home" aria-label="Retour">←</button><h1>📖 Histoires</h1></div>
    <section class="hero st-intro">
      <b>L'aventure de Léa</b>
      <p>Léa, une étudiante lyonnaise, part un an en Espagne. Suis-la de son arrivée à Madrid (A1) jusqu'à son départ (C1).
      Chaque histoire est marquée selon <b>la part des mots que tu connais déjà</b> : lire en comprenant presque tout est la meilleure façon de progresser.</p>
      <span class="muted small">${read} / ${STORIES.length} histoires lues</span>
    </section>
    ${LEVELS.filter(l => STORIES.some(st => st.level === l.id)).map(l => `<h2>${l.id} · ${l.name}</h2>
      <div class="d-list">${STORIES.filter(st => st.level === l.id).map(st => { const s = storyState(st, known, reached); return `<button class="d-row st-row ${s.tier}" data-act="story" data-id="${st.id}">
        <span class="t-icon">${st.icon}</span>
        <span class="t-main"><span class="t-name">${esc(st.title)}</span><span class="muted small">${esc(st.fr)}</span>
          <span class="st-tier">${STORY_TIER[s.tier]}${s.done ? ` · ${s.done.score}/${st.quiz.length}` : ` · ${s.cov} % de mots connus`}</span></span>
        <span class="d-st">›</span>
      </button>`; }).join('')}</div>`).join('')}
  </div>`;
}

const tokHTML = (text, li) => esc(text).replace(/([A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)/g, `<span class="tok" data-act="st-word" data-l="${li}" data-w="$1">$1</span>`);
function openStory(id) {
  const st = STORIES.find(x => x.id === id); if (!st) return;
  stopGame(); stopStory();
  story = { st, looked: new Map(), fr: false, playing: false, phase: 'read' };
  screen = 'story';
  renderStory();
}
function renderStory() {
  const { st } = story, speakers = [...new Set(st.lines.map(l => l[0]).filter(k => k !== 'N'))];
  const me = speakers.includes('L') ? 'L' : speakers[0];
  app.innerHTML = `<div class="story ${story.fr ? 'show-fr' : ''}">
    <div class="study-top">
      <button class="icon-btn" data-act="stories" aria-label="Retour">←</button>
      <div class="st-place">📍 ${esc(st.place)}</div>
      <span class="pill">${st.level}</span>
    </div>
    <header class="st-head pop">
      <div class="st-icon">${st.icon}</div>
      <h1>${esc(st.title)}</h1>
      <p class="muted">${esc(st.fr)}</p>
      <div class="row st-tools">
        ${hasTTS ? `<button class="btn ghost" data-act="st-play">${story.playing ? '⏹ Arrêter' : '▶ Tout écouter'}</button>` : ''}
        <button class="btn ghost ${story.fr ? 'on' : ''}" data-act="st-fr">🇫🇷 ${story.fr ? 'Masquer' : 'Traduction'}</button>
      </div>
      <p class="hint">Touche un mot pour le traduire · 🔊 pour écouter une réplique</p>
    </header>
    <div class="st-lines">${st.lines.map(([k, es, fr], i) => k === 'N'
      ? `<div class="st-n" data-line="${i}"><p>${tokHTML(es, i)} ${audioIcon(i)}</p><p class="st-fr">${esc(fr)}</p></div>`
      : `<div class="st-line ${k === me ? 'me' : ''}" data-line="${i}"><span class="st-who">${esc(st.cast[k] || k)}</span>
          <div class="st-bubble"><p>${tokHTML(es, i)} ${audioIcon(i)}</p><p class="st-fr">${esc(fr)}</p></div></div>`).join('')}</div>
    <div class="actions"><button class="btn primary big" data-act="st-quiz">J'ai compris → ${st.quiz.length} questions</button></div>
    <div id="gloss" class="gloss" role="status" aria-live="polite"></div>
  </div>`;
}
const audioIcon = i => hasTTS ? `<button class="audio sm" data-act="st-say" data-l="${i}" aria-label="Écouter">🔊</button>` : '';
function sayLine(i, onend) {
  const { st } = story, k = st.lines[i][0];
  const order = [...new Set(st.lines.map(l => l[0]))];
  document.querySelectorAll('[data-line]').forEach(el => el.classList.toggle('playing', +el.dataset.line === i));
  speak(st.lines[i][1], null, { ...speakerVoice(order.indexOf(k)), onend });
}
function playAll() {
  if (!story) return;
  if (story.playing) { story.playing = false; speechSynthesis.cancel(); renderStory(); return; }
  story.playing = true; renderStory();
  const step = i => {
    if (!story || !story.playing) return;
    if (i >= story.st.lines.length) { story.playing = false; renderStory(); return; }
    const el = document.querySelector(`[data-line="${i}"]`); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'center', behavior: reducedMotion() ? 'auto' : 'smooth' });
    sayLine(i, () => setTimeout(() => step(i + 1), 350));
  };
  step(0);
}
function showGloss(el) {
  const g = glossFor(story.st, +el.dataset.l, el.dataset.w);
  story.looked.set(g.w.toLowerCase(), g);
  const box = $('#gloss');
  box.innerHTML = `<b>${esc(g.w)}</b><span>${esc(g.t)}</span>`;
  box.classList.add('show');
  document.querySelectorAll('.tok.on').forEach(t => t.classList.remove('on'));
  el.classList.add('on');
  speak(g.w);
  clearTimeout(showGloss._t); showGloss._t = setTimeout(() => box.classList.remove('show'), 4000);
}

function startStoryQuiz() {
  if (story.playing) { story.playing = false; speechSynthesis.cancel(); }
  story.phase = 'quiz'; story.qi = 0; story.ok = 0; story.answered = false;
  story.quiz = story.st.quiz.map(([q, a, w]) => ({ q, a, opts: shuffle([a, ...w]) }));
  renderStoryQuiz();
}
function renderStoryQuiz() {
  const s = story, it = s.quiz[s.qi], ans = s.answered;
  app.innerHTML = `<div class="study">
    <div class="study-top">
      <button class="icon-btn" data-act="story" data-id="${s.st.id}" aria-label="Relire">←</button>
      <div class="progress"><div style="width:${Math.round(100 * (s.qi + (ans ? 1 : 0)) / s.quiz.length)}%"></div></div>
      <span class="pill">${s.qi + 1}/${s.quiz.length}</span>
    </div>
    <div class="card pop">
      <div class="tag"><span class="tag-mode">📖 As-tu compris ?</span><span>${s.st.icon} ${esc(s.st.title)}</span></div>
      <div class="prompt-fr st-q">${esc(it.q)}</div>
      <div class="options">${it.opts.map((o, i) => {
        const cls = !ans ? '' : o === it.a ? 'right' : i === s.picked ? 'wrong' : 'dim';
        return `<button class="option ${cls}" data-act="sq-pick" data-i="${i}" ${ans ? 'disabled' : ''}><kbd>${i + 1}</kbd><span>${esc(o)}</span></button>`;
      }).join('')}</div>
    </div>
    <div class="actions">${ans ? `<div class="feedback ${it.opts[s.picked] === it.a ? 'ok' : 'ko'}">${it.opts[s.picked] === it.a ? '¡Correcto! 🎉' : `Réponse : ${esc(it.a)}`}</div>
      <button class="btn primary big" data-act="sq-next">Continuer <kbd>Entrée</kbd></button>` : ''}</div>
  </div>`;
}
function pickStoryQuiz(i) {
  const s = story;
  if (!s || s.phase !== 'quiz' || s.answered) return;
  s.answered = true; s.picked = i;
  if (s.quiz[s.qi].opts[i] === s.quiz[s.qi].a) s.ok++; else buzz([30, 40, 30]);
  renderStoryQuiz();
}
function nextStoryQuiz() {
  const s = story;
  if (!s || s.phase !== 'quiz' || !s.answered) return;
  if (++s.qi < s.quiz.length) { s.answered = false; return renderStoryQuiz(); }
  endStory();
}
function endStory() {
  const s = story, st = s.st, n = s.quiz.length, first = !(S.stories || {})[st.id];
  const prev = (S.stories || {})[st.id];
  S.stories[st.id] = { score: Math.max(s.ok, prev ? prev.score : 0), at: Date.now() };
  const xp = (first ? 15 : 5) + 5 * s.ok;
  addXP(xp); bumpStreak(); save();
  const badges = checkBadges();
  const looked = [...s.looked.values()];
  const nxt = STORIES[STORIES.indexOf(st) + 1];
  story = null; screen = 'gameEnd';
  if (s.ok === n) setTimeout(confetti, 150);
  app.innerHTML = `<div class="summary pop">
    <div class="sum-emoji">${s.ok === n ? '🏆' : s.ok ? '📖' : '💪'}</div>
    <h1>${s.ok === n ? '¡Lo has entendido todo!' : s.ok ? '¡Muy bien!' : '¡Sigue así!'}</h1>
    <p class="hero-sub">${st.icon} ${esc(st.title)} · <b>${s.ok}/${n}</b> bonnes réponses · <b>+${xp} XP</b></p>
    ${looked.length ? `<div class="advice"><b>🔎 Les mots que tu as touchés</b><ul class="st-looked">${looked.map(g => `<li><b>${esc(g.w)}</b> — ${esc(g.t)}</li>`).join('')}</ul></div>` : ''}
    ${badgeChips(badges)}
    <div class="actions">
      ${nxt ? `<button class="btn primary big" data-act="story" data-id="${nxt.id}">Histoire suivante : ${nxt.icon} ${esc(nxt.title)}</button>` : ''}
      <button class="btn ghost" data-act="stories">📖 Toutes les histoires</button>
      <button class="btn ghost" data-act="home">Retour à l'accueil <kbd>Entrée</kbd></button>
    </div>
  </div>`;
  planDone('story');
}

/* ---------- Plan du jour ---------- */
// Une étape : { t: type, id, done }. Le plan est fixé une fois par jour ; toute activité terminée, même hors plan, coche l'étape correspondante.
const PLAN_LEN = [5, 10, 15], PLAN_CARDS = { 5: 3, 10: 5, 15: 7 };
const planLen = () => PLAN_LEN.includes(S.settings.planLen) ? S.settings.planLen : 10;
const lastAct = t => (S.act || {})[t] || 0;
const wordsSeen = () => Object.keys(S.cards).length;
// Combien de cartes tiennent dans le temps prévu : les nouvelles coûtent 30 s, les révisions 10 s.
function planLoad() {
  const lvl = TOPICS[S.level] ? S.level : 'A1', st = levelStats(lvl), min = PLAN_CARDS[planLen()];
  // Beaucoup de retard : on rattrape d'abord, sans ajouter de mots nouveaux.
  const fresh = st.due * 10 >= min * 60 ? 0 : Math.min(st.fresh, newLeftToday(), min), due = Math.min(st.due, Math.floor((min * 60 - fresh * 30) / 10));
  return { lvl, fresh, due, min: Math.max(1, Math.round((fresh * 30 + due * 10) / 60)) };
}
// Activités possibles aujourd'hui, par famille : « focus » corrige une faiblesse, « situ » met la langue en situation.
function planOptions() {
  const beginner = wordsSeen() < 40 && reachedLevel() < 1, focus = [], situ = [];
  const trap = diagTop().find(x => x.c.items), snd = hasTTS && PRON.find(m => !((S.pron || {})[m.id] && S.pron[m.id].pct >= 80));
  const st = nextStory(), d = nextDial() || DIALS.filter(x => LEVELS.findIndex(l => l.id === x.level) <= Math.max(0, reachedLevel())).sort((a, b) => (dSaved(a.id).at || 0) - (dSaved(b.id).at || 0))[0];
  const ear = hasTTS && EAR_MODS.filter(m => !beginner || m.id === 'pares').sort((a, b) => (eState(a.id).at || 0) - (eState(b.id).at || 0))[0];
  if (beginner) focus.push(snd ? { t: 'pron', id: snd.id } : { t: 'verbs' });
  else { if (!diagTested()) focus.push({ t: 'diag' }); if (trap) focus.push({ t: 'drill', id: trap.c.id }); focus.push({ t: 'verbs' }); }
  if (!beginner && d) situ.push({ t: 'dial', id: d.id });
  if (ear) situ.push({ t: 'ear', id: ear.id });
  if (st) situ.push({ t: 'story', id: st.id });
  if (!beginner && snd) situ.push({ t: 'pron', id: snd.id });
  if (!focus.length && !situ.length) focus.push({ t: 'verbs' });
  const old = (a, b) => lastAct(a.t) - lastAct(b.t);
  return { focus: focus.sort(old), situ: situ.sort(old) };
}
function buildPlan(kept = []) {
  const len = planLen(), load = planLoad(), { focus, situ } = planOptions(), steps = kept.slice();
  const want = len === 5 ? 2 : len === 10 ? 3 : 4, has = t => steps.some(s => s.t === t);
  if (!has('cards') && load.fresh + load.due) steps.push({ t: 'cards' });
  const both = [...focus.slice(0, 1), ...situ.slice(0, 1)];
  // En 5 minutes, une seule activité en plus des cartes : la moins récente des deux familles.
  const order = len === 5 ? both.sort((a, b) => lastAct(a.t) - lastAct(b.t)) : both;
  for (const s of [...order, ...situ.slice(1), ...focus.slice(1)]) if (steps.length < want && !has(s.t)) steps.push(s);
  return { day: dayKey(), len, steps };
}
function getPlan() {
  const p = S.plan;
  if (p && p.day === dayKey() && p.len === planLen()) return p;
  // Durée changée en cours de journée : on garde ce qui est déjà fait.
  S.plan = buildPlan(p && p.day === dayKey() ? p.steps.filter(s => s.done) : []);
  if (p && p.day === dayKey() && p.paid) S.plan.paid = true;
  save();
  return S.plan;
}
const agoTxt = t => { const a = lastAct(t); if (!a) return 'à découvrir'; const n = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(a).setHours(0, 0, 0, 0)) / 864e5); return n <= 0 ? 'déjà travaillé aujourd\'hui' : n === 1 ? 'travaillé hier' : `pas travaillé depuis ${n} jours`; };
// Libellé, durée estimée et raison du choix.
function stepInfo(s) {
  if (s.t === 'cards') { const l = planLoad(); return { icon: '🃏', name: 'Cartes', min: l.min, why: s.done ? 'séance terminée' : [l.due && `${l.due} à réviser`, l.fresh && `${l.fresh} ${l.fresh > 1 ? 'nouveaux mots' : 'nouveau mot'}`].filter(Boolean).join(' · ') || 'tout est à jour' }; }
  if (s.t === 'diag') return { icon: '🩺', name: 'Diagnostic express', min: 2, why: 'pour repérer tes pièges de francophone' };
  if (s.t === 'drill') { const c = catById(s.id); return { icon: c.icon, name: c.name, min: 2, why: 'ton piège du moment' }; }
  if (s.t === 'verbs') return { icon: '⚙️', name: 'Verbes', min: 2, why: vDue() ? `${vDue()} à revoir` : agoTxt('verbs') };
  if (s.t === 'dial') { const d = DIALS.find(x => x.id === s.id); return { icon: d.icon, name: d.title, min: 4, why: `dialogue · ${agoTxt('dial')}` }; }
  if (s.t === 'story') { const d = STORIES.find(x => x.id === s.id); return { icon: d.icon, name: d.title, min: 4, why: 'histoire prête pour toi' }; }
  if (s.t === 'ear') { const m = EAR_MODS.find(x => x.id === s.id); return { icon: m.icon, name: m.name, min: 2, why: `écoute · ${agoTxt('ear')}` }; }
  const m = PRON.find(x => x.id === s.id); return { icon: m.icon, name: m.name, min: 3, why: `prononciation · ${agoTxt('pron')}` };
}
function startStep(i) {
  const s = getPlan().steps[i]; if (!s) return;
  if (s.t === 'cards') { const l = planLoad(); if (!(l.due + l.fresh)) { planDone('cards'); return renderHome(); } return startSession(l.lvl, null, 0, l); }
  if (s.t === 'diag') return startExpress();
  if (s.t === 'drill') { vFrom = false; return startDrill(s.id); }
  if (s.t === 'verbs') return startVerbs();
  if (s.t === 'dial') return openDial(s.id);
  if (s.t === 'story') return openStory(s.id);
  if (s.t === 'ear') return startEar(s.id);
  return openPron(s.id);
}
const planNext = p => p.steps.findIndex(s => !s.done);
// Appelée à la fin de chaque activité, une fois le bilan affiché.
function planDone(t) {
  const p = getPlan(), s = p.steps.find(x => x.t === t && !x.done);
  S.act = { ...(S.act || {}), [t]: Date.now() };
  if (!s) { save(); return; }
  s.done = true;
  const k = planNext(p);
  let bonus = 0;
  if (k < 0 && !p.paid) { p.paid = true; S.plans = (S.plans || 0) + 1; bonus = 15; addXP(bonus); bumpStreak(); }
  save();
  if (k < 0) checkBadges();
  const box = document.createElement('div');
  box.className = 'pl-next';
  if (k < 0) { box.innerHTML = `<b>✅ Plan du jour terminé !</b><span>${bonus ? `+${bonus} XP bonus · ` : ''}À demain pour la suite.</span>`; if (bonus) setTimeout(confetti, 150); }
  else { const n = stepInfo(p.steps[k]); box.innerHTML = `<span>Plan du jour · ${p.steps.filter(x => x.done).length} / ${p.steps.length}</span><button class="btn primary big" data-act="p-step" data-i="${k}">Suite : ${n.icon} ${esc(n.name)} →</button>`; }
  const acts = app.querySelector('.summary .actions'), head = app.querySelector('.diag-head');
  if (acts) { if (k >= 0) acts.querySelectorAll('.btn.primary').forEach(b => b.classList.replace('primary', 'ghost')); (app.querySelector('.summary .hero-sub') || app.querySelector('.summary h1')).after(box); }
  else if (head) head.after(box);
}
// Remplace une étape par une autre activité, la moins récente parmi celles qui ne sont pas déjà au plan.
function swapStep(i) {
  const p = getPlan(), s = p.steps[i]; if (!s || s.done || s.t === 'cards') return;
  const { focus, situ } = planOptions(), used = new Set(p.steps.map(x => x.t));
  p.skip = [...new Set([...(p.skip || []), s.t])];
  const free = [...situ, ...focus].filter(x => !used.has(x.t)).sort((a, b) => p.skip.indexOf(a.t) - p.skip.indexOf(b.t) || lastAct(a.t) - lastAct(b.t));
  if (!free.length) return toast('Pas d\'autre activité à proposer aujourd\'hui');
  p.skip = p.skip.filter(t => t !== free[0].t);
  p.steps[i] = free[0]; save(); renderHome();
}
function planHTML(isNewUser) {
  const p = getPlan(), k = planNext(p), infos = p.steps.map(stepInfo), left = infos.reduce((a, x, i) => a + (p.steps[i].done ? 0 : x.min), 0);
  const hi = S.name ? ', ' + esc(S.name) : '', lvl = TOPICS[S.level] ? S.level : 'A1', st = levelStats(lvl), rest = st.due + Math.min(st.fresh, newLeftToday());
  return `<section class="hero plan">
    <div class="hero-head"><span class="badge">${lvl}</span><h1>${k < 0 ? `¡Plan cumplido${hi}! ✨` : `¡Hola${hi}! Ton plan du jour`}</h1></div>
    <div class="pl-len" role="group" aria-label="Durée du plan">${PLAN_LEN.map(n => `<button class="${n === p.len ? 'on' : ''}" data-act="p-len" data-n="${n}" aria-pressed="${n === p.len}">${n} min</button>`).join('')}</div>
    <ol class="pl-steps">${p.steps.map((s, i) => `<li class="${s.done ? 'done' : i === k ? 'now' : ''}">
      <button class="pl-go" data-act="p-step" data-i="${i}" ${s.done ? 'disabled' : ''}><span class="pl-n">${s.done ? '✓' : infos[i].icon}</span><span class="pl-t"><b>${esc(infos[i].name)}</b><small>${esc(infos[i].why)}${s.done ? '' : ` · ≈ ${infos[i].min} min`}</small></span></button>
      ${s.done || s.t === 'cards' ? '' : `<button class="pl-swap" data-act="p-swap" data-i="${i}" aria-label="Remplacer ${esc(infos[i].name)} par une autre activité" title="Autre activité">🔄</button>`}</li>`).join('')}</ol>
    ${k >= 0 ? `<button class="btn primary big" data-act="p-step" data-i="${k}">${k || p.steps.some(s => s.done) ? 'Continuer' : 'Commencer'} · ≈ ${left} min →</button>`
      : `<p class="hero-sub">Ta mémoire consolide pendant que tu dors 😴 À demain !</p>`}
    ${isNewUser ? `<button class="link-btn" data-act="placement">Pas débutant ? Fais d'abord le test de niveau (3 min) →</button>` : ''}
    ${p.steps.some(s => s.t === 'cards' && !s.done) ? '' : rest ? `<button class="btn ghost big" data-act="start">Encore des cartes (${rest})</button>` : st.fresh ? `<button class="btn ghost big" data-act="more">Apprendre 5 mots de plus</button>` : ''}
  </section>`;
}

/* ---------- Écoute : Entraîne ton oreille ---------- */
const EAR_RATES = [0.75, 0.9, 1.05, 1.2], EAR_SPEED = ['🐢 Lent', '🚶 Tranquille', '🏃 Naturel', '🚀 Rapide'];
const EAR_MODS = [
  { id: 'pares', icon: '👯', name: 'Mots jumeaux', desc: 'pero ou perro ? hablo ou habló ?', n: 10 },
  { id: 'nums', icon: '🔢', name: 'Nombres au vol', desc: 'Prix, heures, dates, téléphones', n: 8 },
  { id: 'dict', icon: '✍️', name: 'Dictée', desc: 'Écris la phrase que tu entends', n: 6 },
  { id: 'avisos', icon: '📢', name: 'Annonces & messages', desc: 'Gare, répondeur, radio : comprends l\'essentiel', n: 5 }
];
let eGame = null;
const eState = id => (S.ear || {})[id] || { v: 1, n: 0 };
const eSpain = () => !!voice && /^es[-_]ES/i.test(voice.lang);

/* Nombres → mots. masc : devant un nom masculin (veintiún euros). */
const N_UNI = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
const N_DEC = [, , , 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
const N_CEN = [, 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];
function numEs(n, masc) {
  if (n >= 1000) { const m = Math.floor(n / 1000), r = n % 1000; return (m === 1 ? 'mil' : numEs(m, true) + ' mil') + (r ? ' ' + numEs(r, masc) : ''); }
  if (n === 100) return 'cien';
  if (n > 100) return N_CEN[Math.floor(n / 100)] + (n % 100 ? ' ' + numEs(n % 100, masc) : '');
  if (n >= 30) return N_DEC[Math.floor(n / 10)] + (n % 10 ? ' y ' + numEs(n % 10, masc) : '');
  return masc && n === 1 ? 'un' : masc && n === 21 ? 'veintiún' : N_UNI[n];
}
function timeEs(h, m) {
  const past = m <= 30, H = past ? h : h % 12 + 1, x = past ? m : 60 - m;
  return `${H === 1 ? 'la una' : 'las ' + N_UNI[H]}${x ? (past ? ' y ' : ' menos ') + (x === 15 ? 'cuarto' : x === 30 ? 'media' : N_UNI[x]) : past ? ' en punto' : ''}`;
}
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const rnd = n => Math.floor(Math.random() * n), pickOf = a => a[rnd(a.length)];
const pad2 = n => String(n).padStart(2, '0');
// Les nombres que les francophones confondent sortent plus souvent.
const trapNum = () => Math.random() < 0.5 ? pickOf([2, 12, 3, 13, 6, 7, 60, 70, 61, 71, 62, 72, 66, 67, 76, 77, 15, 50, 5]) : 2 + rnd(97);
const NUM_GEN = {
  prix: () => { const e = trapNum(), c = pickOf([0, 0, 20, 50, 60, 70, 75, 95]); return { es: `${pickOf(['Son', 'En total son', 'Cuesta'])} ${numEs(e, true)} euros${c ? ' con ' + numEs(c) : ''}.`, show: `${e}${c ? ',' + pad2(c) : ''} €`, ask: 'Quel est le prix ?', ph: 'ex. : 12,50', key: 'n', val: e + c / 100 }; },
  heure: () => { const h = 1 + rnd(12), m = 5 * rnd(12); return { es: `${pickOf(['El tren sale a', 'Quedamos a', 'La película empieza a'])} ${timeEs(h, m)}.`, show: `${h}:${pad2(m)}`, ask: 'À quelle heure ?', ph: 'ex. : 9:45', key: 'h', val: (h % 12) * 60 + m }; },
  date: () => { const d = 1 + rnd(28), m = rnd(12); return { es: `${pickOf(['La cita es el', 'Mi cumpleaños es el', 'El concierto es el'])} ${numEs(d)} de ${MESES[m]}.`, show: `${d}/${m + 1}`, ask: 'Quelle date ? (jour/mois)', ph: 'ex. : 23/7', key: 'd', val: `${d}/${m + 1}` }; },
  tel: () => { const g = [600 + rnd(100), 10 + rnd(90), 10 + rnd(90), 10 + rnd(90)]; return { es: `Mi número es el ${String(g[0]).split('').map(x => N_UNI[+x]).join(' ')}, ${g.slice(1).map(x => numEs(x)).join(', ')}.`, show: g.join(' '), ask: 'Quel numéro de téléphone ?', ph: '9 chiffres', key: 't', val: g.join('') }; },
  annee: () => { const y = Math.random() < 0.6 ? 1930 + rnd(70) : 2000 + rnd(27); return { es: `${pickOf(['Nació en', 'La casa es de', 'Llegaron a España en'])} ${numEs(y)}.`, show: String(y), ask: 'Quelle année ?', ph: 'ex. : 1987', key: 'n', val: y }; },
  grand: () => { const rent = Math.random() < 0.5, x = rent ? 10 * (45 + rnd(120)) : 1000 * (90 + rnd(400)); return { es: rent ? `El alquiler es de ${numEs(x, true)} euros al mes.` : `El piso cuesta ${numEs(x, true)} euros.`, show: x.toLocaleString('fr-FR') + ' €', ask: 'Quel est le prix ?', ph: 'ex. : 125000', key: 'n', val: x }; }
};
// Lit une réponse chiffrée ; « 1.250 » et « 1 250 » = 1250, « 12,5 » = 12,50.
function numOk(it, raw) {
  const s = raw.trim().replace(/€|euros?/gi, '').trim();
  if (it.key === 't') return s.replace(/\D/g, '').replace(/^34(?=\d{9}$)/, '') === it.val;
  if (it.key === 'd') { const p = s.match(/\d+/g) || []; return p.length >= 2 && `${+p[0]}/${+p[1]}` === it.val; }
  if (it.key === 'h') { const p = s.match(/^(\d{1,2})\D*(\d{2})?\D*$/) || (s.match(/^(\d{1,2})(\d{2})$/)); return !!p && +p[1] <= 24 && (+p[1] % 12) * 60 + +(p[2] || 0) === it.val; }
  const t = s.replace(/[\s\u00a0\u202f']/g, '').replace(/[.,](?=\d{3}(\D|$))/g, '').replace(',', '.');
  return /^\d+(\.\d+)?$/.test(t) && Math.abs(+t - it.val) < 0.001;
}

function eItems(mod) {
  const lv = Math.max(0, reachedLevel()), upto = LEVELS.slice(0, lv + 1).map(l => l.id), n = EAR_MODS.find(m => m.id === mod).n;
  if (mod === 'pares') return shuffle((window.PARES || []).filter(p => !p[5] || eSpain())).slice(0, n).map(([a, b, fa, fb, tip]) => {
    const k = rnd(2); return { es: [a, b][k], opts: shuffle([[a, fa], [b, fb]]), a: [a, b][k], show: [a, b][k], tip };
  });
  if (mod === 'nums') { const kinds = lv >= 2 ? ['prix', 'heure', 'date', 'tel', 'annee', 'grand'] : lv === 1 ? ['prix', 'heure', 'date', 'tel', 'annee'] : ['prix', 'heure', 'date'];
    return Array.from({ length: n }, (_, i) => NUM_GEN[kinds[i % kinds.length]]()).sort(() => Math.random() - 0.5); }
  if (mod === 'dict') {
    // D'abord des phrases dont le mot a déjà été vu, plus longues quand le niveau monte.
    const all = shuffle(Object.values(CARDS).filter(c => c.ex && upto.includes(c.level) && !/[\d/()…]/.test(c.ex) && c.ex.split(' ').length >= (lv ? 4 : 3)));
    const seen = all.filter(c => S.cards[c.id]), top = all.filter(c => !S.cards[c.id] && c.level === upto[lv]);
    return [...new Map([...seen.slice(0, 4), ...top, ...all].map(c => [c.ex, c])).values()].slice(0, n).map(c => ({ es: c.ex, fr: c.exFr, show: c.ex, vk: rnd(3) }));
  }
  // Annonces : les moins réussies et les moins récentes d'abord, jusqu'à un niveau au-dessus.
  const okLv = LEVELS.slice(0, lv + 2).map(l => l.id), hist = eState('avisos').seen || {};
  return shuffle((window.AVISOS || []).filter(a => okLv.includes(a[1]))).sort((a, b) => (hist[a[0]] || 0) - (hist[b[0]] || 0)).slice(0, n)
    .map(([id, level, icon, type, es, fr, ask, a, w, tip]) => ({ id, level, icon, type, es, fr, ask, a, opts: shuffle([a, ...w]).map(o => [o]), show: es, tip, vk: rnd(3) }));
}

function renderEar() {
  stopGame(); stopStory(); stopPron();
  screen = 'ear'; sess = null;
  app.innerHTML = `<div class="diag pop">
    <div class="diag-head"><button class="icon-btn" data-act="home" aria-label="Retour">←</button><h1>👂 Entraîne ton oreille</h1></div>
    ${hasTTS ? '' : '<div class="advice"><b>Audio indisponible</b><p>Ce navigateur ne sait pas lire l\'espagnol à voix haute. Essaie avec Safari ou Chrome.</p></div>'}
    <section class="hero st-intro">
      <b>« Ils parlent trop vite ! »</b>
      <p>Tu écoutes d'abord, tu lis ensuite. Chaque exercice a sa propre vitesse : elle <b>monte</b> quand tu réussis 80 % d'une série, et redescend si c'est trop dur.</p>
    </section>
    <div class="d-list">${EAR_MODS.map(m => { const s = eState(m.id); return `<button class="d-row st-row" data-act="e-start" data-id="${m.id}" ${hasTTS ? '' : 'disabled'}>
      <span class="t-icon">${m.icon}</span>
      <span class="t-main"><span class="t-name">${m.name}</span><span class="muted small">${m.desc}</span>
        <span class="st-tier">${EAR_SPEED[s.v]}${s.n ? ` · dernière série : ${s.last}/${m.n}` : ''}</span></span>
      <span class="d-st">›</span></button>`; }).join('')}</div>
    <details class="fold"><summary><span>💡 Pourquoi l'espagnol semble si rapide</span></summary>
      <ul class="e-tips">
        <li><b>Les voyelles se soudent.</b> <i>Va a hacer</i> s'entend presque « vaacér », <i>¿cómo estás?</i> « cómoestás ». ${hasTTS ? audioBtn('¿Qué va a hacer esta tarde?', 'sm') : ''}</li>
        <li><b>La consonne finale saute sur le mot suivant.</b> <i>Los amigos</i> = « lo-sa-mi-gos ». ${hasTTS ? audioBtn('Los amigos están aquí.', 'sm') : ''}</li>
        <li><b>Le d entre voyelles s'adoucit.</b> À l'oral, <i>cansado</i> devient souvent « cansao ».</li>
        <li><b>Accroche-toi aux syllabes fortes.</b> Ce sont elles qui portent le sens : laisse filer le reste.</li>
      </ul></details>
  </div>`;
  window.scrollTo(0, 0);
}
function startEar(id) {
  if (!hasTTS || !EAR_MODS.some(m => m.id === id)) return;
  stopGame(); stopStory(); stopPron();
  const st = eState(id);
  eGame = { mod: id, v: st.v, items: eItems(id), i: 0, ok: 0, xp: 0, missed: [], plays: 0, done: false };
  screen = 'earGame';
  renderEarQ(); eSay();
}
function eSay(slow) {
  const g = eGame; if (!g) return;
  const it = g.items[g.i];
  if (!g.done) g.plays++;
  speak(it.es, slow ? 0.6 : EAR_RATES[g.v], it.vk ? speakerVoice(it.vk) : {});
}
// Aligne les deux phrases (plus longue sous-suite commune) : mots entendus, mots manqués.
function dictDiff(said, model) {
  const key = w => fold(clean(w)), M = model.split(/\s+/).filter(w => key(w)), A = said.split(/\s+/).map(key).filter(Boolean);
  const L = Array.from({ length: M.length + 1 }, () => Array(A.length + 1).fill(0));
  for (let i = M.length - 1; i >= 0; i--) for (let j = A.length - 1; j >= 0; j--) L[i][j] = key(M[i]) === A[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const hit = []; let i = 0, j = 0;
  while (i < M.length) { if (j < A.length && key(M[i]) === A[j] && L[i][j] === L[i + 1][j + 1] + 1) { hit.push(true); i++; j++; } else if (j < A.length && L[i][j + 1] > L[i + 1][j]) j++; else { hit.push(false); i++; } }
  return { words: M.map((w, k) => [w, hit[k]]), miss: hit.filter(x => !x).length, extra: A.length - hit.filter(Boolean).length };
}
function eAnswer(x) {
  const g = eGame; if (!g || g.done) return;
  const it = g.items[g.i];
  let q;
  if (g.mod === 'nums') q = numOk(it, x) ? 2 : 0;
  else if (g.mod === 'dict') { it.diff = dictDiff(x, it.es); const e = Math.max(it.diff.miss, it.diff.extra); q = e === 0 ? 2 : e === 1 && it.diff.words.length >= 4 ? 1 : 0; }
  else q = x === it.a ? 2 : 0;
  g.done = true; it.said = x; it.q = q;
  g.ok += q / 2;
  const xp = q === 2 ? (g.plays <= 1 ? 6 : 4) : q; g.xp += xp; if (xp) addXP(xp);
  if (q < 2) { g.missed.push(it); buzz([30, 40, 30]); }
  if (g.mod === 'avisos') { const s = eSave('avisos'); s.seen = { ...(s.seen || {}), [it.id]: ((s.seen || {})[it.id] || 0) + (q ? 2 : 1) }; }
  bumpStreak(); save();
  renderEarQ();
}
function eSave(id) { if (!S.ear) S.ear = {}; return S.ear[id] || (S.ear[id] = { v: 1, n: 0 }); }
function renderEarQ() {
  const g = eGame, it = g.items[g.i], m = EAR_MODS.find(x => x.id === g.mod), typed = g.mod === 'nums' || g.mod === 'dict';
  const ask = g.mod === 'pares' ? 'Quel mot entends-tu ?' : g.mod === 'dict' ? 'Écris ce que tu entends.' : it.ask;
  const fb = !g.done ? '' : `<div class="dg-note q${it.q}"><b>${['🔴 Pas cette fois', '🟡 Presque : un mot t\'a échappé', '🟢 ¡Bien oído!'][it.q]}</b>
    ${g.mod === 'dict' ? `<p class="e-dict">${it.diff.words.map(([w, ok]) => ok ? esc(w) : `<mark>${esc(w)}</mark>`).join(' ')}</p>${it.q < 2 ? `<p class="muted small">Tu as écrit : ${esc(it.said) || '—'}</p>` : ''}`
    : g.mod === 'nums' ? `<p class="e-num">${esc(it.show)}</p><p>${esc(it.es)}</p>${it.q ? '' : `<p class="muted small">Tu as écrit : ${esc(it.said) || '—'}</p>`}`
    : g.mod === 'avisos' ? `<p><b>${esc(it.es)}</b></p>` : ''}
    ${it.fr ? `<p><i>${esc(it.fr)}</i></p>` : ''}${it.tip ? `<p>${it.tip}</p>` : ''}
    ${g.mod === 'pares' ? `<p class="e-cmp">Compare : ${it.opts.map(o => `<b>${esc(o[0])}</b> ${audioBtn(o[0], 'sm')}`).join(' ')}</p>` : ''}</div>`;
  app.innerHTML = `<div class="study ear">
    <div class="study-top"><button class="icon-btn" data-act="ear" aria-label="Quitter">✕</button>
      <div class="progress"><div style="width:${Math.round(100 * (g.i + (g.done ? 1 : 0)) / g.items.length)}%"></div></div><span class="pill">${g.i + 1}/${g.items.length}</span></div>
    <div class="card">
      <div class="tag"><span class="tag-mode">${m.icon} ${m.name}</span><span>${it.type ? `${it.icon} ${esc(it.type)}` : EAR_SPEED[g.v]}</span></div>
      <div class="e-play"><button class="mic" data-act="e-say" aria-label="Écouter">🔊</button><button class="btn ghost" data-act="e-slow">🐢 Lentement</button></div>
      <div class="prompt-fr st-q">${esc(ask)}</div>
      ${typed ? (g.done ? '' : `<input id="answer" class="answer" type="text" ${g.mod === 'nums' ? `inputmode="${it.key === 'n' ? 'decimal' : it.key === 't' ? 'tel' : 'text'}" placeholder="${it.ph}"` : 'lang="es" placeholder="Écris en espagnol…"'} autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Ta réponse">${g.mod === 'dict' ? accentsHTML() : ''}`)
      : `<div class="options">${it.opts.map(([o, fr], i) => `<button class="option ${!g.done ? '' : o === it.a ? 'right' : o === it.said ? 'wrong' : 'dim'}" data-act="e-pick" data-i="${i}" ${g.done ? 'disabled' : ''}><kbd>${i + 1}</kbd><span>${esc(o)}${fr ? ` <small class="muted">${esc(fr)}</small>` : ''}</span></button>`).join('')}</div>`}
      ${fb}
    </div>
    <div class="actions">${g.done ? `<button class="btn primary big" data-act="e-next">Continuer <kbd>Entrée</kbd></button>`
      : typed ? `<div class="row"><button class="btn ghost" data-act="e-dunno">Je ne sais pas</button><button class="btn primary" data-act="e-check">Vérifier</button></div>` : ''}</div>
  </div>`;
  if (g.done) { const b = document.querySelector('[data-act="e-next"]').getBoundingClientRect(); if (b.bottom > innerHeight) window.scrollTo(0, scrollY + b.bottom - innerHeight + 16); }
  else { window.scrollTo(0, 0); if (typed && matchMedia('(hover: hover)').matches) $('#answer').focus({ preventScroll: true }); }
}
function eNext() {
  const g = eGame; if (!g || !g.done) return;
  if (++g.i < g.items.length) { g.done = false; g.plays = 0; renderEarQ(); return eSay(); }
  const n = g.items.length, pct = g.ok / n, m = EAR_MODS.find(x => x.id === g.mod), s = eSave(g.mod);
  s.v = pct >= 0.8 ? Math.min(3, g.v + 1) : pct < 0.5 ? Math.max(0, g.v - 1) : g.v;
  s.n++; s.last = Math.floor(g.ok); s.at = Date.now(); save();
  const badges = checkBadges(), up = s.v > g.v, down = s.v < g.v;
  speechSynthesis.cancel(); eGame = null; screen = 'gameEnd';
  if (up || pct === 1) setTimeout(confetti, 150);
  app.innerHTML = `<div class="summary pop">
    <div class="sum-emoji">${pct >= 0.8 ? '🎧' : pct >= 0.5 ? '👂' : '💪'}</div>
    <h1>${m.name} : ${s.last}/${n}</h1>
    <p class="hero-sub"><b>+${g.xp} XP</b></p>
    <div class="advice"><b>${up ? `Vitesse supérieure : ${EAR_SPEED[s.v]}` : down ? `On ralentit un peu : ${EAR_SPEED[s.v]}` : `Vitesse : ${EAR_SPEED[s.v]}`}</b><p>${up ? 'Ton oreille suit : la prochaine série sera plus rapide.' : down ? 'Mieux vaut comprendre lentement que deviner vite.' : pct >= 0.8 ? 'Tu es déjà à la vitesse maximale. ¡Enhorabuena!' : 'Atteins 80 % pour passer à la vitesse suivante.'}</p></div>
    ${g.missed.length ? `<div class="advice"><b>À réécouter</b><ul class="dg-clave">${g.missed.map(x => `<li>${audioBtn(x.es, 'sm')}<span><b>${esc(x.es)}</b>${x.fr || g.mod === 'nums' ? `<small>${esc(x.fr || x.show)}</small>` : ''}</span></li>`).join('')}</ul></div>` : ''}
    ${badgeChips(badges)}
    <div class="actions">
      <button class="btn primary big" data-act="e-start" data-id="${g.mod}">Encore une série</button>
      <button class="btn ghost" data-act="ear">👂 Tous les exercices</button>
      <button class="btn ghost" data-act="home">Retour à l'accueil <kbd>Entrée</kbd></button>
    </div></div>`;
  window.scrollTo(0, 0);
  planDone('ear');
}

/* ---------- Dialogues : Débrouille-toi en Espagne ---------- */
const DIALS = window.DIALOGOS || [];
let dial = null;
function stopDial() { if ((dial || eGame) && hasTTS) speechSynthesis.cancel(); dial = null; eGame = null; }
const dFill = s => String(s).replace(/\{n\}/g, S.name || 'Léa');
const dSaved = id => (S.dial || {})[id] || {};
const dStars = n => '★'.repeat(n || 0) + '☆'.repeat(3 - (n || 0));
function nextDial() {
  const max = Math.max(0, reachedLevel()), ok = d => LEVELS.findIndex(l => l.id === d.level) <= max;
  return DIALS.find(d => ok(d) && !dSaved(d.id).s && !dSaved(d.id).w) || DIALS.find(d => ok(d) && !dSaved(d.id).w) || null;
}
function renderDials() {
  stopGame(); stopStory(); stopPron();
  screen = 'dials'; sess = null;
  const done = DIALS.filter(d => dSaved(d.id).s || dSaved(d.id).w).length, nxt = nextDial();
  app.innerHTML = `<div class="diag pop">
    <div class="diag-head"><button class="icon-btn" data-act="home" aria-label="Retour">←</button><h1>💬 Débrouille-toi</h1></div>
    <section class="hero st-intro">
      <b>De vraies situations en Espagne</b>
      <p>C'est toi qui parles ! Tes réponses changent la suite, et ton interlocuteur réagit quand tu fais une erreur de francophone.
      D'abord <b>💡 avec choix</b>, puis <b>✍️ sans filet</b> : tu écris tes répliques.</p>
      <span class="muted small">${done} / ${DIALS.length} dialogues terminés</span>
    </section>
    ${LEVELS.filter(l => DIALS.some(d => d.level === l.id)).map(l => `<h2>${l.id} · ${l.name}</h2>
      <div class="d-list">${DIALS.filter(d => d.level === l.id).map(d => { const s = dSaved(d.id); return `<button class="d-row st-row" data-act="d-open" data-id="${d.id}">
        <span class="t-icon">${d.icon}</span>
        <span class="t-main"><span class="t-name">${esc(d.title)}</span><span class="muted small">${esc(d.fr)}</span>
          <span class="st-tier">${s.s || s.w ? `💡 ${dStars(s.s)} · ✍️ ${dStars(s.w)}` : d === nxt ? '🟢 Prochaine mission' : '⚪ À découvrir'}</span></span>
        <span class="d-st">›</span>
      </button>`; }).join('')}</div>`).join('')}
  </div>`;
  window.scrollTo(0, 0);
}
function openDial(id) {
  const d = DIALS.find(x => x.id === id); if (!d) return;
  stopGame(); stopStory();
  screen = 'dialIntro';
  const s = dSaved(id);
  app.innerHTML = `<div class="diag pop">
    <div class="study-top"><button class="icon-btn" data-act="dials" aria-label="Retour">←</button><div class="st-place">📍 ${esc(d.place)}</div><span class="pill">${d.level}</span></div>
    <header class="st-head"><div class="st-icon">${d.icon}</div><h1>${esc(d.title)}</h1><p class="muted">${esc(d.fr)}</p></header>
    <div class="advice dg-mission"><b>🎯 Ta mission</b><p>${esc(d.mission)}</p></div>
    <h2>À avoir en poche</h2>
    ${dClave(d)}
    <div class="actions">
      <button class="btn ${s.s ? 'ghost' : 'primary'} big" data-act="d-start" data-id="${id}" data-m="pick">💡 Avec choix ${s.s ? dStars(s.s) : ''}</button>
      <button class="btn ${s.s ? 'primary' : 'ghost'} big" data-act="d-start" data-id="${id}" data-m="type">✍️ Sans filet ${s.w ? dStars(s.w) : ''}</button>
    </div>
  </div>`;
  window.scrollTo(0, 0);
}
const dClave = d => `<ul class="dg-clave">${d.clave.map(([es, fr]) => `<li>${audioBtn(es, 'sm')}<span><b>${esc(es)}</b><small>${esc(fr)}</small></span></li>`).join('')}</ul>`;

function startDial(id, mode) {
  const d = DIALS.find(x => x.id === id); if (!d) return;
  stopGame(); stopStory();
  dial = { d, mode, log: [], pts: 0, turns: 0, good: 0, fixes: [], xp: 0 };
  screen = 'dial';
  dEnter('a');
}
const dMax = d => { const depth = k => { const o = d.nodes[k][3]; return o ? 1 + Math.max(...o.filter(x => typeof x[3] === 'string').map(x => depth(x[3]))) : 0; }; return depth('a'); };
function dEnter(k) {
  const g = dial, node = g.d.nodes[k];
  g.k = k; g.node = node; g.tried = new Set(); g.tries = 0; g.last = null; g.note = null;
  g.log.push({ who: 'x', es: dFill(node[0]), fr: dFill(node[1]) });
  g.opts = node[3] ? shuffle(node[3].map(([q, es, fr, to, note, pi]) => ({ q, es: dFill(es), fr: dFill(fr), to, note: dFill(note), pi }))) : null;
  g.phase = g.opts ? (g.mode === 'type' ? 'type' : 'pick') : 'end';
  renderDial();
  if (S.settings.autoAudio) dSay(g.log.length - 1);
}
function dSay(i) {
  const l = dial && dial.log[i]; if (!l) return;
  speak(l.es, null, speakerVoice(l.who === 'x' ? 1 : 0));
}
// Première tentative : elle compte pour les étoiles et pour le diagnostic.
function dScore(q, o) {
  const g = dial;
  if (g.tries++) return;
  g.turns++; g.pts += q;
  if (q === 2) g.good++;
  else g.fixes.push({ said: o ? o.es : '', best: g.opts.find(x => x.q === 2).es, note: o ? o.note : '' });
  const traps = new Set(g.opts.filter(x => x.pi && catById(x.pi)).map(x => x.pi));
  if (q === 2) traps.forEach(t => diagNote(t, true)); else if (o && traps.has(o.pi)) diagNote(o.pi, false);
  const xp = q === 2 ? (g.mode === 'type' ? 6 : 4) : q === 1 ? 2 : 0;
  g.xp += xp; if (xp) addXP(xp);
  bumpStreak(); save();
}
function dReply(o, text) {
  const g = dial;
  dScore(o.q, o);
  g.log.push({ who: 'me', es: text || o.es, fr: o.fr, q: o.q });
  if (o.q === 0) {
    g.tried.add(o.es);
    g.log.push({ who: 'x', es: dFill(o.to[0]), fr: dFill(o.to[1]), re: true });
    g.note = { q: 0, html: o.note };
    buzz([30, 40, 30]);
    renderDial();
    if (S.settings.autoAudio) dSay(g.log.length - 1);
    return;
  }
  g.note = { q: o.q, html: o.note, best: o.q === 1 ? g.opts.find(x => x.q === 2 && x.to === o.to) || g.opts.find(x => x.q === 2) : null, spell: text && clean(text) !== clean(o.es) ? o.es : '' };
  g.to = o.to; g.phase = 'note';
  renderDial();
  if (S.settings.autoAudio) speak(o.es, null, speakerVoice(0));
}
function dPick(i) {
  const g = dial, o = g && g.phase === 'pick' && g.opts[i];
  if (o && !g.tried.has(o.es)) dReply(o);
}
// « Sans filet » : on rapproche la phrase écrite des répliques connues ; si rien ne correspond, l'élève juge lui-même.
// Compare deux phrases mot à mot (sans les accents) : marque dans la première ce qui manque dans la seconde.
const dDiff = (x, y) => { if (!y) return esc(x); const ok = new Set(fold(clean(y)).split(' ')); return x.split(/\s+/).map(w => { const k = fold(clean(w)); return !k || ok.has(k) ? esc(w) : `<mark>${esc(w)}</mark>`; }).join(' '); };
const dNorm = s => fold(clean(s));
function dMatch(x) {
  const t = dNorm(x);
  return dial.opts.map(o => { const a = dNorm(o.es); return { o, r: 1 - lev(t, a) / Math.max(t.length, a.length, 1) }; }).sort((a, b) => b.r - a.r || b.o.q - a.o.q)[0];
}
function dType(x) {
  const g = dial;
  if (!g || g.phase !== 'type') return;
  const m = dMatch(x), text = x.trim();
  // Seule une phrase identique (aux accents près) est jugée d'office : « decido » / « decida », une lettre change tout.
  if (m.r === 1) return dReply(m.o, text);
  g.typed = text; g.close = m.o.q === 2 && m.r >= 0.8 ? m.o : null; g.near = m.r >= 0.5 && typeof m.o.to === 'string' ? m.o : null; g.phase = 'self';
  renderDial();
}
function dSelf(ok) {
  const g = dial;
  if (!g || g.phase !== 'self') return;
  const best = g.opts.find(x => x.q === 2 && g.near && x.to === g.near.to) || g.opts.find(x => x.q === 2);
  dScore(ok ? 2 : 1, null);
  g.log.push({ who: 'me', es: ok ? g.typed : best.es, fr: ok ? '' : best.fr, q: ok ? 2 : 1 });
  g.to = best.to; g.note = null;
  dNext(true);
}
function dDunno() {
  const g = dial;
  if (!g || g.phase !== 'type') return;
  dScore(0, null);
  g.phase = 'pick'; renderDial();
}
function dNext(force) {
  const g = dial;
  if (!g || (force !== true && g.phase !== 'note')) return;
  dEnter(g.to);
}
function renderDial() {
  const g = dial, d = g.d, ear = S.settings.dialEar, total = dMax(d), intent = g.node[2];
  const bubble = (l, i) => `<div class="st-line ${l.who === 'me' ? 'me q' + l.q : ''} ${l.re ? 're' : ''}"><span class="st-who">${l.who === 'me' ? 'Toi' : esc(d.who)}</span>
      <div class="st-bubble ${ear && l.who === 'x' && !l.open && hasTTS ? 'hid' : ''}" data-act="d-line" data-l="${i}"><p><span class="dg-t">${esc(l.es)}</span> ${hasTTS ? `<button class="audio sm" data-act="d-say" data-l="${i}" aria-label="Écouter">🔊</button>` : ''}</p>${l.fr ? `<p class="st-fr">${esc(l.fr)}</p>` : ''}</div></div>`;
  const note = g.note ? `<div class="dg-note q${g.note.q}"><b>${['🔴 Malentendu ! Essaie autrement', '🟡 On te comprend, mais…', g.note.spell ? '🟢 Bien ! Vérifie juste les accents' : '🟢 ¡Perfecto!'][g.note.q]}</b>
      ${g.note.spell ? `<p>Forme modèle : <b>${esc(g.note.spell)}</b></p>` : ''}
      <p>${g.note.html}</p>${g.note.best ? `<p class="dg-best">👉 ${esc(g.note.best.es)} ${audioBtn(g.note.best.es, 'sm')}</p>` : ''}</div>` : '';
  const goal = `<div class="dg-goal"><b>🎯 À toi</b> ${esc(intent || '')}</div>`;
  let foot = '';
  if (g.phase === 'pick') foot = goal + `<div class="options">${g.opts.map((o, i) => `<button class="option ${g.tried.has(o.es) ? 'wrong' : ''}" data-act="d-pick" data-i="${i}" ${g.tried.has(o.es) ? 'disabled' : ''}><kbd>${i + 1}</kbd><span>${esc(o.es)}</span></button>`).join('')}</div>`;
  else if (g.phase === 'type') foot = goal + `<input id="answer" class="answer" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="es" placeholder="Écris ta réplique en espagnol…" aria-label="Ta réplique en espagnol">
      ${accentsHTML()}<div class="row"><button class="btn ghost" data-act="d-dunno">💡 Voir les choix</button><button class="btn primary" data-act="d-check">Répondre</button></div>`;
  else if (g.phase === 'self') { const sols = g.opts.filter(o => o.q === 2); foot = goal + `<div class="dg-note q1"><b>${g.close ? '🟡 Presque ! Regarde la différence' : '🤔 À toi de comparer'}</b><p>Tu as écrit : <b>${dDiff(g.typed, g.close && g.close.es)}</b></p>
      <p>${sols.length > 1 ? 'Réponses modèles' : 'Réponse modèle'} :</p>${sols.map(o => `<p class="dg-best">👉 ${o === g.close ? dDiff(o.es, g.typed) : esc(o.es)} ${audioBtn(o.es, 'sm')}</p>`).join('')}
      <p class="muted small">Il y a souvent plusieurs façons de le dire. La tienne dit-elle la même chose, sans faute ?</p></div>
      <div class="row"><button class="btn ghost" data-act="d-self" data-g="0">Pas tout à fait</button><button class="btn primary" data-act="d-self" data-g="1">Oui, ça marche</button></div>`; }
  else if (g.phase === 'note') foot = `<button class="btn primary big" data-act="d-next">Continuer <kbd>Entrée</kbd></button>`;
  else foot = `<button class="btn primary big" data-act="d-end">Terminer 🎉</button>`;
  app.innerHTML = `<div class="story dial">
    <div class="study-top">
      <button class="icon-btn" data-act="dials" aria-label="Quitter">✕</button>
      <div class="progress"><div style="width:${g.phase === 'end' ? 100 : Math.round(100 * Math.min(g.turns, total) / (total + 0.5))}%"></div></div>
      ${hasTTS ? `<button class="icon-btn ${ear ? 'on' : ''}" data-act="d-ear" aria-pressed="${!!ear}" aria-label="À l'oreille : cacher le texte" title="À l'oreille : cacher le texte">${ear ? '🙈' : '👂'}</button>` : ''}
    </div>
    ${g.log.length === 1 ? `<p class="hint">Touche une bulle pour la traduire${hasTTS ? " · 👂 pour cacher le texte et n'écouter que la voix" : ''}</p>` : ''}
    <div class="st-lines">${g.log.map(bubble).join('')}</div>
    ${note}
    <div class="dg-foot" id="dg-foot">${foot}</div>
  </div>`;
  const last = document.querySelector('.st-lines').lastElementChild;
  if (g.log.length > 1) { const el = $('#dg-foot'), box = el.getBoundingClientRect(); if (box.bottom > innerHeight) window.scrollTo(0, Math.min(scrollY + box.bottom - innerHeight + 16, scrollY + last.getBoundingClientRect().top - 12)); }
  else window.scrollTo(0, 0);
  if (g.phase === 'type' && matchMedia('(hover: hover)').matches) $('#answer').focus({ preventScroll: true });
}
function endDial() {
  const g = dial;
  if (!g || g.phase !== 'end') return;
  const d = g.d, pct = g.pts / (2 * g.turns), stars = pct >= 0.9 ? 3 : pct >= 0.6 ? 2 : 1, key = g.mode === 'type' ? 'w' : 's';
  if (!S.dial) S.dial = {};
  const c = S.dial[d.id] || (S.dial[d.id] = {}), bonus = c[key] ? 0 : 10;
  c[key] = Math.max(c[key] || 0, stars); c.at = Date.now();
  if (bonus) addXP(bonus);
  bumpStreak(); save();
  const badges = checkBadges(), nxt = DIALS[DIALS.indexOf(d) + 1];
  stopDial(); screen = 'gameEnd';
  if (stars === 3) setTimeout(confetti, 150);
  app.innerHTML = `<div class="summary pop">
    <div class="sum-emoji">${d.icon}</div>
    <h1>${stars === 3 ? '¡Como en casa!' : stars === 2 ? '¡Te defiendes muy bien!' : '¡Misión cumplida!'}</h1>
    <div class="dg-stars" aria-label="${stars} étoiles sur 3">${dStars(stars)}</div>
    <p class="hero-sub">${esc(d.title)} · <b>${g.good}/${g.turns}</b> répliques naturelles du premier coup · <b>+${g.xp + bonus} XP</b></p>
    ${g.fixes.length ? `<div class="advice"><b>À retenir</b><ul class="dg-fix">${g.fixes.map(f => `<li>${f.said ? `<s>${esc(f.said)}</s>` : ''}<b>${esc(f.best)}</b>${f.note ? `<small>${f.note}</small>` : ''}</li>`).join('')}</ul></div>` : ''}
    <div class="advice"><b>🇪🇸 Bon à savoir</b><p>${d.cultura}</p></div>
    <div class="advice"><b>Phrases clés</b>${dClave(d)}</div>
    ${badgeChips(badges)}
    <div class="actions">
      ${key === 's' ? `<button class="btn primary big" data-act="d-start" data-id="${d.id}" data-m="type">✍️ Rejouer sans filet</button>` : nxt ? `<button class="btn primary big" data-act="d-open" data-id="${nxt.id}">Suivant : ${nxt.icon} ${esc(nxt.title)}</button>` : ''}
      <button class="btn ghost" data-act="dials">💬 Tous les dialogues</button>
      <button class="btn ghost" data-act="home">Retour à l'accueil <kbd>Entrée</kbd></button>
    </div>
  </div>`;
  window.scrollTo(0, 0);
  planDone('dial');
}

/* ---------- Prononciation ---------- */
const PRON = window.PRONUNCIACION || [];
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const canRecord = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
let srBroken = false;
const pronMode = () => SR && !srBroken ? 'sr' : canRecord ? 'rec' : 'listen';
const NUMW = { 1: 'uno', 2: 'dos', 3: 'tres', 4: 'cuatro', 5: 'cinco', 6: 'seis', 7: 'siete', 8: 'ocho', 9: 'nueve', 10: 'diez', 100: 'cien' };
const normSp = (x, strict) => { const t = String(x).toLowerCase().replace(/\d+/g, d => NUMW[d] || d).replace(/[^a-záéíóúüñ ]/g, ' ').replace(/\s+/g, ' ').trim(); return strict ? t : fold(t); };
// Verdict : bonne réponse, confusion connue (pero/perro…), ou proche pour une phrase.
function judgeSpeech(item, alts, strict) {
  const [es, , conf] = item, t = normSp(es, strict);
  const top = alts[0] || '';
  // Paires minimales : c'est la meilleure hypothèse du moteur qui tranche (pero ≠ perro).
  if (conf && normSp(top, strict) !== t) for (const [w, msg] of Object.entries(conf)) if (normSp(top, strict).split(' ').includes(normSp(w, strict))) return { ok: false, heard: top, msg };
  const hit = alts.find(a => normSp(a, strict) === t);
  if (hit) return { ok: true, heard: hit };
  if (t.includes(' ')) {
    const best = alts.map(a => ({ a, r: 1 - lev(normSp(a, strict), t) / Math.max(t.length, 1) })).sort((x, y) => y.r - x.r)[0];
    if (best && best.r >= 0.8) return { ok: true, heard: best.a, close: true };
  }
  return { ok: false, heard: top };
}

let pron = null;
function stopPron() {
  if (!pron) return;
  try { if (pron.rec && pron.rec.state === 'recording') pron.rec.stop(); } catch (e) { /* ignore */ }
  try { if (pron.recog) pron.recog.abort(); } catch (e) { /* ignore */ }
  if (pron.stream) pron.stream.getTracks().forEach(t => t.stop());
  pron = null;
}
function renderPronList() {
  stopGame(); stopStory(); stopPron();
  screen = 'pron'; sess = null;
  const mode = pronMode();
  app.innerHTML = `<div class="diag pop">
    <div class="diag-head"><button class="icon-btn" data-act="home" aria-label="Retour">←</button><h1>🗣️ Prononciation</h1></div>
    <section class="hero st-intro">
      <b>Les sons qui trahissent un accent français</b>
      <p>r roulé, jota, « th » d'Espagne, b = v, voyelles sans nasale… Écoute le modèle, puis parle.</p>
      <div class="pr-mode">${mode === 'sr' ? `🎤 <b>Reconnaissance vocale active.</b> Ton navigateur écoute et te dit ce qu'il a compris. <span class="muted">(La voix est analysée par le service vocal de ton appareil : Apple ou Google.)</span>`
        : mode === 'rec' ? `🎙️ <b>Mode « écoute & compare ».</b> Ce navigateur ne reconnaît pas la voix ici : tu t'enregistres, puis tu compares avec le modèle.${isApple ? ' <span class="muted">Sur iPhone, la reconnaissance vocale marche dans Safari (avec Siri activé), pas toujours dans l\'appli installée.</span>' : ''}`
        : `👂 <b>Mode écoute.</b> Ce navigateur n'a pas accès au micro : écoute et répète à voix haute.`}</div>
    </section>
    <div class="d-list">${PRON.map(m => { const p = (S.pron || {})[m.id]; return `<button class="d-row ${p ? (p.pct >= 80 ? 'ok' : 'watch') : 'new'}" data-act="pr-open" data-id="${m.id}">
      <span class="t-icon">${m.icon}</span>
      <span class="t-main"><span class="t-name">${esc(m.name)}</span><span class="t-bar"><i style="width:${p ? p.pct : 0}%"></i></span></span>
      <span class="d-st">${p ? p.pct + ' %' : '›'}</span>
    </button>`; }).join('')}</div>
  </div>`;
}
function openPron(id) {
  const mod = PRON.find(m => m.id === id); if (!mod) return;
  stopPron();
  pron = { mod, i: -1, ok: 0, attempt: 0, res: null, listening: false };
  screen = 'pronItem';
  renderPron();
}
function renderPron() {
  const p = pron, m = p.mod;
  if (p.i < 0) {
    app.innerHTML = `<div class="study">
      <div class="study-top"><button class="icon-btn" data-act="pron" aria-label="Retour">←</button><div class="progress"><div style="width:0%"></div></div><span class="pill">${m.items.length} mots</span></div>
      <div class="card pop">
        <div class="tag"><span class="tag-mode">🗣️ Prononciation</span></div>
        <div class="st-icon">${m.icon}</div>
        <h1 class="pr-title">${esc(m.name)}</h1>
        <div class="pr-rule">${m.rule}</div>
        <div class="tip"><b>💡 Astuce</b>${esc(m.tip)}</div>
      </div>
      <div class="actions"><button class="btn primary big" data-act="pr-next">C'est parti →</button></div>
    </div>`;
    return;
  }
  const it = m.items[p.i], [es, fr] = it, mode = pronMode(), r = p.res;
  const long = es.split(' ').length > 3;
  const done = r && (r.ok || r.self != null);
  app.innerHTML = `<div class="study">
    <div class="study-top"><button class="icon-btn" data-act="pron" aria-label="Retour">←</button>
      <div class="progress"><div style="width:${Math.round(100 * (p.i + (done ? 1 : 0)) / m.items.length)}%"></div></div>
      <span class="pill">${p.i + 1}/${m.items.length}</span></div>
    <div class="card pop">
      <div class="tag"><span class="tag-mode">${m.icon} ${esc(m.name)}</span></div>
      <div class="word ${long ? 'pr-long' : ''}"><span>${esc(es)}</span></div>
      <div class="trans">${esc(fr)}</div>
      <div class="row pr-listen">
        ${hasTTS ? `<button class="btn ghost" data-act="pr-say">🔊 Écouter</button><button class="btn ghost" data-act="pr-slow">🐢 Lentement</button>` : ''}
      </div>
      ${mode === 'listen' ? `<p class="hint">Écoute, puis répète à voix haute deux ou trois fois.</p>` : `
        <button class="mic ${p.listening ? 'on' : ''}" data-act="pr-mic" aria-label="${mode === 'sr' ? 'Parler' : 'S\'enregistrer'}">${p.listening ? (mode === 'rec' ? '⏹' : '👂') : '🎤'}</button>
        <p class="hint">${p.listening ? (mode === 'sr' ? 'Je t\'écoute… parle maintenant' : 'Enregistrement… touche ⏹ pour arrêter') : mode === 'sr' ? `Touche le micro, puis dis ${long || es.includes(' ') ? 'la phrase' : 'le mot'}` : 'Touche le micro pour t\'enregistrer'}</p>`}
      ${r && mode === 'sr' ? (r.none ? `<div class="feedback ko">Je n'ai rien entendu. Rapproche-toi du micro et réessaie.</div>`
        : r.ok ? `<div class="feedback ok">${r.close ? 'Très bien ! 👍' : '¡Perfecto! 🎉'} On a entendu « ${esc(r.heard)} »</div>`
        : `<div class="feedback ko">On a entendu « ${esc(r.heard || '…')} »</div><div class="tip warn"><b>💡</b>${esc(r.msg || m.tip)}</div>`) : ''}
      ${r && r.url ? `<div class="row pr-listen"><button class="btn ghost" data-act="pr-play">▶ Ma voix</button>${hasTTS ? `<button class="btn ghost" data-act="pr-say">🔊 Le modèle</button>` : ''}</div>
        ${r.self == null ? `<p class="hint">Ça ressemble au modèle ?</p>` : ''}` : ''}
    </div>
    <div class="actions">${
      mode === 'listen' || done ? `<button class="btn primary big" data-act="pr-next">${p.i + 1 < m.items.length ? 'Suivant →' : 'Terminer'}</button>`
      : r && r.url ? `<div class="row"><button class="btn ghost" data-act="pr-self" data-g="0">🔁 À retravailler</button><button class="btn primary" data-act="pr-self" data-g="1">👍 Ça ressemble</button></div>`
      : r ? `<button class="btn ghost" data-act="pr-skip">Passer</button>` : ''}</div>
  </div>`;
}
function pronMic() {
  const p = pron; if (!p || p.i < 0) return;
  if (pronMode() === 'sr') return p.listening ? (p.recog && p.recog.stop()) : startListening();
  if (pronMode() === 'rec') return p.listening ? (p.rec && p.rec.stop()) : startRecording();
}
function startListening() {
  const p = pron;
  if (hasTTS) speechSynthesis.cancel();
  let r;
  try { r = new SR(); } catch (e) { srBroken = true; return startRecording(); }
  r.lang = 'es-ES'; r.interimResults = false; r.maxAlternatives = 5; r.continuous = false;
  let got = false;
  r.onresult = e => {
    got = true;
    const alts = [...e.results[0]].map(a => a.transcript).filter(t => t && t.trim());
    if (!alts.length) { got = false; return; }
    const it = p.mod.items[p.i], res = judgeSpeech(it, alts, p.mod.strict);
    p.attempt++;
    if (res.ok) { if (p.attempt === 1 || !p.counted) p.ok++; p.counted = true; buzz(20); } else buzz([30, 40, 30]);
    p.res = res;
  };
  r.onerror = e => {
    if (e.error === 'not-allowed' || e.error === 'service-not-allowed' || e.error === 'audio-capture') {
      srBroken = true;
      toast(canRecord ? 'Reconnaissance vocale indisponible : passage en mode « écoute & compare »' : 'Micro indisponible : autorise-le dans les réglages');
    }
  };
  r.onend = () => {
    if (pron !== p) return;
    p.listening = false; p.recog = null;
    if (!got && !srBroken) p.res = { none: true };
    renderPron();
  };
  p.recog = r; p.listening = true; p.res = null;
  try { r.start(); } catch (e) { p.listening = false; srBroken = true; }
  renderPron();
}
async function startRecording() {
  const p = pron;
  if (hasTTS) speechSynthesis.cancel();
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    if (pron !== p) { stream.getTracks().forEach(t => t.stop()); return; }
    const rec = new MediaRecorder(stream), chunks = [];
    rec.ondataavailable = e => e.data.size && chunks.push(e.data);
    rec.onstop = () => {
      stream.getTracks().forEach(t => t.stop());
      if (pron !== p) return;
      const blob = new Blob(chunks, { type: rec.mimeType || 'audio/mp4' });
      p.listening = false; p.rec = null; p.stream = null;
      p.res = { url: URL.createObjectURL(blob), self: null };
      renderPron();
      new Audio(p.res.url).play().catch(() => {});
    };
    p.rec = rec; p.stream = stream; p.listening = true; p.res = null;
    rec.start();
    const words = p.mod.items[p.i][0].split(' ').length;
    setTimeout(() => { if (rec.state === 'recording') rec.stop(); }, Math.min(9000, 2500 + words * 600));
    renderPron();
  } catch (e) {
    toast('Micro refusé : autorise-le dans les réglages du navigateur');
  }
}
function pronNext() {
  const p = pron; if (!p) return;
  if (p.res && p.res.url) URL.revokeObjectURL(p.res.url);
  if (pronMode() === 'listen' && p.i >= 0) p.ok++;
  p.i++; p.attempt = 0; p.res = null; p.counted = false;
  if (p.i < p.mod.items.length) return renderPron();
  const m = p.mod, n = m.items.length, pct = Math.round(100 * p.ok / n);
  const prev = (S.pron || {})[m.id];
  S.pron[m.id] = { pct: Math.max(pct, prev ? prev.pct : 0), at: Date.now() };
  const xp = 3 * p.ok; addXP(xp); bumpStreak(); save();
  const badges = checkBadges();
  const nxt = PRON[PRON.indexOf(m) + 1];
  stopPron(); screen = 'gameEnd';
  if (pct >= 80) setTimeout(confetti, 150);
  app.innerHTML = `<div class="summary pop">
    <div class="sum-emoji">${pct >= 80 ? '🎤' : pct >= 50 ? '👍' : '💪'}</div>
    <h1>${m.icon} ${esc(m.name)}</h1>
    <p class="hero-sub"><b>${p.ok}/${n}</b> réussis · <b>+${xp} XP</b></p>
    <div class="advice"><b>📌 À retenir :</b> ${m.rule}</div>
    ${badgeChips(badges)}
    <div class="actions">
      ${nxt ? `<button class="btn primary big" data-act="pr-open" data-id="${nxt.id}">Son suivant : ${nxt.icon} ${esc(nxt.name)}</button>` : ''}
      <button class="btn ghost" data-act="pr-open" data-id="${m.id}">🔁 Recommencer</button>
      <button class="btn ghost" data-act="pron">🗣️ Tous les sons</button>
      <button class="btn ghost" data-act="home">Retour à l'accueil <kbd>Entrée</kbd></button>
    </div>
  </div>`;
  planDone('pron');
}

/* ---------- Installation sur l'écran d'accueil ---------- */
const isStandalone = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent || '') || (/Macintosh/.test(navigator.userAgent || '') && navigator.maxTouchPoints > 1);
let installEvt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (screen === 'home') renderHome(); });
window.addEventListener('appinstalled', () => { installEvt = null; toast('📲 ¡Vamos! est installé !'); if (screen === 'home') renderHome(); });
const canInstall = () => /^https?:$/.test(location.protocol) && !isStandalone() && (installEvt || isIOS);
// Le bandeau n'apparaît qu'après une première séance, et plus après « Plus tard » (pendant 2 semaines).
function installBanner() {
  if (!canInstall() || !Object.keys(S.cards).length) return '';
  if (S.settings.installLater && Date.now() - S.settings.installLater < 14 * FSRS.DAY) return '';
  return `<section class="install">
    <span class="i-icon">📲</span>
    <div class="i-main"><b>Installe ¡Vamos! sur ton ${isIOS ? 'iPhone' : 'appareil'}</b><span>Une icône sur l'écran d'accueil, en plein écran, même sans internet.</span></div>
    <div class="i-btns"><button class="btn primary" data-act="install">Installer</button><button class="link-btn" data-act="install-later">Plus tard</button></div>
  </section>`;
}
async function doInstall() {
  if (installEvt) {
    installEvt.prompt();
    const r = await installEvt.userChoice.catch(() => null);
    installEvt = null;
    if (r && r.outcome === 'accepted') toast('📲 Installation en cours…');
    if (screen === 'home') renderHome();
    return;
  }
  const safari = !/CriOS|FxiOS|EdgiOS|OPiOS/.test(navigator.userAgent || '');
  modalRoot.innerHTML = `<div class="overlay" data-act="overlay">
    <div class="modal pop" role="dialog" aria-modal="true" aria-labelledby="inst-title">
      <div class="modal-head"><h2 id="inst-title">📲 Installer sur iPhone</h2><button class="icon-btn" data-act="close-modal" aria-label="Fermer">✕</button></div>
      ${safari ? '' : `<p class="tip warn"><b>💡</b>Pour un meilleur résultat, ouvre cette page dans <b>Safari</b>.</p>`}
      <ol class="i-steps">
        <li><span class="i-num">1</span><div>Touche <b>Partager</b> <span class="i-key">⬆️</span> en bas de l'écran.<small>Tu ne le vois pas ? Touche d'abord <span class="i-key">•••</span> à droite de la barre d'adresse.</small></div></li>
        <li><span class="i-num">2</span><div>Fais défiler et choisis <b>« Sur l'écran d'accueil »</b> <span class="i-key">⊕</span>.<small>Absent ? Tout en bas : « Modifier les actions… ».</small></div></li>
        <li><span class="i-num">3</span><div>Laisse <b>« Ouvrir en tant qu'app web »</b> activé et touche <b>« Ajouter »</b>.</div></li>
      </ol>
      <p class="muted small">Ta progression actuelle reste dans Safari : pour la retrouver dans l'appli, fais ⚙️ → 💾 Sauvegarder ici, puis 📂 Restaurer dans l'appli.</p>
      <button class="btn primary big" data-act="close-modal">Compris !</button>
    </div>
  </div>`;
}
// Demande au navigateur de ne pas effacer la progression quand l'espace manque.
function persistStorage() {
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persisted().then(p => p || navigator.storage.persist()).catch(() => {}); } catch (e) { /* ignore */ }
}

/* ---------- Bilan ---------- */
function tomorrowHTML() {
  const end = new Date(); end.setDate(end.getDate() + 1); end.setHours(23, 59, 59, 999);
  const n = Object.values(S.cards).filter(c => c.due <= end.getTime()).length;
  const first = Object.keys(S.days).length <= 1;
  if (!n) return '';
  return `<div class="tomorrow">📅 <b>Demain : ${n} mot${n > 1 ? 's' : ''} à réviser</b> (≈ ${Math.max(1, Math.round(n * 10 / 60))} min).
    ${first ? 'C\'est le moment clé : revoir un mot le lendemain, c\'est ce qui le fait passer en mémoire longue.' : 'Reviens pour les ancrer et garder ta série.'}</div>`;
}
function renderSummary() {
  screen = 'summary';
  persistStorage();
  const acc = sess.graded ? Math.round(100 * sess.correct / sess.graded) : 0;
  const more = levelStats(sess.lvl, sess.topicId).fresh > 0;
  const title = acc >= 90 ? '¡Increíble!' : acc >= 70 ? '¡Muy bien!' : '¡Buen trabajo!';
  const badges = checkBadges({ session: true, perfect: sess.graded >= 10 && sess.correct === sess.graded });
  const before = playerLevel(sess.startXp), after = playerLevel();
  const levelUp = after.n > before.n;
  if (levelUp || badges.length || (sess.graded >= 5 && acc >= 80)) setTimeout(confetti, 150);
  app.innerHTML = `<div class="summary pop">
    <div class="sum-emoji">${acc >= 90 ? '🏆' : acc >= 70 ? '🎉' : '💪'}</div>
    <h1>${title}</h1>
    <p class="hero-sub">Séance terminée. Les mots reviendront au bon moment.</p>
    <div class="stats">
      <div class="stat"><b>${sess.graded}</b><span>réponses</span></div>
      <div class="stat"><b>${sess.newLearned}</b><span>nouveaux mots</span></div>
      <div class="stat"><b>${acc}%</b><span>réussite</span></div>
      <div class="stat"><b>+${sess.xp}</b><span>XP</span></div>
    </div>
    <p class="streak-line">🔥 Série : <b>${streakNow()} jour${streakNow() > 1 ? 's' : ''}</b></p>
    ${tomorrowHTML()}
    ${(() => { const n = nextStory(); return n ? `<button class="st-ready" data-act="story" data-id="${n.id}">📖 Histoire prête pour toi : <b>${n.icon} ${esc(n.title)}</b> →</button>` : ''; })()}
    ${levelUp ? `<div class="levelup">⬆️ Niveau ${after.n} atteint${after.title !== before.title ? ` : nouveau titre <b>${after.title}</b> !` : ' !'}</div>` : ''}
    ${badgeChips(badges)}
    <div class="actions">
      <button class="btn primary big" data-act="home">Retour à l'accueil <kbd>Entrée</kbd></button>
      ${more ? `<button class="btn ghost" data-act="more-same">Encore 5 nouveaux mots</button>` : ''}
    </div>
  </div>`;
  // Une séance par thème ou abandonnée dès le début ne valide pas l'étape « Cartes ».
  if (!sess.topicId && (!sess.queue.length || sess.graded >= 10)) planDone('cards');
}

/* ---------- Réglages ---------- */
function openSettings() {
  const st = S.settings;
  modalRoot.innerHTML = `<div class="overlay" data-act="overlay">
    <div class="modal pop" role="dialog" aria-modal="true" aria-labelledby="set-title">
      <div class="modal-head"><h2 id="set-title">Réglages</h2><button class="icon-btn" data-act="close-modal" aria-label="Fermer">✕</button></div>
      <label class="field"><span>Ton prénom</span>
        <input type="text" id="set-name" maxlength="30" value="${esc(S.name)}" autocomplete="given-name">
      </label>
      <label class="field"><span>Nouveaux mots par jour</span>
        <select id="set-new">${[5, 10, 15, 20, 30].map(n => `<option ${n === st.newPerDay ? 'selected' : ''}>${n}</option>`).join('')}</select>
      </label>
      <label class="field"><span>Objectif du jour</span>
        <select id="set-goal">${[[20, 'Tranquille'], [50, 'Régulier'], [100, 'Sérieux'], [150, 'Intensif']].map(([n, l]) => `<option value="${n}" ${n === st.goal ? 'selected' : ''}>${l} — ${n} XP</option>`).join('')}</select>
      </label>
      <label class="field check"><input type="checkbox" id="set-audio" ${st.autoAudio ? 'checked' : ''}><span>Lecture audio automatique</span></label>
      <label class="field"><span>Vitesse de la voix : <b id="rate-v">${st.rate.toFixed(1)}</b></span>
        <input type="range" id="set-rate" min="0.6" max="1.2" step="0.1" value="${st.rate}">
      </label>
      <button class="btn ghost" data-act="test-voice" ${hasTTS ? '' : 'disabled'}>🔊 Tester la voix</button>
      ${hasTTS && !voice ? `<p class="muted small">Aucune voix espagnole trouvée sur cet appareil : la voix par défaut sera utilisée.</p>` : ''}
      ${hasTTS && isApple && !(voice && /premium|enhanced|améliorée|mónica|monica/i.test(voice.name)) ? `<p class="muted small voice-tip">💡 Pour une voix bien plus naturelle sur iPhone ou Mac : <b>Réglages › Accessibilité › Contenu énoncé › Voix › Espagnol › Espagne</b>, puis télécharge <b>Mónica</b> (Améliorée).</p>` : ''}
      <label class="field"><span>Thème</span>
        <select id="set-theme">${[['auto', 'Automatique (comme l\'appareil)'], ['light', 'Clair'], ['dark', 'Sombre']].map(([v, l]) => `<option value="${v}" ${v === st.theme ? 'selected' : ''}>${l}</option>`).join('')}</select>
      </label>
      ${canInstall() ? `<button class="btn ghost" data-act="install">📲 Installer l'application</button>` : ''}
      <hr>
      <p class="muted small">Ta progression est enregistrée sur cet appareil. Fais une sauvegarde pour la transférer sur un autre appareil ou la mettre à l'abri.</p>
      <div class="row">
        <button class="btn ghost" data-act="export">💾 Sauvegarder</button>
        <button class="btn ghost" data-act="import">📂 Restaurer</button>
      </div>
      <input type="file" id="import-file" accept="application/json,.json" hidden>
      <button class="btn danger" data-act="reset">Effacer toute ma progression</button>
    </div>
  </div>`;
}
modalRoot.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'set-name') { const v = t.value.trim().slice(0, 30); if (v) S.name = v; else t.value = S.name; }
  if (t.id === 'set-new') S.settings.newPerDay = +t.value;
  if (t.id === 'set-goal') S.settings.goal = +t.value;
  if (t.id === 'set-audio') S.settings.autoAudio = t.checked;
  if (t.id === 'set-rate') S.settings.rate = +t.value;
  if (t.id === 'set-theme') { S.settings.theme = t.value; applyTheme(); }
  if (t.id === 'import-file' && t.files[0]) return importBackup(t.files[0]);
  save();
});

/* ---------- Thème & sauvegarde ---------- */
function applyTheme() {
  const th = S.settings.theme;
  if (th === 'light' || th === 'dark') document.documentElement.dataset.theme = th;
  else delete document.documentElement.dataset.theme;
  const dark = th === 'dark' || (th !== 'light' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
  const meta = $('meta[name="theme-color"]'); if (meta && meta.setAttribute) meta.setAttribute('content', dark ? '#16120e' : '#c2410c');
}
function exportBackup() {
  const blob = new Blob([JSON.stringify({ app: 'vamos', version: 1, exportedAt: new Date().toISOString(), data: S })], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `vamos-sauvegarde-${dayKey()}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  toast('💾 Sauvegarde téléchargée');
}
function importBackup(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      const d = parsed && parsed.app === 'vamos' ? parsed.data : null;
      if (!d || typeof d.cards !== 'object') throw new Error('format');
      if (!confirm(`Restaurer cette sauvegarde (${Object.keys(d.cards).length} mots) ? Ta progression actuelle sera remplacée.`)) return;
      const def = defaults();
      S = { ...def, ...d, settings: { ...def.settings, ...d.settings } };
      save(); applyTheme(); modalRoot.innerHTML = ''; renderHome();
      toast('📂 Progression restaurée');
    } catch (e) { toast('Ce fichier n\'est pas une sauvegarde ¡Vamos! valide'); }
  };
  reader.readAsText(file);
}
modalRoot.addEventListener('input', e => { if (e.target.id === 'set-rate') $('#rate-v').textContent = (+e.target.value).toFixed(1); });
const closeModal = () => { modalRoot.innerHTML = ''; if (screen === 'home') renderHome(); };

/* ---------- Modes de jeu ---------- */
let game = null;
const stopGame = () => { if (game && game.timer) clearInterval(game.timer); game = null; };
const gameTop = (label, pct) => `<div class="study-top">
  <button class="icon-btn" data-act="game-quit" aria-label="Quitter">✕</button>
  <div class="progress ${label === 'timer' ? 'timer' : ''}"><div style="width:${pct}%"></div></div>
  ${label === 'timer' ? '<span class="pill timer-s">60 s</span>' : `<span class="pill">${label}</span>`}
</div>`;

/* --- Contrarreloj : 60 secondes, un maximum de bonnes réponses --- */
const SPEED_MS = 60000;
function startSpeed() {
  const words = scopeIds(S.level).filter(id => !CARDS[id].kind);
  let pool = words.filter(id => S.cards[id]);
  if (pool.length < 12) pool = words;
  game = { type: 'speed', pool: shuffle(pool.slice()), i: 0, score: 0, combo: 0, bestCombo: 0, misses: [], end: Date.now() + SPEED_MS, locked: false };
  screen = 'speed';
  nextSpeed();
  game.timer = setInterval(tickSpeed, 100);
}
function nextSpeed() {
  if (game.i >= game.pool.length) { shuffle(game.pool); game.i = 0; }
  const id = game.pool[game.i++];
  game.cur = { id, options: buildOptions(id) };
  const c = CARDS[id];
  app.innerHTML = `<div class="study speed">
    ${gameTop('timer', 100)}
    <div class="speed-hud"><span>Score <b>${game.score}</b></span><span class="combo ${game.combo >= 5 ? 'hot' : ''}">${game.combo >= 2 ? '🔥 x' + game.combo : ''}</span><span>Record <b>${S.best.speed}</b></span></div>
    <div class="card">
      <div class="word"><span>${esc(c.es)}</span></div>
      <div class="options">${game.cur.options.map((o, i) => `<button class="option" data-act="speed-pick" data-i="${i}"><kbd>${i + 1}</kbd><span>${esc(o)}</span></button>`).join('')}</div>
    </div>
  </div>`;
  tickSpeed();
}
function tickSpeed() {
  if (!game || game.type !== 'speed') return;
  const left = game.end - Date.now();
  if (left <= 0) return endSpeed();
  const bar = $('.progress.timer div'); if (bar) bar.style.width = (100 * left / SPEED_MS) + '%';
  const s = $('.timer-s'); if (s) s.textContent = Math.ceil(left / 1000) + ' s';
}
function pickSpeed(i) {
  if (!game || game.type !== 'speed' || game.locked) return;
  const c = CARDS[game.cur.id], ok = game.cur.options[i] === c.fr;
  game.locked = true;
  if (ok) { game.score++; game.combo++; game.bestCombo = Math.max(game.bestCombo, game.combo); }
  else { game.combo = 0; if (!game.misses.includes(c.id)) game.misses.push(c.id); }
  document.querySelectorAll('.option').forEach((el, k) => el.classList.add(game.cur.options[k] === c.fr ? 'right' : k === i ? 'wrong' : 'dim'));
  setTimeout(() => { if (game && game.type === 'speed') { game.locked = false; nextSpeed(); } }, ok ? 250 : 800);
}
function endSpeed() {
  clearInterval(game.timer);
  const g = game, prev = S.best.speed, record = g.score > prev;
  S.best.speed = Math.max(prev, g.score);
  const xp = g.score * 2 + g.bestCombo;
  addXP(xp); bumpStreak(); save();
  if (record) setTimeout(confetti, 150);
  const badges = checkBadges();
  game = null; screen = 'gameEnd';
  app.innerHTML = `<div class="summary pop">
    <div class="sum-emoji">${record ? '🏆' : '⚡'}</div>
    <h1>${record ? '¡Nuevo récord!' : '¡Tiempo!'}</h1>
    <div class="stats">
      <div class="stat"><b>${g.score}</b><span>bonnes réponses</span></div>
      <div class="stat"><b>x${g.bestCombo}</b><span>meilleur combo</span></div>
      <div class="stat"><b>${S.best.speed}</b><span>record</span></div>
      <div class="stat"><b>+${xp}</b><span>XP</span></div>
    </div>
    ${badgeChips(badges)}
    ${g.misses.length ? `<div class="misses"><h2>À revoir</h2>${g.misses.slice(0, 8).map(id => `<div class="miss"><b>${esc(CARDS[id].es)}</b><span>${esc(CARDS[id].fr)}</span></div>`).join('')}</div>` : ''}
    <div class="actions">
      <button class="btn primary big" data-act="speed">Rejouer</button>
      <button class="btn ghost" data-act="home">Retour à l'accueil <kbd>Entrée</kbd></button>
    </div>
  </div>`;
}

/* --- Test de niveau adaptatif : 6 questions par niveau, on monte tant qu'on a 5 / 6 --- */
const PL_LEVELS = Object.keys(window.PLACEMENT || {});
function startPlacement() {
  if (!PL_LEVELS.length) return;
  game = { type: 'placement', li: 0, qi: 0, ok: 0, scores: {}, locked: false };
  loadPlacementLevel();
  screen = 'placement';
  renderPlacement();
}
function loadPlacementLevel() {
  game.items = shuffle(window.PLACEMENT[PL_LEVELS[game.li]].map(([q, a, ...w]) => ({ q, a, opts: shuffle([a, ...w]) })));
  game.qi = 0; game.ok = 0;
}
function renderPlacement() {
  const lvl = PL_LEVELS[game.li], it = game.items[game.qi];
  const pct = Math.round(100 * (game.li * 6 + game.qi) / (PL_LEVELS.length * 6));
  app.innerHTML = `<div class="study">
    ${gameTop(`${lvl} · ${game.qi + 1}/6`, pct)}
    <div class="card pop">
      <div class="tag"><span class="tag-mode">🧭 Test de niveau</span><span>Niveau ${lvl}</span></div>
      <div class="prompt-fr">${esc(it.q)}</div>
      <div class="options">${it.opts.map((o, i) => `<button class="option" data-act="pl-pick" data-i="${i}"><kbd>${i + 1}</kbd><span>${esc(o)}</span></button>`).join('')}</div>
    </div>
    <div class="actions"><button class="btn ghost" data-act="pl-pick" data-i="-1">Je ne sais pas</button></div>
  </div>`;
}
function pickPlacement(i) {
  if (!game || game.type !== 'placement' || game.locked) return;
  const it = game.items[game.qi], ok = i >= 0 && it.opts[i] === it.a;
  if (ok) game.ok++;
  game.locked = true;
  document.querySelectorAll('.option').forEach((el, k) => el.classList.add(it.opts[k] === it.a ? 'right' : k === i ? 'wrong' : 'dim'));
  setTimeout(() => {
    if (!game) return;
    game.locked = false;
    if (++game.qi < 6) return renderPlacement();
    const lvl = PL_LEVELS[game.li];
    game.scores[lvl] = game.ok;
    if (game.ok >= 5 && ++game.li < PL_LEVELS.length) { loadPlacementLevel(); renderPlacement(); }
    else endPlacement();
  }, 550);
}
function endPlacement() {
  const scores = game.scores;
  const passed = PL_LEVELS.filter(l => scores[l] >= 5);
  const result = passed.length ? passed[passed.length - 1] : null;
  S.placement = { level: result, scores, at: Date.now() };
  save();
  const badges = checkBadges();
  game = null; screen = 'gameEnd';
  // Cours conseillé : le niveau suivant s'il existe déjà, sinon le plus haut niveau disponible.
  const nextIdx = result ? LEVELS.findIndex(l => l.id === result) + 1 : 0;
  const next = LEVELS[nextIdx];
  const avail = LEVELS.filter(l => TOPICS[l.id]).map(l => l.id);
  const target = next && TOPICS[next.id] ? next.id : avail[avail.length - 1];
  const sortLvl = result && TOPICS[result] ? result : null;
  const advice = !result
    ? 'Le niveau A1 est fait pour toi : on part des bases, avec 15 minutes par jour.'
    : target === next?.id
    ? `Tu maîtrises le ${result}. Attaque le <b>${target}</b> ! ${sortLvl ? `Un <b>tri rapide ${sortLvl}</b> t'évitera de réapprendre ce que tu sais déjà.` : ''}`
    : `Bravo ! Les cours ${next ? next.id : ''} arrivent bientôt. En attendant, le <b>tri rapide ${target}</b> consolide tes bases en quelques minutes.`;
  app.innerHTML = `<div class="summary pop">
    <div class="sum-emoji">🧭</div>
    <h1>${S.name ? esc(S.name) + ', ton' : 'Ton'} niveau : ${result ? `${result}` : 'Débutant'}</h1>
    <p class="hero-sub">${result ? esc(LEVELS.find(l => l.id === result).name) + ' — ' : ''}estimation sur ${Object.keys(scores).length * 6} questions.</p>
    <div class="pl-scores">${PL_LEVELS.map(l => `<div class="pl-row ${scores[l] >= 5 ? 'pass' : scores[l] !== undefined ? 'fail' : 'skip'}">
      <span>${l}</span><span class="t-bar"><i style="width:${Math.round(100 * (scores[l] || 0) / 6)}%"></i></span><b>${scores[l] !== undefined ? scores[l] + '/6' : '—'}</b></div>`).join('')}</div>
    <p class="advice">${advice}</p>
    ${badgeChips(badges)}
    <div class="actions">
      ${!result || target === next?.id
        ? `<button class="btn primary big" data-act="go-level" data-id="${target}">Commencer le ${target} →</button>
           ${sortLvl ? `<button class="btn ghost" data-act="sort-level" data-id="${sortLvl}">🧹 Tri rapide ${sortLvl}</button>` : ''}`
        : `<button class="btn primary big" data-act="sort-level" data-id="${target}">🧹 Tri rapide ${target}</button>`}
      <button class="btn ghost" data-act="home">Retour à l'accueil <kbd>Entrée</kbd></button>
    </div>
  </div>`;
}

/* --- Tri rapide : marquer les mots déjà connus pour ne pas les réapprendre --- */
function startSort() {
  const ids = scopeIds(S.level).filter(id => !CARDS[id].kind && !S.cards[id]);
  if (!ids.length) { toast('Tous les mots de ce niveau sont déjà triés ✨'); return; }
  game = { type: 'sort', ids, i: 0, known: 0, phase: 'q' };
  screen = 'sort';
  renderSort();
}
function renderSort() {
  const c = CARDS[game.ids[game.i]], q = game.phase === 'q';
  app.innerHTML = `<div class="study">
    ${gameTop(`${game.i + 1}/${game.ids.length}`, Math.round(100 * game.i / game.ids.length))}
    <div class="card pop">
      <div class="tag"><span class="tag-mode">🧹 Tri rapide</span><span>${game.known} connus</span></div>
      ${wordHTML(c.es)}
      ${q ? `<p class="hint">Tu connais ce mot ?</p>` : `<div class="reveal"><div class="trans">${esc(c.fr)}</div><p class="hint">C'était bien ça ?</p></div>`}
    </div>
    <div class="actions">
      <div class="row">${q
        ? `<button class="btn ghost" data-act="sort-no">À apprendre <kbd>2</kbd></button><button class="btn primary" data-act="sort-yes">Je connais <kbd>1</kbd></button>`
        : `<button class="btn ghost" data-act="sort-no">Non, à apprendre <kbd>2</kbd></button><button class="btn primary" data-act="sort-confirm">Oui ✓ <kbd>1</kbd></button>`}</div>
      <button class="btn ghost" data-act="sort-end">Terminer le tri</button>
    </div>
  </div>`;
}
function sortAnswer(act) {
  if (!game || game.type !== 'sort') return;
  if (act === 'yes') { game.phase = 'check'; return renderSort(); }
  if (act === 'confirm') {
    // Mot connu : on le programme comme « Bien », avec une vérification dans 1 à 7 jours (étalée pour éviter un pic).
    const now = Date.now(), n = FSRS.next(null, 3, now);
    n.due = now + (1 + Math.floor(Math.random() * 7)) * FSRS.DAY;
    n.sorted = true;
    S.cards[game.ids[game.i]] = n; game.known++; addXP(1);
  }
  game.phase = 'q';
  if (++game.i >= game.ids.length) return endSort();
  save(); renderSort();
}
function endSort() {
  const g = game;
  save();
  const badges = checkBadges();
  game = null; screen = 'gameEnd';
  app.innerHTML = `<div class="summary pop">
    <div class="sum-emoji">🧹</div>
    <h1>Tri terminé</h1>
    <p class="hero-sub"><b>${g.known}</b> mot${g.known > 1 ? 's' : ''} marqué${g.known > 1 ? 's' : ''} comme connu${g.known > 1 ? 's' : ''}. Ils reviendront dans quelques jours pour vérifier ; les autres arriveront comme nouveaux mots.</p>
    ${badgeChips(badges)}
    <div class="actions">
      <button class="btn primary big" data-act="start">Commencer la séance →</button>
      <button class="btn ghost" data-act="home">Retour à l'accueil <kbd>Entrée</kbd></button>
    </div>
  </div>`;
}

/* ---------- Événements ---------- */
const ACTIONS = {
  start: () => startSession(S.level),
  'w-flip': el => { el.classList.add('open'); speak(el.dataset.t); },
  'w-next': () => renderWelcome('test'),
  'w-test': () => { finishOnboarding(); startPlacement(); },
  'w-begin': () => { finishOnboarding(); S.level = 'A1'; save(); startSession('A1'); },
  more: () => startSession(S.level, null, 5),
  'more-same': () => startSession(sess.lvl, sess.topicId, 5),
  topic: el => startSession(S.level, el.dataset.id),
  level: el => { S.level = el.dataset.id; save(); renderHome(); },
  'all-topics': () => { showAllTopics = !showAllTopics; renderHome(); },
  settings: openSettings,
  overlay: (el, e) => { if (e.target === el) closeModal(); },
  'close-modal': closeModal,
  'test-voice': () => speak('¡Hola! Bienvenido. Vamos a aprender español juntos.'),
  export: exportBackup,
  import: () => $('#import-file').click(),
  reset: () => {
    if (confirm('Effacer toute la progression ? Cette action est irréversible.')) { S = defaults(); save(); modalRoot.innerHTML = ''; renderHome(); toast('Progression effacée'); }
  },
  say: el => speak(el.dataset.t),
  'say-slow': el => speak(el.dataset.t, 0.6),
  continue: cont,
  choose: el => choose(+el.dataset.i),
  gender: el => chooseGender(el.dataset.a),
  reveal,
  grade: el => gradeFlip(+el.dataset.g),
  check: () => checkType(false),
  dunno: () => checkType(true),
  ins: el => insertChar(el.dataset.ch),
  quit,
  home: renderHome,
  speed: startSpeed,
  'speed-pick': el => pickSpeed(+el.dataset.i),
  placement: startPlacement,
  'pl-pick': el => pickPlacement(+el.dataset.i),
  sort: startSort,
  diag: renderDiag,
  verbs: renderVerbs,
  'v-start': () => startVerbs(),
  'v-tense': el => startVerbs({ t: el.dataset.id }),
  'v-verb': el => startVerbs({ inf: el.dataset.id }),
  'v-open': el => renderVerbSheet(el.dataset.id),
  'v-duel': el => { startDrill(el.dataset.id); vFrom = true; },
  'v-pick': el => vAnswer(vGame.queue[vGame.i].opts[+el.dataset.i]),
  'v-check': () => { const x = $('#answer').value; if (x.trim()) vAnswer(x); },
  'v-dunno': () => vAnswer(''),
  'v-next': vNext,
  stories: renderStories,
  'p-step': el => startStep(+el.dataset.i),
  'p-swap': el => swapStep(+el.dataset.i),
  'p-len': el => { S.settings.planLen = +el.dataset.n; save(); renderHome(); },
  ear: renderEar,
  'e-start': el => startEar(el.dataset.id),
  'e-say': () => eSay(),
  'e-slow': () => eSay(true),
  'e-pick': el => eGame && eAnswer(eGame.items[eGame.i].opts[+el.dataset.i][0]),
  'e-check': () => { const x = $('#answer').value; if (x.trim()) eAnswer(x); },
  'e-dunno': () => eAnswer(''),
  'e-next': eNext,
  dials: renderDials,
  'd-open': el => openDial(el.dataset.id),
  'd-start': el => startDial(el.dataset.id, el.dataset.m),
  'd-pick': el => dPick(+el.dataset.i),
  'd-check': () => { const x = $('#answer').value; if (x.trim()) dType(x); },
  'd-dunno': () => dDunno(),
  'd-self': el => dSelf(+el.dataset.g),
  'd-next': () => dNext(),
  'd-end': endDial,
  'd-say': el => dSay(+el.dataset.l),
  'd-line': el => { el.classList.toggle('show-fr'); el.classList.remove('hid'); const l = dial && dial.log[+el.dataset.l]; if (l) l.open = true; },
  'd-ear': () => { S.settings.dialEar = !S.settings.dialEar; save(); renderDial(); },
  install: () => { if (modalRoot.innerHTML) modalRoot.innerHTML = ''; doInstall(); },
  'install-later': () => { S.settings.installLater = Date.now(); save(); renderHome(); },
  pron: renderPronList,
  'pr-open': el => openPron(el.dataset.id),
  'pr-next': pronNext,
  'pr-skip': pronNext,
  'pr-mic': pronMic,
  'pr-say': () => pron && pron.i >= 0 && speak(pron.mod.items[pron.i][0]),
  'pr-slow': () => pron && pron.i >= 0 && speak(pron.mod.items[pron.i][0], 0.6),
  'pr-play': () => pron && pron.res && pron.res.url && new Audio(pron.res.url).play().catch(() => {}),
  'pr-self': el => { if (!pron || !pron.res) return; pron.res.self = +el.dataset.g; if (pron.res.self) pron.ok++; pronNext(); },
  story: el => openStory(el.dataset.id),
  'st-word': el => showGloss(el),
  'st-say': el => { if (story) { story.playing = false; sayLine(+el.dataset.l); } },
  'st-play': playAll,
  'st-fr': () => { story.fr = !story.fr; document.querySelector('.story').classList.toggle('show-fr', story.fr); const b = document.querySelector('[data-act="st-fr"]'); b.classList.toggle('on', story.fr); b.textContent = story.fr ? '🇫🇷 Masquer' : '🇫🇷 Traduction'; },
  'st-quiz': startStoryQuiz,
  'sq-pick': el => pickStoryQuiz(+el.dataset.i),
  'sq-next': nextStoryQuiz,
  'diag-express': startExpress,
  drill: el => { vFrom = false; startDrill(el.dataset.id); },
  'drill-pick': el => pickDrill(+el.dataset.i),
  'drill-next': drillNext,
  'go-level': el => { S.level = el.dataset.id; save(); startSession(S.level); },
  'sort-level': el => { S.level = el.dataset.id; save(); startSort(); },
  'sort-yes': () => sortAnswer('yes'),
  'sort-confirm': () => sortAnswer('confirm'),
  'sort-no': () => sortAnswer('no'),
  'sort-end': () => endSort(),
  'game-quit': () => { if (game && game.type === 'sort' && game.known) endSort(); else if (game && (game.type === 'verb' || (game.type === 'drill' && vFrom))) { vGame = null; renderVerbs(); } else if (game && game.type === 'drill') renderDiag(); else renderHome(); }
};
document.addEventListener('submit', e => {
  if (e.target.dataset.form === 'name') { e.preventDefault(); submitName(); }
});
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (el && ACTIONS[el.dataset.act]) ACTIONS[el.dataset.act](el, e);
});
document.addEventListener('keydown', e => {
  if (modalRoot.innerHTML) { if (e.key === 'Escape') closeModal(); return; }
  if ((screen === 'summary' || screen === 'gameEnd') && e.key === 'Enter') { e.preventDefault(); renderHome(); return; }
  if (story && story.phase === 'quiz') {
    const k = /^[1-4]$/.test(e.key) ? +e.key : 0;
    if (k && !story.answered) pickStoryQuiz(k - 1);
    else if ((e.key === 'Enter' || e.key === ' ') && story.answered) { e.preventDefault(); nextStoryQuiz(); }
    return;
  }
  if (eGame && screen === 'earGame') {
    if (e.key === 'Escape') return renderEar();
    const it = eGame.items[eGame.i], inBtn = e.target.closest && e.target.closest('button');
    if (eGame.done) { if ((e.key === 'Enter' || e.key === ' ') && !inBtn) { e.preventDefault(); eNext(); } }
    else if (e.key === 'Enter' && e.target.id === 'answer') { e.preventDefault(); ACTIONS['e-check'](); }
    else if (it.opts && /^[1-3]$/.test(e.key) && it.opts[+e.key - 1]) eAnswer(it.opts[+e.key - 1][0]);
    return;
  }
  if (dial && screen === 'dial') {
    if (e.key === 'Escape') return renderDials();
    const n = /^[1-3]$/.test(e.key) ? +e.key : 0;
    if (dial.phase === 'pick' && n) dPick(n - 1);
    else if (dial.phase === 'type') { if (e.key === 'Enter' && e.target.id === 'answer') { e.preventDefault(); ACTIONS['d-check'](); } }
    else if ((dial.phase === 'note' || dial.phase === 'end') && (e.key === 'Enter' || e.key === ' ') && !(e.target.closest && e.target.closest('button'))) { e.preventDefault(); dial.phase === 'end' ? endDial() : dNext(); }
    return;
  }
  if (game) {
    if (e.key === 'Escape') { ACTIONS['game-quit'](); return; }
    const n = /^[1-4]$/.test(e.key) ? +e.key : 0;
    if (game.type === 'speed' && n) pickSpeed(n - 1);
    if (game.type === 'placement' && n) pickPlacement(n - 1);
    if (game.type === 'verb' && vGame) {
      const it = vGame.queue[vGame.i];
      if (it.done) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); vNext(); } }
      else if (it.mode === 'choice') { if (n && it.opts[n - 1]) vAnswer(it.opts[n - 1]); }
      else if (e.key === 'Enter' && e.target.id === 'answer') { e.preventDefault(); ACTIONS['v-check'](); }
    }
    if (game.type === 'drill') { if (n && !game.answered) pickDrill(n - 1); else if ((e.key === 'Enter' || e.key === ' ') && game.answered) { e.preventDefault(); drillNext(); } }
    if (game.type === 'sort') {
      if (e.key === '1' || e.key === 'ArrowRight') sortAnswer(game.phase === 'q' ? 'yes' : 'confirm');
      else if (e.key === '2' || e.key === 'ArrowLeft') sortAnswer('no');
    }
    return;
  }
  if (screen !== 'study' || !sess || !sess.cur) return;
  const cur = sess.cur;
  if (e.key === 'Escape') { quit(); return; }
  if (INPUT_MODES.includes(cur.mode) && cur.phase === 'question') {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    // Conjugaison : Entrée passe à la ligne suivante, puis vérifie à la dernière.
    const rows = [...document.querySelectorAll('.conj-in')], k = rows.indexOf(e.target);
    if (cur.mode === 'conj' && k >= 0 && k < rows.length - 1 && !(e.metaKey || e.ctrlKey)) rows[k + 1].focus();
    else checkType(false);
    return;
  }
  if (e.key === ' ' || e.key === 'Enter') {
    e.preventDefault();
    if (cur.mode === 'intro' || cur.phase === 'answered') cont();
    else if (cur.mode === 'flip' && cur.phase === 'question') reveal();
    return;
  }
  if (/^[1-4]$/.test(e.key)) {
    if (cur.mode === 'choice' && cur.phase === 'question') choose(+e.key - 1);
    else if (cur.mode === 'gender' && cur.phase === 'question' && +e.key <= 2) chooseGender(['el', 'la'][+e.key - 1]);
    else if (cur.mode === 'flip' && cur.phase === 'revealed') gradeFlip(+e.key);
  }
});

applyTheme();
if (window.matchMedia) { const mq = matchMedia('(prefers-color-scheme: dark)'); if (mq.addEventListener) mq.addEventListener('change', applyTheme); }
// Installation hors ligne (uniquement quand l'appli est servie en http(s), pas en fichier local)
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
if (isStandalone()) persistStorage();
renderHome();
})();
