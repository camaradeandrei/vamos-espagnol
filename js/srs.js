// FSRS (Free Spaced Repetition Scheduler, v4.5) — le même algorithme qu'Anki moderne.
// Chaque carte garde : s = stabilité (jours), d = difficulté (1-10), last = dernière révision, due = prochaine révision.
// Notes : 1 = Oublié, 2 = Difficile, 3 = Bien, 4 = Facile.
window.FSRS = (() => {
  const w = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474,
             0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
  const DECAY = -0.5, FACTOR = 19 / 81, RETENTION = 0.9;
  const MIN = 60000, DAY = 86400000;

  const clampD = d => Math.min(10, Math.max(1, d));
  const initD = g => clampD(w[4] - (g - 3) * w[5]);
  const retrievability = (t, s) => Math.pow(1 + FACTOR * t / s, DECAY);
  const intervalDays = s => s / FACTOR * (Math.pow(RETENTION, 1 / DECAY) - 1);

  function next(card, g, now = Date.now()) {
    let s, d;
    if (!card || !card.reps) {
      s = w[g - 1];
      d = initD(g);
    } else {
      const t = Math.max(0, (now - card.last) / DAY);
      const r = retrievability(t, card.s);
      if (g === 1) {
        s = Math.min(card.s, w[11] * Math.pow(card.d, -w[12]) * (Math.pow(card.s + 1, w[13]) - 1) * Math.exp(w[14] * (1 - r)));
      } else {
        const hard = g === 2 ? w[15] : 1, easy = g === 4 ? w[16] : 1;
        s = card.s * (1 + Math.exp(w[8]) * (11 - card.d) * Math.pow(card.s, -w[9]) * (Math.exp(w[10] * (1 - r)) - 1) * hard * easy);
      }
      d = clampD(w[7] * initD(4) + (1 - w[7]) * (card.d - w[6] * (g - 3)));
    }
    const ivl = g === 1 ? 10 * MIN : Math.min(36500, Math.max(1, Math.round(intervalDays(s)))) * DAY;
    return {
      s, d,
      reps: (card?.reps || 0) + 1,
      lapses: (card?.lapses || 0) + (g === 1 && card?.reps ? 1 : 0),
      last: now,
      due: now + ivl,
      lastGrade: g
    };
  }

  function fmt(ms) {
    const m = ms / MIN;
    if (m < 60) return Math.max(1, Math.round(m)) + ' min';
    const h = m / 60;
    if (h < 24) return Math.round(h) + ' h';
    const d = h / 24;
    if (d < 30) return Math.round(d) + ' j';
    if (d < 365) return Math.round(d / 30) + ' mois';
    const y = Math.round(d / 36.5) / 10;
    return y + (y >= 2 ? ' ans' : ' an');
  }

  return { next, fmt, retrievability, DAY };
})();
