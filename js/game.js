"use strict";
/* Game chạy nhảy gõ chữ: nhân vật bánh bao tự vẽ, mỗi chướng ngại vật là một từ. Gõ đúng thì nhảy qua và đập vỡ khối chữ */
const GAME_LV = [
  ["Dễ", "Có sẵn pinyin", "Nhìn chữ và pinyin, gõ lại pinyin. Không cần thanh điệu.", "xuexi"],
  ["Vừa", "Chỉ có mặt chữ", "Pinyin bị giấu, tự nhớ cách đọc. Không cần thanh điệu.", "xuexi"],
  ["Khó", "Mặt chữ và thanh điệu", "Gõ pinyin kèm số thanh điệu.", "xue2xi2"],
  ["Siêu khó", "Viết cả câu", "Nhìn câu tiếng Việt, viết lại câu tiếng Trung.", "wo xihuan xuexi"],
];
const gameSent = w => (w.s ? [{ s: w.s, sp: w.sp, sm: w.sm }] : sentencesWith(w.h)).find(x => x.s.length > 1 && x.s.length <= 9 && x.sm);
// Khớp dần câu đang gõ với từng từ, nhận cả chữ Hán lẫn pinyin
function eatSentence(v, x) {
  let rest = letters(v), n = 0;
  for (let i = 0; i < x.s.length; i++) {
    const h = onlyHan(x.s[i]), p = letters(x.sp[i]);
    if (h && rest.startsWith(h)) rest = rest.slice(h.length);
    else if (p && rest.startsWith(p)) rest = rest.slice(p.length);
    else if (h || p) break;
    n = i + 1;
  }
  return { n, done: n === x.s.length && !rest };
}
const typedWord = (v, w, tone) => onlyHan(v) && [w.h, w.tr].includes(onlyHan(v)) || (tone ? pinOk(v, w) : letters(v) === letters(w.p));

let slowGame = false;
function startGame(words, title, key) {
  enter(); busy = false; keyHandler = null; stopPlay();
  const stars = S.game[key] || [0, 0, 0, 0], sents = words.filter(gameSent).length;
  app.innerHTML = `<div class="study stack gmenu"><h1>Game gõ chữ</h1><p class="muted">${esc(title)}. Gõ đúng để bánh bao nhảy qua chướng ngại vật. Bạn có 3 tim.</p>
    <canvas class="gcan" id="gc" aria-hidden="true"></canvas>
    <ul class="list cards one">${GAME_LV.map(([n, t, d, ex], i) => { const off = i === 3 && sents < 3; return `<li><button class="item glv" data-l="${i + 1}" ${off ? "disabled" : ""}><span class="gnum">${i + 1}</span><span><b>${n}: ${t}</b><span class="muted">${off ? "Bài này chưa có đủ câu ví dụ." : `${d} Ví dụ: ${ex}`}</span></span><span class="gstar" aria-label="${stars[i]} trên 3 sao">${"★".repeat(stars[i])}<i>${"★".repeat(3 - stars[i])}</i></span></button></li>`; }).join("")}</ul>
    <label class="slow"><input type="checkbox" id="slow" ${slowGame ? "checked" : ""}> Chạy chậm, có gấp đôi thời gian</label></div>`;
  const w = gameWorld($("#gc")); w.idle = true; w.add(0, "包子"); w.loop();
  $("#slow").addEventListener("change", e => { slowGame = e.target.checked; });
  on(".glv", b => playGame(words, title, key, +b.dataset.l));
  window.scrollTo(0, 0);
}

function playGame(words, title, key, level) {
  enter(); busy = true; keyHandler = null; act("game");
  const seen = new Set(), uniq = f => x => !seen.has(f(x)) && seen.add(f(x));
  const list = level === 4
    ? shuffle(words).map(w => ({ w, x: gameSent(w) })).filter(o => o.x).filter(uniq(o => o.x.sm)).slice(0, 6)
    : shuffle(words).map(w => ({ w })).filter(uniq(o => o.w.h)).slice(0, 10);
  const total = list.length, missed = new Set(); let hearts = 3, coins = 0, cleared = 0, helped = 0, cur = null, state = "run";
  app.innerHTML = `<div class="study game"><div class="row ghud"><span id="hp" role="status"></span><span id="co"></span><div class="bar"><i></i></div><button class="link" id="quit">Dừng lại</button></div>
    <canvas class="gcan" id="gc" aria-hidden="true"></canvas><div class="gask" id="ask"></div>
    <form class="tools"><input type="text" id="py" class="pyin" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${level === 4 ? "Câu tiếng Trung" : "Pinyin"}" placeholder="${level === 4 ? "Gõ pinyin hoặc chữ Hán" : level === 3 ? "Ví dụ: xue2xi2" : "Ví dụ: xuexi"}"><button class="btn main">Gõ</button></form>
    ${level === 3 ? `<div class="row tones">${["ā", "á", "ǎ", "à"].map((t, i) => `<button type="button" class="btn" data-t="${i + 1}" aria-label="Thanh ${i + 1}"><kbd>${i + 1}</kbd> ${t}</button>`).join("")}</div>` : ""}
    <div class="row gfoot"><p id="msg" class="muted" aria-live="polite"></p>${level > 1 ? `<button class="link" id="tip">Gợi ý</button>` : ""}</div></div>`;
  const inp = $("#py"), world = gameWorld($("#gc")), hud = () => { $("#hp").textContent = "❤️".repeat(hearts) + "🤍".repeat(3 - hearts); $("#hp").setAttribute("aria-label", `Còn ${hearts} tim`); $("#co").innerHTML = `<i class="coin"></i>${coins}`; $("#co").setAttribute("aria-label", `${coins} xu`); $(".bar i").style.width = cleared / total * 100 + "%"; };
  const msg = t => { $("#msg").textContent = t; };
  let shown = 0; // số từ của câu đã lộ ra
  const ask = answer => {
    const { w, x } = cur;
    if (level === 4) {
      const n = answer ? x.s.length : Math.max(shown, eatSentence(inp.value, x).n);
      $("#ask").innerHTML = `<p class="mean">${esc(x.sm)}</p><div class="gtoks" lang="zh-CN">${x.s.map((t, i) => i < n ? `<span class="on"><i>${esc(x.sp[i])}</i><b class="hz">${esc(t)}</b></span>` : `<span><i>&nbsp;</i><b class="hz">${onlyHan(t).replace(/./gu, "□") || esc(t)}</b></span>`).join("")}</div>`;
    } else $("#ask").innerHTML = `${cells(w.h)}<div>${level === 1 || answer || shown ? `<p class="py">${esc(w.p)}</p>` : `<p class="py ghide">?</p>`}<p>${level === 1 || answer ? esc(w.m) : ""}</p></div>`;
  };
  const next = () => {
    cur = list.shift();
    if (!cur) return finishGame(true);
    shown = 0; state = "run"; inp.value = ""; delete cur.miss;
    const n = level === 4 ? letters(cur.x.sp.join("")).length : letters(cur.w.p).length;
    world.add([8 + 1.1 * n, 9 + 1.2 * n, 11 + 1.6 * n, 16 + 1.1 * n][level - 1] * (slowGame ? 2 : 1), level === 4 ? "句" : cur.w.h);
    setFont(); ask(); hud(); msg(level === 4 ? "Mỗi ô vuông là một chữ." : "");
    inp.focus({ preventScroll: true });
  };
  const win = () => {
    if (state !== "run" && state !== "stuck") return;
    const ok = state === "run" && !cur.miss;
    state = "jump"; ask(true); inp.value = "";
    if (ok) { coins += level; beep(880, 1320); }
    if (ok || !cur.again) tally(cur.w, ok);
    msg(ok ? "Đúng rồi!" : "Qua được rồi, từ này sẽ quay lại.");
    if (!ok && !cur.again) list.splice(Math.min(list.length, 2), 0, { ...cur, again: true }); else cleared++;
    hud(); const text = level === 4 ? cur.x.s.join("") : cur.w.h; setTimeout(() => autoSpeak(text), 150);
    world.jump(ok, next);
  };
  world.onHit = () => { // hết giờ, đụng chướng ngại vật
    if (state !== "run") return;
    hearts--; cur.miss = true; missed.add(cur.w); beep(220, 110); hud();
    if (hearts <= 0) { state = "over"; ask(true); return setTimeout(() => app.contains(inp) && finishGame(false), 1600); }
    state = "stuck"; ask(true); msg("Hết giờ. Xem đáp án rồi gõ lại để đi tiếp.");
  };
  const check = submit => {
    if (!cur || (state !== "run" && state !== "stuck")) return;
    if (level === 3 || /\d/.test(inp.value)) { const v = toneMark(inp.value); if (v !== inp.value) inp.value = v; }
    const v = inp.value;
    if (level === 4) { const r = eatSentence(v, cur.x); if (state === "run") ask(); if (r.done) return win(); if (submit) msg(r.n ? "Đúng đến đó rồi, xem lại từ tiếp theo." : "Chưa khớp, thử từ đầu câu."); return; }
    if (typedWord(v, cur.w, level === 3)) return win();
    if (submit && v.trim()) { msg(level === 3 && letters(v) === letters(cur.w.p) ? "Đúng chữ rồi, thanh điệu chưa đúng." : "Chưa đúng, thử lại nhé."); inp.classList.remove("wrong"); void inp.offsetWidth; inp.classList.add("wrong"); inp.select(); }
  };
  const finishGame = pass => {
    busy = false; world.stop();
    const wrong = missed.size + helped, st = !pass ? 0 : !wrong ? 3 : wrong <= 2 ? 2 : 1, old = S.game[key] || [0, 0, 0, 0];
    if (key && st > old[level - 1]) S.game[key] = old.map((v, i) => i === level - 1 ? st : v);
    save();
    const up = level < 4 && !(level === 3 && words.filter(gameSent).length < 3);
    app.innerHTML = `<div class="study stack gend"><p class="gstar big" aria-label="${st} trên 3 sao">${"★".repeat(st)}<i>${"★".repeat(3 - st)}</i></p><h1>${pass ? `Qua cấp ${GAME_LV[level - 1][0].toLowerCase()}!` : "Hết tim rồi"}</h1><p class="muted">Được ${coins} xu, qua ${cleared}/${total} ${level === 4 ? "câu" : "từ"}.${st === 3 ? " Không sai lần nào." : ""}</p>
      <div class="row">${pass && up ? `<button class="btn main big" id="up">Chơi cấp ${GAME_LV[level][0].toLowerCase()}</button>` : ""}<button class="btn ${pass && up ? "" : "main big"}" id="again">Chơi lại</button><button class="btn" id="menu">Chọn cấp</button><button class="btn" id="back">Xong</button></div>
      ${missed.size ? `<h2 class="gap">Từ cần xem lại</h2><div class="words">${[...missed].map(w => wordBtn(w)).join("")}</div>` : ""}</div>`;
    on("#up", () => playGame(words, title, key, level + 1)); on("#again", () => playGame(words, title, key, level)); on("#menu", () => startGame(words, title, key)); on("#back", exit);
    window.scrollTo(0, 0);
  };
  inp.addEventListener("input", e => { if (!e.isComposing) check(); });
  inp.addEventListener("compositionend", () => check());
  $("form").addEventListener("submit", e => { e.preventDefault(); check(true); inp.focus(); });
  on("[data-t]", b => { const at = inp.selectionEnd; inp.value = toneMark(inp.value.slice(0, at) + b.dataset.t) + inp.value.slice(at); inp.focus(); check(); });
  on("#tip", () => { if (state !== "run") return; if (!cur.tip) { cur.tip = true; helped++; } shown = level === 4 ? eatSentence(inp.value, cur.x).n + 1 : 1; ask(); inp.focus(); });
  on("#quit", () => { world.stop(); busy = false; save(); exit(); });
  window.scrollTo(0, 0); world.loop(); next();
}

let audio = null;
function beep(a, b) {
  if (!S.set.auto) return;
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
    o.type = "square"; o.frequency.setValueAtTime(a, t); o.frequency.setValueAtTime(b, t + .07);
    g.gain.setValueAtTime(.05, t); g.gain.exponentialRampToValueAtTime(.001, t + .22);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .23);
  } catch { /* máy không có âm thanh */ }
}

/* ---------- Thế giới trong game: cao 150 đơn vị, vẽ bằng ô vuông ---------- */
const BAO = `......kkkk......
....kkwsswkk....
...kwwswwswwk...
..kwwswwwwswsk..
.kwwwwwwwwwwwsk.
.kwwwwwwwwwwwsk.
kwwwwwkwwkwwwwsk
kwwwwwkwwkwwwwsk
kwwwrwwwwwwrwwsk
kwwwwwwkkwwwwwsk
.kwwwwwwwwwwwsk.
..kkssssssssskk.
....kkkkkkkkk...`.split("\n");
const INK_COL = { k: "#1b3350", w: "#fffdf6", s: "#e3d6bd", r: "#f2a0a0" };
function gameWorld(can) {
  const ctx = can.getContext("2d"), H = 150, GY = 122, HX = 44;
  let W = 300, k = 1, cam = 0, t = 0, last = 0, live = true, speed = 0, obs = null, y = 0, vy = 0, hop = null, bits = [], shake = 0, kind = 0;
  const size = () => { const r = can.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1); can.width = Math.max(1, r.width * d); can.height = Math.max(1, r.height * d); k = can.height / H; W = can.width / k; };
  // Làm tròn theo điểm ảnh thật để các ô không hở viền
  const px = v => Math.round(Math.round(v) * k) / k, box = (c, x, y, w, h) => { ctx.fillStyle = c; const a = px(x), b = px(y); ctx.fillRect(a, b, px(Math.round(x) + w) - a, px(Math.round(y) + h) - b); };
  const api = {
    idle: false, onHit: null,
    add(sec, text) { size(); const far = W - HX + 20; obs = { x: cam + HX + far, kind: kind++ % 3, text, broken: false }; speed = sec ? (far - 34) / sec : 0; },
    jump(coin, then) { hop = { coin, then }; },
    stop() { live = false; },
    step(dt) { // tách khỏi vòng vẽ để kiểm tra được
      t += dt; shake = Math.max(0, shake - dt);
      const gap = obs ? obs.x - cam - HX : 1e9;
      if (hop) {
        cam += 170 * dt;
        if (!hop.up && gap < 44) { hop.up = true; vy = -255; beep(520, 700); }
        if (hop.up) { y += vy * dt; vy += 640 * dt; }
        if (hop.up && !obs.broken && gap < 8) { obs.broken = true; for (let i = 0; i < 12; i++) bits.push({ x: obs.x + 10, y: 44, vx: (i % 4 - 1.5) * 40, vy: -40 - i * 9, life: .8, c: hop.coin && i < 5 ? "#ffd27a" : "#7fb2de" }); }
        if (hop.up && y >= 0 && vy > 0) { y = 0; vy = 0; const f = hop.then; hop = null; obs = null; f?.(); }
      } else if (obs && speed) {
        if (gap > 34) cam += speed * dt;
        else { speed = 0; shake = .4; api.onHit?.(); }
      }
      bits = bits.filter(b => { b.life -= dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vy += 420 * dt; return b.life > 0; });
    },
    draw() {
      ctx.setTransform(k, 0, 0, k, 0, 0); ctx.imageSmoothingEnabled = false;
      box("#cfe6f8", 0, 0, W + 1, H);
      for (let i = 0; i < 5; i++) { const x = ((i * 97 - cam * .15) % (W + 90) + W + 90) % (W + 90) - 50, cy = 14 + i % 3 * 13; box("#fff", x, cy, 34, 7); box("#fff", x + 7, cy - 5, 18, 5); }
      for (let x = -((cam * .35) % 90) - 90; x < W + 90; x += 90) for (let j = 0; j < 9; j++) box("#a9cdea", x + j * 5, GY - 6 - j * 6, 90 - j * 10, 6);
      const pit = obs && obs.kind === 2 ? obs.x - cam : null;
      for (let x = -(cam % 16) - 16; x < W + 16; x += 16) {
        if (pit !== null && x + 16 > pit - 2 && x < pit + 22) continue;
        box("#5d9c74", x, GY, 17, 5); box("#c79a6b", x, GY + 5, 17, H - GY); box("#a87d52", x, GY + 14, 17, 2); box("#a87d52", x + 7, GY + 5, 2, 9); box("#a87d52", x + 1, GY + 16, 2, 14);
      }
      if (obs) {
        const x = obs.x - cam;
        if (obs.kind === 0) { const q = Math.sin(t * 5) > 0 ? 1 : 0; box("#3b4c7a", x, GY - 14 + q, 20, 14 - q); box("#3b4c7a", x + 3, GY - 18 + q, 14, 4); box("#fff", x + 4, GY - 12, 4, 5); box("#fff", x + 12, GY - 12, 4, 5); box("#1b3350", x + 4, GY - 10, 2, 3); box("#1b3350", x + 12, GY - 10, 2, 3); }
        if (obs.kind === 1) for (let j = 0; j < 2; j++) { box("#4d9465", x + j * 11, GY - 26 + j * 7, 9, 26 - j * 7); box("#8cc79f", x + 2 + j * 11, GY - 26 + j * 7, 2, 26 - j * 7); box("#2f6b48", x + j * 11, GY - 13, 9, 2); }
        if (!obs.broken) {
          const n = [...obs.text].length, s = n > 4 ? 13 : 20, bw = n * s + 8, bx = x + 10 - bw / 2, by = 22 + (api.idle ? Math.sin(t * 2) * 2 : 0);
          box("#1b3350", bx - 2, by - 2, bw + 4, 30); box("#ffd27a", bx, by, bw, 26); box("#fff3d6", bx, by, bw, 3); box("#e0a94a", bx, by + 23, bw, 3);
          ctx.fillStyle = "#1b3350"; ctx.font = `${s}px ${getComputedStyle(document.documentElement).getPropertyValue("--hz")}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(obs.text, x + 10, by + 14);
        }
      }
      bits.forEach(b => box(b.c, b.x - cam, b.y, 5, 5));
      const hx = HX - 16 + (shake ? Math.sin(t * 60) * 3 : 0), hy = GY - 32 + y, run = !y && (speed || hop), a = Math.sin(t * (hop ? 26 : 13));
      box("#1b3350", hx + 9, hy + 25, 5, y ? 4 : 7 - (run && a > 0 ? 3 : 0)); box("#1b3350", hx + 19, hy + 25, 5, y ? 4 : 7 - (run && a <= 0 ? 3 : 0));
      const bob = run && a > .5 ? 1 : 0;
      BAO.forEach((r, j) => [...r].forEach((c, i) => c !== "." && box(INK_COL[c], hx + i * 2, hy + j * 2 + bob, 2, 2)));
    },
    loop() {
      size(); addEventListener("resize", size);
      const f = now => {
        if (!live || !can.isConnected) return removeEventListener("resize", size);
        const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
        if (!document.hidden && !dlg.open) api.step(dt);
        api.draw(); requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
    },
  };
  can.world = api;
  return api;
}
