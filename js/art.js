/* Tranh vẽ: biểu tượng, linh vật, phong cảnh cho từng Unit */
(() => {
const A = window.AGI = window.AGI || {};
let uid = 0;

/* ---------- Biểu tượng giao diện ---------- */
const P = {
  home: '<path d="M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/>',
  book: '<path d="M12 6.5C10 5 7 4.5 3.5 5v13.5c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.500V5C17 4.5 14 5 12 6.500zM12 6.500V20"/>',
  exam: '<path d="M7 3.500h7l4.5 4.500V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.500a1 1 0 0 1 1-1z"/><path d="M14 3.500V8h4.500M9 13l2 2 4-4"/>',
  folder: '<path d="M3.5 6.500a1 1 0 0 1 1-1H9l2 2.500h8.500a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z"/><path d="M12 16v-4.500M9.8 13.3 12 11.200l2.2 2.1"/>',
  chart: '<path d="M8 21h8M12 17.500V21M7 4h10v5.500a5 5 0 0 1-10 0z"/><path d="M7 5.500H4V7a3 3 0 0 0 3 3M17 5.500h3V7a3 3 0 0 1-3 3"/>',
  sound: '<path d="M4 9.500h3.500L12 5.500v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',
  mute: '<path d="M4 9.500h3.500L12 5.500v13l-4.5-4H4z"/><path d="m16 10 4.5 4.500M20.5 10 16 14.5"/>',
  slow: '<path d="M4 9.500h3L11 6v12l-4-3.500H4z"/><path d="M14.5 12h6"/>',
  back: '<path d="M14.5 5.5 8 12l6.5 6.5"/>',
  next: '<path d="M9.5 5.5 16 12l-6.5 6.5"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  check: '<path d="m5 12.5 4.5 4.500L19 7.5"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  flip: '<path d="M4 9a8 8 0 0 1 14.5-2.500M20 15a8 8 0 0 1-14.5 2.5"/><path d="M18.5 3v4h-4M5.5 21v-4h4"/>',
  mic: '<path d="M12 3.500a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0v-5a3 3 0 0 0-3-3z"/><path d="M5.5 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.500V12l3 2"/>',
  trash: '<path d="M5 7h14M9.5 7V4.500h5V7M7 7l.8 13h8.400L17 7"/>',
  grid: '<path d="M4 4h6.500v6.500H4zM13.5 4H20v6.500h-6.500zM4 13.500h6.500V20H4zM13.5 13.500H20V20h-6.500z"/>',
  play: '<path d="M8 5.500v13l11-6.500z" fill="currentColor"/>',
  pin: '<path d="M9 4h6l-.7 6 3.2 3.500h-11L9.7 10zM12 13.500V21"/>',
  pen: '<path d="M4 20l1-4.500L16 4.500l3.5 3.500L8.5 19z"/>',
  list: '<path d="M8.5 6.500H20M8.5 12H20M8.5 17.500H20M4 6.500h.5M4 12h.5M4 17.500h.5"/>',
  game: '<path d="M7.5 8h9a5 5 0 0 1 5 5c0 3-1.2 5-3 5-1.5 0-2.3-2.5-4-2.500h-5C7.8 15.5 7 18 5.5 18c-1.8 0-3-2-3-5a5 5 0 0 1 5-5z"/><path d="M8 10.500v3.500M6.2 12.200h3.600M15.5 11h.1M17.5 13h.1"/>',
  map: '<path d="M9 4.5 3.5 6.500v13L9 17.500l6 2 5.5-2v-13L15 6.500zM9 4.500v13M15 6.500v13"/>',
  phone: '<path d="M6 3.500h3.500l1.5 4.5-2 1.500a11 11 0 0 0 5.5 5.500l1.5-2 4.5 1.500V18a2.5 2.5 0 0 1-2.5 2.500C10.5 20 4 13.5 3.5 6A2.5 2.5 0 0 1 6 3.500z"/>',
  mail: '<path d="M3.5 6h17v12.500h-17zM3.5 7l8.5 6 8.5-6"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.500c5 5 5 12 0 17M12 3.500c-5 5-5 12 0 17"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.500c.5-4 3.5-6 7.5-6s7 2 7.5 6"/>',
  star: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.900L3.5 9.700l5.9-.8z"/>',
  flag: '<path d="M6 21V4M6 5h11l-2.5 3.500L17 12H6"/>',
  spark: '<path d="M12 3.5 14 10l6.5 2-6.5 2-2 6.500L10 14l-6.5-2L10 10z"/>',
  upload: '<path d="M12 15.500V4.500M7.5 8.5 12 4l4.5 4.500M4.5 15v4a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-4"/>',
  copy: '<path d="M8.5 8.500h11v11h-11z"/><path d="M15.5 8.500v-4h-11v11h4"/>'
};
A.ic = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;

/* ---------- Logo học viện ---------- */
A.logo = (s = 36, inv) => `<svg class="logo" width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 2c13 0 22 8 22 20s-9 20-22 20c-2.5 0-4.9-.3-7.1-.9L7 46l1.7-8.300C4.5 34 2 28.5 2 22 2 10 11 2 24 2z" fill="${inv ? '#fff' : '#1f56e8'}"/><path d="M12 32 22.2 11.500h4L36 32h-5.300l-2-4.300h-9.300l-2 4.300z" fill="${inv ? '#1f56e8' : '#fff'}"/><path d="m24.1 16.8-3 6.700h6z" fill="${inv ? '#fff' : '#1f56e8'}"/><circle cx="37.5" cy="11.5" r="6" fill="#ffc91f"/><path d="m37.5 7.6 1.2 2.5 2.7.4-2 1.9.5 2.7-2.4-1.3-2.4 1.3.5-2.7-2-1.9 2.7-.4z" fill="#fff"/></svg>`;

/* ---------- Linh vật rô-bốt AGI ---------- */
A.robot = (mood = 'happy', cls = '') => {
  const eyes = {
    happy: '<g class="blink"><rect x="70" y="84" width="13" height="20" rx="6.5" fill="#7df3ff"/><rect x="117" y="84" width="13" height="20" rx="6.5" fill="#7df3ff"/></g><path d="M88 110q12 11 24 0" fill="none" stroke="#7df3ff" stroke-width="5" stroke-linecap="round"/>',
    wow: '<path d="M66 100q10-17 20 0M114 100q10-17 20 0" fill="none" stroke="#7df3ff" stroke-width="6" stroke-linecap="round"/><path d="M86 107h28q-2 15-14 15t-14-15z" fill="#ff8f7d"/>',
    sad: '<rect x="70" y="90" width="13" height="14" rx="6.5" fill="#7df3ff"/><rect x="117" y="90" width="13" height="14" rx="6.5" fill="#7df3ff"/><path d="M64 84l18-5M136 84l-18-5" stroke="#7df3ff" stroke-width="4" stroke-linecap="round"/><path d="M90 116q10-8 20 0" fill="none" stroke="#7df3ff" stroke-width="5" stroke-linecap="round"/>',
    think: '<rect x="72" y="86" width="13" height="16" rx="6.5" fill="#7df3ff"/><rect x="119" y="82" width="13" height="20" rx="6.5" fill="#7df3ff"/><path d="M92 114h16" stroke="#7df3ff" stroke-width="5" stroke-linecap="round"/>'
  }[mood] || '';
  const arm = mood === 'wow' ? '<path d="M50 172Q22 150 26 122" class="arm"/><path d="M150 172q28-22 24-50" class="arm"/><circle cx="26" cy="118" r="11" fill="#ffc91f"/><circle cx="174" cy="118" r="11" fill="#ffc91f"/>'
    : mood === 'sad' ? '<path d="M50 174q-16 16-14 36" class="arm"/><path d="M150 174q16 16 14 36" class="arm"/><circle cx="36" cy="212" r="11" fill="#ffc91f"/><circle cx="164" cy="212" r="11" fill="#ffc91f"/>'
    : '<path d="M50 174q-18 12-18 32" class="arm"/><circle cx="32" cy="208" r="11" fill="#ffc91f"/><g class="wave"><path d="M150 172q26-8 30-38" class="arm"/><circle cx="181" cy="130" r="11" fill="#ffc91f"/></g>';
  const i = ++uid;
  return `<svg class="robot ${cls}" viewBox="0 0 200 250" aria-hidden="true"><defs><linearGradient id="rb${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#cfdcf7"/></linearGradient><linearGradient id="rc${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22315e"/><stop offset="1" stop-color="#0f1938"/></linearGradient></defs>
  <ellipse cx="100" cy="242" rx="52" ry="7" fill="#0b1433" opacity=".18"/>
  <g fill="none" stroke="#9db4e8" stroke-width="11" stroke-linecap="round">${arm}</g>
  <rect x="72" y="212" width="20" height="26" rx="8" fill="#1f56e8"/><rect x="108" y="212" width="20" height="26" rx="8" fill="#1f56e8"/>
  <path d="M52 176q0-24 24-24h48q24 0 24 24v24q0 22-24 22H76q-24 0-24-22z" fill="url(#rb${i})"/>
  <path d="M124 152q24 0 24 24v24q0 22-24 22h-10q22-4 22-24v-24q0-16-12-22z" fill="#a9bfee" opacity=".6"/>
  <path d="m100 168 5 10.5 11.5 1.5-8.4 8 2 11.5-10.1-5.5-10.1 5.5 2-11.5-8.4-8 11.5-1.500z" fill="#ffc91f"/>
  <rect x="38" y="60" width="124" height="84" rx="36" fill="url(#rb${i})"/><path d="M126 60q36 0 36 36v12q0 36-36 36h-12q34-4 34-36V96q0-30-22-36z" fill="#a9bfee" opacity=".55"/>
  <rect x="28" y="88" width="14" height="30" rx="7" fill="#1f56e8"/><rect x="158" y="88" width="14" height="30" rx="7" fill="#1f56e8"/>
  <rect x="51" y="73" width="98" height="58" rx="26" fill="url(#rc${i})"/><path d="M62 82q8-6 22-6" stroke="#fff" stroke-opacity=".35" stroke-width="4" fill="none" stroke-linecap="round"/>
  ${eyes}
  <path d="M66 50q34-16 68 0v16q-34-13-68 0z" fill="#153fb8"/><path d="M100 14 32 40l68 25 68-25z" fill="#1f56e8"/><path d="M100 14 32 40l68 25z" fill="#3a70ff"/><path d="M100 40q36 2 48 9v22" fill="none" stroke="#ffc91f" stroke-width="4" stroke-linecap="round"/><path d="M142 70h12l2 17h-16z" fill="#ffc91f"/><circle cx="100" cy="40" r="4.5" fill="#ffc91f"/></svg>`;
};

/* ---------- Phong cảnh ---------- */
const sun = (x, y, r, c = '#ffd84a') => `<circle cx="${x}" cy="${y}" r="${r * 1.55}" fill="${c}" opacity=".25"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const cloud = (x, y, s = 1, o = .95) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity="${o}"><path d="M8 30a13 13 0 0 1 3-25.500A19 19 0 0 1 46 6a14 14 0 0 1 24 11 8 8 0 0 1-2 13z"/></g>`;
const tree = (x, y, s = 1, a = '#3fae4c', b = '#2f9140', t = '#9a6338') => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="2" cy="1" rx="24" ry="4" fill="#000" opacity=".12"/><path d="M-4 0V-30h8V0z" fill="${t}"/><circle cx="0" cy="-48" r="25" fill="${a}"/><circle cx="-14" cy="-36" r="15" fill="${a}"/><path d="M10-70a25 25 0 0 1 6 40q-10 8-24 6 26-10 18-46z" fill="${b}"/></g>`;
const pine = (x, y, s = 1, a = '#2f8f5b', b = '#24764a') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-4 0v-14h8V0z" fill="#7b5233"/><path d="M0-86 22-46H-22zM0-66 27-28H-27zM0-44 31-10H-31z" fill="${a}"/><path d="M0-86 22-46H4zM0-66 27-28H5zM0-44 31-10H6z" fill="${b}"/></g>`;
const bush = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cx="-16" cy="-8" r="12"/><circle cx="0" cy="-13" r="16"/><circle cx="17" cy="-8" r="12"/><path d="M-28-8h57v9h-57z"/></g>`;
const flower = (x, y, c) => `<g transform="translate(${x} ${y})"><path d="M0 0v12" stroke="#2f8f40" stroke-width="2"/><g fill="${c}"><circle cx="-4" r="4"/><circle cx="4" r="4"/><circle cy="-4" r="4"/><circle cy="4" r="4"/></g><circle r="2.6" fill="#fff3b0"/></g>`;
const win = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="${c}"/>`;
const tower = (x, y, w, h, c, d, l = '#fff6c9', cols = 3) => { let s = `<path d="M${x} ${y - h}h${w}V${y}H${x}z" fill="${c}"/><path d="M${x + w * .72} ${y - h}h${w * .28}V${y}h${-w * .28}z" fill="${d}"/>`; const g = w / (cols * 2 + 1); for (let r = 0; r < Math.floor(h / 17) - 1; r++) for (let k = 0; k < cols; k++) if ((r * 7 + k * 3 + x) % 5) s += win((x + g + k * g * 2).toFixed(1), y - h + 9 + r * 17, g.toFixed(1), 8, l); return s; };
const house = (x, y, s, wall, roof, dark) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-34 0v-42h68V0z" fill="${wall}"/><path d="M14-42h20V0H14z" fill="#000" opacity=".08"/><path d="M-44-40 0-76l44 36z" fill="${roof}"/><path d="M0-76 44-40H16z" fill="${dark}"/><path d="M-8 0v-24q8-8 16 0V0z" fill="${dark}"/>${win(-28, -32, 14, 13, '#cfeeff')}${win(16, -32, 14, 13, '#cfeeff')}</g>`;
const wave = (y, c, o = 1, a = 7) => { let d = `M-10 ${y}`; for (let x = -10; x < 420; x += 40) d += `q10-${a} 20 0t20 0`; return `<path d="${d}V270H-10z" fill="${c}" opacity="${o}"/>`; };
const stars = n => { let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${(i * 97 + 23) % 400}" cy="${(i * 53 + 11) % 170}" r="${i % 4 ? 1.3 : 2.2}" fill="#fff" opacity="${i % 3 ? .75 : 1}"/>`; return s; };
const SC = {
  park: () => ['#8fdcff', '#e2f8ff', sun(330, 52, 24) + cloud(40, 34) + cloud(190, 18, .7) + `<path d="M0 168q90-52 190-14t210-22v138H0z" fill="#a9e07a"/>` + tree(52, 186, 1.05) + tree(352, 182, 1.2, '#5cc05a', '#3f9f49') + `<path d="M0 194q120-34 240-6t160-10v92H0z" fill="#72c84f"/><path d="M170 270q-6-52 46-68 34-10 28-22 26 16-4 34-38 22-18 56z" fill="#ffe6ad"/>` + bush(300, 214, .9, '#4fae41') + flower(70, 222, '#ff7a6b') + flower(104, 238, '#ffd23f') + flower(330, 236, '#ff9ed0')],
  kitchen: () => { let t = ''; for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) t += `<rect x="${i * 46 - 4}" y="${j * 40 - 6}" width="42" height="36" rx="4" fill="${(i + j) % 2 ? '#ffe9a8' : '#fff4cf'}"/>`; return ['#ffdc82', '#ffdc82', t + `<path d="M0 62h400v10H0z" fill="#c98548"/>` + `<g fill="#ff8469"><path d="M36 38h26v24H36z"/><path d="M72 30h22v32H72z" fill="#4fc3b5"/><path d="M104 44h30v18h-30z" fill="#fff"/></g><g transform="translate(300 62)"><path d="M-8 0h34l-4-20H-4z" fill="#e0633f"/><path d="M8-20q-26-12-22-34 18 2 22 22 2-26 22-32 6 26-12 44z" fill="#49a84c"/></g><path d="M0 176h400v94H0z" fill="#fff"/><path d="M0 168h400v16H0z" fill="#e48f4f"/><path d="M0 184h400v8H0z" fill="#000" opacity=".08"/><g fill="#fdeedd" stroke="#ecd3b8" stroke-width="2"><path d="M14 204h112v70H14zM144 204h112v70H144zM274 204h112v70H274z"/></g>`]; },
  city: () => ['#79c9ff', '#ffe9cf', sun(80, 60, 26, '#ffcf4a') + cloud(230, 26, .9) + `<g opacity=".45">${tower(10, 210, 40, 120, '#8aa9d6', '#7a99c8', '#dcebff', 2)}${tower(150, 210, 36, 140, '#8aa9d6', '#7a99c8', '#dcebff', 2)}${tower(300, 210, 44, 130, '#8aa9d6', '#7a99c8', '#dcebff', 2)}</g>` + tower(40, 214, 58, 110, '#ff8b6e', '#e87258') + tower(104, 214, 46, 78, '#ffd35c', '#eebb3c', '#fff') + tower(196, 214, 54, 132, '#4b7df0', '#3a68d6') + tower(256, 214, 48, 92, '#41c1b1', '#31a898', '#fff') + tower(338, 214, 54, 116, '#ff9fa8', '#ea858f', '#fff') + `<path d="M0 212h400v58H0z" fill="#57627e"/><path d="M0 212h400v7H0z" fill="#d6dbe8"/><path d="M10 243h40M80 243h40M150 243h40M220 243h40M290 243h40M360 243h40" stroke="#fff" stroke-width="5" opacity=".85"/>` + tree(178, 214, .5) + tree(322, 214, .5)],
  home: () => ['#a6e3ff', '#f0fbff', cloud(30, 26) + cloud(280, 40, .8) + `<path d="M0 176q110-36 220-10t180-12v116H0z" fill="#b6e58b"/>` + house(210, 214, 1.75, '#fff4e0', '#ff7759', '#d95a40') + `<path d="M0 206q190-16 400 0v64H0z" fill="#7dcb58"/><path d="M196 212h30l22 58h-74z" fill="#f3d9a6"/>` + tree(76, 218, 1.15) + tree(346, 220, .95, '#6cc45c', '#4aa649') + `<g fill="#fff"><path d="M0 222h150v6H0zM0 238h150v6H0zM266 222h140v6H266zM266 238h140v6H266z"/><path d="M8 212h9v44H8zM40 212h9v44h-9zM72 212h9v44h-9zM104 212h9v44h-9zM136 212h9v44h-9zM274 212h9v44h-9zM306 212h9v44h-9zM338 212h9v44h-9zM370 212h9v44h-9z"/></g>`],
  school: () => ['#9adcff', '#eefaff', sun(48, 48, 20) + cloud(120, 22, .8) + cloud(300, 30) + `<path d="M0 190q200-30 400 0v80H0z" fill="#8bd063"/><path d="M60 208v-84h280v84z" fill="#ffe3a3"/><path d="M60 118h280v14H60z" fill="#f0714f"/><path d="M160 208V96l40-30 40 30v112z" fill="#fff0c9"/><path d="M150 100l50-42 50 42z" fill="#f0714f"/><circle cx="200" cy="104" r="13" fill="#fff" stroke="#c9553a" stroke-width="3"/><path d="M200 97v7l5 3" stroke="#333" stroke-width="2" fill="none"/><path d="M182 208v-40q18-16 36 0v40z" fill="#3f79d8"/>${[76, 104, 132, 252, 280, 308].map(x => win(x, 142, 18, 22, '#8fd3f5') + win(x, 174, 18, 22, '#8fd3f5')).join('')}<path d="M200 58V26" stroke="#8a94a8" stroke-width="3"/><path d="M201 27h30v19h-30z" fill="#e33a2c"/><path d="m216 30 1.9 4 4.3.5-3.2 2.9.9 4.3-3.9-2.2-3.9 2.2.9-4.3-3.2-2.9 4.3-.5z" fill="#ffde2e"/><path d="M0 208h400v62H0z" fill="#f3cf96"/><path d="M0 208h400v7H0z" fill="#dcb274"/>` + tree(34, 214, .95) + tree(368, 214, .95)],
  farm: () => ['#9fdcff', '#fff3d6', sun(320, 60, 24) + cloud(60, 26, .9) + `<path d="M0 160q80-40 180-10t220-24v144H0z" fill="#c9e58a"/><path d="M0 184q140-34 400-4v90H0z" fill="#a4d35b"/><g transform="translate(112 196)"><path d="M-46 0v-52l22-24h48l22 24V0z" fill="#e2513c"/><path d="M-46-52l22-24h48l22 24z" fill="#a93625"/><path d="M-16 0v-32h32V0z" fill="#fff"/><path d="M-16 0 16-32M-16-32 16 0" stroke="#e2513c" stroke-width="4"/><path d="M-9-60h18v12H-9z" fill="#fff"/></g><g transform="translate(182 196)"><path d="M-14 0v-66a14 14 0 0 1 28 0V0z" fill="#d7dee9"/><path d="M4 0v-78q10 4 10 12V0z" fill="#b7c2d3"/></g><path d="M0 200h400v70H0z" fill="#e8c55b"/><g stroke="#cda23c" stroke-width="5">${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<path d="M${i * 52 - 20} 270 ${120 + i * 20} 200"/>`).join('')}</g>` + tree(352, 204, 1.05)],
  sport: () => ['#7fd2ff', '#e3f7ff', cloud(30, 24, .9) + cloud(260, 16, .8) + `<path d="M0 118h400v60H0z" fill="#5c78c9"/><path d="M0 104q200-26 400 0v16H0z" fill="#fff"/>${Array.from({ length: 78 }, (_, i) => `<circle cx="${(i % 26) * 16 + 6 + (Math.floor(i / 26) % 2) * 8}" cy="${130 + Math.floor(i / 26) * 15}" r="5" fill="${['#ffd35c', '#ff8b6e', '#fff', '#7fe0c8', '#ffb3c0'][(i * 7) % 5]}"/>`).join('')}<path d="M0 174h400v96H0z" fill="#5fbf55"/><path d="M0 174h400v22H0zM0 218h400v24H0z" fill="#6fcd63"/><path d="M150 174v-46h100v46" fill="none" stroke="#fff" stroke-width="6"/><path d="M100 270q100-66 200 0" fill="none" stroke="#fff" stroke-width="4"/><path d="M80 176h240l26 32H54z" fill="none" stroke="#fff" stroke-width="4"/>`],
  mountain: () => ['#ffc9a3', '#fff0dc', sun(290, 74, 30, '#ff9d5c') + `<path d="M-10 190 80 74l54 64 58-92 90 118 50-54 78 90v80H-10z" fill="#8fa7dd"/><path d="M80 74l54 64-22 8-20-14-18 14-22-10zM192 46l46 62-22-6-18 16-20-18-18 12z" fill="#fff"/><path d="M192 46l90 118 20-22 30 48H204z" fill="#7089c7" opacity=".55"/><path d="M0 186q90-46 190-14t210-18v116H0z" fill="#6fbf8a"/>` + pine(44, 206, .9) + pine(90, 214, 1.15) + pine(330, 210, 1.15) + pine(372, 214, .9) + `<path d="M0 206q200-24 400 0v64H0z" fill="#4da56f"/><path d="M0 232q200-20 400 4v34H0z" fill="#3e9160"/>`],
  forest: () => ['#bfeecb', '#f2fbe6', sun(200, 60, 34, '#fff1a6') + `<g opacity=".5">${pine(20, 190, 1.5, '#7cc79a', '#6db88b')}${pine(110, 186, 1.3, '#7cc79a', '#6db88b')}${pine(280, 186, 1.4, '#7cc79a', '#6db88b')}${pine(380, 190, 1.6, '#7cc79a', '#6db88b')}</g><path d="M0 184q200-20 400 0v86H0z" fill="#7ccb6f"/>` + tree(46, 216, 1.6, '#3aa65a', '#2b8a49') + tree(364, 218, 1.7, '#49b257', '#348f45') + `<path d="M150 270q0-40 40-52t24-30q30 18 6 36t0 46z" fill="#8fdaf0"/><path d="M0 218q90-14 150 6l-10 50H0zM400 214q-90-10-170 10l12 50h160z" fill="#4fae55"/>` + flower(110, 236, '#fff') + flower(282, 234, '#ff9b6b') + `<g transform="translate(300 226)"><path d="M-4 12h8V0h-8z" fill="#fff3dd"/><path d="M-13 2a13 11 0 0 1 26 0z" fill="#e8482f"/><circle cx="-4" cy="-3" r="2" fill="#fff"/><circle cx="5" cy="-2" r="1.6" fill="#fff"/></g>`],
  beach: () => ['#6fd0ff', '#d9f6ff', sun(70, 54, 24) + cloud(170, 24, .8) + cloud(300, 44, .9) + `<path d="M250 144q34-40 78-20 32-14 82 22z" fill="#5fb98a"/><path d="M0 142h400v128H0z" fill="#27b3d6"/>` + wave(152, '#3cc3e0') + wave(174, '#62d5ea') + `<path d="M-10 212q120-30 220-8t200-10v80H-10z" fill="#fff" opacity=".85"/><path d="M-10 220q120-28 220-8t200-10v80H-10z" fill="#ffe2a0"/><g transform="translate(346 222)"><path d="M0 0Q-14-44 4-86" stroke="#b27843" stroke-width="10" fill="none" stroke-linecap="round"/><g fill="#36a457"><path d="M4-88q-44-22-62 14 30-16 62-14zM4-88q40-28 66 6-34-10-66-6zM4-88q-34 4-36 42 14-28 36-42zM4-88q36 4 40 40-14-26-40-40zM4-88q-14-36-46-32 28 6 46 32z"/></g></g><g transform="translate(66 236)"><path d="M0 0v-52" stroke="#fff" stroke-width="4"/><path d="M-40-34a40 34 0 0 1 80 0z" fill="#ff6b57"/><path d="M-14-34a14 34 0 0 1 28 0z" fill="#fff"/></g>`],
  road: () => ['#8ed6ff', '#fff1d8', sun(306, 56, 24) + cloud(50, 26) + `<path d="M0 166q100-56 210-20t190-30v154H0z" fill="#bfe48a"/><path d="M0 186q160-34 400-6v90H0z" fill="#8bcf62"/><path d="M40 270q10-54 96-66t116-32q18-6 14-14h12q14 14-14 26-50 22-72 40t-14 46z" fill="#5d6884"/><path d="M108 268q8-34 70-50t88-36" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="16 12"/>` + tree(48, 200, .95) + tree(346, 212, 1.25) + `<g transform="translate(272 226)"><path d="M-3 0h6v-52h-6z" fill="#9aa3b5"/><circle cy="-60" r="17" fill="#1f56e8"/><path d="M-7-60h12M0-66l6 6-6 6" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`],
  party: () => ['#ffb1a1', '#ffe3d2', `<g fill="none" stroke="#fff" stroke-width="3" opacity=".8"><path d="M-10 26q100 60 210 10t210 0"/></g>${[20, 60, 100, 140, 180, 220, 262, 304, 344, 382].map((x, i) => `<path d="M${x - 11} ${[40, 50, 55, 53, 45, 40, 38, 40, 37, 32][i]}h22l-11 22z" fill="${['#ffd23f', '#1f56e8', '#19b8b0', '#fff', '#ff5d4a'][i % 5]}"/>`).join('')}${[[52, 118, '#1f56e8'], [84, 96, '#ffd23f'], [344, 104, '#19b8b0'], [312, 128, '#ff5d4a'], [370, 132, '#fff']].map(([x, y, c]) => `<path d="M${x} ${y + 24}q6 30-4 60" stroke="#fff" stroke-width="2" fill="none"/><ellipse cx="${x}" cy="${y}" rx="19" ry="23" fill="${c}"/><ellipse cx="${x - 7}" cy="${y - 9}" rx="4" ry="7" fill="#fff" opacity=".6"/><path d="M${x - 4} ${y + 27}h8l-4-6z" fill="${c}"/>`).join('')}<path d="M0 206h400v64H0z" fill="#f4775f"/><path d="M0 206h400v10H0z" fill="#fff"/>${Array.from({ length: 11 }, (_, i) => `<path d="M${i * 40 - 20} 216h40a20 16 0 0 1-40 0z" fill="#fff"/>`).join('')}`],
  stage: () => ['#53327a', '#8a4a94', `<path d="M96 0h60L116 270H-20zM244 0h60l116 270H284z" fill="#ffe9a0" opacity=".2"/><path d="M0 0h400v20q-200 40-400 0z" fill="#d8402f"/><path d="M0 0h64q4 130-30 220H0zM400 0h-64q-4 130 30 220h34z" fill="#e8513c"/><path d="M20 0q8 120-14 214M42 0q6 110-16 206M380 0q-8 120 14 214M358 0q-6 110 16 206" stroke="#b9321f" stroke-width="5" fill="none"/><ellipse cx="200" cy="216" rx="190" ry="34" fill="#f0b45f"/><path d="M0 214h400v56H0z" fill="#d38f3e"/><ellipse cx="200" cy="214" rx="132" ry="18" fill="#ffe2a0"/><path d="M0 236h400M0 254h400" stroke="#b97a30" stroke-width="3"/>${[70, 130, 200, 270, 330].map(x => `<circle cx="${x}" cy="30" r="8" fill="#fff3b8"/>`).join('')}`],
  tech: () => ['#1d3f9f', '#3f7be0', `<g stroke="#8fc0ff" stroke-opacity=".45" stroke-width="3" fill="none"><path d="M0 60h70l26 26h70M0 104h40l24 24h60M400 44h-62l-26 26h-54M400 96h-44l-24 24h-70M200 0v40M160 0v26l-20 20M240 0v26l20 20"/></g><g fill="#7ff0ff">${[[166, 86], [124, 128], [258, 70], [262, 120], [200, 42], [140, 46], [260, 46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</g><path d="M96 106h208v104H96z" fill="#0d1d4b"/><path d="M104 114h192v84H104z" fill="#2cc4d9"/><path d="M104 114h192l-120 84h-72z" fill="#5fe0ec"/><path d="M180 210h40l8 18h-56z" fill="#b9c8ea"/><path d="M0 224h400v46H0z" fill="#132c73"/><path d="M0 224h400v7H0z" fill="#6fa4ff"/><path d="M144 226h112v7H144z" fill="#dce6fb"/>`],
  space: () => ['#16113f', '#46307f', stars(56) + `<circle cx="326" cy="66" r="34" fill="#ffb45c"/><path d="M348 40a34 34 0 0 1-30 60 40 40 0 0 0 30-60z" fill="#e88f3e"/><ellipse cx="326" cy="66" rx="58" ry="12" fill="none" stroke="#ffe0ae" stroke-width="6" transform="rotate(-18 326 66)"/><circle cx="66" cy="52" r="17" fill="#7fe0e6"/><circle cx="60" cy="48" r="4" fill="#5cc0c8"/><path d="M-10 214q210-62 420 0v60H-10z" fill="#c8bde8"/><path d="M-10 236q210-46 420 4v40H-10z" fill="#a99bd4"/><g fill="#9486c2"><ellipse cx="86" cy="226" rx="26" ry="7"/><ellipse cx="300" cy="220" rx="32" ry="8"/><ellipse cx="206" cy="250" rx="40" ry="8"/></g>`]
};
A.scene = (k, cls = '') => {
  const [a, b, body] = (SC[k] || SC.park)(), i = ++uid;
  return `<svg class="scene ${cls}" viewBox="0 0 400 270" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="s${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".8" stop-color="${b}"/></linearGradient></defs><rect width="400" height="270" fill="url(#s${i})"/>${body}</svg>`;
};
A.scenes = Object.keys(SC);

/* Tranh lớn ở trang chủ: con đường học từ làng, qua biển, tới thành phố và bầu trời */
A.heroArt = () => {
  const i = ++uid;
  return `<svg class="heroart" viewBox="0 0 1400 620" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="h${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fb4ff"/><stop offset=".75" stop-color="#d8f3ff"/></linearGradient><linearGradient id="w${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#27b3d6"/><stop offset="1" stop-color="#6fdcee"/></linearGradient></defs>
  <rect width="1400" height="620" fill="url(#h${i})"/>${sun(1090, 120, 52)}
  <g class="drift">${cloud(120, 70, 2.2)}${cloud(620, 40, 1.7)}${cloud(1200, 170, 1.5, .8)}</g><g class="drift slow">${cloud(400, 150, 1.3, .75)}${cloud(860, 110, 1.9, .85)}</g>
  <path d="M-10 420 150 250l110 110 130-180 170 220 90-100 150 170z" fill="#a9c3f0"/><path d="M390 180l80 104-34-10-36 28-34-30-26 18z" fill="#fff"/><path d="M150 250l54 54-24 2-24 20-28-18-18 8z" fill="#fff"/>
  <g opacity=".6" transform="translate(860 40) scale(1.7)">${tower(60, 230, 36, 110, '#8fb0e4', '#7f9fd6', '#e6f1ff', 2)}${tower(130, 230, 40, 140, '#8fb0e4', '#7f9fd6', '#e6f1ff', 2)}${tower(216, 230, 38, 100, '#8fb0e4', '#7f9fd6', '#e6f1ff', 2)}</g>
  <g transform="translate(880 60) scale(1.65)">${tower(20, 236, 46, 96, '#ff8b6e', '#e87258')}${tower(76, 236, 38, 126, '#4b7df0', '#3a68d6')}${tower(124, 236, 50, 74, '#ffd35c', '#eebb3c', '#fff')}${tower(184, 236, 40, 142, '#41c1b1', '#31a898', '#fff')}${tower(232, 236, 54, 104, '#ff9fa8', '#ea858f', '#fff')}</g>
  <path d="M-10 430q220-90 470-30t420-10 540-10v250H-10z" fill="#b5e487"/>
  <path d="M470 452q190-50 400 6 60 30-60 58t-300 10q-120-20-40-74z" fill="url(#w${i})"/><path d="M560 470q14-8 28 0t28 0M700 492q14-8 28 0t28 0M640 512q14-8 28 0t28 0" stroke="#fff" stroke-width="5" fill="none" opacity=".8" stroke-linecap="round"/>
  <g class="bob" transform="translate(690 476)"><path d="M-34 0h68l-12 18h-44z" fill="#e2513c"/><path d="M0-4v-62l34 50z" fill="#fff"/><path d="M-4-4v-50l-24 40z" fill="#ffd23f"/><path d="M0 0v-68" stroke="#7b5233" stroke-width="4"/></g>
  <path d="M-10 500q260-70 520 10t460 20 440-40v140H-10z" fill="#7ccc58"/>
  ${house(150, 516, 1.7, '#fff4e0', '#ff7759', '#d95a40')}${house(300, 500, 1.15, '#ffe7a8', '#1f86d8', '#1669ae')}${tree(50, 520, 1.5)}${tree(382, 520, 1.3, '#5cc05a', '#3f9f49')}${pine(960, 560, 1.3)}${pine(1010, 574, 1.7)}${tree(1330, 560, 1.7)}
  <path d="M-10 560q300-50 700 10t710-20v80H-10z" fill="#5db847"/>${[[90, 582, '#ff7a6b'], [230, 566, '#ffd23f'], [420, 580, '#fff'], [560, 596, '#ff9ed0'], [820, 600, '#ffd23f'], [1120, 590, '#ff7a6b'], [1240, 600, '#fff']].map(a => `<g transform="translate(${a[0]} ${a[1]}) scale(1.5)">${flower(0, 0, a[2])}</g>`).join('')}</svg>`;
};
/* Ba vùng đất */
A.landArt = k => A.scene({ th: 'park', cs: 'beach', pt: 'city' }[k]);
/* Hình 3D của từ: nằm trong gói theo lớp (img/p/gN.js), gói nào cần thì tải gói đó */
const E = {}, PX = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==', asked = {}, src = c => E[c][0] === 'd' ? E[c] : 'data:image/webp;base64,' + E[c];
A.pk = o => { Object.assign(E, o); document.querySelectorAll('img[data-c]').forEach(i => { if (E[i.dataset.c]) { i.src = src(i.dataset.c); i.removeAttribute('data-c'); } }); };
A.pic = g => `img/p/g${g}.js?v=${A.PV?.[g] || ''}`;
A.pics = g => { if (asked[g]) return; asked[g] = 1; A.script(A.pic(g)).catch(() => { delete asked[g]; }); };
const need = c => { const m = A.EP[c]; if (!m) return; const gs = []; for (let g = 1; g < 13; g++) if (m >> g & 1) gs.push(g); if (!gs.some(g => asked[g])) A.pics(gs.includes(A.gc) ? A.gc : gs[0]); };
A.img = (c, cls = '', alt = '') => {
  if (!c) return '';
  if (c.startsWith('n:')) return `<span class="tile num ${c.length > 4 ? 'n3' : ''} ${cls}"><b>${c.slice(2)}</b></span>`;
  if (c.startsWith('c:')) { const [a, b] = c.slice(2).includes(' ') && /\d/.test(c) ? c.slice(2).split(' ') : ['CN', '']; return `<span class="tile cal ${cls}"><i>${b ? a : 'Ngày'}</i><b>${b || 'CN'}</b></span>`; }
  if (!E[c]) need(c);
  return `<img class="e ${cls}" src="${E[c] ? src(c) : PX}" ${E[c] ? '' : `data-c="${c}"`} alt="${alt}" decoding="async" draggable="false">`;
};
A.tense = k => { const L = '<path d="M10 40h300" class="ax"/><path d="m304 34 10 6-10 6" class="ax"/><path d="M160 28v24" class="nowl"/><text x="160" y="70">bây giờ</text>'; const d = { habit: [30, 70, 110, 150, 190, 230, 270].map(x => `<circle cx="${x}" cy="40" r="6" class="pt"/>`).join(''), now: '<path d="M130 40h60" class="bar"/>', past: '<circle cx="80" cy="40" r="9" class="pt"/>', pastc: '<path d="M50 40h70" class="bar"/><circle cx="88" cy="40" r="6" class="pt2"/>', perf: '<path d="M60 40h100" class="bar"/><circle cx="60" cy="40" r="8" class="pt"/>', pperf: '<circle cx="50" cy="40" r="9" class="pt"/><circle cx="105" cy="40" r="7" class="pt2"/>', fut: '<circle cx="240" cy="40" r="9" class="pt"/>' }[k]; return `<svg class="tl" viewBox="0 0 320 78" aria-hidden="true">${L}${d}</svg>`; };
})();
