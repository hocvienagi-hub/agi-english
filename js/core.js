/* Lõi: tiện ích, lưu điểm, âm thanh, hiệu ứng, điều hướng */
(() => {
const A = window.AGI = window.AGI || {};
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
Object.assign(A, { $, $$, esc, shuffle, pick, calm, day });

/* ---------- Cấp học ---------- */
A.levels = {
  th: { k: 'th', name: 'Tiểu học', grades: [1, 2, 3, 4, 5], note: 'Học qua hình, tiếng và trò chơi' },
  cs: { k: 'cs', name: 'Trung học cơ sở', grades: [6, 7, 8, 9], note: 'Nắm chắc ngữ pháp, sẵn sàng thi vào 10' },
  pt: { k: 'pt', name: 'Trung học phổ thông', grades: [10, 11, 12], note: 'Đọc hiểu, từ vựng và luyện đề' }
};
A.lv = g => g <= 5 ? 'th' : g <= 9 ? 'cs' : 'pt';
A.half = g => g <= 2 ? 8 : g <= 5 ? 10 : g <= 9 ? 6 : 5;
A.kinds = { gk1: 'Giữa học kỳ 1', ck1: 'Cuối học kỳ 1', gk2: 'Giữa học kỳ 2', ck2: 'Cuối học kỳ 2' };
A.range = (g, k) => { const h = A.half(g), m = Math.ceil(h / 2); return { gk1: [1, m], ck1: [1, h], gk2: [h + 1, h + m], ck2: [h + 1, h * 2] }[k]; };

/* ---------- Nạp dữ liệu ---------- */
const loading = {};
A.script = src => loading[src] || (loading[src] = new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { delete loading[src]; no(new Error(src)); }; document.head.append(s); }));
A.grade = async g => { if (!A['g' + g]) await A.script(`data/g${g}.js`); return A['g' + g]; };
A.all = async () => { await Promise.all(Array.from({ length: 12 }, (_, i) => A.grade(i + 1))); };
A.extraAu = () => 'audio/so-tay.mp3?v=' + (A.extra?.v || '');
A.extraData = async () => { if (!A.extra) await A.script('data/extra.js'); return A.extra; };

/* ---------- Lưu trên máy ---------- */
const KEY = 'agi-english-v1';
const avatars = ['1f98a', '1f43c', '1f430', '1f42f', '1f438', '1f981', '1f428', '1f419', '1f984', '1f435', '1f436', '1f427'];
const fresh = (name, av, grade) => ({ id: 'p' + Date.now().toString(36), name, av, grade, xp: 0, words: {}, stars: {}, exams: [], days: {}, badges: {}, last: '', games: 0, best: {}, ls: {}, wr: {} });
let S;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch { }
if (!S || !Array.isArray(S.profiles)) S = { profiles: [], cur: '', sound: true, draft: null };
let mem = false;
A.save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); mem = false; } catch { mem = true; } };
A.S = S; A.avatars = avatars;
A.memOnly = () => mem;
A.me = () => S.profiles.find(p => p.id === S.cur) || null;
A.addProfile = (n, a, g) => { const p = fresh(n, a, g); if (!S.profiles.length && guest.xp) Object.assign(p, JSON.parse(JSON.stringify(guest)), { id: p.id, name: n, av: a, grade: g }); S.profiles.push(p); S.cur = p.id; A.save(); return p; };
const guest = fresh('Bạn học', avatars[0], 3);
A.p = () => A.me() || guest;

/* ---------- Điểm, cấp độ, chuỗi ngày, huy hiệu ---------- */
A.level = xp => { let l = 1, need = 100, left = xp; while (left >= need) { left -= need; l++; need = 100 + (l - 1) * 40; } return { l, left, need }; };
A.ranks = ['Mầm xanh', 'Bạn nhỏ tò mò', 'Nhà thám hiểm', 'Thợ săn từ vựng', 'Người kể chuyện', 'Thuyền trưởng', 'Nhà thông thái', 'Phi hành gia', 'Đại sứ ngôn ngữ', 'Huyền thoại AGI'];
A.rank = l => A.ranks[Math.min(A.ranks.length - 1, Math.floor((l - 1) / 2))];
A.GOAL = 50;
A.streak = p => { let n = 0; const d = new Date(); if (!p.days[day(d)]) d.setDate(d.getDate() - 1); while (p.days[day(d)]) { n++; d.setDate(d.getDate() - 1); } return n; };
A.known = p => Object.values(p.words).filter(w => w.b >= 2).length;
A.starCount = p => Object.values(p.stars).reduce((s, u) => s + (u.v ? 1 : 0) + (u.b ? 1 : 0) + (u.t ? 1 : 0), 0);
A.badges = [
  ['first', '1f388', 'Bước đầu tiên', 'Nhận điểm lần đầu', p => p.xp > 0],
  ['w20', '1f4da', 'Túi từ 20', 'Thuộc 20 từ', p => A.known(p) >= 20],
  ['w100', '1f9e0', 'Trí nhớ siêu đẳng', 'Thuộc 100 từ', p => A.known(p) >= 100],
  ['w300', '1f48e', 'Kho báu 300 từ', 'Thuộc 300 từ', p => A.known(p) >= 300],
  ['s3', '1f525', 'Ba ngày liền', 'Học 3 ngày liên tiếp', p => A.streak(p) >= 3],
  ['s7', '26a1', 'Một tuần bền bỉ', 'Học 7 ngày liên tiếp', p => A.streak(p) >= 7],
  ['s30', '1f680', 'Ba mươi ngày', 'Học 30 ngày liên tiếp', p => A.streak(p) >= 30],
  ['st10', '1f31f', 'Mười ngôi sao', 'Gom đủ 10 sao Unit', p => A.starCount(p) >= 10],
  ['st30', '1f308', 'Bầu trời sao', 'Gom đủ 30 sao Unit', p => A.starCount(p) >= 30],
  ['g10', '1f3ae', 'Cao thủ trò chơi', 'Thắng 10 ván trò chơi', p => p.games >= 10],
  ['l1', '1f4d6', 'Trọn một bài', 'Học xong mọi phần của một Unit', p => A.unitDone(p) >= 1],
  ['l10', '1f3d4', 'Mười bài trọn vẹn', 'Học xong mọi phần của 10 Unit', p => A.unitDone(p) >= 10],
  ['e8', '1f3c5', 'Điểm giỏi', 'Đạt từ 8 điểm một bài thi', p => p.exams.some(e => e.s >= 8)],
  ['e10', '1f3c6', 'Điểm 10 tuyệt đối', 'Đạt 10 điểm một bài thi', p => p.exams.some(e => e.s >= 10)]
];
A.addXP = n => {
  if (!n) return; const p = A.p(), a = A.level(p.xp).l, t = day(), was = p.days[t] || 0;
  p.xp += n; p.days[t] = was + n; const b = A.level(p.xp).l; A.save(); A.bar();
  if (b > a) setTimeout(() => { A.sfx('win'); A.confetti(); A.toast(`Lên cấp ${b}: ${A.rank(b)}`, '1f31f'); }, 500);
  else if (was < A.GOAL && was + n >= A.GOAL) setTimeout(() => { A.sfx('star'); A.toast('Xong mục tiêu hôm nay rồi!', '1f3af'); }, 500);
  A.checkBadges();
};
A.checkBadges = () => { const p = A.p(); let i = 0; for (const [k, im, n, , f] of A.badges) if (!p.badges[k] && f(p)) { p.badges[k] = day(); setTimeout(() => A.toast(`Huy hiệu mới: ${n}`, im), 1400 + 1500 * i++); } if (i) A.save(); };
/* Lặp lại ngắt quãng: hộp 0-5 */
const GAP = [0, 1, 2, 4, 8, 16];
A.wkey = (g, en) => g + '/' + en;
A.mark = (k, ok, soft) => { const p = A.p(), w = p.words[k] || (p.words[k] = { b: 0, c: 0, w: 0 }); if (ok) { w.c++; w.b = Math.min(5, soft ? Math.max(w.b, 1) : w.b + 1); } else { w.w++; w.b = Math.max(0, w.b - 1); } const d = new Date(); d.setDate(d.getDate() + GAP[w.b]); w.t = day(d); A.save(); };
A.know = (k, on) => { const p = A.p(); if (on) { const was = p.words[k]; p.words[k] = { b: Math.max(2, was?.b || 0), c: (was?.c || 0) + 1, w: was?.w || 0 }; const d = new Date(); d.setDate(d.getDate() + 2); p.words[k].t = day(d); } else if (p.words[k]) p.words[k].b = 0; A.save(); };
A.star = (g, u, k) => { const p = A.p(), id = g + '-' + u, s = p.stars[id] || (p.stars[id] = {}); if (s[k]) return false; s[k] = 1; A.save(); A.checkBadges(); return true; };
A.stars = (g, u) => { const s = A.p().stars[g + '-' + u] || {}; return ['v', 'b', 't'].map(k => !!s[k]); };
A.starRow = (g, u) => { const s = A.stars(g, u), n = s.filter(Boolean).length; return `<span class="stars" role="img" aria-label="${n} trên 3 sao">${s.map(x => `<svg viewBox="0 0 24 24" class="${x ? 'on' : ''}"><path d="m12 2.500 2.900 6 6.600.9-4.800 4.600 1.200 6.500-5.900-3.200-5.900 3.200 1.200-6.500L2.500 9.400l6.600-.9z"/></svg>`).join('')}</span>`; };

/* ---------- Hiệu ứng âm thanh ---------- */
let ac;
const ctx = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch { } return ac; };
const tone = (f, t, d, type = 'sine', v = .16, to) => { const c = ac, o = c.createOscillator(), g = c.createGain(), s = c.currentTime + t; o.type = type; o.frequency.setValueAtTime(f, s); if (to) o.frequency.exponentialRampToValueAtTime(to, s + d); g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v, s + .012); g.gain.exponentialRampToValueAtTime(.001, s + d); o.connect(g).connect(c.destination); o.start(s); o.stop(s + d + .02); };
const FX = {
  tap: () => tone(520, 0, .07, 'triangle', .08, 700), flip: () => { tone(300, 0, .12, 'triangle', .1, 720); },
  pop: () => { tone(420, 0, .1, 'sine', .22, 1100); tone(1500, .05, .06, 'sine', .08); }, drop: () => tone(380, 0, .09, 'triangle', .12, 250),
  right: () => { tone(660, 0, .14, 'triangle', .17); tone(990, .1, .26, 'triangle', .17); }, wrong: () => { tone(260, 0, .18, 'sine', .18, 200); tone(190, .14, .26, 'sine', .16, 150); },
  star: () => [880, 1175, 1568].forEach((f, i) => tone(f, i * .08, .3, 'sine', .12)), tick: () => tone(900, 0, .04, 'square', .03),
  win: () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, i * .11, i > 5 ? .6 : .2, 'triangle', .15)), lose: () => [440, 392, 330].forEach((f, i) => tone(f, i * .16, .3, 'triangle', .12))
};
A.sfx = n => { if (!S.sound || !ctx()) return; try { FX[n]?.(); } catch { } };

/* ---------- Giọng đọc: mỗi Unit một tệp mp3, cắt đoạn theo vị trí ---------- */
const buf = new Map(), player = new Audio(); let cur = 0, unlocked = false, lastURL = '';
player.preload = 'auto';
const SIL = 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==';
addEventListener('pointerdown', () => { if (unlocked) return; unlocked = true; ctx(); player.src = SIL; player.play().catch(() => { }); }, { capture: true, once: false });
const file = src => { if (!buf.has(src)) { const pr = fetch(src).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }); pr.catch(() => buf.delete(src)); buf.set(src, pr); if (buf.size > 10) buf.delete(buf.keys().next().value); } return buf.get(src); };
let voice; const voices = () => { try { const v = speechSynthesis.getVoices(); voice = v.find(x => /en[-_]GB/i.test(x.lang)) || v.find(x => /^en/i.test(x.lang)); } catch { } }; voices(); try { speechSynthesis.onvoiceschanged = voices; } catch { }
const synth = (t, rate, done) => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; if (voice) u.voice = voice; u.rate = rate < 1 ? .6 : .92; u.onend = u.onerror = done; speechSynthesis.speak(u); } catch { done?.(); } };
let hk = null;
A.hush = () => { cur++; const f = hk; hk = null; f?.(); try { player.pause(); speechSynthesis.cancel(); } catch { } $$('.playing').forEach(e => e.classList.remove('playing')); };
A.play = async (src, seg, text, { rate = 1, btn } = {}) => {
  A.hush(); const id = cur; btn?.classList.add('playing');
  const end = () => btn?.classList.remove('playing');
  /* trả về true khi đọc hết, false khi bị ngắt giữa chừng */
  return new Promise(async res => {
    const stop = () => { end(); res(false); }, done = () => { if (id !== cur) return stop(); hk = null; end(); res(true); }; hk = stop;
    try {
      if (!src || seg === 0) throw 0;
      const b = await file(src); if (id !== cur) return done();
      const url = URL.createObjectURL(new Blob([seg ? b.slice(seg[0], seg[0] + seg[1]) : b], { type: 'audio/mpeg' }));
      if (lastURL) URL.revokeObjectURL(lastURL); lastURL = url;
      player.src = url; player.playbackRate = rate; player.preservesPitch = true; player.onended = done; player.onerror = done; player.onpause = () => { if (id !== cur) done(); };
      await player.play();
    } catch (e) { if (id === cur) { if (e && e.name === 'NotAllowedError') stop(); else synth(text, rate, done); } else done(); }
  });
};
const pad = n => String(n).padStart(2, '0');
A.unitFile = (g, u) => `audio/g${pad(g)}-u${pad(u)}.mp3?v=${A['g' + g]?.units[u - 1].au.v || ''}`;
/* key: "w|x|g" : từ, câu ví dụ, câu ngữ pháp */
A.say = (g, u, kind, i, o = {}) => { const U = A['g' + g].units[u - 1], gi = String(i).split('.'); const seg = kind === 'g' ? U.au.g[gi[0]][gi[1]] : U.au[kind][i]; const tx = kind === 'w' ? U.w[i][0] : kind === 'x' ? U.w[i][5] : U.gr[gi[0]].ex[gi[1]][0]; return A.play(A.unitFile(g, u), seg, tx.replace(/→/g, '.'), o); };
A.preload = (g, u) => A.warm(A.unitFile(g, u));
A.warm = src => { if (src) file(src).catch(() => { }); };
A.spk = (g, u, k, i, big = '', label = 'Nghe') => `<button class="spk ${big}" data-say="${g}|${u}|${k}|${i}" aria-label="${label}">${A.ic('sound')}</button>`;

/* ---------- Pháo giấy ---------- */
A.confetti = (n = 130) => {
  if (calm()) return; let c = $('#fx'); if (!c) { c = document.createElement('canvas'); c.id = 'fx'; document.body.append(c); }
  const w = c.width = innerWidth, h = c.height = innerHeight, x = c.getContext('2d'), col = ['#ffc91f', '#1f56e8', '#ff5d4a', '#19b8b0', '#fff', '#ff9ed0'];
  const ps = Array.from({ length: n }, (_, i) => ({ x: w / 2 + (Math.random() - .5) * w * .5, y: h * .42, vx: (Math.random() - .5) * 15, vy: -Math.random() * 15 - 5, r: 4 + Math.random() * 6, a: Math.random() * 6, s: (Math.random() - .5) * .4, c: col[i % 6], k: i % 3 }));
  let t = 0; cancelAnimationFrame(A._cf);
  const loop = () => { x.clearRect(0, 0, w, h); t++; for (const p of ps) { p.vy += .38; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.a += p.s; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; if (p.k) x.fillRect(-p.r, -p.r / 2.500, p.r * 2, p.r); else { x.beginPath(); x.arc(0, 0, p.r * .7, 0, 7); x.fill(); } x.restore(); } if (t < 130) A._cf = requestAnimationFrame(loop); else x.clearRect(0, 0, w, h); };
  loop();
};
A.toast = (t, im) => { const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.innerHTML = (im ? A.img(im) : '') + `<span>${esc(t)}</span>`; ($('#toasts') || document.body).append(d); setTimeout(() => d.classList.add('out'), 2600); setTimeout(() => d.remove(), 3000); };

/* ---------- Hộp thoại ---------- */
A.dialog = (html, cls = '') => {
  const d = document.createElement('div'); d.className = 'veil ' + cls; d.innerHTML = `<div class="dlg" role="dialog" aria-modal="true" tabindex="-1">${html}</div>`; document.body.append(d);
  const prev = document.activeElement, close = () => { d.remove(); removeEventListener('keydown', key); prev?.focus?.(); };
  const key = e => { if (e.key === 'Escape' && !cls.includes('must')) close(); }; addEventListener('keydown', key);
  d.addEventListener('click', e => { if ((e.target === d && !cls.includes('must')) || e.target.closest('[data-close]')) close(); });
  d.firstChild.focus(); return { el: d, close };
};
A.confirm = (t, sub, yes = 'Đồng ý', no = 'Quay lại') => new Promise(r => { const d = A.dialog(`<h2>${esc(t)}</h2><p>${esc(sub)}</p><div class="row end"><button class="btn ghost" data-close>${esc(no)}</button><button class="btn" id="dlgYes">${esc(yes)}</button></div>`); let ok = false; $('#dlgYes', d.el).onclick = () => { ok = true; d.close(); r(true); }; const o = new MutationObserver(() => { if (!d.el.isConnected) { o.disconnect(); if (!ok) r(false); } }); o.observe(document.body, { childList: true }); });

/* ---------- Thanh trên ---------- */
A.bar = () => { const p = A.p(), s = A.streak(p); const x = $('#hud'); if (!x) return; x.innerHTML = `<span class="hud" title="Chuỗi ngày học">${A.img('1f525')}<b>${s}</b><span class="sr">ngày liên tiếp</span></span><span class="hud" title="Điểm tích luỹ">${A.img('2b50')}<b>${p.xp}</b><span class="sr">điểm</span></span>`; $('#who').innerHTML = `${A.img(p.av)}<span class="sr">Hồ sơ của ${esc(p.name)}</span>`; $('#snd').innerHTML = A.ic(S.sound ? 'sound' : 'mute'); $('#snd').setAttribute('aria-label', S.sound ? 'Tắt hiệu ứng âm thanh' : 'Bật hiệu ứng âm thanh'); };

/* ---------- Điều hướng ---------- */
A.routes = []; A.go = h => { if (location.hash === '#' + h) A.route(); else location.hash = h; };
let leave = null; A.onLeave = f => { leave = f; };
A.route = async () => {
  const h = location.hash.slice(1) || 'hoc', gm = h.match(/^lop-(\d+)/); A.gc = gm ? Math.min(12, +gm[1] || 1) : A.gc || A.p().grade; if (gm) A.pics(A.gc); A.hush(); const l = leave; leave = null; l?.();
  $$('.player').forEach(e => e.remove()); document.body.classList.remove('busy');
  for (const [re, f, tab] of A.routes) { const m = h.match(re); if (m) { $$('[data-tab]').forEach(a => a.toggleAttribute('aria-current', a.dataset.tab === tab)); const v = document.createElement('div'); $('#view').replaceChildren(v); /* trang cũ còn đang tải sẽ ghi vào khung đã gỡ, không đè trang mới */ try { await f(v, m); } catch (e) { if (!v.isConnected) return; console.error(e); v.innerHTML = `<div class="band empty">${A.robot('sad')}<h1>Chưa mở được trang này</h1><p>Em kiểm tra mạng rồi thử lại nhé.</p><button class="btn" onclick="location.reload()">Tải lại</button></div>`; } const same = A._last && A._last.split('-').slice(0, 4).join('-') === h.split('-').slice(0, 4).join('-'); if (!same) scrollTo(0, 0); else if (A._last !== h && /bai-hoc|khoi-dong|on-tap/.test(h)) A.lessonTop?.(); A._last = h; return; } }
  A.go('hoc');
};
document.addEventListener('click', e => {
  const s = e.target.closest('[data-say]'); if (s) { e.preventDefault(); e.stopPropagation(); const [g, u, k, i] = s.dataset.say.split('|'); A.say(+g, +u, k, i, { btn: s, rate: s.dataset.slow ? .65 : 1 }); return; }
  const t = e.target.closest('button,a,[role=button]'); if (t && !t.dataset.quiet) A.sfx('tap');
}, true);
})();
