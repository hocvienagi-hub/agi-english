/* Bài học theo sách: hội thoại, bài vần, đọc, nghe, nói, viết, dự án, ôn tập */
(() => {
const A = window.AGI, { $, $$, esc, ic, img, S, shuffle, pick } = A;
const pad = n => String(n).padStart(2, '0');
const FACE = { b: '1f466', g: '1f467', w: '1f469', m: '1f468' }, HUE = ['#8fdcff', '#ffd84a', '#8be3c6', '#ffb1a1', '#d9c8ff'];

/* ---------- Dữ liệu ---------- */
A.lessons = async g => {
  if (!A['b' + g]) await A.script(`data/b${g}.js`); const B = A['b' + g];
  if (!B.ok) { B.ok = 1; for (const [n, U] of Object.entries(B.u)) U.s.forEach(s => { s.u = +n; s.g = g; s.src = `audio/b${pad(g)}-u${pad(n)}.mp3?v=${U.v}`; s.sp = U.sp; }); }
  return B.u;
};
const kinds = (g, n) => A.meta[g - 1][1][g >= 3 && g <= 5 ? n : n - 1] || '';
const P = (t, d, im, ...it) => ({ t, d, im, it: it.filter(x => x !== -1) });
A.parts = (g, n) => {
  const s = kinds(g, n), at = (k, j = 0) => { let i = -1; do i = s.indexOf(k, i + 1); while (j-- > 0 && i >= 0); return i; };
  if (!n) return [...s].map((k, i) => P(k === 'J' ? 'Dự án mở đầu' : k === 'C' ? 'Bài vần' : `Phần ${'ABC'[[...s.slice(0, i)].filter(x => x === 'D').length]}`, k === 'J' ? 'Làm cùng bạn hoặc bố mẹ' : k === 'C' ? 'Đọc theo nhịp' : 'Nghe và đóng vai', k === 'J' ? '1f3a8' : k === 'C' ? '1f3b5' : '1f4ac', i));
  if (g <= 2) return [P('Lesson 1', 'Từ mới, âm và hội thoại', '1f4ac', 'words', 'phon', at('D')), P('Lesson 2', 'Tô chữ và đọc vần', '1f3b5', 'trace', at('C')), P('Lesson 3', 'Luyện tập và chơi cùng nhau', '1f3a8', 'quiz', at('J'))];
  if (g <= 5) return [P('Lesson 1', 'Từ mới và hội thoại', '1f4ac', 'words', at('D')), P('Lesson 2', 'Hội thoại và mẫu câu', '1f9e9', at('D', 1), 'gram', 'gq'), P('Lesson 3: Đọc', 'Phát âm và bài đọc', '1f4d6', 'phon', at('R')), P('Lesson 3: Nghe, viết', 'Nghe hiểu và viết câu', '1f3a7', at('L'), at('W')), P('Lesson 3: Dự án', 'Ôn bài và làm dự án', '1f3a8', 'quiz', at('J'))];
  if (g <= 9) return [P('Getting Started', 'Hội thoại mở đầu', '1f4ac', at('D')), P('A Closer Look 1', 'Từ vựng và phát âm', '1f524', 'words', at('V'), 'phon'), P('A Closer Look 2', 'Ngữ pháp', '1f9e9', 'gram', 'gq'), P('Communication', 'Tiếng Anh hằng ngày', '1f44b', at('E')), P('Skills 1', 'Đọc và nói', '1f4d6', at('R'), at('S')), P('Skills 2', 'Nghe và viết', '1f3a7', at('L'), at('W')), P('Looking Back', 'Ôn lại cả Unit', '1f9e0', 'rem', 'quiz'), P('Project', 'Dự án của nhóm', '1f3a8', at('J'))];
  return [P('Getting Started', 'Hội thoại mở đầu', '1f4ac', at('D')), P('Language', 'Phát âm, từ vựng, ngữ pháp', '1f9e9', 'phon', 'words', at('V'), 'gram', 'gq'), P('Reading', 'Bài đọc', '1f4d6', at('R')), P('Speaking', 'Bài nói', '1f3a4', at('S')), P('Listening', 'Bài nghe', '1f3a7', at('L')), P('Writing', 'Bài viết', '270f', at('W')), P('Communication and Culture', 'Giao tiếp, văn hoá, CLIL', '1f30f', at('E'), at('K')), P('Looking Back', 'Ôn lại cả Unit', '1f9e0', 'rem', 'quiz'), P('Project', 'Dự án của nhóm', '1f3a8', at('J'))];
};
A.reviews = g => (g <= 2 ? [4, 8, 12, 16] : g <= 5 ? [5, 10, 15, 20] : g <= 9 ? [3, 6, 9, 12] : [3, 5, 8, 10]).map((b, i, L) => ({ i: i + 1, a: i ? L[i - 1] + 1 : 1, b }));
const reviewParts = g => g <= 2
  ? [P('Nghe và chọn', 'Ôn từ và mẫu câu', '1f9e0', 'rquiz'), P('Xem và nói', 'Nghe lại một hội thoại', '1f4ac', 'rD'), P('Đọc vần', 'Đọc theo nhịp', '1f3b5', 'rC'), P('Fun time', 'Chơi với từ đã học', '1f3ae', 'games')]
  : [P('Language', 'Phát âm, từ vựng, ngữ pháp', '1f9e0', 'rquiz'), P('Reading', 'Đọc hiểu', '1f4d6', 'rR'), P('Listening', 'Nghe hiểu', '1f3a7', 'rL'), ...(g >= 6 ? [P('Speaking', 'Nói theo chủ đề', '1f3a4', 'rS')] : []), P('Writing', 'Viết câu', '270f', 'rW'), ...(g <= 5 ? [P(g === 3 ? 'Fun time' : 'Extension activities', 'Chơi với từ đã học', '1f3ae', 'games')] : [])];

/* ---------- Tiến độ ---------- */
const box0 = id => { const p = A.p(); p.ls = p.ls || {}; return p.ls[id] || (p.ls[id] = { d: {} }); };
const got = id => A.p().ls?.[id]?.d || {};
A.lsn = (id, total) => ({ d: Object.keys(got(id)).length, t: total });
A.unitDone = p => Object.entries(p.ls || {}).filter(([k, v]) => /^\d+-[1-9]\d*$/.test(k) && v.all).length;
A.lsBar = (id, total, note = '') => { const { d } = A.lsn(id, total); return `<div class="lsb"><span class="prog"><i style="width:${d / total * 100}%"></i></span><small>${d === total ? 'Xong bài học' : d ? `${d}/${total} phần` : note || `${total} phần`}</small></div>`; };

/* ---------- Đọc nối tiếp nhiều câu ---------- */
const seq = async (L, { rate = 1, on, end } = {}) => { let ok = true; for (let i = 0; i < L.length && ok; i++) { on?.(i); ok = await A.play(L[i].src, L[i].a, L[i].t, { rate }); } end?.(ok); return ok; };
const mark = (r, el) => { $$('.now', r).forEach(x => x.classList.remove('now')); el?.classList.add('now'); };
const see = el => { if (!el) return; const b = el.getBoundingClientRect(); if (b.top < 130 || b.bottom > innerHeight - 110) el.scrollIntoView({ block: 'center', behavior: A.calm() ? 'auto' : 'smooth' }); };
let slow = false; const viOn = {};
const rate = () => slow ? .72 : 1;
const ctl = (g, o = {}) => `<div class="ctl"><button class="btn" data-pl data-quiet="1">${ic('play')}<span>${o.t || 'Nghe cả bài'}</span></button><button class="chip" data-slow="1" data-tg="slow" data-quiet="1" aria-pressed="${slow}">${ic('slow')}Chậm</button>${o.vi ? `<button class="chip" data-tg="vi" aria-pressed="${vis(g)}">${ic('book')}Nghĩa</button>` : ''}${o.x || ''}</div>`;
const vis = g => viOn[A.lv(g)] ?? g <= 5;
const bindCtl = (r, g, L, on, fin) => {
  const pl = $('[data-pl]', r), lb = $('span', pl), t0 = lb.textContent; let run = false;
  const off = ok => { run = false; pl.innerHTML = `${ic('play')}<span>${t0}</span>`; mark(r); if (ok) fin?.(); };
  pl.onclick = () => { if (run) return A.hush(); run = true; pl.innerHTML = `${ic('close')}<span>Dừng</span>`; seq(L(), { rate: rate(), on, end: off }); };
  r.classList.toggle('novi', !vis(g));
  $$('[data-tg]', r).forEach(b => b.onclick = () => { if (b.dataset.tg === 'slow') { slow = !slow; $$('[data-tg=slow]').forEach(x => x.setAttribute('aria-pressed', slow)); } else { const v = viOn[A.lv(g)] = !vis(g); $$('[data-tg=vi]').forEach(x => x.setAttribute('aria-pressed', v)); $$('.hasvi').forEach(x => x.classList.toggle('novi', !v)); } });
};

/* ---------- Thu giọng, chỉ nằm trên máy của em ---------- */
let mr = null, strm = null, tmr = 0;
const micOff = () => { clearTimeout(tmr); try { mr?.state === 'recording' && mr.stop(); } catch { } strm?.getTracks().forEach(t => t.stop()); mr = strm = null; };
const canRec = () => !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
const recorder = (r, label = 'Thu giọng em') => {
  if (!canRec()) { r.innerHTML = '<p class="mut small">Trình duyệt này chưa cho thu âm. Em đọc to theo mẫu nhé.</p>'; return; }
  r.innerHTML = `<button class="btn red" data-r data-quiet="1">${ic('mic')}<span>${label}</span></button><button class="btn ghost" data-p data-quiet="1" hidden>${ic('play')}Nghe giọng em</button><span class="mut small" role="status"></span>`;
  const b = $('[data-r]', r), p = $('[data-p]', r), st = $('[role=status]', r), au = new Audio(); let on = false, url;
  const stop = () => { if (mr?.state === 'recording') mr.stop(); };
  b.onclick = async () => {
    if (on) return stop(); A.hush(); au.pause(); micOff();
    try { strm = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { st.textContent = 'Em cho phép dùng micro thì mới thu được giọng.'; return; }
    if (!r.isConnected) return micOff();
    const c = [], me = mr = new MediaRecorder(strm), s0 = strm; on = true; b.classList.add('live'); $('span', b).textContent = 'Dừng thu'; st.textContent = 'Đang nghe em nói…'; p.hidden = true;
    me.ondataavailable = e => c.push(e.data);
    me.onstop = () => { clearTimeout(tmr); on = false; s0.getTracks().forEach(t => t.stop()); b.classList.remove('live'); $('span', b).textContent = 'Thu lại'; if (url) URL.revokeObjectURL(url); url = au.src = URL.createObjectURL(new Blob(c, { type: me.mimeType })); p.hidden = false; st.textContent = 'Giọng em chỉ nằm trên máy này, rời trang là xoá.'; if (r.isConnected) au.play().catch(() => { }); };
    me.start(); tmr = setTimeout(stop, 120000);
  };
  p.onclick = () => { A.hush(); au.currentTime = 0; au.play().catch(() => { }); };
};

/* ---------- Từ điển nhỏ trong bài ---------- */
const gloss = C => C._gl || (C._gl = (() => { const m = new Map(); C.U?.w.forEach((w, i) => m.set(w[0].toLowerCase(), { en: w[0], vi: w[3], ip: w[7], im: w[4], f: b => A.say(C.g, C.n, 'w', i, { btn: b }) })); C.S?.filter(s => s.k === 'V').forEach(s => s.l.forEach((w, i) => m.has(w[0].toLowerCase()) || m.set(w[0].toLowerCase(), { en: w[0], vi: w[2], ip: w[3], f: b => A.play(s.src, s.a[i], w[0], { btn: b }) }))); const ks = [...m.keys()].filter(k => k.length > 2).sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')); return { m, re: ks.length ? new RegExp(`(?<![A-Za-z])(${ks.join('|')})(s|es|d|ed|ing|’s|'s)?(?![A-Za-z])`, 'gi') : null }; })());
const withGloss = (t, G, seen) => { if (!G.re) return esc(t); let o = '', i = 0; for (const m of t.matchAll(G.re)) { const k = m[1].toLowerCase(); if (seen.has(k)) continue; seen.add(k); o += esc(t.slice(i, m.index)) + `<button class="gw" data-gw="${esc(k)}" data-quiet="1">${esc(m[0])}</button>`; i = m.index + m[0].length; } return o + esc(t.slice(i)); };
const popWord = (G, k) => { $('.gpop')?.remove(); const w = G.m.get(k); if (!w) return; const d = document.createElement('div'); d.className = 'gpop'; d.innerHTML = `${w.im ? img(w.im) : ''}<div><b lang="en">${esc(w.en)}</b> <span class="ipa">${w.ip ? `/${w.ip}/` : ''}</span><p>${esc(w.vi)}</p></div><button class="spk" aria-label="Nghe từ ${esc(w.en)}">${ic('sound')}</button><button class="icb" aria-label="Đóng">${ic('close')}</button>`; document.body.append(d); $('.icb', d).onclick = () => d.remove(); $('.spk', d).onclick = e => w.f(e.currentTarget); if (S.sound) w.f($('.spk', d)); };
addEventListener('hashchange', () => $('.gpop')?.remove());
document.addEventListener('click', e => { if (!e.target.closest('.gpop,.gw')) $('.gpop')?.remove(); });

/* ---------- Câu hỏi ngay trong trang ---------- */
const quest = (r, qs, C) => {
  const st = qs.map(() => null), Q = qs.map(q => { const o = shuffle(q[1].map((t, i) => [t, !i])); return { s: q[0], o, e: q[2] }; });
  r.insertAdjacentHTML('beforeend', `<div class="qbox"><h3>${ic('check')}Trả lời câu hỏi</h3><ol class="qs">${Q.map((q, i) => { const pic = q.o.every(x => /^e:/.test(x[0])), sh = q.o.every(x => x[0].length < 22); return `<li data-q="${i}"><p class="qq">${esc(q.s).replace(/_{2,}/g, '<u>&emsp;&emsp;</u>')}</p><div class="${pic ? 'pq' : `oq n${q.o.length}` + (sh ? ' sh' : '')}">${q.o.map((x, j) => `<button class="op" data-o="${j}" data-quiet="1" ${pic ? `aria-label="Hình ${j + 1}"` : ''}>${/^e:/.test(x[0]) ? img(x[0].slice(2)) : `<span>${esc(x[0])}</span>`}</button>`).join('')}</div><p class="qe" role="status"></p></li>`; }).join('')}</ol></div>`);
  $$('.qbox:last-child [data-q]', r).forEach(li => { const i = +li.dataset.q; $$('[data-o]', li).forEach(b => b.onclick = () => { if (st[i] !== null) return; const ok = Q[i].o[b.dataset.o][1]; st[i] = ok; li.classList.add('dn'); $$('[data-o]', li).forEach((x, j) => { if (Q[i].o[j][1]) x.classList.add('ok'); }); if (!ok) b.classList.add('no', 'wrongshake'); A.sfx(ok ? 'right' : 'wrong'); $('.qe', li).innerHTML = `<b class="${ok ? 'y' : 'n'}">${ok ? 'Đúng rồi!' : 'Chưa đúng.'}</b> ${esc(Q[i].e)}`; C.tick?.(); }); });
  C.q.push({ st, el: () => $$('.qs > li:not(.dn)', r)[0] });
};

/* ---------- Từng loại nội dung ---------- */
const h = (t, sub, cls = '') => `<h2 class="${cls}" ${/[à-ỹđ]/i.test(t) ? '' : 'lang="en"'}>${esc(t)}</h2>${sub ? `<p class="mut">${esc(sub)}</p>` : ''}`;
const D = {
  D(r, s, C) { // hội thoại
    const nm = [...new Set(s.l.map(x => x[0]))], L = s.l.map((x, i) => ({ src: s.src, a: s.a[i], t: x[1] }));
    r.classList.add('hasvi'); r.innerHTML = (s.k === 'E' ? h(s.t, s.vi) : `<p class="cx">${img('1f4ac')}<span>${esc(s.t)}</span></p>`) + ctl(C.g, { vi: 1, x: `<button class="chip" data-role aria-expanded="false">${ic('user')}Đóng vai</button>` }) + `<div class="roles" hidden><p><b>Em đóng vai ai?</b> App đọc phần còn lại, đến lượt em thì em nói.</p><div class="chips wrapf">${nm.map((n, i) => `<button class="chip" data-n="${i}">${esc(n)}</button>`).join('')}</div></div>
    <ol class="dg">${s.l.map((x, i) => { const k = nm.indexOf(x[0]), same = i && s.l[i - 1][0] === x[0]; return `<li class="ln ${k % 2 ? 'rt' : ''} ${same ? 'sm' : ''}" data-l="${i}" style="--c:${HUE[k % 5]}">${same ? '<span class="av0"></span>' : `<span class="av">${img(FACE[s.sp?.[x[0]] || 'bg'[k % 2]])}</span>`}<button class="bb" data-quiet="1" aria-label="Nghe câu: ${esc(x[1])}">${same ? '' : `<b>${esc(x[0])}</b>`}<span lang="en">${esc(x[1])}</span><small class="vi">${esc(x[2])}</small></button></li>`; }).join('')}</ol>`;
    const li = $$('.ln', r), on = i => { mark(r, li[i]); see(li[i]); }; bindCtl(r, C.g, () => L, on);
    li.forEach((el, i) => $('.bb', el).onclick = () => { $('.turn', r) || (mark(r, el), A.play(L[i].src, L[i].a, L[i].t, { rate: rate() }).then(() => el.classList.remove('now'))); });
    const rl = $('[data-role]', r), rb = $('.roles', r); rl.onclick = () => { rb.hidden = !rb.hidden; rl.setAttribute('aria-expanded', !rb.hidden); };
    let run = 0; $$('[data-n]', r).forEach(b => b.onclick = async () => {
      const me = nm[b.dataset.n], id = ++run; A.hush(); $('.turn', r)?.remove(); $$('[data-n]', r).forEach(x => x.setAttribute('aria-pressed', x === b));
      for (let i = 0; i < L.length; i++) {
        if (run !== id || !r.isConnected) return; on(i);
        if (s.l[i][0] !== me) { if (!await A.play(L[i].src, L[i].a, L[i].t, { rate: rate() }) && run === id) return; continue; }
        const ok = await new Promise(res => { const t = document.createElement('div'); t.className = 'turn'; t.innerHTML = `<b>Đến lượt em, ${esc(me)}!</b><div class="rec row"></div><div class="row"><button class="chip" data-m data-quiet="1">${ic('sound')}Nghe mẫu</button><button class="btn" data-nx>${i < L.length - 1 ? 'Câu tiếp' : 'Xong vai'}${ic('next')}</button><button class="chip" data-q0>Thoát vai</button></div>`; li[i].after(t); recorder($('.rec', t)); see(t); $('[data-m]', t).onclick = () => A.play(L[i].src, L[i].a, L[i].t, { rate: rate() }); const bye = v => { micOff(); t.remove(); res(v); }; $('[data-nx]', t).onclick = () => bye(1); $('[data-q0]', t).onclick = () => bye(0); });
        if (!ok) { run++; mark(r); return; }
      }
      mark(r); if (run === id) { A.sfx('win'); A.confetti(60); A.toast(`Em đóng vai ${me} rất tốt!`, '1f31f'); }
    });
  },
  E(r, s, C) { D.D(r, s, C); },
  C(r, s, C) { // bài vần
    const L = s.l.map((x, i) => ({ src: s.src, a: s.a[i], t: x[0] })); r.classList.add('hasvi');
    r.innerHTML = h(s.t, s.vi) + ctl(C.g, { vi: 1, t: 'Đọc cả bài' }) + `<ol class="chant">${s.l.map((x, i) => `<li data-l="${i}"><button data-quiet="1"><span lang="en">${esc(x[0])}</span><small class="vi">${esc(x[1])}</small></button></li>`).join('')}</ol><p class="mut center">Nghe một lần, rồi vừa vỗ tay vừa đọc theo nhé.</p>`;
    const li = $$('.chant li', r); bindCtl(r, C.g, () => L, i => { mark(r, li[i]); see(li[i]); }); li.forEach((el, i) => el.onclick = () => { mark(r, el); A.play(L[i].src, L[i].a, L[i].t, { rate: rate() }).then(() => el.classList.remove('now')); });
  },
  R(r, s, C) { // bài đọc
    let n = 0; const G = gloss(C.of ? C.of(s) : C), seen = new Set(), L = [], hv = s.p.some(p => p[1]); r.classList.toggle('hasvi', hv);
    const body = s.p.map(p => `<p lang="en">${p[0].map(t => { L.push({ src: s.src, a: s.a[n], t }); return `<span class="st" data-l="${n++}">${withGloss(t, G, seen)}</span>`; }).join(' ')}</p>${p[1] ? `<p class="vi">${esc(p[1])}</p>` : ''}`).join('');
    r.innerHTML = h(s.t, s.vi) + ctl(C.g, { vi: hv }) + `<article class="rd">${body}</article><p class="mut small">Chạm vào câu để nghe câu đó. Chạm từ có gạch chân để xem nghĩa.</p>`;
    const st = $$('.st', r); bindCtl(r, C.g, () => L, i => { mark(r, st[i]); see(st[i]); });
    $('.rd', r).onclick = e => { const w = e.target.closest('.gw'); if (w) { A.hush(); return popWord(G, w.dataset.gw); } const x = e.target.closest('.st'); if (!x) return; const l = L[x.dataset.l]; mark(r, x); A.play(l.src, l.a, l.t, { rate: rate() }).then(() => x.classList.remove('now')); };
  },
  K(r, s, C) { D.R(r, s, C); },
  L(r, s, C) { // bài nghe
    const L = s.l.flatMap((x, i) => x[1].map((t, j) => ({ src: s.src, a: s.a[i][j], t, i }))), nm = [...new Set(s.l.map(x => x[0]))];
    r.innerHTML = `<p class="cx">${img('1f3a7')}<span>${esc(s.t)}</span></p><div class="lis">${ctl(C.g, { t: 'Nghe bài' })}<div class="prog"><i style="width:0"></i></div><p class="small">Nghe lần đầu để lấy ý chính, lần hai để tìm đáp án.</p></div><div class="scr"></div>`;
    const bar = $('.lis .prog i', r); let li = []; bindCtl(r, C.g, () => L, i => { bar.style.width = (i + 1) / L.length * 100 + '%'; if (li.length) { mark(r, li[L[i].i]); } });
    C.after.push(() => { const b = $('.scr', r); b.innerHTML = `<button class="chip" aria-expanded="false">${ic('list')}Xem lời bài nghe</button>`; $('button', b).onclick = () => { b.innerHTML = `<h3>Lời bài nghe</h3><ol class="tsc">${s.l.map((x, i) => `<li data-i="${i}">${nm.length > 1 && !(i && s.l[i - 1][0] === x[0]) ? `<b>${esc(x[0])}</b>` : ''}<span lang="en">${esc(x[1].join(' '))}</span></li>`).join('')}</ol>`; li = $$('.tsc li', b); li.forEach((el, i) => el.onclick = () => { mark(r, el); seq(L.filter(l => l.i === i), { rate: rate(), end: () => el.classList.remove('now') }); }); }; });
  },
  S(r, s) { // bài nói
    r.innerHTML = `<h2>Luyện nói</h2><p class="cx">${img('1f3a4')}<span>${esc(s.t)}</span></p><ul class="phr">${s.l.map((x, i) => `<li>${`<button class="spk soft" data-i="${i}" aria-label="Nghe">${ic('sound')}</button>`}<span><span lang="en">${esc(x[0])}</span><small>${esc(x[1])}</small></span></li>`).join('')}</ul><div class="tnoi"><b>Giờ đến em nói</b><p>Dùng các mẫu trên, nói khoảng 30 giây đến 1 phút, rồi nghe lại xem chỗ nào còn ngập ngừng.</p><div class="rec row"></div></div>`;
    $$('[data-i]', r).forEach(b => b.onclick = () => A.play(s.src, s.a[b.dataset.i], s.l[b.dataset.i][0], { btn: b, rate: rate() })); recorder($('.rec', r));
  },
  W(r, s, C) { // bài viết
    const p = A.p(), k = `${s.g}-${s.u}`; p.wr = p.wr || {}; const n0 = C.g <= 5 ? 20 : C.g <= 9 ? 70 : C.g === 10 ? 120 : 150;
    r.innerHTML = `<h2>Luyện viết</h2>${s.o?.length ? `<div class="wo"><p><b>Khởi động:</b> xếp ${s.o.length} câu cho đúng thứ tự.</p><button class="btn ghost" data-ord>Xếp câu</button></div>` : ''}<p class="cx">${img('270f')}<span>${esc(s.t)}</span></p><textarea lang="en" spellcheck="false" aria-label="Bài viết của em" placeholder="Write here…" rows="${C.g <= 5 ? 5 : 9}">${esc(p.wr[k] || '')}</textarea><div class="row sp"><span class="mut small" role="status"></span><button class="chip" data-md aria-expanded="false">${ic('book')}Xem bài mẫu</button></div><div class="mdl" hidden>${s.p.map(x => `<p lang="en">${esc(x)}</p>`).join('')}<p class="mut small">Đọc để tham khảo ý và cách nối câu, rồi viết bằng câu của em.</p></div>`;
    const t = $('textarea', r), c = $('[role=status]', r), cnt = () => { const n = (t.value.match(/[A-Za-z0-9’'-]+/g) || []).length; c.textContent = n ? `${n} từ${n >= n0 * .8 ? ', đủ dài rồi đấy' : `, nên viết khoảng ${n0} từ`}. Bài được lưu trên máy này.` : `Nên viết khoảng ${n0} từ.`; };
    let tm; t.oninput = () => { cnt(); clearTimeout(tm); tm = setTimeout(() => { p.wr[k] = t.value.slice(0, 4000); if (!t.value) delete p.wr[k]; A.save(); }, 500); }; cnt();
    const m = $('.mdl', r); $('[data-md]', r).onclick = e => { m.hidden = !m.hidden; e.currentTarget.setAttribute('aria-expanded', !m.hidden); };
    const o = $('[data-ord]', r); if (o) o.onclick = () => A.quiz({ t: 'Xếp câu', q: orders(s.o), back: C.path, xp: 3 });
  },
  V(r, s, C) { r.innerHTML = `<h2>${C.g <= 5 ? 'Từ thêm' : 'Từ thêm trong bài đọc, bài nghe'}</h2><ul class="wg">${s.l.map((w, i) => `<li><button data-i="${i}" data-quiet="1"><b lang="en">${esc(w[0])}</b><span class="ipa">${w[3] ? `/${w[3]}/` : ''}</span><span>${esc(w[2])}</span></button></li>`).join('')}</ul>`; $$('[data-i]', r).forEach(b => b.onclick = () => A.play(s.src, s.a[b.dataset.i], s.l[b.dataset.i][0], { btn: b, rate: rate() })); },
  J(r, s) { r.innerHTML = `<h2>${esc(s.t)}</h2><p class="mut">Làm cùng bạn, thầy cô hoặc bố mẹ. Xong bước nào đánh dấu bước đó.</p><ol class="stp">${s.l.map((x, i) => `<li><button class="tick" aria-pressed="false" aria-label="Xong bước ${i + 1}">${ic('check')}</button><span>${esc(x)}</span></li>`).join('')}</ol>`; $$('.tick', r).forEach(b => b.onclick = () => { const v = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', v); if (v) A.sfx('star'); }); }
};
const orders = L => L.map(([en, vi]) => ({ k: 'or', s: 'Sắp xếp thành câu đúng', h: vi, a: en.replace(/\s+/g, ' ').split(' '), e: en }));
const T = { // phần lấy từ kho của Unit
  words(r, C) { const { U, g, n } = C; r.innerHTML = `<div class="row sp"><h2>Từ vựng</h2><a class="chip" href="#lop-${g}-unit-${n}-tu-vung">${ic('flip')}Lật thẻ</a></div><ul class="wg pic">${U.w.map((w, i) => `<li class="${w[2] ? 'x' : ''}"><button data-i="${i}" data-quiet="1">${img(w[4])}<b lang="en">${esc(w[0])}</b>${g > 2 ? `<span class="ipa">/${w[7]}/</span>` : ''}<span>${esc(w[3])}</span></button></li>`).join('')}</ul>`; $$('[data-i]', r).forEach(b => b.onclick = () => A.say(g, n, 'w', b.dataset.i, { btn: b, rate: rate() })); },
  phon(r, C) { const { U, g, n } = C; r.innerHTML = `<h2>${g <= 2 ? 'Nghe âm và nói theo' : 'Phát âm'}</h2>${U.ph.map(([l, w], a) => `<div class="phg"><p class="${l.length < 14 && !/[à-ỹ]/i.test(l) ? 'big' : ''}">${esc(l)}</p><div>${w.map((x, b) => `<button class="chip" data-i="${a}.${b}" data-quiet="1">${ic('sound')}<span lang="en">${esc(x)}</span></button>`).join('')}</div></div>`).join('')}`; $$('[data-i]', r).forEach(b => b.onclick = () => { const [a, c] = b.dataset.i.split('.'); A.play(A.unitFile(g, n), U.au.h[a][c], b.textContent.toLowerCase(), { btn: b, rate: rate() }); }); },
  gram(r, C) { r.innerHTML = `<h2>${C.g <= 5 ? 'Mẫu câu' : 'Ngữ pháp'}</h2><div class="gr2">${A.gramHTML(C.g, C.n, C.U).replace(/<(\/?)h2/g, '<$1h3')}</div>`; },
  gq(r, C) { quest(r, C.U.q, C); },
  rem(r, C) { r.innerHTML = `<h2>Nhớ lại</h2><ul class="memo">${C.U.rem.map(x => `<li style="grid-template-columns:1fr"><span>${esc(x)}</span></li>`).join('')}</ul>`; },
  quiz(r, C) { const b = A.p().best[`${C.g}-${C.n}`]; r.innerHTML = `<div class="exc">${img('1f9e0')}<h3>Bài ôn Unit ${C.n}</h3><p class="meta">Trộn từ vựng, mẫu câu và bài nghe. Đúng từ 70% là em nhận một sao.${b !== undefined ? ` <b>Tốt nhất: ${b}%</b>` : ''}</p><button class="btn">${ic('play')}Làm bài</button></div>`; $('button', r).onclick = () => A.quiz({ t: `Bài ôn Unit ${C.n}`, q: A.practice(C.g, C.n), g: C.g, u: C.n, back: C.path, onDone: () => { C.box.qz = 1; done(C); } }); C.need = () => !C.box.qz; },
  rquiz(r, C) { r.innerHTML = `<div class="exc">${img('1f9e0')}<h3>Ôn Unit ${C.a}–${C.b}</h3><p class="meta">Từ vựng, mẫu câu${C.g >= 6 ? ', ngữ âm' : ''} và nghe của ${C.b - C.a + 1} Unit. Mỗi lần làm là một bộ câu khác.</p><button class="btn">${ic('play')}Làm bài</button></div>`; const mk = () => A.reviewSet(C.g, C.a, C.b); $('button', r).onclick = async () => { await A.extraData(); A.quiz({ t: C.title, q: mk(), g: C.g, back: C.path, again: mk, onDone: () => { C.box.qz = 1; done(C); } }); }; C.need = () => !C.box.qz; },
  rW(r, C) { const all = C.S.filter(s => s.k === 'W').flatMap(s => s.o || []), mk = () => orders(pick(all, 6)); r.innerHTML = `<div class="exc">${img('270f')}<h3>Viết lại câu cho đúng</h3><p class="meta">Xếp 6 câu lấy từ các Unit ${C.a}–${C.b}.</p><button class="btn">${ic('play')}Làm bài</button></div>`; $('button', r).onclick = () => A.quiz({ t: 'Viết câu', q: mk(), back: C.path, again: mk, onDone: () => { C.box.qw = 1; done(C); } }); C.need = () => !C.box.qw; },
  rS(r, C) { T.rnd(r, C, 'S', 'Đổi chủ đề'); }, rR(r, C) { T.rnd(r, C, 'R', 'Đổi bài đọc'); }, rL(r, C) { T.rnd(r, C, 'L', 'Đổi bài nghe'); }, rD(r, C) { T.rnd(r, C, 'D', 'Đổi hội thoại'); }, rC(r, C) { T.rnd(r, C, 'C', 'Đổi bài vần'); },
  rnd(r, C, k, t) { const L = C.S.filter(s => s.k === k), key = C.path; let i = pickd[key] ?? (pickd[key] = Math.floor(Math.random() * L.length)); const s = L[i % L.length], w = document.createElement('div'); r.append(w); w.className = 'blk'; D[k](w, s, C); if (s.q) quest(r, s.q, C); if (L.length > 1) { r.insertAdjacentHTML('beforeend', `<div class="center"><button class="chip" data-ch>${ic('flip')}${t}</button></div>`); $('[data-ch]', r).onclick = () => { pickd[key] = i + 1; A.route(); }; } },
  games(r, C) { let u = pickd.g ?? C.b; if (u < C.a || u > C.b) u = C.b; r.innerHTML = `<h2>Chơi với từ của Unit nào?</h2><div class="chips wrapf">${Array.from({ length: C.b - C.a + 1 }, (_, i) => `<button class="chip" data-u="${C.a + i}" aria-pressed="${C.a + i === u}">Unit ${C.a + i}</button>`).join('')}</div><div class="games">${A.games.map(([k, t, d, e]) => `<button class="gcard" data-game="${k}">${img(e)}<b>${t}</b><span>${d}</span></button>`).join('')}</div>`; $$('[data-u]', r).forEach(b => b.onclick = () => { u = pickd.g = +b.dataset.u; $$('[data-u]', r).forEach(x => x.setAttribute('aria-pressed', x === b)); }); $$('[data-game]', r).forEach(b => b.onclick = () => A.game(b.dataset.game, C.g, u, C.path)); },
  trace(r, C) { trace(r, C.U.ph[0][0], C); }
};
const pickd = {};

/* ---------- Tô chữ ---------- */
const trace = (r, lab, C) => {
  const ls = lab.split(' '); let k = 0;
  r.innerHTML = `<h2>Tô chữ</h2><div class="trc"><div class="chips">${ls.map((x, i) => `<button class="chip" data-k="${i}" aria-pressed="${!i}" lang="en">${esc(x)}</button>`).join('')}<button class="chip" data-cl>${ic('flip')}Xoá, tô lại</button></div><canvas width="640" height="420" aria-label="Khung tô chữ ${esc(lab)}"></canvas><p class="center mut" role="status">Dùng ngón tay tô theo chữ mờ.</p></div>`;
  const c = $('canvas', r), x = c.getContext('2d', { willReadFrequently: true }), st = $('[role=status]', r); let mask, tot, ok;
  const word = () => { const s = ls[k]; x.font = `800 ${s.length > 1 ? 280 : 390}px Baloo, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillText(s, 320, 310); };
  const draw = () => { ok = false; st.textContent = 'Dùng ngón tay tô theo chữ mờ.'; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, 640, 420); x.fillStyle = '#000'; word(); const d = x.getImageData(0, 0, 640, 420).data; mask = []; for (let i = 0; i < 640 * 420; i += 7) if (d[i * 4 + 3] > 128) mask.push(i); tot = mask.length; x.clearRect(0, 0, 640, 420); x.fillStyle = '#fff'; x.fillRect(0, 0, 640, 420); x.strokeStyle = '#cfe0ff'; x.lineWidth = 3; x.setLineDash([]); for (const y of [90, 310]) { x.beginPath(); x.moveTo(20, y); x.lineTo(620, y); x.stroke(); } x.setLineDash([12, 12]); x.beginPath(); x.moveTo(20, 200); x.lineTo(620, 200); x.stroke(); x.setLineDash([]); x.fillStyle = '#e4e9f5'; word(); };
  const pt = e => { const b = c.getBoundingClientRect(); return [(e.clientX - b.left) * 640 / b.width, (e.clientY - b.top) * 420 / b.height]; }; let last = null;
  c.onpointerdown = e => { e.preventDefault(); c.setPointerCapture(e.pointerId); last = pt(e); }; c.onpointermove = e => { if (!last) return; const p = pt(e); x.strokeStyle = '#1f56e8'; x.lineWidth = 46; x.lineCap = 'round'; x.beginPath(); x.moveTo(...last); x.lineTo(...p); x.stroke(); last = p; };
  c.onpointerup = c.onpointercancel = () => { if (!last) return; last = null; if (ok) return; const d = x.getImageData(0, 0, 640, 420).data; let n = 0; for (const i of mask) if (d[i * 4] < 90) n++; const pc = n / tot; if (pc > .72) { ok = true; A.sfx('star'); A.confetti(50); st.textContent = `Đẹp quá! Em tô xong chữ ${ls[k]} rồi.`; } else st.textContent = pc > .35 ? 'Sắp xong rồi, tô nốt chỗ còn mờ nhé.' : 'Dùng ngón tay tô theo chữ mờ.'; };
  $$('[data-k]', r).forEach(b => b.onclick = () => { k = +b.dataset.k; $$('[data-k]', r).forEach(y => y.setAttribute('aria-pressed', y === b)); draw(); }); $('[data-cl]', r).onclick = draw;
  (document.fonts?.load('800 100px Baloo') || Promise.resolve()).then(draw, draw);
};

/* ---------- Khung trang một phần ---------- */
const done = C => {
  const was = C.box.d[C.i], st = C.q.flatMap(q => q.st), n = st.filter(Boolean).length; C.box.d[C.i] = 1; const full = Object.keys(C.box.d).length >= C.parts.length;
  A.addXP(was ? 2 : 5 + n * 3); if (full && !C.box.all) { C.box.all = 1; A.save(); A.addXP(15); A.sfx('win'); A.confetti(); A.toast(`Em học xong ${C.title}!`, '1f3c6'); A.checkBadges(); } else { A.save(); A.sfx('star'); }
};
const path = (C, i) => C.base + (i === undefined ? '' : '-' + (i + 1));
A.lessonView = (v, C) => { // C: {g,n,U,S,parts,id,base,title,i}
  A.onLeave(micOff); C.box = box0(C.id); C.q = []; C.after = []; const dn = C.box.d;
  if (C.i === undefined) {
    const nx = C.parts.findIndex((_, i) => !dn[i]), all = nx < 0;
    v.innerHTML = `<div class="lsl"><div class="row sp"><p class="mut">${C.lead}</p><a class="btn" href="#${path(C, all ? 0 : nx)}">${ic('play')}${all ? 'Học lại từ đầu' : nx ? 'Học tiếp' : 'Bắt đầu học'}</a></div><ol class="path">${C.parts.map((p, i) => `<li class="${dn[i] ? 'dn' : ''} ${i === nx ? 'nx' : ''}"><a href="#${path(C, i)}"><span class="no">${dn[i] ? ic('check') : i + 1}</span>${img(p.im)}<span class="tx"><b ${/[à-ỹđ]/i.test(p.t) ? '' : 'lang="en"'}>${esc(p.t)}</b><span>${esc(p.d)}</span></span>${ic('next')}</a></li>`).join('')}</ol></div>`;
    return;
  }
  const p = C.parts[C.i]; if (!p) return A.go(C.base); C.path = path(C, C.i);
  v.innerHTML = `<div class="lsp"><nav class="lsh" aria-label="Các phần"><a class="icb" href="#${C.base}" aria-label="Về danh sách phần">${ic('list')}</a><div class="dots">${C.parts.map((q, i) => `<a href="#${path(C, i)}" class="${dn[i] ? 'dn' : ''}" ${i === C.i ? 'aria-current="step"' : ''} aria-label="Phần ${i + 1}: ${esc(q.t)}"></a>`).join('')}</div><span class="mut small">${C.i + 1}/${C.parts.length}</span></nav><h1 class="pt" ${/[à-ỹđ]/i.test(p.t) ? '' : 'lang="en"'}>${esc(p.t)}</h1><div class="its"></div><div class="lsf"><p class="mut" role="status"></p><div class="row">${C.i ? `<a class="btn ghost" href="#${path(C, C.i - 1)}">${ic('back')}Phần trước</a>` : ''}<button class="btn big" id="lsD"></button></div></div></div>`;
  const its = $('.its', v);
  for (const it of p.it) { const r = document.createElement('section'); r.className = 'blk'; its.append(r); if (typeof it === 'string') T[it](r, C); else { const s = C.S[it]; if (!s) { r.remove(); continue; } D[s.k](r, s, C); if (s.q) quest(r, s.q, C); } C.after.splice(0).forEach(f => f()); }
  const b = $('#lsD', v), m = $('.lsf [role=status]', v), lastP = C.i === C.parts.length - 1;
  C.tick = () => { const st = C.q.flatMap(q => q.st), a = st.filter(x => x !== null).length, ok = st.filter(Boolean).length; m.textContent = st.length ? a < st.length ? `Đã trả lời ${a} trên ${st.length} câu` : `Đúng ${ok} trên ${st.length} câu` : ''; };
  C.tick(); b.innerHTML = dn[C.i] ? (lastP ? 'Về danh sách' : `Phần tiếp${ic('next')}`) : (lastP ? 'Hoàn thành' : `Xong, học tiếp${ic('next')}`);
  b.onclick = () => { const open = C.q.find(q => q.st.includes(null)); if (!dn[C.i]) { if (open) { A.toast('Em trả lời nốt các câu hỏi nhé', '1f4dd'); open.el()?.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; } if (C.need?.()) { A.toast('Em làm bài ôn ở trên trước nhé', '1f9e0'); return; } done(C); } A.go(lastP ? C.base : path(C, C.i + 1)); };
  const s0 = C.S.find(s => s.src); if (s0) A.warm?.(p.it.map(i => C.S[i]?.src).filter(Boolean)[0]);
};
/* Đưa trang về đầu phần khi chuyển phần (cùng một Unit thì khung chính không tự cuộn) */
A.lessonTop = () => { const t = $('.tabs') || $('.ghead'); if (t && scrollY > 80) scrollTo(0, Math.max(0, t.offsetTop - $('#top').offsetHeight)); };

/* ---------- Khởi động lớp 3–5, Ôn tập, Fun time ---------- */
const wait = v => { v.innerHTML = `<div class="load"><div class="center">${A.robot('think')}<p>Đang mở bài học…</p></div></div>`; };
const shellPage = (v, g, t, sub, em) => { v.innerHTML = `<header class="ghead ${A.lv(g)}"><div class="wrap"><a class="icb" href="#lop-${g}" aria-label="Về lớp ${g}" style="background:#fff;color:#17213f">${ic('back')}</a><div style="flex:1"><h1>${esc(t)}</h1><p><b>${esc(sub)}</b></p></div>${img(em)}</div></header><section class="band"><div class="wrap" id="tabc"></div></section>`; A.lessonTop(); return $('#tabc', v); };
A.routes.unshift([/^lop-([345])-khoi-dong(?:-(\d))?$/, async (v, m) => {
  const g = +m[1]; if (!A['b' + g]) wait(v); const [B] = await Promise.all([A.lessons(g), A.grade(g)]);
  A.lessonView(shellPage(v, g, 'Starter', `Khởi động lớp ${g}`, '1f680'), { g, n: 0, S: B[0].s, U: null, parts: A.parts(g, 0), id: `${g}-0`, base: `lop-${g}-khoi-dong`, title: `phần khởi động lớp ${g}`, lead: 'Làm quen lại với tiếng Anh trước khi vào Unit 1.', i: m[2] ? m[2] - 1 : undefined });
}, 'hoc'], [/^lop-(\d+)-on-tap-([1-4])(?:-(\d))?$/, async (v, m) => {
  const g = Math.min(12, Math.max(1, +m[1])), R = A.reviews(g)[m[2] - 1]; if (!A['b' + g]) wait(v); const [B, G] = await Promise.all([A.lessons(g), A.grade(g)]); const S0 = []; for (let u = R.a; u <= R.b; u++) S0.push(...B[u].s);
  const of = s => ({ g, n: s.u, U: G.units[s.u - 1], S: B[s.u].s });
  A.lessonView(shellPage(v, g, `Review ${R.i}`, `Ôn tập Unit ${R.a} đến Unit ${R.b}`, '1f3c6'), { g, a: R.a, b: R.b, S: S0, of, parts: reviewParts(g), id: `${g}-r${R.i}`, base: `lop-${g}-on-tap-${R.i}`, title: `Review ${R.i}`, lead: `Ôn lại ${R.b - R.a + 1} Unit vừa học theo từng kỹ năng.`, i: m[3] ? m[3] - 1 : undefined });
}, 'hoc'], [/^lop-([12])-vui-([1-4])$/, async (v, m) => {
  const g = +m[1], b = m[2] * 4 - 2; if (!A['g' + g]) wait(v); await A.grade(g); const r = shellPage(v, g, `Fun time ${m[2]}`, `Chơi với từ của Unit ${b - 1} và Unit ${b}`, '1f3ae'); r.classList.add('blk'); T.games(r, { g, a: b - 1, b, path: `lop-${g}-vui-${m[2]}` });
}, 'hoc']);
A.reviewCount = g => reviewParts(g).length;
/* Bộ câu ôn trộn nhiều Unit */
A.reviewSet = (g, a, b) => {
  const ws = A.words(g, a, b), used = new Set(), Q = A.Q, t = (f, n) => { const o = []; for (const w of shuffle(ws)) { if (o.length >= n) break; if (used.has(w.en)) continue; const q = f(w, ws); if (q) { o.push(q); used.add(w.en); } } return o; };
  const bank = n => pick(A['g' + g].units.slice(a - 1, b).flatMap(u => u.q), n).map(x => A.auth(x)), s = (n, L) => L.map(q => ({ ...q, sec: n }));
  if (g <= 2) return [...s('Nghe', t(Q.lp, 4)), ...s('Từ vựng', [...t(Q.pw, 2), ...t(Q.sp, 1)]), ...s('Mẫu câu', bank(3))];
  if (g <= 5) return [...s('Nghe', [...t(Q.lp, 2), ...t(Q.lx, 2)]), ...s('Từ vựng', [...t(Q.pw, 2), ...t(Q.cl, 2)]), ...s('Mẫu câu', bank(5)), ...s('Viết', t(Q.or, 2))];
  return [...s('Ngữ âm', A.phonSet(g, a, b)), ...s('Nghe', t(Q.lx, 3)), ...s('Từ vựng', [...t(Q.cl, 3), ...t(Q.ve, 2), ...t(Q.ty, 2)]), ...s('Ngữ pháp', bank(7)), ...s('Viết', t(Q.or, 2))];
};
})();
