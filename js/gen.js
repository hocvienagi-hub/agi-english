/* Sinh câu hỏi từ kho bài học. Mỗi câu: {k, s, h, o, a, e, au, im, ps, wk, sec}
   k: mc chọn đáp án · pic chọn hình · sp ghép chữ · ty gõ từ · or xếp câu */
(() => {
const A = window.AGI = window.AGI || {}, { shuffle, pick } = A;
const W = (g, u, i) => { const w = A['g' + g].units[u - 1].w[i]; return { g, u, i, en: w[0], pos: w[1], vi: w[3], im: w[4], ex: w[5], exvi: w[6], ipa: w[7], n: w[8], st: w[9], k: g + '/' + w[0] }; };
const words = (g, a, b) => { const o = []; for (let u = a; u <= b; u++) A['g' + g].units[u - 1].w.forEach((_, i) => o.push(W(g, u, i))); const seen = new Set(); return o.filter(w => !seen.has(w.en.toLowerCase()) && seen.add(w.en.toLowerCase())); };
const uniq = (arr, f) => { const s = new Set(); return arr.filter(x => { const k = f(x); if (s.has(k)) return false; s.add(k); return true; }); };
/* chọn 3 nhiễu: khác nghĩa, khác hình, ưu tiên cùng từ loại */
const near = (w, pool, n = 3, pic) => { const ok = pool.filter(x => x.en !== w.en && x.vi !== w.vi && (!pic || x.im !== w.im)); const same = shuffle(ok.filter(x => x.pos === w.pos)), rest = shuffle(ok.filter(x => x.pos !== w.pos)); return uniq([...same, ...rest], x => pic ? x.im : x.vi).slice(0, n); };
const mix = (right, wrongs) => { const o = shuffle([right, ...wrongs]); return { o, a: o.indexOf(right) }; };
const cap = s => s[0].toUpperCase() + s.slice(1);
const blank = w => { const re = new RegExp('(^|[^A-Za-z])(' + w.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?=$|[^A-Za-z])', 'i'); return re.test(w.ex) ? w.ex.replace(re, '$1_____') : null; };
const toks = s => s.replace(/\s+/g, ' ').trim().split(' ');
const Q = {
  /* nghe → chọn hình */
  lp: (w, pool) => { const d = near(w, pool, 3, 1), o = shuffle([w, ...d]); return { k: 'pic', s: 'Nghe và chọn hình đúng', au: [w.g, w.u, 'w', w.i], o: o.map(x => ({ im: x.im, t: x.vi })), a: o.indexOf(w), e: `${w.en}: ${w.vi}`, wk: w.k, auto: 1 }; },
  /* nghe → chọn từ */
  lw: (w, pool) => ({ k: 'mc', s: 'Nghe và chọn từ em nghe được', au: [w.g, w.u, 'w', w.i], ...mix(w.en, near(w, pool).map(x => x.en)), e: `${w.en} /${w.ipa}/: ${w.vi}`, wk: w.k, auto: 1 }),
  /* nghe câu, chọn từ còn thiếu */
  lx: (w, pool) => { const b = blank(w); return b && { k: 'mc', s: b, pre: 'Nghe và chọn từ còn thiếu', au: [w.g, w.u, 'x', w.i], ...mix(w.en, near(w, pool).map(x => x.en)), e: `${w.ex} – ${w.exvi}`, wk: w.k, auto: 1 }; },
  /* nghe câu, chọn nghĩa */
  ls: (w, pool) => ({ k: 'mc', s: 'Nghe câu và chọn nghĩa đúng', au: [w.g, w.u, 'x', w.i], ...mix(w.exvi, uniq(near(w, pool.filter(x => x.exvi !== w.exvi), 8), x => x.exvi).slice(0, 3).map(x => x.exvi)), e: `${w.ex} – ${w.exvi}`, wk: w.k, auto: 1 }),
  /* hình → từ */
  pw: (w, pool) => ({ k: 'mc', s: 'Chọn từ đúng với hình', im: w.im, cap: w.vi, ...mix(w.en, near(w, pool, 3, 1).map(x => x.en)), e: `${w.en}: ${w.vi}`, wk: w.k }),
  /* từ → nghĩa, nghĩa → từ */
  ev: (w, pool) => ({ k: 'mc', s: `“${w.en}” nghĩa là gì?`, ...mix(w.vi, near(w, pool).map(x => x.vi)), e: `${w.en} /${w.ipa}/: ${w.vi}`, wk: w.k }),
  ve: (w, pool) => ({ k: 'mc', s: `Từ nào có nghĩa là “${w.vi}”?`, ...mix(w.en, near(w, pool).map(x => x.en)), e: `${w.en} /${w.ipa}/: ${w.vi}`, wk: w.k }),
  /* điền vào câu */
  cl: (w, pool) => { const b = blank(w); return b && { k: 'mc', s: b, h: w.exvi, ...mix(w.en, near(w, pool).map(x => x.en)), e: `${w.ex} – ${w.exvi}`, wk: w.k }; },
  ty: w => { const b = blank(w); return b && w.en.length <= 16 && { k: 'ty', s: b, h: w.exvi, a: w.en, hint: w.en[0] + ' ' + w.en.slice(1).replace(/[A-Za-z]/g, '_ ').trim(), e: `${w.ex}`, wk: w.k }; },
  sp: w => /^[a-z]{3,9}$/i.test(w.en) && { k: 'sp', s: 'Ghép chữ thành từ', im: w.im, cap: w.vi, a: w.en.toLowerCase(), au: [w.g, w.u, 'w', w.i], e: `${w.en}: ${w.vi}`, wk: w.k },
  or: w => { const t = toks(w.ex); return t.length >= 3 && t.length <= 10 && !/…|→/.test(w.ex) && new Set(t.map(x => x.toLowerCase())).size > 2 && { k: 'or', s: 'Sắp xếp thành câu đúng', h: w.exvi, a: t, e: w.ex, wk: w.k, aur: [w.g, w.u, 'x', w.i] }; }
};
A.W = W; A.words = words; A.Q = Q; A.near = near; A.blankOf = blank;
const auth = (q, sec, ps) => { const right = q[1][0], o = shuffle(q[1]); return { k: 'mc', s: q[0], o, a: o.indexOf(right), e: q[2], sec, ps }; };
A.auth = auth;
const take = (ws, mk, n, pool, used) => { const out = []; for (const w of shuffle(ws)) { if (out.length >= n) break; if (used && used.has(w.en)) continue; const q = mk(w, pool); if (q) { out.push(q); used?.add(w.en); } } return out; };

/* Trọng âm: 4 từ cùng số âm tiết, 1 từ khác vị trí nhấn */
const AMBI = new Set('address record present export import upload upgrade downtown decrease increase discount impact outdoor research conflict complex exhibition eleven adult mature permit project object'.split(' '));
const stress = (ws, seen) => { const p = ws.filter(w => w.st > 0 && w.n >= 2 && w.n <= 4 && /^[a-z]+$/.test(w.en) && !AMBI.has(w.en)); const by = {}; p.forEach(w => ((by[w.n] = by[w.n] || {})[w.st] = by[w.n][w.st] || []).push(w)); for (const n of shuffle(Object.keys(by))) { const ks = Object.keys(by[n]); for (const maj of shuffle(ks.filter(k => by[n][k].length >= 3))) { const odd = shuffle(ks.filter(k => k !== maj).flatMap(k => by[n][k])).find(w => !seen.has(w.en)); if (!odd) continue; const m = pick(by[n][maj], 3); seen.add(odd.en); return { k: 'mc', s: 'Chọn từ có trọng âm chính khác với ba từ còn lại', ...mix(odd.en, m.map(x => x.en)), e: [odd, ...m].map(x => `${x.en} /${x.ipa}/`).join(', '), auto: 0 }; } } return null; };
const pron = (g, n) => pick(A.extra.pron.filter(p => +p[0] <= g && +p[0] >= Math.max(6, g - 2)), n).map(p => ({ k: 'mc', ul: 1, s: 'Chọn từ có phần gạch chân phát âm khác với các từ còn lại', ...mix(p[1], p[2].split(', ')), e: p[3] }));

A.phonSet = (g, a, b) => { const seen = new Set(), p = words(g, a, b); return [...pron(g, 1), stress(p, seen), stress(words(g, 1, A.half(g) * 2), seen)].filter(Boolean); };

/* ---------- Bài tập theo Unit ---------- */
A.practice = (g, u) => {
  const U = A['g' + g].units[u - 1], ws = words(g, u, u), pool = g <= 5 ? words(g, Math.max(1, u - 1), Math.min(A.half(g) * 2, u + 1)) : words(g, Math.max(1, u - 1), Math.min(A.half(g) * 2, u + 1)), used = new Set(); let q;
  if (g <= 2) q = [...take(ws, Q.lp, 3, pool), ...take(ws, Q.pw, 2, pool), ...take(ws, Q.sp, 2, pool), ...U.q.map(x => auth(x))];
  else if (g <= 5) q = [...take(ws, Q.lp, 2, pool, used), ...take(ws, Q.pw, 2, pool, used), ...take(ws, Q.sp, 1, pool), ...take(ws, Q.lx, 1, pool), ...U.q.map(x => auth(x)), ...take(ws, Q.or, 2, pool)];
  else q = [...take(ws, Q.ve, 2, pool, used), ...take(ws, Q.lx, 2, pool, used), ...take(ws, Q.cl, 2, pool, used), ...take(ws, Q.ty, 2, pool, used), ...U.q.map(x => auth(x)), ...take(ws, Q.or, 2, pool)];
  return q;
};

/* ---------- Đề thi ---------- */
const sec = (n, a) => a.filter(Boolean).map(q => ({ ...q, sec: n }));
A.exam = (g, kind) => {
  const [a, b] = A.range(g, kind), ws = words(g, a, b), used = new Set(), G = A['g' + g], bank = shuffle(G.units.slice(a - 1, b).flatMap(u => u.q)); let q = [], min;
  if (g <= 2) { min = 15; q = [...sec('Nghe', take(ws, Q.lp, 4, ws, used)), ...sec('Từ vựng', take(ws, Q.pw, 3, ws, used)), ...sec('Mẫu câu', bank.slice(0, 3).map(x => auth(x)))]; }
  else if (g <= 5) { min = 30; const P = G.pass_[kind];
    q = [...sec('Nghe', [...take(ws, Q.lp, 3, ws, used), ...take(ws, Q.lx, 2, ws, used)]), ...sec('Từ vựng', [...take(ws, Q.pw, 2, ws, used), ...take(ws, Q.cl, 2, ws, used)]), ...sec('Mẫu câu', bank.slice(0, 11 - P.q.length).map(x => auth(x))), ...sec('Đọc hiểu', P.q.slice(0, 5).map(x => auth(x, '', P)))];
    while (q.length < 18) q.push(...sec('Từ vựng', take(ws, Q.ve, 1, ws, used))); q = q.slice(0, 18); q.push(...sec('Viết', take(ws, Q.or, 2, ws, used))); }
  else { min = g <= 9 ? 60 : 45; const P = G.pass_[kind], seen = new Set(), pool = words(g, 1, b);
    const pr = [...pron(g, 2), stress(pool, seen), stress(pool, seen)];
    const rd = P.q.slice(0, 5).map(x => auth(x, '', P)), n = 40 - 4 - 6 - rd.length - 4, gr = Math.min(bank.length, 14);
    q = [...sec('Ngữ âm', pr), ...sec('Nghe', [...take(ws, Q.lx, 4, ws, used), ...take(ws, Q.ls, 2, ws, used)]), ...sec('Từ vựng', [...take(ws, Q.cl, Math.ceil((n - gr) / 2), ws, used), ...take(ws, Q.ve, n - gr - Math.ceil((n - gr) / 2), ws, used)]), ...sec('Ngữ pháp', bank.slice(0, gr).map(x => auth(x))), ...sec('Đọc hiểu', rd), ...sec('Viết', take(ws, Q.or, 4, ws, used))]; }
  return { t: `${A.kinds[kind]} – Tiếng Anh ${g}`, g, kind, min, q };
};
const many = (gs, f) => gs.flatMap(f);
A.entrance = () => { // vào 10: 40 câu, 60 phút
  const used = new Set(), seen = new Set(), pool = many([8, 9], g => words(g, 1, 12)), w9 = words(9, 1, 12), bank = [...pick(A.g9.units.flatMap(u => u.q), 9), ...pick(A.g8.units.flatMap(u => u.q), 3), ...pick(A.g7.units.flatMap(u => u.q), 2)], ps = pick(['gk1', 'ck1', 'gk2', 'ck2'], 2).map(k => A.g9.pass_[k]);
  const rd = ps.flatMap(P => P.q.map(x => auth(x, '', P)));
  return { t: 'Luyện thi vào lớp 10', g: 9, kind: 'v10', min: 60, q: [...sec('Ngữ âm', [...pron(9, 2), stress(pool, seen), stress(pool, seen)]), ...sec('Từ vựng', [...take(w9, Q.cl, 6, w9, used), ...take(pool, Q.cl, 40 - 4 - 6 - 14 - rd.length - 4, pool, used)]), ...sec('Ngữ pháp', bank.map(x => auth(x))), ...sec('Đọc hiểu', rd), ...sec('Viết', take(w9, Q.or, 4, w9, used))] };
};
A.thpt = () => { // tốt nghiệp THPT: 40 câu, 50 phút, thiên về đọc hiểu
  const used = new Set(), w12 = words(12, 1, 10), w11 = words(11, 1, 10), ps = pick([12, 11].flatMap(g => ['gk1', 'ck1', 'gk2', 'ck2'].map(k => A['g' + g].pass_[k])), 3), bank = [...pick(A.g12.units.flatMap(u => u.q), 8), ...pick(A.g11.units.flatMap(u => u.q), 4)];
  return { t: 'Luyện thi tốt nghiệp THPT', g: 12, kind: 'tn', min: 50, q: [...sec('Đọc hiểu', ps.flatMap(P => P.q.map(x => auth(x, '', P)))), ...sec('Điền từ', [...take(w12, Q.cl, 6, w12, used), ...take(w11, Q.cl, 3, w11, used)]), ...sec('Ngữ pháp', bank.map(x => auth(x))), ...sec('Viết', take(w12.filter(w => toks(w.ex).length >= 6), Q.or, 4, w12, used))] };
};
/* Ôn từ đến hạn */
A.due = p => { const t = A.day(); return Object.entries(p.words).filter(([, w]) => w.t && w.t <= t).map(([k]) => k); };
A.find = k => { const g = +k.split('/')[0], en = k.slice(k.indexOf('/') + 1), G = A['g' + g]; if (!G) return null; for (const u of G.units) { const i = u.w.findIndex(w => w[0] === en); if (i >= 0) return W(g, u.n, i); } return null; };
A.review = ks => { const ws = ks.map(A.find).filter(Boolean); return shuffle(ws).slice(0, 12).map((w, i) => { const pool = words(w.g, 1, A.half(w.g) * 2); return (i % 3 === 0 && Q.cl(w, pool)) || (i % 3 === 1 && Q.lw(w, pool)) || (w.g <= 5 ? Q.pw(w, pool) : Q.ve(w, pool)); }); };
/* Câu hỏi từ tài liệu tải lên */
A.fromDoc = (text, bank) => {
  const sents = uniq((text.replace(/\s+/g, ' ').match(/[A-Z][^.!?]{18,170}[.!?]/g) || []).filter(s => /^[\x20-\x7e’‘“”–—é]+$/.test(s)), s => s), q = [], seen = new Set();
  for (const s of shuffle(sents)) { const hits = bank.filter(w => /^[a-z-]{4,}$/i.test(w.en) && !seen.has(w.en) && new RegExp('\\b' + w.en + '\\b', 'i').test(s)); if (!hits.length || q.length >= 14) continue; const w = pick(hits, 1)[0]; seen.add(w.en); const orig = s.match(new RegExp('\\b' + w.en + '\\b', 'i'))[0], d = near(w, bank.filter(x => /^[a-z-]+$/i.test(x.en))).map(x => x.en); q.push({ k: 'mc', s: s.replace(new RegExp('\\b' + w.en + '\\b', 'i'), '_____'), h: `Gợi ý nghĩa: ${w.vi}`, ...mix(orig, d), e: s, wk: w.k }); }
  const ors = shuffle(sents.filter(s => { const n = toks(s).length; return n >= 5 && n <= 11; })).slice(0, 4).map(s => ({ k: 'or', s: 'Sắp xếp thành câu trong bài', a: toks(s), e: s }));
  return [...q, ...ors];
};
/* Đọc đề trắc nghiệm: "Câu 1: … A. … B. … C. … D. …" + đáp án nếu có */
A.parseMC = raw => {
  let t = raw.replace(/\r/g, '').replace(/\u00a0/g, ' ').replace(/[ \t]+/g, ' '); const key = {};
  const ks = t.search(/(?:^|\n)\s*(?:ĐÁP ÁN|Đáp án|ANSWER KEYS?|Answer keys?|KEY|HƯỚNG DẪN GIẢI)\b[^\n]*\n?/); let body = t;
  if (ks > 0) { const tail = t.slice(ks); for (const m of tail.matchAll(/(?:Câu|Question|Bài)?\s*(\d{1,3})\s*[.:)\-–]?\s*([A-D])(?![a-zà-ỹ])/gi)) key[+m[1]] = m[2].toUpperCase(); if (Object.keys(key).length >= 2) body = t.slice(0, ks); }
  const re = /(?:^|\n|\s{2,})\s*(?:(?:Câu|Question|Q)\s*(\d{1,3})\s*[.:)]?|(\d{1,3})\s*[.)])\s+/gi, marks = []; let m; while ((m = re.exec(body))) marks.push([m.index, re.lastIndex, +(m[1] || m[2])]);
  const out = [];
  marks.forEach((k, i) => { const chunk = body.slice(k[1], marks[i + 1] ? marks[i + 1][0] : body.length); const p = chunk.split(/(?:^|\s)\*?([A-D])\s*[.)]\s*/); if (p.length < 7) return; const stem = p[0].trim().replace(/\s*\n\s*/g, ' '), o = []; let star = -1; for (let j = 1; j + 1 < p.length && o.length < 4; j += 2) { if (p[j] !== 'ABCD'[o.length]) break; let v = p[j + 1]; if (new RegExp('\\*' + p[j] + '\\s*[.)]').test(chunk)) star = o.length; v = (o.length === 3 || j + 3 > p.length ? v.split('\n')[0] : v).replace(/\s+/g, ' ').trim(); o.push(v); } if (o.length < 3 || o.some(x => !x || x.length > 220)) return; const inl = chunk.match(/(?:Đáp án|Answer|Key)\s*:?\s*([A-D])\b/i); const a = star >= 0 ? star : inl ? 'ABCD'.indexOf(inl[1].toUpperCase()) : key[k[2]] ? 'ABCD'.indexOf(key[k[2]]) : -1; out.push({ k: 'mc', n: k[2], s: stem || 'Chọn đáp án đúng', o, a, e: '', keep: 1 }); });
  return out;
};
})();
