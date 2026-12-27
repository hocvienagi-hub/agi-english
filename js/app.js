/* Khởi động */
(() => {
const A = window.AGI, { $ } = A;
$('#lg').innerHTML = A.logo(38);
$('#nav').innerHTML = [['hoc', 'hoc', 'home', 'Học'], ['kho', 'kho-tu', 'book', 'Kho từ'], ['thi', 'on-thi', 'exam', 'Ôn thi'], ['tai', 'tai-lieu', 'folder', 'Tài liệu'], ['diem', 'diem-so', 'chart', 'Điểm số']].map(([t, h, i, n]) => `<a href="#${h}" data-tab="${t}">${A.ic(i)}<span>${n}</span></a>`).join('');
$('#snd').onclick = () => { A.S.sound = !A.S.sound; A.save(); A.bar(); if (A.S.sound) A.sfx('star'); else A.hush(); };
A.bar(); addEventListener('hashchange', A.route);

/* Tải trọn một lớp để học khi mất mạng (chỉ có ở bản cài đặt) */
A.offline = async (box, g) => {
  if (!box || !navigator.serviceWorker?.controller || !window.caches) return;
  const key = `agi-lop2-${g}`, n = String(g).padStart(2, '0'); let done = false; try { done = !!localStorage[key]; } catch { }
  box.innerHTML = `<div class="exc" style="margin-top:16px">${A.img('1f4f2')}<h3>Học khi mất mạng</h3><p class="meta" role="status">${done ? 'Đã tải hình và tiếng của lớp này về máy.' : `Tải hình và tiếng của lớp này về máy, khoảng ${Math.round(A.meta[g - 1][0] + 2)} MB.`}</p><button class="btn ghost">${done ? 'Tải lại' : `Tải lớp ${g}`}</button></div>`;
  $('button', box).onclick = async e => {
    const b = e.currentTarget, m = $('.meta', box); b.disabled = true; await A.grade(g); const B = await A.lessons(g); await A.extraData();
    const G = A['g' + g];
    const all = [A.pic(g), `data/b${g}.js`, ...G.units.map(u => A.unitFile(g, u.n)), ...Object.values(B).map(u => u.s[0].src), ...Object.entries(G.pass_ || {}).filter(x => x[1].au).map(x => `audio/g${n}-${x[0]}.mp3`), A.extraAu()];
    let i = 0, bad = 0;
    await Promise.all(Array.from({ length: 6 }, async () => { while (i < all.length) { const u = all[i++]; try { const r = await fetch(u); if (r.ok) await r.blob(); else bad++; } catch { bad++; } m.textContent = `Đang tải ${i} trên ${all.length}…`; } }));
    b.disabled = false; b.textContent = 'Tải lại';
    if (bad) m.textContent = 'Mạng chập chờn nên chưa tải đủ. Em bấm tải lại nhé.';
    else { m.textContent = 'Xong! Giờ em học được lớp này khi mất mạng.'; try { localStorage[key] = 1; } catch { } A.sfx('star'); }
  };
};
let ask;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; A.install = async () => { ask.prompt(); await ask.userChoice; ask = null; A.install = null; }; });

/* Bản mới trên claude.ai: giữ nguyên trang đang xem */
const start = d => { if (d && d.h && !location.hash) location.hash = d.h; A.route(); };
const hot = window.claude?.hot; hot?.snapshot?.(() => ({ h: location.hash.slice(1) }));
if (hot?.ready) hot.ready(start); else start(hot?.data);
try { if (!window.claude && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').catch(() => { }); } catch { }
})();
