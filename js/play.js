"use strict";
/* Học vui: ghép hình (#ghep), video từ vựng và YouTube (#video), đoạn chat (#chat, #chat/2) */
const SLANG = new Map(BY_LV[8].map(w => [w.h, w]));
const withPic = ws => ws.filter(w => PICS[w.h]); // chỉ hình rõ nghĩa mới dùng để đố
const funRow = () => `<div class="fun"><button data-fun="the">${picHtml("🃏")}<b>Flashcard</b></button><button data-fun="game">${picHtml("🎮")}<b>Game gõ chữ</b></button><a href="#nghe">${picHtml("🎧")}<b>Nghe thụ động</b></a><a href="#hoathinh">${picHtml("📺")}<b>Hoạt hình</b></a><a href="#ghep">${picHtml("🧩")}<b>Ghép hình</b></a><a href="#video">${picHtml("🎬")}<b>Video</b></a><a href="#chat">${picHtml("💬")}<b>Đoạn chat</b></a><a href="#lib/8/tu">${picHtml("🔥")}<b>Từ giới trẻ</b></a></div>`;
// Các nhóm từ để chọn cho Ghép hình và Video
const SETS = () => [["Từ tôi đang học", learned()], ["Từ giới trẻ", BY_LV[8]], ["HSK 1", BY_LV[1]], ["HSK 2", BY_LV[2]], ["HSK 3", BY_LV[3]]];

/* ---------- Ghép hình, ghép cặp ---------- */
function matchHome() {
  const sets = SETS().map(([n, ws]) => [n, withPic(ws), ws]);
  const row = (kind, i, [n, pics, ws]) => { const c = (kind === "p" ? pics : ws).length; return `<button class="btn" data-${kind}="${i}" ${c < 6 ? "disabled" : ""}>${n} (${c})</button>`; };
  app.innerHTML = `<div class="stack"><h1>Ghép hình</h1><p class="muted">Bấm một hình rồi bấm chữ đúng. Mỗi lượt 12 từ.</p>
    <h2>Nối hình với chữ</h2><div class="row">${sets.map((s, i) => row("p", i, s)).join("")}</div>
    <h2 class="gap">Nối nghĩa với chữ</h2><p class="muted">Dành cho cả những từ không vẽ thành hình được.</p><div class="row">${sets.map((s, i) => row("m", i, s)).join("")}</div>
    ${learned().length < 6 ? `<p class="muted">Học từ 6 từ trở lên thì mở được nhóm "Từ tôi đang học".</p>` : ""}</div>`;
  on("[data-p]", b => startMatch(shuffle(sets[b.dataset.p][1]), true));
  on("[data-m]", b => startMatch(shuffle(sets[b.dataset.m][2]), false));
}
function startMatch(words, pics) {
  // Trong một bảng không được có hai hình, hai nghĩa hay hai chữ giống nhau
  const face = w => pics ? PICS[w.h] : w.m, boards = [], used = new Set();
  for (const w of words) {
    if (used.size >= 12) break;
    const fits = b => b.length < 6 && !b.some(x => face(x) === face(w) || x.h === w.h || clash(x, w));
    let b = boards.find(fits);
    if (!b && boards.length < 2) boards.push(b = []);
    if (b) { b.push(w); used.add(w); }
  }
  enter(); busy = true; act("match");
  const t0 = Date.now(), missed = new Set(); let n = 0;
  const next = () => {
    if (n >= boards.length) {
      busy = false; save();
      const all = boards.flat(), sec = Math.round((Date.now() - t0) / 1000);
      app.innerHTML = `<div class="study stack"><h1>Xong ${all.length} cặp trong ${sec} giây</h1><p class="muted">${missed.size ? `Nhầm ${missed.size} từ. Xem lại rồi chơi lại cho nhanh hơn nhé.` : "Không nhầm từ nào!"}</p>
        ${missed.size ? `<div class="words">${[...missed].map(w => wordBtn(w)).join("")}</div>` : ""}<div class="row"><button class="btn main" id="again">Chơi lại</button><button class="btn" id="back">Xong</button></div></div>`;
      on("#again", () => startMatch(shuffle(all), pics)); on("#back", exit);
      return;
    }
    const b = boards[n++]; let sel = null, left = b.length;
    setFont();
    app.innerHTML = `<div class="study"><div class="row"><div class="bar"><i style="width:${(n - 1) / boards.length * 100}%"></i></div><button class="link" id="quit">Dừng lại</button></div>
      <div class="match ${pics ? "" : "text"}"><div>${shuffle(b).map(w => `<button class="mt" data-w="${w.id}" data-s="f">${pics ? picHtml(face(w), "", esc(w.m)) : `<span>${esc(face(w))}</span>`}</button>`).join("")}</div>
      <div>${shuffle(b).map(w => `<button class="mt" data-w="${w.id}" data-s="h" lang="zh-CN"><span class="hz">${w.h}</span></button>`).join("")}</div></div>
      <p id="msg" class="muted" style="text-align:center;min-height:3.5em" aria-live="polite">Bấm một ô ở mỗi bên.</p></div>`;
    on("#quit", () => { save(); exit(); });
    on(".mt", el => {
      const w = BY_ID[el.dataset.w];
      if (el.dataset.s === "h") autoSpeak(w.h);
      if (!sel || sel.dataset.s === el.dataset.s) { sel?.classList.remove("sel"); sel = sel === el ? null : el; sel?.classList.add("sel"); return; }
      const a = sel, other = BY_ID[a.dataset.w], hw = el.dataset.s === "h" ? w : other; sel = null; a.classList.remove("sel");
      if (other === w) {
        [a, el].forEach(x => { x.disabled = true; x.classList.add("done"); });
        $("#msg").innerHTML = `<span class="hz" style="font-size:1.5rem;color:var(--ink)">${w.h}</span> <span class="py">${esc(w.p)}</span><br>${esc(w.m)}`;
        if (a.dataset.s === "h") autoSpeak(w.h);
        if (!missed.has(w)) tally(w, true);
        if (!--left) setTimeout(() => el.isConnected && next(), 900);
      } else {
        if (!missed.has(hw)) { missed.add(hw); tally(hw, false); }
        [a, el].forEach(x => { x.classList.remove("wrong"); void x.offsetWidth; x.classList.add("wrong"); });
        $("#msg").textContent = "Chưa khớp, thử ô khác nhé.";
      }
    });
  };
  next();
}

/* ---------- Video từ vựng: mỗi từ là một cảnh ngắn tự chạy ---------- */
let playId = 0;
const stopPlay = () => { playId++; };
const wait = ms => new Promise(r => setTimeout(r, ms));
// Đọc rồi báo xong; nếu máy không có giọng đọc thì chờ theo độ dài câu
const say = text => new Promise(done => {
  const ms = 700 + text.length * 330 / S.set.rate;
  if (!synth || !voice) return setTimeout(done, ms);
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "zh-CN"; u.rate = S.set.rate; u.voice = voice;
  let mute = false; watchMute(u, () => { mute = true; setTimeout(done, ms); }); // không ra tiếng thì vẫn giữ nhịp để kịp đọc
  u.onend = u.onerror = () => { if (!mute) done(); }; setTimeout(done, ms * 2 + 1500);
  synth.speak(u);
});
function playWords(words) {
  words = words.slice(0, 20); enter(); busy = true;
  let i = 0, paused = false;
  app.innerHTML = `<div class="reel"><div class="stage" id="stage"></div><div class="segs" aria-hidden="true">${words.map(() => "<i></i>").join("")}</div>
    <div class="row"><button class="btn" id="pv">Từ trước</button><button class="btn main" id="pp">Tạm dừng</button><button class="btn" id="nx">Từ sau</button><button class="btn" id="quit">Đóng</button></div></div>`;
  const stage = $("#stage");
  const run = async () => {
    const me = ++playId, ok = () => me === playId && stage.isConnected;
    for (; i < words.length; i++) {
      const w = words[i], s = w.s ? w : sentencesWith(w.h)[0];
      app.querySelectorAll(".segs i").forEach((x, j) => x.classList.toggle("on", j <= i));
      setFont();
      stage.dataset.c = i % 4;
      stage.innerHTML = `<div class="scene">${picHtml(picOf(w))}${cells(w.h)}<p class="py">${esc(w.p)}</p><p class="mean">${esc(w.m)}</p></div>`;
      await wait(350); if (!ok()) return;
      await say(w.h); if (!ok()) return;
      await wait(500); if (!ok()) return;
      await say(w.h); if (!ok()) return;
      await wait(400); if (!ok()) return;
      if (s) {
        stage.innerHTML = `<div class="scene">${picHtml(picOf(w))}<div class="sent all" lang="zh-CN">${s.s.map((t, k) => `<span class="tok ${onlyHan(t) === w.h ? "key" : ""}"><i>${esc(s.sp[k])}</i><span class="hz">${esc(t)}</span></span>`).join("")}</div><p class="mean">${esc(s.sm)}</p></div>`;
        const text = s.s.join(""), toks = [...stage.querySelectorAll(".tok")];
        let at = 0; // chữ sáng dần theo tốc độ đọc
        const light = async () => { for (const t of toks) { if (!ok()) return; t.classList.add("lit"); at++; await wait(onlyHan(t.textContent).length * 260 / S.set.rate); } };
        light();
        await say(text); if (!ok()) return;
        await wait(1100); if (!ok()) return;
      }
    }
    i = 0; paused = true; $("#pp").textContent = "Xem lại";
    stage.innerHTML = `<div class="scene"><p class="mean">Hết ${words.length} từ</p><button class="btn" id="mt2">Ghép cặp để kiểm tra</button></div>`;
    on("#mt2", () => startMatch(shuffle(words), false));
  };
  const jump = d => { i = Math.min(words.length - 1, Math.max(0, i + d)); paused = false; $("#pp").textContent = "Tạm dừng"; synth?.cancel(); run(); };
  const toggle = () => { if (paused) return jump(0); paused = true; stopPlay(); synth?.cancel(); $("#pp").textContent = "Chạy tiếp"; };
  on("#pv", () => jump(-1)); on("#nx", () => jump(1)); on("#pp", toggle);
  on("#quit", exit);
  run();
}
function videoHome() {
  const sets = SETS(), groups = {};
  VIDEOS.forEach(v => (groups[v[3]] ||= []).push(v));
  app.innerHTML = `<div class="stack"><h1>Video</h1><h2>Video từ vựng</h2><p class="muted">Mỗi từ là một cảnh ngắn có hình, giọng đọc và câu ví dụ, tự chạy như lướt video. Mỗi lượt 10 từ.</p>
    <div class="row">${sets.map(([n, ws], i) => `<button class="btn" data-v="${i}" ${ws.length ? "" : "disabled"}>${n}</button>`).join("")}</div>
    <h2 class="gap">Hoạt hình tiếng Trung</h2><p class="muted">Có nút nghe lại 5 giây, chạy chậm và chỗ ghi từ nghe được.</p><div class="row"><a class="btn main" href="#hoathinh">Chọn hoạt hình</a><a class="btn" href="#nghe">Nghe thụ động</a></div>
    <h2 class="gap">Video thật trên YouTube</h2><p class="muted">Video của các kênh dạy tiếng Trung, cần có mạng. Nghe lần đầu không cần hiểu hết.</p><div id="yt"></div>
    ${Object.entries(groups).map(([g, vs]) => `<h3>${g}</h3><ul class="list">${vs.map(v => `<li class="vid"><span><b>${esc(v[1])}</b><span class="muted">${esc(v[2])}</span></span><span class="row"><button class="btn" data-yt="${v[0]}">Xem ở đây</button><a class="link" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${v[0]}">Mở YouTube</a></span></li>`).join("")}</ul>`).join("")}</div>`;
  // Từ có hình được xếp trước cho dễ nhớ
  on("[data-v]", b => { const ws = sets[b.dataset.v][1]; playWords([...shuffle(ws.filter(hasPic)), ...shuffle(ws.filter(w => !hasPic(w) && w.s))].slice(0, 10)); });
  on("[data-yt]", b => {
    const v = VIDEOS.find(x => x[0] === b.dataset.yt);
    $("#yt").innerHTML = `<div class="frame"><iframe src="https://www.youtube-nocookie.com/embed/${v[0]}?rel=0" title="${esc(v[1])}" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div><p>${esc(v[1])} <span class="muted">(${esc(v[2])})</span></p>`;
    $("#yt").scrollIntoView({ block: "center" });
  });
}

/* ---------- Đoạn chat ---------- */
function chatPage(n) {
  if (n) act("chat");
  const c = CHATS[n - 1];
  if (!c) {
    app.innerHTML = `<div class="stack"><h1>Đoạn chat</h1><p class="muted">Người trẻ Trung Quốc nhắn tin thế nào? Bấm để hiện từng tin, hoặc cho tự chạy.</p>
      <ul class="list cards">${CHATS.map((x, i) => `<li><a class="item" href="#chat/${i + 1}">${picHtml(x.e)}<span><b class="hz" style="font-size:1.5rem" lang="zh-CN">${x.t}</b><span class="muted">${x.vi}: ${esc(x.about)}</span></span></a></li>`).join("")}</ul></div>`;
    return;
  }
  setFont();
  app.innerHTML = `<div class="study stack"><nav class="crumbs"><a href="#chat">Đoạn chat</a> / <span>${c.vi}</span></nav><h1><span class="hz" lang="zh-CN">${c.t}</span></h1><p class="muted">${esc(c.about)}. <span class="newkey">Từ tô vàng</span> là từ giới trẻ. Bấm vào từ để xem pinyin.</p>
    <div class="row"><button class="btn" id="py">Hiện pinyin</button><button class="btn" id="tr">Hiện bản dịch</button></div><div class="chat" id="chat" aria-live="polite"></div>
    <div class="row" id="ctl"><button class="btn main big" id="nx">Tin tiếp theo</button><button class="btn" id="auto">Tự chạy</button></div><div id="end"></div></div>`;
  let i = 0; const box = $("#chat");
  const add = () => {
    const [who, zh, py, vi] = c.lines[i++], me = who === "我", el = document.createElement("div");
    el.className = "msg" + (me ? " me" : "");
    el.innerHTML = `<span class="who hz" lang="zh-CN" aria-label="${me ? "Tôi" : who}">${me ? "我" : who.at(-1)}</span><div class="bub">${sentence(zh.split(" "), py.split(" "))}<p class="vi">${esc(vi)}</p></div>`;
    el.querySelectorAll(".tok").forEach(t => { if (SLANG.has(onlyHan($(".hz", t).textContent))) t.classList.add("key"); });
    box.append(el);
    $("#ctl").scrollIntoView({ block: "nearest" });
    if (i >= c.lines.length) finishChat();
    return zh.replace(/ /g, "");
  };
  const finishChat = () => {
    $("#ctl").innerHTML = `<button class="btn" id="re">Xem lại từ đầu</button>`; on("#re", () => { stopPlay(); synth?.cancel(); chatPage(n); });
    const [q, right, ...bad] = c.ask, used = [...new Set(c.lines.flatMap(l => l[1].split(" ").map(onlyHan)))].map(h => SLANG.get(h)).filter(Boolean);
    $("#end").innerHTML = `<h2 class="gap">${esc(q)}</h2><div class="opts" style="margin-top:.75rem">${shuffle([right, ...bad]).map(o => `<button class="opt"><span>${esc(o)}</span><span class="mark"></span></button>`).join("")}</div>
      <h2 class="gap">Từ giới trẻ trong đoạn này</h2><div class="words" style="margin:.75rem 0">${used.map(w => wordBtn(w)).join("")}</div><button class="btn main" id="ln">Học những từ này</button>`;
    on(".opt", b => {
      const ok = b.firstChild.textContent === right;
      app.querySelectorAll(".opt").forEach(x => { x.disabled = true; if (x.firstChild.textContent === right) { x.classList.add("good"); $(".mark", x).textContent = "✓"; } });
      if (!ok) { b.classList.add("bad"); $(".mark", b).textContent = "✗"; }
      count(ok); save();
    });
    const nw = used.filter(w => !rec(w));
    nw.length ? on("#ln", () => { stopPlay(); startLesson([], nw); }) : $("#ln").remove();
  };
  on("#nx", () => autoSpeak(add()));
  on("#auto", async () => {
    const me = ++playId; $("#nx").disabled = $("#auto").disabled = true;
    while (i < c.lines.length && me === playId && box.isConnected) { await say(add()); await wait(500); }
  });
  const flip = (id, cls, t) => on(id, b => { const o = box.classList.toggle(cls); b.textContent = (o ? "Ẩn " : "Hiện ") + t; });
  flip("#py", "py-on", "pinyin"); flip("#tr", "vi-on", "bản dịch");
}

route();
