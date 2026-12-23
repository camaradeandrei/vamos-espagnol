/* Moteur de conjugaison (espagnol d'Espagne). Chaque verbe = infinitif + quelques irrégularités ; tout le reste est calculé.
   Options d'un verbe (voir data/verbos.js) :
   ch   changement de radical : 'ie' (e→ie), 'ue' (o/u→ue), 'i' (e→i), 'í' (enviar), 'ú' (continuar), 'y' (construir)
   yo   « yo » irrégulier au présent (donne aussi le radical du subjonctif)
   ind  radical de l'indefinido fort (tuv-)        fut  radical du futur (tendr-)
   pp   participe irrégulier                       tu   impératif « tú » irrégulier
   pres / indef / impf / subj : table complète imposée. noImp : pas d'impératif. */
window.CONJ = (() => {
  const E = {
    pres: { ar: ['o', 'as', 'a', 'amos', 'áis', 'an'], er: ['o', 'es', 'e', 'emos', 'éis', 'en'], ir: ['o', 'es', 'e', 'imos', 'ís', 'en'] },
    subj: { ar: ['e', 'es', 'e', 'emos', 'éis', 'en'], er: ['a', 'as', 'a', 'amos', 'áis', 'an'] },
    ia: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'],
    aba: ['aba', 'abas', 'aba', 'ábamos', 'abais', 'aban'],
    fut: ['é', 'ás', 'á', 'emos', 'éis', 'án'],
    he: ['he', 'has', 'ha', 'hemos', 'habéis', 'han']
  };
  const STRONG = [0, 1, 2, 5];
  const swapLast = (s, from, to) => { const i = Math.max(...from.map(f => s.lastIndexOf(f))); return i < 0 ? s : s.slice(0, i) + to + s.slice(i + 1); };
  // Orthographe : on garde le même son devant e/i ou a/o.
  function join(stem, end, ar) {
    if (ar && /^[eé]/.test(end)) stem = stem.replace(/c$/, 'qu').replace(/g$/, 'gu').replace(/z$/, 'c');
    if (!ar && /^[aáoó]/.test(end)) stem = /gu$/.test(stem) ? stem.slice(0, -1) : stem.replace(/g$/, 'j');
    return stem + end;
  }
  const parts = v => { const cls = v.inf.slice(-2).replace('í', 'i'); return { cls, ar: cls === 'ar', stem: v.inf.slice(0, -2) }; };
  function changed(v) {
    const { stem } = parts(v);
    switch (v.ch) {
      case 'ie': return swapLast(stem, ['e'], 'ie');
      case 'ue': return swapLast(stem, ['o', 'u'], 'ue');
      case 'i': return swapLast(stem, ['e'], 'i');
      case 'í': return stem.slice(0, -1) + 'í';
      case 'ú': return stem.slice(0, -1) + 'ú';
      case 'y': return stem + 'y';
      default: return stem;
    }
  }
  // Verbes en -ir à changement : sintió, durmió, pidamos.
  const weak = v => { const { cls, stem } = parts(v); return cls !== 'ir' ? stem : v.ch === 'ie' || v.ch === 'i' ? swapLast(stem, ['e'], 'i') : v.ch === 'ue' ? swapLast(stem, ['o'], 'u') : stem; };
  const participle = v => { const { ar, stem } = parts(v); return v.pp || stem + (ar ? 'ado' : /[aeo]$/.test(stem) || stem === '' ? 'ído' : 'ido'); };

  const T = {
    pres(v) {
      if (v.pres) return v.pres;
      const { cls, ar, stem } = parts(v), ch = changed(v);
      return E.pres[cls].map((e, i) => i === 0 && v.yo ? v.yo : join(STRONG.includes(i) ? ch : stem, e, ar));
    },
    indef(v) {
      if (v.indef) return v.indef;
      const { ar, stem } = parts(v);
      if (v.ind) return ['e', 'iste', 'o', 'imos', 'isteis', /j$/.test(v.ind) ? 'eron' : 'ieron'].map((e, i) => i === 2 && v.ind === 'hic' ? 'hizo' : v.ind + e);
      if (ar) return ['é', 'aste', 'ó', 'amos', 'asteis', 'aron'].map(e => join(stem, e, true));
      if (/[aeo]$/.test(stem) || stem === '') return ['í', 'íste', 'yó', 'ímos', 'ísteis', 'yeron'].map(e => stem + e);
      if (v.ch === 'y') return ['í', 'iste', 'yó', 'imos', 'isteis', 'yeron'].map(e => stem + e);
      return ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'].map((e, i) => (i === 2 || i === 5 ? weak(v) : stem) + e);
    },
    impf(v) { const { ar, stem } = parts(v); return v.impf || (ar ? E.aba : E.ia).map(e => stem + e); },
    fut: v => E.fut.map(e => (v.fut || v.inf.replace('í', 'i')) + e),
    cond: v => E.ia.map(e => (v.fut || v.inf.replace('í', 'i')) + e),
    perf: v => E.he.map(h => h + ' ' + participle(v)),
    plus: v => E.ia.map(e => 'hab' + e + ' ' + participle(v)),
    subj(v) {
      if (v.subj) return v.subj;
      const { ar, stem } = parts(v), end = E.subj[ar ? 'ar' : 'er'];
      if (v.yo) return end.map(e => v.yo.slice(0, -1) + e);
      return end.map((e, i) => join(STRONG.includes(i) ? changed(v) : v.ch === 'y' ? changed(v) : weak(v) || stem, e, ar));
    },
    simp(v) {
      const base = T.indef(v)[5].slice(0, -3);
      const acc = base.slice(0, -1) + ({ a: 'á', e: 'é' })[base.slice(-1)];
      return ['ra', 'ras', 'ra', 'ramos', 'rais', 'ran'].map((e, i) => (i === 3 ? acc : base) + e);
    },
    imper(v) {
      if (v.noImp) return null;
      const s = T.subj(v);
      return [null, v.tu || T.pres(v)[2], s[2], v.inf === 'ir' ? 'vamos' : s[3], v.inf.slice(0, -1) + 'd', s[5]];
    },
    impneg(v) { return v.noImp ? null : T.subj(v).map((f, i) => i ? 'no ' + f : null); }
  };
  return { forms: (v, t) => T[t](v), regular: (v, t) => T[t]({ inf: v.inf }), participle, isAr: v => parts(v).ar };
})();
