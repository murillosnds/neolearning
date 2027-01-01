'use strict';

function isFemItem(it) {
  if (it?.g === 'f') return true;
  if (it?.g === 'm') return false;
  const w = String(it?.n || '').toLowerCase().trim();
  return w.endsWith('as') || w.endsWith('a');
}

function quantosWord(it, capital = true) {
  const fem = isFemItem(it);
  if (capital) return fem ? 'Quantas' : 'Quantos';
  return fem ? 'quantas' : 'quantos';
}

function foramTirados(it) {
  return isFemItem(it) ? 'foram tiradas' : 'foram tirados';
}

function gSubEmoji(L) {
  const it = pick(ITEMS);
  const t = ri(3, Math.min(5 + L * 2, 10)), k = ri(1, t - 1), r = t - k;
  const o = numOpts(r, [1, 2]);
  return {
    kind: 'choice',
    tag: 'Quanto sobrou?',
    tagC: 'blue',
    title: `${quantosWord(it)} ${it.n} sobraram?`,
    visual: eq(emojiRow(it.e, t, k), '=', QM),
    options: o.options,
    correct: o.correct,
    explain: `${t} − ${k} = ${r}`
  };
}

function gSubMissing(L) {
  const it = pick(ITEMS);
  const t = ri(4, 10), r = ri(1, t - 1), k = t - r;
  const o = numOpts(k, [1, 2]);
  return {
    kind: 'choice',
    tag: 'Complete a sequência',
    tagC: 'blue',
    title: `${quantosWord(it)} ${it.n} ${foramTirados(it)}?`,
    visual: eq(emojiRow(it.e, t), '−', QM, '=', emojiRow(it.e, r)),
    options: o.options,
    correct: o.correct,
    explain: `${t} − ${k} = ${r}, então tiraram ${k}`
  };
}

function gSubNum(L) {
  const a = ri(10 + L * 8, 20 + L * 20), b = ri(2, a - 2);
  return {
    kind: 'keypad',
    tag: 'Conta rápida',
    tagC: 'amber',
    title: `Quanto é ${a} − ${b}?`,
    visual: eq(bn(a), '−', bn(b), '=', QM),
    answer: a - b,
    explain: `${a} − ${b} = ${a - b}`
  };
}

function gSubWord(L) {
  const it = pick(ITEMS);
  const n1 = pick(NAMES);
  const a = ri(5, 9 + L * 6), b = ri(1, a - 2);
  const r = a - b;
  const q = quantosWord(it);
  const t = pick([
    `${n1} tinha ${a} ${it.n} e ${pick(['comeu', 'deu', 'perdeu'])} ${b}. ${q} ${it.n} sobraram?`,
    `Havia ${a} ${it.n} na mesa. ${n1} levou ${b}. ${q} ficaram?`
  ]);
  const base = {
    tag: 'Probleminha',
    tagC: 'green',
    title: 'Resolva o probleminha',
    visual: storyCard(it.e, t),
    explain: `${a} − ${b} = ${r}`
  };
  if (L === 0) {
    const o = numOpts(r, [1, 2]);
    return { ...base, kind: 'choice', options: o.options, correct: o.correct };
  }
  return { ...base, kind: 'keypad', answer: r };
}

function gMatchSub(L) {
  const seen = new Set(), pairs = [];
  let g = 0;
  while (pairs.length < 4 && g++ < 120) {
    const a = ri(5, 12 + L * 4), b = ri(1, a - 2), r = a - b;
    if (!seen.has(r)) {
      seen.add(r);
      pairs.push({ l: `${a} − ${b}`, r: String(r) });
    }
  }
  for (let f = 3; pairs.length < 4; f += 2) {
    if (!seen.has(f)) {
      seen.add(f);
      pairs.push({ l: `${f + 2} − 2`, r: String(f) });
    }
  }
  return {
    kind: 'match',
    tag: 'Ligue os pares',
    tagC: 'purple',
    title: 'Conecte cada conta ao resultado',
    visual: '',
    pairs,
    explain: 'Todos os pares conectados!'
  };
}

gMatchSub.isMatch = true;