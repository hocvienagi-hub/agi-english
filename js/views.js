/* Các trang: trang chủ, lớp, bài học, kho từ, sổ tay, ôn thi, điểm số, giới thiệu */
(() => {
const A = window.AGI, { $, $$, esc, ic, img, S } = A;
const SLOGAN = 'Học tiếng Anh thông minh – Tự tin bước ra thế giới';
const R = (re, f, tab) => A.routes.push([re, f, tab]);
const link = (g, u, t) => `#lop-${g}${u ? '-unit-' + u : ''}${t ? '-' + t : ''}`;
A.link = link;
const wait = v => { v.innerHTML = `<div class="load"><div class="center">${A.robot('think')}<p>Đang mở bài học…</p></div></div>`; };
const bold = s => esc(s);

/* ---------- Chân trang học viện ---------- */
A.footer = () => `<footer class="agi band"><div class="wrap"><div><div class="lg">${A.logo(58, 1)}<div><h2><a href="#hoc-vien-agi">Học viện AGI</a></h2><p>Đào tạo AI Marketing &amp; Chuyển đổi số</p></div></div><p class="slo" style="margin-top:18px">${SLOGAN.replace(" – ", " –<br>")}</p><p style="margin-top:10px"><a href="#hoc-vien-agi">Giới thiệu ứng dụng</a></p></div>
<dl><div><dt>${ic('map')}<span class="sr">Địa chỉ</span></dt><dd>Số 01 Đại lộ Lê Nin, TP. Vinh, Nghệ An</dd></div><div><dt>${ic('phone')}<span class="sr">Hotline</span></dt><dd><a href="tel:0946552145">0946 552 145</a> – <a href="tel:0967609889">0967 609 889</a></dd></div><div><dt>${ic('mail')}<span class="sr">Email</span></dt><dd><a href="mailto:HocvienAGI@gmail.com">HocvienAGI@gmail.com</a></dd></div><div><dt>${ic('globe')}<span class="sr">Website</span></dt><dd><a href="https://hocvienagi.com" target="_blank" rel="noopener">Hocvienagi.com</a></dd></div></dl></div></footer>`;

/* ---------- Tạo hồ sơ ---------- */
A.profileForm = (first, done) => {
  let av = A.avatars[Math.floor(Math.random() * 12)], g = 0;
  const d = A.dialog(`<h2>${first ? 'Chào em! Mình là Bé AGI' : 'Thêm học sinh'}</h2><p class="mut">Điểm, sao và huy hiệu được lưu riêng cho từng bạn trên máy này.</p>
  <label class="f">Tên của em<input id="pfName" type="text" maxlength="18" autocomplete="off" placeholder="Ví dụ: Minh Anh"></label>
  <div><b>Chọn bạn đồng hành</b><div class="avs" style="margin-top:8px">${A.avatars.map(a => `<button data-av="${a}" aria-pressed="${a === av}" aria-label="Hình đại diện">${img(a)}</button>`).join('')}</div></div>
  <div><b>Em đang học lớp mấy?</b><div class="gsel" style="margin-top:8px">${Array.from({ length: 12 }, (_, i) => `<button data-g="${i + 1}" aria-pressed="false">${i + 1}</button>`).join('')}</div></div>
  <div class="row end">${first ? '<button class="btn ghost" data-close>Xem thử trước</button>' : '<button class="btn ghost" data-close>Huỷ</button>'}<button class="btn" id="pfOk" disabled>Bắt đầu học</button></div>`);
  d.el.addEventListener('click', e => { const a = e.target.closest('[data-av]'), b = e.target.closest('[data-g]'); if (a) { av = a.dataset.av; $$('[data-av]', d.el).forEach(x => x.setAttribute('aria-pressed', x === a)); } if (b) { g = +b.dataset.g; $$('[data-g]', d.el).forEach(x => x.setAttribute('aria-pressed', x === b)); $('#pfOk', d.el).disabled = false; } });
  $('#pfOk', d.el).onclick = () => { A.addProfile($('#pfName', d.el).value.trim() || 'Bạn học', av, g); d.close(); A.bar(); A.sfx('win'); A.confetti(90); done ? done(g) : A.route(); };
};

/* ---------- Trang chủ ---------- */
R(/^hoc$/, v => {
  const p = A.p(), me = A.me(), t = p.days[A.day()] || 0, pc = Math.min(1, t / A.GOAL), C = 2 * Math.PI * 21, last = p.last && p.last.split('-'), idx = last && A.index[last[0] - 1]?.[last[1] - 1], due = A.due(p).length;
  v.innerHTML = `<section class="hero">${A.heroArt()}<div class="wrap"><h1>${me ? `Chào ${esc(p.name)}, hôm nay mình học gì nhỉ?` : 'Tiếng Anh lớp 1 đến lớp 12, vui như một chuyến đi'}</h1>
  ${me ? `<div class="goal"><svg class="ring" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="21"/><circle class="v" cx="26" cy="26" r="21" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pc)}"/></svg><span>${pc < 1 ? `Hôm nay: ${t} / ${A.GOAL} điểm` : `Đủ mục tiêu: ${t} điểm hôm nay`}</span></div>` : `<p class="say">170 Unit học theo từng phần của sách Global Success: hội thoại, từ vựng, ngữ pháp, nghe, nói, đọc, viết và ôn thi.</p>`}
  <div class="row">${idx ? `<a class="btn sun big" href="${link(last[0], last[1])}">${ic('play')}Học tiếp lớp ${last[0]}, Unit ${last[1]}</a>` : me ? `<a class="btn sun big" href="${link(p.grade)}">${ic('play')}Vào lớp ${p.grade}</a>` : `<button class="btn sun big" id="start">${ic('play')}Bắt đầu học</button>`}</div></div>${A.robot('happy')}</section>
  <section class="lands">${Object.values(A.levels).map(l => `<div class="land ${l.k}"><div class="wrap"><div class="pic">${A.landArt(l.k)}</div><div class="txt"><div><h2>${l.name}</h2><p>${l.note}</p></div><div class="gr">${l.grades.map(g => `<a class="gbtn ${me && p.grade === g ? 'cur' : ''}" href="${link(g)}"><small>Lớp</small><b>${g}</b><small>${A.half(g) * 2} Unit</small></a>`).join('')}</div></div></div></div>`).join('')}</section>
  <section class="band"><div class="wrap sec"><h2>Làm gì tiếp theo?</h2><div class="quick">
  <button class="qk" id="qDue">${img('1f9e0')}<span><b>Ôn từ đến hạn</b>${due ? `${due} từ cần nhắc lại hôm nay` : 'Đánh dấu từ đã thuộc để được nhắc lại đúng lúc'}</span></button>
  <a class="qk" href="#kho-tu">${img('1f4da')}<span><b>Kho từ vựng, ngữ pháp</b>Tra nhanh theo lớp, học kỳ, Unit</span></a>
  <a class="qk" href="#on-thi">${img('1f4dd')}<span><b>Ôn thi</b>Giữa kỳ, cuối kỳ, vào 10, tốt nghiệp</span></a>
  <a class="qk" href="#tai-lieu">${img('1f4c4')}<span><b>Tài liệu của em</b>Tải đề, bài đọc lên để làm bài tập</span></a>${!window.claude && !matchMedia('(display-mode:standalone)').matches && !navigator.standalone ? `<button class="qk" id="qIn">${img('1f4f2')}<span><b>Cài lên điện thoại</b>Mở như một ứng dụng, học được khi mất mạng</span></button>` : ''}</div></div></section>${A.footer()}`;
  $('#start')?.addEventListener('click', () => A.profileForm(true, g => A.go('lop-' + g)));
  $('#qIn')?.addEventListener('click', () => A.install ? A.install() : A.dialog(`<h2>Cài lên điện thoại</h2><p><b>iPhone, iPad (Safari):</b> chạm nút Chia sẻ, chọn “Thêm vào MH chính”.</p><p><b>Android (Chrome):</b> chạm nút ba chấm, chọn “Cài đặt ứng dụng” hoặc “Thêm vào màn hình chính”.</p><p><b>Máy tính (Chrome, Edge):</b> bấm biểu tượng cài đặt ở cuối thanh địa chỉ.</p><div class="row end"><button class="btn" data-close>Đã hiểu</button></div>`));
  $('#qDue').onclick = async () => { const ks = A.due(p); if (!ks.length) return A.toast('Chưa có từ nào đến hạn. Em học thêm từ mới nhé!', '1f4da'); await A.all(); A.quiz({ t: 'Ôn từ đến hạn', q: A.review(ks), back: 'hoc', xp: 3 }); };
}, 'hoc');

/* ---------- Trang lớp ---------- */
const sem = {};
R(/^lop-(\d+)(?:-hk([12]))?$/, (v, m) => {
  const g = Math.min(12, Math.max(1, +m[1])), h = A.half(g), l = A.lv(g); if (m[2]) sem[g] = +m[2]; if (!sem[g]) { const L = A.p().last.split('-'); sem[g] = +L[0] === g && +L[1] > h ? 2 : 1; } const k = sem[g];
  const us = A.index[g - 1].slice(k === 1 ? 0 : h, k === 1 ? h : 2 * h), ks = k === 1 ? ['gk1', 'ck1'] : ['gk2', 'ck2'];
  v.innerHTML = `<header class="ghead ${l}"><div class="wrap"><a class="icb" href="#hoc" aria-label="Về trang chủ" style="background:#fff;color:#17213f">${ic('back')}</a><h1>Tiếng Anh lớp ${g}</h1><div class="seg" role="group" aria-label="Học kỳ"><button aria-pressed="${k === 1}" data-k="1">Học kỳ 1</button><button aria-pressed="${k === 2}" data-k="2">Học kỳ 2</button></div></div></header>
  <section class="band"><div class="wrap"><div class="units">${k === 1 && g >= 3 && g <= 5 ? xcard(`#lop-${g}-khoi-dong`, 'Starter', 'Khởi động', 'Làm quen lại trước Unit 1', '1f680', 'space', A.lsBar(`${g}-0`, A.parts(g, 0).length)) : ''}${us.map(([n, t, vi, sc, em, c]) => `<a class="ucard" href="${link(g, n)}"><div class="cov">${A.scene(sc)}<div class="objs">${em.map(e => img(e)).join('')}</div></div><div class="tx"><div class="u"><span>Unit ${n}, ${c} từ</span>${A.starRow(g, n)}</div><h3>${esc(t)}</h3><p class="mut">${esc(vi)}</p>${A.lsBar(`${g}-${n}`, A.parts(g, n).length)}</div></a>${extraCards(g, n)}`).join('')}</div></div></section>
  <section class="band" style="padding-top:0"><div class="wrap sec"><h2>Ôn thi học kỳ ${k}</h2><div class="exs">${ks.map(x => examCard(g, x)).join('')}</div><div id="ofl"></div></div></section>${A.footer()}`;
  A.offline?.($('#ofl'), g);
  $$('[data-k]', v).forEach(b => b.onclick = () => { sem[g] = +b.dataset.k; A.go(`lop-${g}-hk${b.dataset.k}`); });
  bindExam(v);
}, 'hoc');
const xcard = (h, u, t, d, e, sc, bar = '') => `<a class="ucard xc" href="${h}"><div class="cov">${A.scene(sc)}<div class="objs">${img(e)}</div></div><div class="tx"><div class="u"><span lang="en">${u}</span></div><h3>${t}</h3><p class="mut">${d}</p>${bar}</div></a>`;
const extraCards = (g, n) => (g <= 2 && n % 4 === 2 ? xcard(`#lop-${g}-vui-${(n + 2) / 4}`, 'Fun time', 'Giờ chơi', `Trò chơi với từ của Unit ${n - 1} và ${n}`, '1f3ae', 'party') : '') + A.reviews(g).filter(r => r.b === n).map(r => xcard(`#lop-${g}-on-tap-${r.i}`, `Review ${r.i}`, 'Ôn tập', `Unit ${r.a} đến Unit ${r.b}, theo từng kỹ năng`, '1f3c6', 'stage', A.lsBar(`${g}-r${r.i}`, A.reviewCount(g)))).join('');
const best = (g, k) => { const e = A.p().exams.filter(x => x.g === g && x.k === k); return e.length ? Math.max(...e.map(x => x.s)) : null; };
const examCard = (g, k) => { const [a, b] = A.range(g, k), s = best(g, k), n = g <= 2 ? 10 : g <= 5 ? 20 : 40, mi = g <= 2 ? 15 : g <= 5 ? 30 : g <= 9 ? 60 : 45; return `<div class="exc">${img(k[0] === 'g' ? '1f3af' : '1f3c6')}<h3>${A.kinds[k]}</h3><p class="meta">Unit ${a}–${b}, ${n} câu, ${mi} phút${s !== null ? `<br><b>Điểm cao nhất: ${fmt(s)}</b>` : ''}</p><button class="btn" data-exam="${g}|${k}">Làm đề</button></div>`; };
const fmt = s => (Math.round(s * 100) / 100).toString().replace('.', ','); A.fmt = fmt;
const bindExam = v => $$('[data-exam]', v).forEach(b => b.onclick = () => startExam(...b.dataset.exam.split('|')));
const startExam = async (g, k) => {
  g = +g; const back = location.hash.slice(1) || 'on-thi'; let E; await A.extraData();
  if (k === 'v10') { await Promise.all([7, 8, 9].map(A.grade)); E = A.entrance(); } else if (k === 'tn') { await Promise.all([11, 12].map(A.grade)); E = A.thpt(); } else { await A.grade(g); E = A.exam(g, k); }
  A.quiz({ ...E, exam: 1, back });
};
A.startExam = startExam;

/* ---------- Trang bài học ---------- */
const TB = { 'bai-hoc': ['flag', 'Bài học'], 'tu-vung': ['book', 'Từ vựng'], 'ngu-phap': ['pen', 'Ngữ pháp'], 'ghi-nho': ['pin', 'Ghi nhớ'], 'bai-tap': ['check', 'Bài tập'], 'tro-choi': ['game', 'Trò chơi'] };
const vmode = {};
R(/^lop-(\d+)-unit-(\d+)(?:-(bai-hoc|tu-vung|ngu-phap|ghi-nho|bai-tap|tro-choi)(?:-(\d))?)?$/, async (v, m) => {
  const g = +m[1], n = +m[2], tab = m[3] || 'bai-hoc', part = tab === 'bai-hoc' && m[4] ? m[4] - 1 : undefined; if (!A.index[g - 1]?.[n - 1]) return A.go('hoc'); if (!A['g' + g] || (tab === 'bai-hoc' && !A['b' + g])) wait(v); const [, B] = await Promise.all([A.grade(g), tab === 'bai-hoc' ? A.lessons(g) : 0]); const U = A['g' + g].units[n - 1], p = A.p(); p.last = `${g}-${n}`; A.save(); A.preload(g, n);
  v.innerHTML = `<header class="uhead ${A.lv(g)} ${part !== undefined ? 'mini' : ''}">${part !== undefined ? '' : A.scene(U.sc)}<div class="wrap"><div class="txt"><p class="small"><a href="${link(g)}-hk${n > A.half(g) ? 2 : 1}">Lớp ${g}, học kỳ ${n > A.half(g) ? 2 : 1}</a></p><h1>Unit ${n}: ${esc(U.t)}</h1><p>${esc(U.vi)} ${A.starRow(g, n)}</p></div>${part !== undefined ? '' : `<div class="objs">${U.em.map(e => img(e)).join('')}</div>`}</div></header>
  <nav class="tabs" aria-label="Phần của bài học"><div class="wrap chips">${Object.entries(TB).map(([k, [i, t]]) => `<a class="chip" href="${link(g, n, k)}" ${k === tab ? 'aria-current="page"' : ''}>${ic(i)}${k === 'ngu-phap' && g <= 5 ? 'Mẫu câu' : t}</a>`).join('')}</div></nav><section class="band"><div class="wrap" id="tabc"></div></section>
  <section class="band" style="padding-top:0"><div class="wrap row sp">${n > 1 ? `<a class="btn ghost" href="${link(g, n - 1)}">${ic('back')}Unit ${n - 1}</a>` : '<span></span>'}${n < A.half(g) * 2 ? `<a class="btn ghost" href="${link(g, n + 1)}">Unit ${n + 1}${ic('next')}</a>` : ''}</div></section>`;
  const cur = $('.tabs [aria-current]', v), box = $('.tabs .chips', v); box.scrollLeft = cur.offsetLeft - 20;
  if (tab === 'bai-hoc') { A.lessonView($('#tabc'), { g, n, U, S: B[n].s, parts: A.parts(g, n), id: `${g}-${n}`, base: `lop-${g}-unit-${n}-bai-hoc`, title: `Unit ${n}`, lead: g <= 5 ? 'Học lần lượt từng phần như trong sách.' : 'Các phần đi theo thứ tự của sách giáo khoa.', i: part }); if (part === undefined) A.warm(B[n].s[0].src); return; }
  ({ 'tu-vung': vocab, 'ngu-phap': gram, 'ghi-nho': remember, 'bai-tap': practice, 'tro-choi': games })[tab]($('#tabc'), g, n, U);
}, 'hoc');
const POS = { n: 'danh từ', v: 'động từ', a: 'tính từ', r: 'trạng từ', p: 'giới từ', ph: 'cụm từ', x: '' };
const wcard = (g, n, w, i, where) => { const k = A.wkey(g, w[0]), on = (A.p().words[k]?.b || 0) >= 2; return `<li class="w ${on ? 'done' : ''}">${img(w[4])}<div><span class="en" lang="en">${esc(w[0])}</span> <span class="pos">${POS[w[1]] || ''}</span><div class="ipa">/${w[7]}/</div><div class="vi">${esc(w[3])}</div>${where ? `<a class="small" href="${link(g, n, 'tu-vung')}">Lớp ${g}, Unit ${n}</a>` : w[2] ? '<span class="ext">Từ mở rộng</span>' : ''}</div><div class="act">${A.spk(g, n, 'w', i, '', 'Nghe từ ' + esc(w[0]))}<button class="tick" data-know="${esc(k)}" aria-pressed="${on}" aria-label="Đã thuộc từ ${esc(w[0])}">${ic('check')}</button></div><div class="ex">${A.spk(g, n, 'x', i, 'soft', 'Nghe câu ví dụ')}<div><span lang="en">${esc(w[5])}</span><br><small>${esc(w[6])}</small></div></div></li>`; };
const bindKnow = (r, after) => r.addEventListener('click', e => { const b = e.target.closest('[data-know]'); if (!b) return; const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.closest('.w')?.classList.toggle('done', on); const was = A.p().words[b.dataset.know]; A.know(b.dataset.know, on); if (on) { A.sfx('star'); if (!was?.c) A.addXP(2); } after?.(); });
const starV = (g, n, U) => { const p = A.p(); if (U.w.every(w => (p.words[A.wkey(g, w[0])]?.b || 0) >= 2) && A.star(g, n, 'v')) { A.addXP(15); A.sfx('win'); A.confetti(); A.toast('Thuộc hết từ của Unit, em nhận 1 sao!', '2b50'); } };
const FCOL = ['#ffd84a', '#8fdcff', '#ffb1a1', '#8be3c6', '#d9c8ff'];
function vocab(c, g, n, U) {
  const mode = vmode[A.lv(g)] || (g <= 5 ? 'the' : 'ds'), cnt = () => U.w.filter(w => (A.p().words[A.wkey(g, w[0])]?.b || 0) >= 2).length;
  c.innerHTML = `<div class="sec"><div class="row sp"><div class="chips"><button class="chip" data-m="the" aria-pressed="${mode === 'the'}">${ic('flip')}Lật thẻ</button><button class="chip" data-m="ds" aria-pressed="${mode === 'ds'}">${ic('list')}Danh sách</button></div><p class="mut">Đã thuộc <b id="kn">${cnt()}</b> trên ${U.w.length} từ</p></div><div id="vb"></div></div>`;
  $$('[data-m]', c).forEach(b => b.onclick = () => { vmode[A.lv(g)] = b.dataset.m; vocab(c, g, n, U); });
  const b = $('#vb'), upd = () => { $('#kn').textContent = cnt(); starV(g, n, U); };
  if (mode === 'ds') { b.innerHTML = `<ul class="wl">${U.w.map((w, i) => wcard(g, n, w, i)).join('')}</ul>`; bindKnow(b, upd); return; }
  let i = 0, on = false, q = U.w.map((_, i) => i);
  const draw = () => {
    const w = U.w[q[i]], k = A.wkey(g, w[0]);
    b.innerHTML = `<div class="deck"><div class="prog" role="progressbar" aria-valuemin="0" aria-valuemax="${q.length}" aria-valuenow="${i + 1}"><i style="width:${(i + 1) / q.length * 100}%"></i></div>
    <div class="fc fly" id="fc" role="button" tabindex="0" data-quiet="1" aria-label="Lật thẻ ${esc(w[0])}" style="--fc:${FCOL[i % 5]}"><span class="in"><span class="side a">${img(w[4])}<span class="${g <= 5 ? 'en' : 'vi'}" lang="${g <= 5 ? 'en' : 'vi'}">${esc(g <= 5 ? w[0] : w[3])}</span></span>
    <span class="side b">${img(w[4])}<span class="en" lang="en">${esc(w[0])}</span><span class="ipa">/${w[7]}/</span><span class="vi">${esc(w[3])}</span><span class="ex"><span lang="en">${esc(w[5])}</span><small>${esc(w[6])}</small></span></span></span></div>
    <p class="mut small">${q[i] + 1} trên ${U.w.length}. Chạm vào thẻ để lật.</p><div class="row" style="justify-content:center"><button class="icb" id="pv" aria-label="Thẻ trước" ${i ? '' : 'disabled style="opacity:.35"'}>${ic('back')}</button>${A.spk(g, n, 'w', q[i], '', 'Nghe từ')}<button class="icb" data-say="${g}|${n}|w|${q[i]}" data-slow="1" aria-label="Nghe chậm">${ic('slow')}</button>${A.spk(g, n, 'x', q[i], 'soft', 'Nghe câu ví dụ')}<button class="icb" id="nx" aria-label="Thẻ sau">${ic('next')}</button></div>
    <div class="tf"><button class="btn ghost" id="no">Chưa thuộc</button><button class="btn" id="yes">Đã thuộc</button></div></div>`;
    on = false; const fc = $('#fc'), flip = () => { on = !on; fc.classList.toggle('on', on); A.sfx('flip'); if (on && S.sound) A.say(g, n, 'w', q[i]); };
    fc.onclick = flip; fc.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } };
    let x0 = null; fc.onpointerdown = e => { x0 = e.clientX; }; fc.onpointerup = e => { const d = e.clientX - x0; if (x0 !== null && Math.abs(d) > 60) { fc.onclick = null; d < 0 ? step(1) : i && step(-1); } x0 = null; };
    $('#pv').onclick = () => i && step(-1); $('#nx').onclick = () => step(1);
    $('#yes').onclick = () => { const was = A.p().words[k]; A.know(k, true); A.sfx('star'); if (!was?.c) A.addXP(2); upd(); step(1); }; $('#no').onclick = () => { A.know(k, false); q.push(q[i]); if (q.length > U.w.length * 3) q.pop(); upd(); step(1); };
  };
  const step = d => { i += d; if (i >= q.length) { A.sfx('win'); A.confetti(80); b.innerHTML = `<div class="empty">${A.robot('wow')}<h2>Em đã lật hết ${U.w.length} thẻ</h2><p class="mut">Đã thuộc ${cnt()} từ. Làm bài tập để nhớ lâu hơn nhé.</p><div class="row" style="justify-content:center"><button class="btn ghost" id="again">Lật lại từ đầu</button><a class="btn" href="${link(g, n, 'bai-tap')}">Làm bài tập</a></div></div>`; $('#again').onclick = () => { i = 0; q = U.w.map((_, i) => i); draw(); }; return; } draw(); };
  draw();
}
const gramHTML = (g, n, U) => U.gr.map((x, a) => `<article class="gp"><h2>${esc(x.t)}</h2><ul class="fm">${x.f.map(f => `<li>${bold(f)}</li>`).join('')}</ul>${x.note.length ? `<ul class="note">${x.note.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}<ul class="exl">${x.ex.map((e, b) => `<li>${A.spk(g, n, 'g', a + '.' + b, 'soft', 'Nghe ví dụ')}<span><span lang="en">${esc(e[0])}</span><small>${esc(e[1])}</small></span></li>`).join('')}</ul></article>`).join('');
A.gramHTML = gramHTML;
function gram(c, g, n, U) { c.innerHTML = `<div class="gr2" style="max-width:820px;margin:auto">${gramHTML(g, n, U)}<div class="row"><a class="btn" href="${link(g, n, 'bai-tap')}">Luyện tập ngay</a><a class="btn ghost" href="#so-tay">Mở sổ tay các thì</a></div></div>`; }
function remember(c, g, n, U) {
  const id = `r${g}-${n}`, p = A.p(), R0 = (p.rem = p.rem || {})[id] || [];
  c.innerHTML = `<div class="sec"><h2 class="center">Ghi nhớ của Unit ${n}</h2><ul class="memo">${U.rem.map((r, i) => `<li><button class="tick" data-r="${i}" aria-pressed="${!!R0[i]}" aria-label="Em đã nhớ">${ic('check')}</button><span>${esc(r)}</span></li>`).join('')}</ul>
  <div class="ph" style="width:100%">${img('1f524')}<div><b>Phát âm</b><p>${U.ph.map(([l, w]) => esc(l) + (l.length < 30 && w.length ? ': ' + w.map(esc).join(', ') : '')).join('<br>')}</p></div></div>
  <div class="ph" style="width:100%">${img('1f4cc')}<div><b>Từ khoá của bài</b><p lang="en">${U.w.filter(w => !w[2]).map(w => esc(w[0])).join(', ')}</p></div></div></div>`;
  $$('[data-r]', c).forEach(b => b.onclick = () => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); R0[b.dataset.r] = on ? 1 : 0; p.rem[id] = R0; A.save(); if (on) { A.sfx('star'); if (U.rem.every((_, i) => R0[i])) A.toast('Em nhớ hết rồi, giỏi quá!', '1f4aa'); } });
}
function practice(c, g, n, U) {
  const b = A.p().best[`${g}-${n}`];
  c.innerHTML = `<div class="exc" style="max-width:620px;margin:auto">${img('1f4dd')}<h2>Bài tập Unit ${n}</h2><p class="meta">Mỗi lần làm, ứng dụng trộn câu hỏi khác nhau. Đúng từ 70% là em nhận một sao.${b !== undefined ? `<br><b>Kết quả tốt nhất: ${b}%</b>` : ''}</p><button class="btn big" id="go">${ic('play')}Bắt đầu</button></div>`;
  $('#go').onclick = () => A.quiz({ t: `Bài tập Unit ${n}`, q: A.practice(g, n), g, u: n, back: `lop-${g}-unit-${n}-bai-tap` });
}
function games(c, g, n) { c.innerHTML = `<div class="games">${A.games.map(([k, t, d, e]) => `<button class="gcard" data-game="${k}">${img(e)}<b>${t}</b><span>${d}</span></button>`).join('')}</div>`; $$('[data-game]', c).forEach(b => b.onclick = () => A.game(b.dataset.game, g, n)); }

/* ---------- Kho từ vựng & ngữ pháp ---------- */
const F = { g: '', k: '', u: '', q: '', t: 'tu', n: 40 };
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
R(/^kho-(tu|ngu-phap)$/, async (v, m) => {
  F.t = m[1]; if (!A.g12 || !A.g1) wait(v); await A.all(); if (F.g === '') F.g = String(A.p().grade); A.gc = +F.g || A.p().grade;
  const tot = A.index.flat().reduce((s, u) => s + u[5], 0);
  v.innerHTML = `<section class="band"><div class="wrap sec"><h1>${F.t === 'tu' ? 'Kho từ vựng' : 'Kho ngữ pháp, mẫu câu'}</h1><p class="mut">${F.t === 'tu' ? `${tot.toLocaleString('vi-VN')} từ và cụm từ của 170 Unit, có hình, tiếng và ví dụ.` : 'Công thức, cách dùng và ví dụ của từng Unit.'}</p>
  <div class="chips"><a class="chip" href="#kho-tu" ${F.t === 'tu' ? 'aria-current="page"' : ''}>${ic('book')}Từ vựng</a><a class="chip" href="#kho-ngu-phap" ${F.t !== 'tu' ? 'aria-current="page"' : ''}>${ic('pen')}Ngữ pháp</a><a class="chip" href="#so-tay">${ic('star')}Sổ tay</a></div>
  <div style="display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr))"><input id="fq" type="search" placeholder="Tìm tiếng Anh hoặc tiếng Việt" aria-label="Tìm kiếm" value="${esc(F.q)}" style="grid-column:1/-1"><select id="fg" aria-label="Lớp"><option value="0">Mọi lớp</option>${Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}">Lớp ${i + 1}</option>`).join('')}</select><select id="fk" aria-label="Học kỳ"><option value="">Cả năm</option><option value="1">Học kỳ 1</option><option value="2">Học kỳ 2</option></select><select id="fu" aria-label="Unit"></select></div><p id="fc0" class="mut" role="status"></p><div id="fl"></div></div></section>${A.footer()}`;
  const units = () => { const g = +F.g; $('#fu').innerHTML = '<option value="">Mọi Unit</option>' + (g ? A.index[g - 1].filter(u => !F.k || (u[0] > A.half(g)) === (F.k === '2')).map(u => `<option value="${u[0]}">Unit ${u[0]}: ${esc(u[1])}</option>`).join('') : ''); $('#fu').value = F.u; if ($('#fu').value !== F.u) { F.u = ''; $('#fu').value = ''; } };
  const draw = () => {
    const q = norm(F.q.trim()), g0 = +F.g, L = [];
    for (let g = 1; g <= 12; g++) if (!g0 || g === g0) for (const U of A['g' + g].units) { if (F.k && (U.n > A.half(g)) !== (F.k === '2')) continue; if (F.u && U.n !== +F.u) continue; if (F.t === 'tu') U.w.forEach((w, i) => { if (!q || norm(w[0]).includes(q) || norm(w[3]).includes(q)) L.push([g, U, w, i, q ? (norm(w[0]) === q ? 0 : norm(w[0]).startsWith(q) ? 1 : 2) : 0]); }); else if (!q || U.gr.some(x => norm(x.t + ' ' + x.f.join(' ') + ' ' + x.note.join(' ')).includes(q)) || norm(U.t).includes(q)) L.push([g, U]); }
    if (q && F.t === 'tu') L.sort((a, b) => a[4] - b[4]);
    $('#fc0').textContent = L.length ? `${L.length} kết quả` : 'Không tìm thấy. Em thử từ khác hoặc chọn lại lớp nhé.';
    const s = L.slice(0, F.t === 'tu' ? F.n : Math.ceil(F.n / 4));
    $('#fl').innerHTML = (F.t === 'tu' ? `<ul class="wl">${s.map(([g, U, w, i]) => wcard(g, U.n, w, i, 1)).join('')}</ul>` : `<div class="two">${s.map(([g, U]) => `<div class="sec"><p class="mut"><a href="${link(g, U.n, 'ngu-phap')}">Lớp ${g}, Unit ${U.n}: ${esc(U.t)}</a></p>${gramHTML(g, U.n, U)}</div>`).join('')}</div>`) + (L.length > s.length ? '<div class="center" style="margin-top:18px"><button class="btn ghost" id="more">Xem thêm</button></div>' : '');
    $('#more')?.addEventListener('click', () => { F.n += 40; draw(); });
  };
  $('#fg').value = F.g; $('#fk').value = F.k; units(); draw(); bindKnow($('#fl'));
  $('#fg').onchange = e => { F.g = e.target.value; A.gc = +F.g || A.gc; F.u = ''; F.n = 40; units(); draw(); }; $('#fk').onchange = e => { F.k = e.target.value; F.n = 40; units(); draw(); }; $('#fu').onchange = e => { F.u = e.target.value; F.n = 40; draw(); };
  let t; $('#fq').oninput = e => { F.q = e.target.value; F.n = 40; if (F.q && F.g !== '0' && F.q.length === 1) { } clearTimeout(t); t = setTimeout(draw, 180); };
}, 'kho');

/* ---------- Sổ tay ---------- */
R(/^so-tay$/, async v => {
  const E = await A.extraData(), sayE = (k, t) => `data-ex="${k}" data-t="${esc(t)}"`;
  v.innerHTML = `<section class="band"><div class="wrap sec"><h1>Sổ tay tiếng Anh</h1><div class="chips"><a class="chip" href="#kho-tu">${ic('book')}Từ vựng</a><a class="chip" href="#kho-ngu-phap">${ic('pen')}Ngữ pháp</a><a class="chip" href="#so-tay" aria-current="page">${ic('star')}Sổ tay</a></div>
  <h2 style="margin-top:14px">Các thì thường gặp</h2><div class="tens">${E.tenses.map((t, i) => `<article class="ten"><div><h3>${t.vi}</h3><p class="mut" lang="en">${t.t}</p></div>${A.tense(t.tl)}<p>${esc(t.use)}</p><ul class="fm">${t.f.map(f => `<li>${esc(f)}</li>`).join('')}</ul><p class="small"><b>Dấu hiệu:</b> ${esc(t.sig)}</p><ul class="exl">${t.ex.map((e, j) => `<li><button class="spk soft" ${sayE(`t${i}.${j}`, e[0])} aria-label="Nghe ví dụ">${ic('sound')}</button><span><span lang="en">${esc(e[0])}</span><small>${esc(e[1])}</small></span></li>`).join('')}</ul></article>`).join('')}</div></div></section>
  <section class="band" style="background:var(--soft)"><div class="wrap sec"><h2>Bảng phiên âm quốc tế</h2><p class="mut">Chạm vào âm để nghe từ mẫu.</p><h3>Nguyên âm</h3><div class="ipag">${E.ipa.slice(0, 20).map((x, i) => ipaB(x, i)).join('')}</div><h3>Phụ âm</h3><div class="ipag">${E.ipa.slice(20).map((x, i) => ipaB(x, i + 20)).join('')}</div></div></section>
  <section class="band"><div class="wrap sec"><h2>Động từ bất quy tắc</h2><input type="search" id="irq" placeholder="Tìm động từ" aria-label="Tìm động từ" style="max-width:420px"><table class="tbl"><thead><tr><th>Nguyên thể</th><th>Quá khứ</th><th>Phân từ hai</th><th><span class="sr">Nghe</span></th></tr></thead><tbody id="irb"></tbody></table></div></section>${A.footer()}`;
  function ipaB(x, i) { return `<button ${sayE('i' + i, x[1])} aria-label="Âm ${x[0]}, từ mẫu ${x[1]}"><span class="s">${x[0]}</span><b lang="en">${x[1]}</b><small>${x[2]}</small></button>`; }
  const dr = q => { $('#irb').innerHTML = E.irr.map((r, i) => [r, i]).filter(([r]) => !q || norm(r.join(' ')).includes(norm(q))).map(([r, i]) => `<tr lang="en"><td>${r[0]}<br><small class="mut" lang="vi" style="font-weight:400">${r[3]}</small></td><td>${r[1]}</td><td>${r[2]}</td><td><button class="spk soft" ${sayE('v' + i, r.slice(0, 3).join(', '))} aria-label="Nghe ${r[0]}">${ic('sound')}</button></td></tr>`).join('') || '<tr><td colspan="4">Không có động từ này trong bảng.</td></tr>'; };
  dr(''); $('#irq').oninput = e => dr(e.target.value.trim());
  v.firstElementChild.parentElement.onclick = e => { const b = e.target.closest('[data-ex]'); if (b) A.play(A.extraAu(), E.au[b.dataset.ex] || 0, b.dataset.t, { btn: b }); };
}, 'kho');

/* ---------- Ôn thi ---------- */
let eg = 0;
R(/^on-thi$/, v => {
  const p = A.p(); eg = eg || p.grade; const D = S.draft && S.draft.pid === p.id ? S.draft : null, H = p.exams.slice(-8).reverse();
  v.innerHTML = `<section class="band"><div class="wrap sec"><h1>Ôn thi</h1><p class="mut" style="max-width:62ch">Đề được ghép mới từ kho câu hỏi mỗi lần làm, chấm điểm 10 và có lời giải. Đây là đề luyện tập do ứng dụng tạo, không phải đề chính thức.</p>
  ${D ? `<div class="exc">${img('23f0')}<h3>Em đang làm dở: ${esc(D.t)}</h3><p class="meta">Đã trả lời ${D.ans.filter(x => x !== null && x !== undefined).length} trên ${D.q.length} câu</p><div class="row" style="grid-column:1/-1"><button class="btn" id="res">Làm tiếp</button><button class="btn ghost" id="drop">Bỏ đề này</button></div></div>` : ''}
  <div class="chips" id="eg" role="group" aria-label="Chọn lớp">${Array.from({ length: 12 }, (_, i) => `<button class="chip" data-eg="${i + 1}" aria-pressed="${eg === i + 1}">Lớp ${i + 1}</button>`).join('')}</div>
  <div class="two"><div class="sec"><h2>Học kỳ 1</h2>${examCard(eg, 'gk1')}${examCard(eg, 'ck1')}</div><div class="sec"><h2>Học kỳ 2</h2>${examCard(eg, 'gk2')}${examCard(eg, 'ck2')}</div></div>
  <h2 style="margin-top:20px">Luyện thi chuyển cấp</h2><div class="exs">${[['9|v10', '1f680', 'Luyện thi vào lớp 10', '40 câu, 60 phút. Ngữ âm, từ vựng, ngữ pháp, đọc hiểu, viết câu.', best(9, 'v10')], ['12|tn', '1f393', 'Luyện thi tốt nghiệp THPT', '40 câu, 50 phút. Tập trung đọc hiểu, từ vựng theo ngữ cảnh, ngữ pháp.', best(12, 'tn')]].map(([k, e, t, d, s]) => `<div class="exc">${img(e)}<h3>${t}</h3><p class="meta">${d}${s !== null ? `<br><b>Điểm cao nhất: ${fmt(s)}</b>` : ''}</p><button class="btn" data-exam="${k}">Làm đề</button></div>`).join('')}</div>
  <h2 style="margin-top:20px">Bài đã làm</h2>${H.length ? `<table class="tbl"><thead><tr><th>Đề</th><th>Ngày</th><th class="n">Điểm</th></tr></thead><tbody>${H.map(e => `<tr><td>${esc(e.t)}</td><td>${e.d.split('-').reverse().slice(0, 2).join('/')}</td><td class="n"><b>${fmt(e.s)}</b></td></tr>`).join('')}</tbody></table>` : '<p class="mut">Chưa có bài nào. Em chọn một đề ở trên để bắt đầu.</p>'}</div></section>${A.footer()}`;
  $$('[data-eg]', v).forEach(b => b.onclick = () => { eg = +b.dataset.eg; const x = $('#eg').scrollLeft, y = scrollY; A.route().then(() => { $('#eg').scrollLeft = x; scrollTo(0, y); }); }); const c = $('[data-eg][aria-pressed=true]', v); $('#eg').scrollLeft = c.offsetLeft - 80;
  bindExam(v); $('#res')?.addEventListener('click', () => A.quiz({ ...D, resume: 1, exam: 1, back: 'on-thi' })); $('#drop')?.addEventListener('click', () => { S.draft = null; A.save(); A.route(); });
}, 'thi');

/* ---------- Điểm số ---------- */
R(/^diem-so$/, async v => {
  const p = A.p(), L = A.level(p.xp), days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return [['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][d.getDay()], p.days[A.day(d)] || 0]; }), mx = Math.max(A.GOAL, ...days.map(d => d[1])), ex = p.exams.slice(-10), weak = Object.entries(p.words).filter(([, w]) => w.w > 0 && w.b < 3).sort((a, b) => b[1].w - a[1].w).slice(0, 8);
  if (weak.length) await Promise.all([...new Set(weak.map(([k]) => +k.split('/')[0]))].map(A.grade));
  const rank = [...S.profiles].sort((a, b) => b.xp - a.xp);
  v.innerHTML = `<section class="prof band"><div class="wrap"><div class="me">${img(p.av)}<div style="flex:1;display:grid;gap:8px"><h1>${esc(p.name)}</h1><p><b>Cấp ${L.l}: ${A.rank(L.l)}</b></p><div class="prog"><i style="width:${L.left / L.need * 100}%"></i></div><p class="small">Còn ${L.need - L.left} điểm nữa để lên cấp ${L.l + 1}</p></div></div><div class="nums"><div><b>${p.xp}</b><span>điểm</span></div><div><b>${A.streak(p)}</b><span>ngày liền</span></div><div><b>${A.known(p)}</b><span>từ đã thuộc</span></div><div><b>${A.starCount(p)}</b><span>sao</span></div></div></div></section>
  <section class="band"><div class="wrap two"><div class="sec"><h2>Bảy ngày qua</h2><div class="week">${days.map(([d, x]) => `<div><b>${x || ''}</b><i class="c ${x >= A.GOAL ? 'on' : ''}" style="height:${Math.max(4, x / mx * 70)}%${x && x < A.GOAL ? ';background:var(--sea)' : ''}"></i><span>${d}</span></div>`).join('')}</div><p class="mut small">Cột vàng là ngày đạt mục tiêu ${A.GOAL} điểm.</p></div>
  <div class="sec"><h2>Điểm các bài thi</h2>${ex.length ? `<div class="hist">${ex.map(e => `<div title="${esc(e.t)}">${fmt(e.s)}<i class="${e.s >= 8 ? 'hi' : e.s < 5 ? 'lo' : ''}" style="height:${Math.max(3, e.s * 8.2)}%"></i></div>`).join('')}</div><p class="mut small">Mười bài gần nhất, bài mới nhất ở bên phải: ${esc(ex[ex.length - 1].t)}.</p>` : `<p class="mut">Làm một đề để thấy điểm ở đây.</p><div><a class="btn" href="#on-thi">Chọn đề thi</a></div>`}</div></div></section>
  <section class="band" style="padding-top:0"><div class="wrap sec"><h2>Huy hiệu</h2><ul class="bdg">${A.badges.map(([k, e, n, d]) => `<li class="${p.badges[k] ? '' : 'off'}">${img(e)}<b>${n}</b><span class="mut">${d}</span></li>`).join('')}</ul></div></section>
  <section class="band" style="padding-top:0"><div class="wrap two"><div class="sec"><h2>Từ hay nhầm</h2>${weak.length ? `<ul class="ppl">${weak.map(([k, w]) => { const x = A.find(k); return x ? `<li>${img(x.im)}<div style="flex:1"><b lang="en">${esc(x.en)}</b><div class="mut">${esc(x.vi)}, nhầm ${w.w} lần</div></div>${A.spk(x.g, x.u, 'w', x.i)}</li>` : ''; }).join('')}</ul><button class="btn" id="rw">Ôn các từ này</button>` : '<p class="mut">Chưa có từ nào. Khi em chọn sai, từ đó sẽ nằm ở đây để ôn lại.</p>'}</div>
  <div class="sec"><h2>Bảng xếp hạng trên máy này</h2>${rank.length ? `<ul class="ppl">${rank.map((x, i) => `<li class="${x.id === p.id ? 'cur' : ''}">${img(x.av)}<div style="flex:1"><b>${i + 1}. ${esc(x.name)}</b><div class="mut">Lớp ${x.grade}, ${x.xp} điểm</div></div>${x.id === p.id ? '' : `<button class="btn ghost" data-sw="${x.id}">Chọn</button>`}<button class="icb" data-del="${x.id}" aria-label="Xoá hồ sơ ${esc(x.name)}">${ic('trash')}</button></li>`).join('')}</ul>` : '<p class="mut">Tạo hồ sơ để lưu điểm lâu dài.</p>'}<button class="btn" id="add">${ic('plus')}Thêm học sinh</button>
  <details><summary style="min-height:44px;cursor:pointer;font-weight:600;padding:10px 0">Chuyển điểm sang máy khác</summary><div class="sec"><p class="mut small">Điểm chỉ nằm trên máy này. Chép mã dưới đây, dán vào ứng dụng ở máy mới rồi bấm Khôi phục.</p><textarea id="bk" aria-label="Mã sao lưu" spellcheck="false"></textarea><div class="row"><button class="btn ghost" id="bk1">${ic('copy')}Chép mã của máy này</button><button class="btn ghost" id="bk2">Khôi phục</button></div></div></details></div></div></section>${A.footer()}`;
  $('#add').onclick = () => A.profileForm(false); $('#rw')?.addEventListener('click', () => A.quiz({ t: 'Ôn từ hay nhầm', q: A.review(weak.map(w => w[0])), back: 'diem-so', xp: 3 }));
  $$('[data-sw]', v).forEach(b => b.onclick = () => { S.cur = b.dataset.sw; eg = 0; F.g = ''; A.save(); A.bar(); A.route(); });
  $$('[data-del]', v).forEach(b => b.onclick = async () => { const x = S.profiles.find(q => q.id === b.dataset.del); if (await A.confirm(`Xoá hồ sơ ${x.name}?`, 'Toàn bộ điểm, sao và huy hiệu của bạn này trên máy sẽ mất.', 'Xoá')) { S.profiles = S.profiles.filter(q => q !== x); if (S.cur === x.id) S.cur = S.profiles[0]?.id || ''; A.save(); A.bar(); A.route(); } });
  $('#bk1').onclick = () => { const t = btoa(unescape(encodeURIComponent(JSON.stringify(S.profiles)))); $('#bk').value = t; $('#bk').select(); navigator.clipboard?.writeText(t).then(() => A.toast('Đã chép mã sao lưu', '2705'), () => A.toast('Em bôi đen mã rồi chép nhé', '1f4cc')); };
  $('#bk2').onclick = async () => { let d; try { d = JSON.parse(decodeURIComponent(escape(atob($('#bk').value.trim()))), (k, v) => typeof v === 'string' ? v.replace(/[<>"&]/g, '') : v); if (!Array.isArray(d) || !d.every(x => x.id && x.words && x.stars)) throw 0; } catch { return A.toast('Mã chưa đúng, em dán lại đủ mã nhé'); } const add = d.filter(x => !S.profiles.some(y => y.id === x.id)), over = d.length - add.length; if (over && !await A.confirm('Thay hồ sơ trùng?', `${over} hồ sơ đã có trên máy này sẽ được thay bằng bản trong mã.`, 'Thay')) return; for (const x of d) { const p2 = { days: {}, badges: {}, exams: [], best: {}, games: 0, last: '', xp: 0, ...x, name: String(x.name).slice(0, 18), av: A.avatars.includes(x.av) ? x.av : A.avatars[0], grade: Math.min(12, Math.max(1, +x.grade || 1)), xp: +x.xp || 0 }; const i = S.profiles.findIndex(y => y.id === x.id); i < 0 ? S.profiles.push(p2) : S.profiles[i] = p2; } S.cur = d[0]?.id || S.cur; A.save(); A.bar(); A.route(); A.toast('Đã khôi phục điểm', '2705'); };
}, 'diem');

/* ---------- Giới thiệu ---------- */
R(/^hoc-vien-agi$/, v => { v.innerHTML = `<header class="uhead pt">${A.scene('school')}<div class="wrap"><div class="txt">${A.logo(72, 1)}<div><h1>Học viện AGI</h1><p>Đào tạo AI Marketing &amp; Chuyển đổi số</p></div></div><div class="objs"><div style="width:min(150px,30vw)">${A.robot('wow')}</div></div></div></header>
  <section class="band"><div class="wrap two"><div class="sec"><h2>${SLOGAN.replace(" – ", " –<br>")}</h2><p>AGI English là ứng dụng học và ôn thi tiếng Anh dành cho học sinh lớp 1 đến lớp 12, do Học viện AGI giới thiệu. Mỗi Unit đi theo thứ tự các phần trong sách: nghe hội thoại và đóng vai, học từ và ngữ pháp, luyện đọc, nghe, nói, viết, làm dự án. Sau vài Unit có một bài ôn tập, cuối học kỳ có đề luyện.</p><p>Điểm số, bài viết và tài liệu của em chỉ nằm trên máy này. Giọng em thu không gửi đi đâu và bị xoá khi rời trang.</p></div>
  <div class="sec"><h2>Nội dung bài học</h2><p>Tên Unit, các phần của bài, chủ điểm từ vựng, phát âm và ngữ pháp bám theo khung sách Tiếng Anh Global Success đang dùng trong trường phổ thông. Hội thoại, bài đọc, bài nghe và bài tập được soạn riêng cho ứng dụng, không chép từ sách.</p><p>Ứng dụng không phải sản phẩm của Nhà xuất bản Giáo dục Việt Nam. Thầy cô và phụ huynh nên đối chiếu với sách của trường khi ôn thi.</p><p class="mut small">Hình 3D: Fluent Emoji của Microsoft (giấy phép MIT). Cờ: flag-icons (MIT). Phông chữ: Baloo 2, Be Vietnam Pro, Noto Sans (OFL). Giọng đọc tạo bằng mô hình Kokoro (Apache 2.0).</p></div></div></section>${A.footer()}`; }, '');
})();
