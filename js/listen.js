"use strict";
/* Nghe thụ động (#nghe): truyện hoạt hình nhỏ (#nghe/1), nghe nền, phản xạ nhanh, nghe rồi viết; hoạt hình YouTube (#hoathinh) */
const REACT_SEC = 6; // số giây để trả lời câu phản xạ
const storySents = i => STORIES[i].lines.map((l, j) => ({ st: i, li: j, s: l[1].split(" "), sp: l[2].split(" "), sm: l[3], pic: STORIES[i].cast[l[0]][0] }));
const allStory = () => STORIES.flatMap((_, i) => storySents(i));
const sentOf = x => x.s && x.st !== undefined ? x : (e => e && { s: e.s, sp: e.sp, sm: e.sm, pic: picOf(x) })(exampleOf(x));
const fromLines = (ls, pic) => ls.map(l => ({ s: l[0].split(" "), sp: l[1].split(" "), sm: l[2], pic }));
const wordSents = ws => shuffle(ws).map(sentOf).filter(x => x && x.s.length > 2 && x.s.length < 12);
// Nguồn câu cho Nghe nền và Phản xạ
const HEAR = [
  ["Truyện hoạt hình nhỏ", () => shuffle(allStory())],
  ["Từ tôi đang học", () => wordSents(learned())],
  ["Câu HSK 1", () => wordSents(BY_LV[1])],
  ["Câu HSK 2", () => wordSents(BY_LV[2])],
  ["Bài đọc", () => shuffle(READINGS.flatMap(r => fromLines(r.lines, "📖")))],
  ["Đoạn chat giới trẻ", () => shuffle(CHATS.flatMap(c => fromLines(c.lines.map(l => l.slice(1)), "💬")))],
];
const heard = () => S.hear ||= { done: [], ms: [], vid: {} };
function cleanHear(d) {
  const o = { done: [], ms: [], vid: {} };
  if (Array.isArray(d?.done)) o.done = [...new Set(d.done.filter(i => STORIES[i]))];
  if (Array.isArray(d?.ms)) o.ms = d.ms.filter(x => x >= 0 && x <= REACT_SEC * 1e3).slice(-20);
  for (const [id] of TOONS) if (Array.isArray(d?.vid?.[id])) o.vid[id] = [...new Set(d.vid[id].filter(h => typeof h === "string" && /^\p{Script=Han}{1,8}$/u.test(h)))].slice(0, 60);
  return o;
}
S.hear = cleanHear(S.hear);
// Nghe không có câu hỏi thì vẫn ghi vào nhật ký
const noteHeard = k => { act(k); if (!S.hist.includes(cur)) { S.hist.push(cur); if (S.hist.length > HIST_MAX) S.hist.shift(); } save(); };
const toks = x => `<div class="sent all" lang="zh-CN">${x.s.map((t, k) => `<button class="tok" aria-label="${esc(t)}, ${esc(x.sp[k] || "")}"><i lang="zh-Latn">${esc(x.sp[k] || "")}</i><span class="hz">${esc(t)}</span></button>`).join("")}</div>`;
const secs = ms => (ms / 1000).toFixed(1).replace(".", ",") + " giây";
const avgMs = a => a.reduce((x, y) => x + y, 0) / a.length;

function listenPage(n) {
  if (n) return storyPage(+n - 1);
  const h = heard(), last = h.ms.at(-1);
  app.innerHTML = `<div class="practice listen"><h1>Nghe thụ động</h1><p class="muted">Nghe nhiều, hiểu dần, rồi phản xạ nhanh mà không cần dịch trong đầu. Mỗi ngày chỉ cần 5–10 phút.</p>${sesBox()}
    <section><h2>Bước 1: Xem truyện hoạt hình</h2><p class="muted">Truyện ngắn 8 câu, từ HSK 1–2, tự chạy và có giọng đọc.</p>
      <ul class="tiles">${STORIES.map((s, i) => `<li><a href="#nghe/${i + 1}">${picHtml(s.cast.map(c => c[0]).join(""))}<b>${esc(s.vi)}</b><span class="hz" lang="zh-CN">${s.t}</span>${h.done.includes(i) ? `<span class="seen">✓ Đã xem</span>` : ""}</a></li>`).join("")}</ul>
      <p><a href="#hoathinh">Xem hoạt hình Trung Quốc trên YouTube</a></p></section>
    <section class="panel"><h2>Bước 2: Nghe nền</h2><p class="muted">12 câu lặp đi lặp lại. Bạn chỉ cần nghe, có thể vừa nghe vừa làm việc khác.</p>
      <div class="hform"><label>Nghe gì<select id="hs">${HEAR.map(([t], i) => `<option value="${i}" ${i === 1 && !learned().length ? "disabled" : ""}>${t}</option>`).join("")}</select></label>
      <label>Bao lâu<select id="hm"><option value="5">5 phút</option><option value="10">10 phút</option><option value="20">20 phút</option></select></label>
      <label class="chk"><input type="checkbox" id="hg"> Chừa chỗ để tôi nói theo</label>${viVoice() ? `<label class="chk"><input type="checkbox" id="hv" checked> Đọc cả nghĩa tiếng Việt</label>` : ""}</div>
      <button class="btn main big" id="hgo">Bắt đầu nghe</button></section>
    <section><h2>Bước 3: Luyện phản xạ</h2><ul class="list cards">
      <li><button class="item" data-r="phan">${cells("快")}<span><b>Phản xạ nhanh</b><span class="muted">Nghe một câu, chọn nghĩa trong ${REACT_SEC} giây. 10 câu.</span>${last !== undefined ? `<span class="ilast">Lần trước trung bình ${secs(last)}</span>` : ""}</span></button></li>
      <li><button class="item" data-r="viet">${cells("听")}<span><b>Nghe rồi viết</b><span class="muted">Nghe câu, gõ pinyin và chọn chữ. 6 câu.</span></span></button></li></ul></section></div>`;
  on("#hgo", () => playHear(HEAR[$("#hs").value][1]().slice(0, 12), +$("#hm").value, $("#hg").checked, !!$("#hv")?.checked));
  on("[data-r]", b => orResume(b.dataset.r, () => b.dataset.r === "phan" ? startReact(reactPool()) : startWrite(shuffle(allStory()).filter(x => x.s.length < 7).slice(0, 6), null, true)));
}
// Phản xạ: nửa từ truyện, nửa từ câu của các từ đang học
const reactPool = () => { const mine = shuffle(learned()).filter(w => { const x = sentOf(w); return x && x.s.length > 2 && x.s.length < 9; }).slice(0, 5); return shuffle([...mine, ...shuffle(allStory()).slice(0, 10 - mine.length)]); };

/* ---------- Truyện hoạt hình nhỏ ---------- */
function storyPage(n) {
  const st = STORIES[n]; if (!st) return listenPage();
  setFont(); const list = storySents(n);
  app.innerHTML = `<div class="study stack"><nav class="crumbs"><a href="#nghe">Nghe thụ động</a> / <span>${esc(st.vi)}</span></nav><h1><span class="hz" lang="zh-CN">${st.t}</span></h1>${sesBox()}
    <div class="toon" data-bg="${st.bg}"><div class="tbub" aria-live="polite"><p class="mean">${esc(st.vi)}</p></div>
      <span class="tprop">${picHtml(st.prop)}</span><div class="tcast">${st.cast.map(c => `<span class="who2">${picHtml(c[0])}<small class="hz" lang="zh-CN">${c[1]}</small></span>`).join("")}</div></div>
    <div class="segs" aria-hidden="true">${list.map(() => "<i></i>").join("")}</div>
    <div class="row"><button class="btn main big" id="pp">Xem truyện</button><button class="btn" id="pv">Câu trước</button><button class="btn" id="nx">Câu sau</button></div>
    <div class="row"><button class="btn" id="hz">Ẩn chữ</button><button class="btn" id="py">Ẩn pinyin</button><button class="btn" id="tr">Ẩn nghĩa</button></div>
    <p class="muted">Lần đầu cứ xem hết. Lần sau thử ẩn nghĩa, rồi ẩn cả chữ để chỉ nghe.</p>
    <div class="row" id="end"><button class="btn" id="rx">Phản xạ với truyện này</button><button class="btn" id="wr">Nghe rồi viết</button></div></div>`;
  const toon = $(".toon"), bub = $(".tbub"), who = [...app.querySelectorAll(".who2")];
  let i = -1, playing = false;
  const label = t => { $("#pp").textContent = t; };
  const show = () => {
    const x = list[i], k = st.lines[i][0];
    bub.dataset.k = k; bub.innerHTML = `${toks(x)}<p class="mean">${esc(x.sm)}</p>`;
    who.forEach((w, j) => { w.classList.remove("talk"); if (j === k) { void w.offsetWidth; w.classList.add("talk"); } });
    app.querySelectorAll(".segs i").forEach((s, j) => s.classList.toggle("on", j <= i));
  };
  const run = async () => {
    const me = ++playId, ok = () => me === playId && toon.isConnected; playing = true; label("Tạm dừng");
    while (i < list.length) {
      show(); await wait(300); if (!ok()) return;
      await say(list[i].s.join("")); if (!ok()) return;
      who.forEach(w => w.classList.remove("talk"));
      await wait(1300); if (!ok()) return;
      if (i === list.length - 1) break;
      i++;
    }
    playing = false; label("Xem lại"); if (!heard().done.includes(n)) heard().done.push(n);
    noteHeard("xem"); $("#rx").classList.add("main");
  };
  const stop = () => { stopPlay(); synth?.cancel(); playing = false; label(i < 0 ? "Xem truyện" : "Xem tiếp"); };
  const jump = d => { stopPlay(); synth?.cancel(); i = Math.min(list.length - 1, Math.max(0, i + d)); run(); };
  on("#pp", () => { if (playing) return stop(); if (i < 0 || $("#pp").textContent === "Xem lại") i = 0; run(); });
  on("#pv", () => jump(-1)); on("#nx", () => jump(1));
  [["#hz", "no-hz", "chữ"], ["#py", "no-py", "pinyin"], ["#tr", "no-vi", "nghĩa"]].forEach(([id, c, t]) => on(id, b => { b.textContent = (toon.classList.toggle(c) ? "Hiện " : "Ẩn ") + t; }));
  on("#rx", () => { stop(); orResume("phan", () => startReact(shuffle(list))); });
  on("#wr", () => { stop(); orResume("viet", () => startWrite(list, null, true)); });
}

/* ---------- Nghe nền: câu lặp lại, tự chạy đến hết giờ ---------- */
const viVoice = () => synth?.getVoices().find(v => /^vi/i.test(v.lang));
const sayVi = text => new Promise(done => { const v = viVoice(); if (!v) return done(); const u = new SpeechSynthesisUtterance(text); u.lang = "vi-VN"; u.voice = v; u.onend = u.onerror = done; setTimeout(done, 1500 + text.length * 150); synth.speak(u); });
function playHear(list, minutes, gap, vi) {
  if (!list.length) return;
  enter(); busy = true; noteHeard("nen");
  let lock = null, left = minutes * 60, i = 0, round = 1, on1 = true;
  const keepOn = () => navigator.wakeLock?.request("screen").then(l => { if (stage.isConnected) lock = l; else l.release(); }).catch(() => {});
  app.innerHTML = `<div class="reel"><div class="stage" id="stage" data-c="1"></div><div class="row hstat"><span id="hr"></span><span id="ht"></span></div>
    <div class="row"><button class="btn main" id="pp">Tạm dừng</button><button class="btn" id="nx">Câu sau</button><button class="btn" id="quit">Dừng nghe</button></div><p class="muted">Giữ màn hình sáng. Nhiều điện thoại sẽ ngừng đọc khi khóa màn hình.</p></div>`;
  const stage = $("#stage");
  const clock = () => { $("#ht").textContent = `Còn ${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`; $("#hr").textContent = `Lượt ${round}, câu ${i + 1}/${list.length}`; };
  const tick = setInterval(() => { if (!stage.isConnected) { clearInterval(tick); lock?.release().catch(() => {}); return; } if (on1 && left > 0) { left--; clock(); } }, 1000);
  const over = () => {
    clearInterval(tick); stopPlay(); lock?.release().catch(() => {}); busy = false; on1 = false; $(".hstat").remove(); $("#pp").remove(); $("#nx").remove(); $("#quit").textContent = "Xong";
    stage.innerHTML = `<div class="scene"><p class="mean">Bạn đã nghe ${minutes} phút</p><button class="btn" id="rx">Thử phản xạ với các câu vừa nghe</button></div>`;
    on("#rx", () => startReact(shuffle(list).slice(0, 8)));
  };
  const run = async () => {
    const me = ++playId, ok = () => me === playId && stage.isConnected;
    while (ok()) {
      if (left <= 0) return over();
      const x = list[i], text = x.s.join(""), hold = 900 + text.length * 330 / S.set.rate; clock(); setFont();
      stage.innerHTML = `<div class="scene">${picHtml(x.pic || "")}${toks(x)}<p class="mean hid">${esc(x.sm)}</p><div class="echo" hidden><b>Nói theo</b><span class="bar"><i></i></span></div></div>`;
      stage.querySelectorAll(".tok").forEach(t => t.classList.add("lit"));
      const echo = async () => { if (!gap) return wait(700); const e = $(".echo", stage), b = $("i", e); e.hidden = false; b.style.transition = "none"; b.style.width = "0"; void b.offsetWidth; b.style.transition = `width ${hold}ms linear`; b.style.width = "100%"; await wait(hold); if (ok()) e.hidden = true; };
      await wait(400); if (!ok()) return;
      await say(text); if (!ok()) return;
      await echo(); if (!ok()) return;
      $(".mean", stage).classList.remove("hid"); // nghe trước, nghĩa hiện sau
      if (vi) await sayVi(x.sm); else await wait(900); if (!ok()) return;
      await wait(400); if (!ok()) return;
      await say(text); if (!ok()) return;
      await echo(); if (!ok()) return;
      await wait(700); if (!ok()) return;
      if (++i >= list.length) { i = 0; round++; list = shuffle(list); }
    }
  };
  on("#pp", b => { on1 = !on1; b.textContent = on1 ? "Tạm dừng" : "Nghe tiếp"; if (on1) run(); else { stopPlay(); synth?.cancel(); } });
  on("#nx", () => { synth?.cancel(); if (++i >= list.length) { i = 0; round++; } on1 = true; $("#pp").textContent = "Tạm dừng"; run(); });
  on("#quit", exit);
  keepOn(); run();
}

/* ---------- Phản xạ nhanh: nghe xong chọn nghĩa trước khi hết giờ ---------- */
function startReact(list, from) {
  act("phan");
  const again = new Set(), ms = [], all = shuffle(allStory());
  runRounds(list, (box, it, done) => {
    const x = sentOf(it), text = x.s.join(""), size = x.sm.length;
    const opts = shuffle([x.sm, ...[...new Set(all.map(y => y.sm))].filter(m => m !== x.sm).sort((a, b) => Math.abs(a.length - size) - Math.abs(b.length - size)).slice(0, 8).sort(() => Math.random() - .5).slice(0, 2)]);
    box.innerHTML = `<p class="muted" style="text-align:center">Nghe rồi chọn nghĩa thật nhanh</p><div class="q react"><button class="btn big" id="rs">${ICON.say}<span>Nghe lại</span></button><span class="bar"><i style="width:100%"></i></span>${voice ? "" : `<p class="muted">Máy chưa có giọng tiếng Trung, bạn đọc câu này nhé.</p>${toks(x)}`}</div>
      <div class="opts fix">${opts.map((o, i) => `<button class="opt" data-i="${i}"><kbd>${i + 1}</kbd><span>${esc(o)}</span><span class="mark"></span></button>`).join("")}</div><div class="ans" aria-live="polite"></div>`;
    let used = false, t0 = 0, timer; const bar = $(".react .bar i", box), me = ++playId;
    const pick = i => {
      if (used || i >= opts.length) return; used = true; clearTimeout(timer); stopPlay(); synth?.cancel();
      const ok = opts[i] === x.sm, t = t0 ? Math.min(REACT_SEC * 1e3, performance.now() - t0) : 0;
      const w = getComputedStyle(bar).width; bar.style.transition = "none"; bar.style.width = w;
      box.querySelectorAll(".opt").forEach((b, j) => { b.disabled = true; if (opts[j] === x.sm) { b.classList.add("good"); $(".mark", b).textContent = "✓"; } else if (j === i) { b.classList.add("bad"); $(".mark", b).textContent = "✗"; } });
      ms.push(ok ? t : REACT_SEC * 1e3);
      if (!ok && !again.has(it)) { again.add(it); list.push(it); } // sai hoặc chậm thì gặp lại ở cuối
      finish(box, `<p class="verdict ${ok ? "yes" : "no"}">${ok ? `Đúng rồi, ${secs(t)}` : i < 0 ? "Hết giờ, câu này sẽ quay lại" : "Chưa đúng, câu này sẽ quay lại"}</p>${sentBox(x)}`, ok, done);
      if (!ok) autoSpeak(text);
    };
    on("#rs", () => { if (!used) speak(text); }, box); on(".opt", b => pick(+b.dataset.i), box);
    keyHandler = e => { if (/^[1-3]$/.test(e.key) && !used) pick(e.key - 1); };
    (async () => {
      await wait(350); if (me !== playId || used) return;
      await say(text); if (me !== playId || used || !box.isConnected) return;
      t0 = performance.now(); bar.style.transition = `width ${REACT_SEC}s linear`; bar.style.width = "0";
      timer = setTimeout(() => { if (me === playId && box.isConnected) pick(-1); }, REACT_SEC * 1e3);
    })();
  }, () => {
    if (!ms.length) return summary({ asked: 0, right: 0, missed: [] });
    const now = avgMs(ms), h = heard(), old = h.ms.at(-1); h.ms.push(Math.round(now)); h.ms = h.ms.slice(-20); save();
    app.innerHTML = `<div class="study stack"><h1>Phản xạ trung bình ${secs(now)}</h1><p>${old === undefined ? "Đây là mốc đầu tiên. Lần sau web sẽ so với mốc này." : now < old - 50 ? `Nhanh hơn lần trước ${secs(old - now)}.` : now > old + 50 ? `Lần trước là ${secs(old)}. Nghe nền thêm vài phút rồi thử lại nhé.` : "Bằng lần trước."}</p>
      <p class="muted">Câu sai hoặc hết giờ tính là ${REACT_SEC} giây.${again.size ? ` Có ${again.size} câu cần nghe thêm.` : ""}</p>
      <div class="row"><button class="btn main big" id="back">Xong</button>${again.size ? `<button class="btn" id="more">Nghe nền các câu này 5 phút</button>` : ""}</div></div>`;
    on("#back", exit); on("#more", () => playHear([...again].map(sentOf), 5, false, false));
  }, { from });
}

/* ---------- Hoạt hình trên YouTube ---------- */
const TOON_LV = ["", "Dễ, làm cho người học", "Vừa, truyện kể dài hơn", "Khó, phim cho người Trung Quốc xem"];
let ytApi = null;
const loadYt = () => ytApi ||= new Promise((ok, no) => {
  if (window.YT?.Player) return ok();
  window.onYouTubeIframeAPIReady = ok; const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; s.onerror = () => { ytApi = null; s.remove(); no(); }; document.head.append(s);
});
const mmss = m => `${m} phút`;
function toonPage(id) {
  const v = TOONS.find(x => x[0] === id); if (v) return toonPlay(v);
  const h = heard();
  app.innerHTML = `<div class="stack"><nav class="crumbs"><a href="#nghe">Nghe thụ động</a> / <span>Hoạt hình</span></nav><h1>Hoạt hình tiếng Trung</h1><p class="muted">Video trên YouTube, cần có mạng. Bắt đầu từ mức dễ, hiểu khoảng một nửa là đủ để học.</p>
    ${[1, 2, 3].map(l => `<h2 class="gap">${TOON_LV[l]}</h2><ul class="list">${TOONS.filter(x => x[3] === l).map(x => `<li class="vid"><span><b>${esc(x[1])}</b><span class="muted">${esc(x[2])}, ${mmss(x[4])}. ${esc(x[5])}.</span>${h.vid[x[0]]?.length ? `<span class="seen">Đã ghi ${h.vid[x[0]].length} từ</span>` : ""}</span><a class="btn" href="#hoathinh/${x[0]}">Xem và luyện nghe</a></li>`).join("")}</ul>`).join("")}</div>`;
}
function toonPlay(v) {
  const id = v[0], url = `https://www.youtube.com/watch?v=${id}`, words = heard().vid[id] ||= [];
  app.innerHTML = `<div class="study stack"><nav class="crumbs"><a href="#nghe">Nghe thụ động</a> / <a href="#hoathinh">Hoạt hình</a></nav><h1>${esc(v[1])}</h1>
    <div class="frame"><div id="ytp"></div></div>
    <div class="row"><button class="btn main" id="yb" disabled>Nghe lại 5 giây</button><button class="btn" id="ys" disabled aria-pressed="false">Chậm lại</button><button class="btn" id="yp" disabled>Chạy / Dừng</button></div>
    <p class="muted" id="ym">${esc(v[2])}. <a target="_blank" rel="noopener" href="${url}">Mở trên YouTube</a></p>
    <section class="panel"><h2>Từ tôi nghe được</h2><p class="muted">Nghe thấy từ nào quen thì gõ pinyin rồi chọn chữ. Ghi 3–5 từ mỗi lần xem là đủ.</p><input class="pyin" id="yi" aria-label="Từ nghe được" placeholder="ví dụ: xie4xie" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><div id="ime"></div><ul class="got" id="yw"></ul></section>
    <section><h2>Cách xem để nhớ lâu</h2><ol><li>Lần đầu xem hết, không dừng, đoán ý qua hình.</li><li>Lần hai bật Chậm lại, bấm Nghe lại 5 giây ở chỗ thấy quen và ghi từ.</li><li>Hôm sau xem lại đúng tập đó. Bạn sẽ thấy mình nghe ra nhiều hơn.</li></ol></section></div>`;
  const draw = () => { $("#yw").innerHTML = words.map(h => { const w = findWord(h); return `<li>${w ? `<button class="link" data-word="${w.id}"><span class="hz" lang="zh-CN">${h}</span> ${esc(w.p)}</button> <span class="muted">${esc(parts(w.m)[0] || w.m)}</span>` : `<span class="hz" lang="zh-CN">${esc(h)}</span>`}<button class="link" data-del="${h}" aria-label="Bỏ từ ${h}">Bỏ</button></li>`; }).join(""); on("[data-del]", b => { words.splice(words.indexOf(b.dataset.del), 1); save(); draw(); }); };
  const inp = $("#yi");
  attachIme(inp, $("#ime"), { onPick: c => { if (!words.includes(c.h) && words.length < 60) { words.unshift(c.h); noteHeard("hinh"); } inp.value = ""; inp.dispatchEvent(new Event("input")); draw(); return false; } });
  draw();
  const box = $("#ytp");
  const fail = () => { if (!box.isConnected && !$("#ym")) return; $("#ym").innerHTML = `Không mở được video ở đây. <a target="_blank" rel="noopener" href="${url}">Xem trên YouTube</a>`; };
  loadYt().then(() => {
    if (!box.isConnected) return;
    const p = new YT.Player(box, { host: "https://www.youtube-nocookie.com", videoId: id, width: "100%", height: "100%", playerVars: { rel: 0, playsinline: 1, hl: "vi" }, events: { onError: fail, onReady: () => {
      if (!$("#yb")) return;
      ["#yb", "#ys", "#yp"].forEach(s => { $(s).disabled = false; });
      on("#yb", () => { p.seekTo(Math.max(0, p.getCurrentTime() - 5), true); p.playVideo(); });
      on("#ys", b => { const slow = b.getAttribute("aria-pressed") !== "true"; p.setPlaybackRate(slow ? 0.75 : 1); b.setAttribute("aria-pressed", slow); b.textContent = slow ? "Tốc độ thường" : "Chậm lại"; });
      on("#yp", () => p.getPlayerState() === 1 ? p.pauseVideo() : p.playVideo());
    } } });
  }, fail);
}
