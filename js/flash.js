"use strict";
/* Flashcard: trước là chữ và hình, sau là pinyin, nghĩa, ví dụ. Thẻ chưa nhớ quay lại sau vài thẻ, thẻ đã nhớ vào lịch ôn hằng ngày */
let flashPic = true, flashSide = "h";
function startFlash(words, title, from) {
  words = [...new Set(words)].slice(0, 20);
  if (!words.length) return;
  enter(); busy = true; act("flash");
  const queue = from ? from.list.map(([id, need, seen]) => ({ w: BY_ID[id], need, seen })) : words.map(w => ({ w, need: 1, seen: 0 })), total = words.length, missed = new Set((from?.miss || []).map(id => BY_ID[id])); let done = from ? Math.max(0, total - queue.length) : 0, first = from?.r || 0, marks = from?.i || 0;
  app.innerHTML = `<div class="study flash"><div class="row"><div class="bar"><i></i></div><button class="link" id="quit">Lưu và dừng</button></div>
    <div class="row fopt"><span class="muted" id="left"></span><button class="icon ${flashPic ? "on" : ""}" id="pic" aria-pressed="${flashPic}">${ICON.pic}<span>Hình</span></button><button class="icon" id="swap">${ICON.swap}<span id="swapt"></span></button></div>
    <div id="box"></div></div>`;
  const box = $("#box"); let c = null, open = false;
  on("#quit", () => { save(); exit(); });
  const label = () => { $("#swapt").textContent = flashSide === "h" ? "Trước: chữ" : "Trước: nghĩa"; };
  const show = () => {
    keyHandler = null;
    if (!box.isConnected) return;
    $(".bar i").style.width = done / total * 100 + "%";
    keepSes("f", words[0], { i: marks, n: Math.max(6, total), a: 0, r: first, miss: [...missed].map(w => w.id), nw: words.map(w => w.id), title, list: queue.map(x => [x.w.id, x.need, x.seen]) });
    c = queue.shift();
    if (!c) return end();
    $("#left").textContent = `Còn ${queue.length + 1} thẻ`; label();
    draw(); window.scrollTo(0, 0);
  };
  const draw = () => {
    const w = c.w; open = false; setFont();
    const word = `${flashPic ? picHtml(picOf(w)) : ""}${cells(w.h)}`, mean = `<p class="py">${esc(w.p)}</p><p class="mean">${esc(w.m)}</p>`, han = flashSide === "h";
    box.innerHTML = `<div class="fcard" id="card"><div class="face front">${han ? word : `<p class="mean">${esc(w.m)}</p>`}<div class="row ficons">${han ? iconSay(w) : ""}${iconTry(w)}</div><button class="flipper" id="flip">Lật thẻ</button></div>
      <div class="face back" inert>${han ? mean : `${picHtml(picOf(w), "sm")}${cells(w.h)}${mean}`}<p class="muted">Phiên âm Hán Việt: ${esc(w.hv)}</p>${w.tip ? `<p class="tip">${esc(w.tip)}</p>` : ""}${wordSent(w)}<div class="row ficons">${iconSay(w)}${iconTry(w)}</div></div></div>
      <div class="fgrade" id="grade" hidden><button class="btn danger" data-g="0">Chưa nhớ<small>lát nữa gặp lại</small></button><button class="btn" data-g="1">Hơi nhớ<small>xem thêm lần nữa</small></button><button class="btn main" data-g="2">Nhớ rồi<small>để ngày khác ôn</small></button></div>
      <p class="muted fhint">${c.seen ? "Thẻ này vừa gặp. Lần này nhớ ra chưa?" : "Tự nói nghĩa và cách đọc trong đầu, rồi mới lật."}</p>`;
    if (han) autoSpeak(w.h);
    // Bấm vào chỗ trống trên thẻ cũng lật được
    $("#card").addEventListener("click", e => { if (!e.target.closest("button:not(#flip),a")) turn(); });
    on("[data-g]", b => mark(+b.dataset.g), box);
    $("#flip").focus({ preventScroll: true });
    keyHandler = e => { if (e.key === " " || (e.key === "Enter" && !e.target.closest?.("button"))) { e.preventDefault(); turn(); } else if (open && /^[1-3]$/.test(e.key)) mark(+e.key - 1); else if (e.key === "r") speak(w.h); };
  };
  const turn = () => {
    open = !open; const card = $("#card");
    card.classList.toggle("turned", open);
    $(".front", card).inert = open; $(".back", card).inert = !open;
    $("#grade").hidden = false; $(".fhint").hidden = true;
    if (open && flashSide === "m") autoSpeak(c.w.h);
  };
  const mark = g => {
    marks++;
    const w = c.w, r = rec(w), isFirst = !c.seen++;
    if (isFirst) {
      if (g === 2) first++;
      if (g < 2) missed.add(w);
      if (r) { if (g === 0 || r.d <= today()) grade(w, g > 0); tally(w, g > 0); } else count(g > 0);
    }
    if (g === 2 && --c.need <= 0) {
      done++;
      if (!rec(w)) { S.words[w.id] = missed.has(w) ? { s: 1, d: today() + 1, ok: 0, no: 1 } : { s: 2, d: today() + 2, ok: 1, no: 0 }; log().n++; }
    } else {
      if (g === 0) c.need = 2; // quên thì phải nhớ đúng hai lần
      queue.splice(Math.min(queue.length, g === 0 ? 2 : 5), 0, c);
    }
    save(); show();
  };
  const end = () => {
    busy = false;
    app.innerHTML = `<div class="study stack gend"><h1>Xong ${total} thẻ</h1><p class="muted">Nhớ ngay ${first} thẻ. Các từ này đã vào lịch ôn, web sẽ nhắc lại đúng lúc sắp quên.</p>
      <div class="row"><button class="btn main big" id="game">Chơi game gõ lại</button><button class="btn" id="again">Lật lại từ đầu</button><button class="btn" id="back">Xong</button></div>
      ${missed.size ? `<h2 class="gap">Từ cần xem lại</h2><div class="words">${[...missed].map(w => wordBtn(w)).join("")}</div>` : ""}</div>`;
    on("#game", () => startGame(words, title, "0-the")); on("#again", () => startFlash(shuffle(words), title)); on("#back", exit);
  };
  on("#pic", b => { flashPic = !flashPic; b.classList.toggle("on", flashPic); b.setAttribute("aria-pressed", flashPic); draw(); });
  on("#swap", () => { flashSide = flashSide === "h" ? "m" : "h"; label(); draw(); });
  show();
}
// Bộ thẻ hằng ngày: từ đến hạn ôn trước, rồi từ mới hôm nay, thiếu thì thêm từ đã học
const dailyCards = () => { const a = [...due(), ...nextNew(newLeft())]; return a.length >= 6 ? a : [...a, ...shuffle(learned().filter(w => !a.includes(w))), ...nextNew(10)]; };

/* ---------- Icon thử: một câu hỏi nhanh cho đúng từ đó ---------- */
function tryWord(w) {
  const old = keyHandler, wasOpen = dlg.open, kinds = ["mean", "pin", ...(w.s ? ["cloze"] : [])];
  dlg.className = ""; delete dlg.dataset.id;
  dlg.innerHTML = `<div class="row" style="justify-content:space-between"><h2>Thử nhanh</h2><button class="btn" data-close>Đóng</button></div><div class="study" id="try"></div>`;
  if (!wasOpen) dlg.showModal();
  on("[data-close]", () => dlg.close(), dlg);
  dlg.addEventListener("close", () => { keyHandler = app.querySelector("#card") ? old : null; }, { once: true });
  askChoice($("#try", dlg), kinds[Math.random() * kinds.length | 0], w, ok => { tally(w, ok); save(); dlg.close(); });
  $(".opt", dlg).focus();
}
document.addEventListener("click", e => {
  const t = e.target.closest("[data-try]"), f = e.target.closest("[data-fun]");
  if (t) tryWord(BY_ID[t.dataset.try]);
  if (f) f.dataset.fun === "the" ? orResume("flash", () => startFlash(dailyCards(), "Thẻ hôm nay")) : startGame(pool(12), "Các từ bạn đang học", "0-luyen");
});
