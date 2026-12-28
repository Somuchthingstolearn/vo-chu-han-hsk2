"use strict";
/* Thư viện HSK 1–9: từ vựng theo bài và ngữ pháp theo cấp.
   Địa chỉ: #lib, #lib/3/tu, #lib/3/tu/5, #lib/3/tatca, #lib/3/np, #lib/3/np/12 */
const gramOf = lv => GRAMMAR.filter(g => g[0] == lv);
const knownIn = ws => ws.filter(rec).length;
const fmt = n => n.toLocaleString("vi-VN");
const crumbs = (...a) => `<nav class="crumbs" aria-label="Đường dẫn">${a.map(([t, h]) => h ? `<a href="${h}">${t}</a>` : `<span aria-current="page">${t}</span>`).join(" / ")}</nav>`;
const gramKnown = lv => gramOf(lv).filter(g => S.gram[gramKey(g)]).length;

function library(lv, part, n, now) {
  if (!BY_LV[lv]) return libHome();
  if (part === "tatca") return allWords(lv);
  if (part === "np" && lv != 8) return gramOf(lv)[n - 1] ? gramPage(lv, +n) : gramList(lv);
  return n && lessonsOf(lv)[n - 1] ? lessonPage(lv, +n, now === "hoc") : wordList(lv);
}

/* ---------- Trang chính và tìm kiếm ---------- */
let libQ = "";
// Nút vào học thẳng: bài từ vựng và bài ngữ pháp kế tiếp của cấp
const nextLesson = lv => { const i = lessonsOf(lv).findIndex(l => l.words.some(w => !rec(w))); return i < 0 ? 1 : i + 1; };
const nextGram = (lv, ns = gramOrder(lv)) => ns.find(k => !S.gram[gramKey(gramOf(lv)[k - 1])]) || ns[0];
const pct = (k, all) => !k ? "0%" : k >= all ? "100%" : k / all < .01 ? "<1%" : `${Math.floor(k / all * 100)}%`;
// Ô tiến độ, bấm vào là học luôn phần đó
const ptile = (kind, name, href, k, all) => `<a class="ptile ${kind} ${k >= all ? "full" : ""}" href="${href}" aria-label="Học ${name.toLowerCase()}, đã xong ${k} trên ${all}"><span>${name}</span><b>${pct(k, all)}</b><span class="bar"><i style="width:${k / all * 100}%"></i></span></a>`;
const wordTile = lv => ptile("voc", "Từ vựng", `#lib/${lv}/tu/${nextLesson(lv)}/hoc`, knownIn(BY_LV[lv]), BY_LV[lv].length);
const gramTile = lv => ptile("gra", "Ngữ pháp", `#lib/${lv}/np/${nextGram(lv)}`, gramKnown(lv), gramOf(lv).length);
function libHome() {
  app.innerHTML = `<div class="stack"><h1>Thư viện HSK 1–9</h1>
    ${resumeCard()}<div class="tools"><input type="search" id="find" placeholder="Tìm chữ Hán, pinyin, nghĩa hoặc cấu trúc" aria-label="Tìm trong thư viện" value="${esc(libQ)}"></div><div id="out"></div>
    <p class="muted gap">Từ vựng HSK 3–9 lấy từ <a href="https://github.com/krmanik/HSK-3.0">krmanik/HSK-3.0</a>, giấy phép CC BY-SA 4.0. Âm Hán Việt được ghép theo từng chữ nên đôi khi khác cách nói quen thuộc.</p></div>`;
  const row = (lv, ch, tiles) => `<li class="lvc"><a class="lvgo" href="#lib/${lv}/tu"><span class="cells"><span class="cell">${ch}</span></span><b>${lv == 8 ? "Giới trẻ" : NAME(lv)}</b></a>${tiles}</li>`;
  const levels = `<ul class="lvs">${LEVELS.map(lv => row(lv, LV(lv), wordTile(lv) + gramTile(lv))).join("")}${row(8, "潮", wordTile(8) + `<a class="ptile chat" href="#chat"><span>Đoạn chat</span><b>${CHATS.length}</b></a>`)}</ul>`;
  const draw = () => { $("#out").innerHTML = libQ.trim() ? searchAll(libQ.trim()) : levels; };
  let timer;
  $("#find").addEventListener("input", e => { libQ = e.target.value; clearTimeout(timer); timer = setTimeout(() => $("#out") && draw(), 120); });
  draw();
}
const flat = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase();
function searchAll(q) {
  if (/[a-zü]\d/i.test(q)) q = toneMark(q).replace(/\s/g, ""); // xue2xi2 -> xuéxí
  const han = /\p{Script=Han}/u.test(q), low = q.toLowerCase().normalize("NFC"), f = flat(q), p = plain(q), marked = f !== low;
  const word = (text, x) => (" " + text.replace(/[;,()/]/g, " ")).includes(" " + x);
  const hits = [];
  for (const w of ALL) {
    let s = 0;
    if (han) s = w.h === q ? 9 : w.h.startsWith(q) ? 6 : w.h.includes(q) ? 4 : w.tr && w.tr.includes(q) ? 3 : 0;
    else {
      w.k ||= [plain(w.p), flat(w.m), flat(w.hv), w.m.toLowerCase(), w.hv.toLowerCase()];
      if (w.p.toLowerCase() === low) s = 9;
      else if (marked) s = parts(w.k[3]).includes(low) ? 8 : w.k[4] === low ? 7 : word(w.k[3], low) ? 5 : word(w.k[4], low) ? 3 : plain(w.p) === p && p.length > 3 ? 2 : 0;
      else s = w.k[0] === p ? 8 : parts(w.k[1]).includes(f) ? 7 : w.k[2] === f ? 6 : w.k[0].startsWith(p) && p.length > 2 ? 4 : word(w.k[1], f) ? 3 : word(w.k[2], f) ? 2 : 0;
    }
    if (s) hits.push([s * 10 - w.lv, w]);
  }
  hits.sort((a, b) => b[0] - a[0]);
  const gs = GRAMMAR.map((g, i) => [g, i]).filter(([g]) => han ? g[2].includes(q) : marked ? word(g[3].toLowerCase(), low) : word(flat(g[3]), f)).slice(0, 12);
  return (gs.length ? `<h2>Ngữ pháp</h2><ul class="list">${gs.map(([g]) => gramRow(g, true)).join("")}</ul>` : "")
    + (hits.length ? `<h2 style="margin-top:1.5rem">Từ vựng</h2><p class="muted">${hits.length > 60 ? `Có ${fmt(hits.length)} từ khớp, hiện 60 từ gần nhất.` : `${hits.length} từ khớp.`}</p>${wordTable(hits.slice(0, 60).map(x => x[1]), true)}` : "")
    || `<p>Không thấy kết quả. Thử gõ chữ Hán, pinyin không dấu như "xuexi", hoặc nghĩa tiếng Việt.</p>`;
}

/* ---------- Từ vựng ---------- */
const tabs = (lv, at) => lv == 8 ? `<div class="row"><a class="btn" href="#chat">Đọc đoạn chat</a></div>` : `<div class="tabs"><a href="#lib/${lv}/tu" ${at === "tu" ? 'aria-current="page"' : ""}>Từ vựng <small>${pct(knownIn(BY_LV[lv]), BY_LV[lv].length)}</small></a><a href="#lib/${lv}/np" ${at === "np" ? 'aria-current="page"' : ""}>Ngữ pháp <small>${pct(gramKnown(lv), gramOf(lv).length)}</small></a></div>`;
const wordTable = (ws, showLv) => `<ul class="list vlist">${ws.map(w => `<li><button class="vrow" data-word="${w.id}"><span class="hz k${rec(w) ? ink(w) : 3}" lang="zh-CN">${w.h}</span><span class="vp"><b>${esc(w.p)}</b><span class="muted">${esc(w.hv)}</span></span><span class="vm">${esc(w.m)}${showLv ? ` <span class="muted">(${NAME(w.lv)})</span>` : ""}</span></button><button class="say" data-say="${w.h}" aria-label="Nghe ${w.h}">Nghe</button></li>`).join("")}</ul>`;
function wordList(lv) {
  const ls = lessonsOf(lv), next = ls.findIndex(l => l.words.some(w => !rec(w)));
  app.innerHTML = `<div class="stack">${crumbs(["Thư viện", "#lib"], [NAME(lv)])}<h1>${NAME(lv)}</h1>${tabs(lv, "tu")}
    <p class="muted">${fmt(BY_LV[lv].length)} từ, ${ls.length} bài.${lv < 4 ? ` Theo giáo trình <span lang="zh-CN">新HSK教程 ${lv}</span> (HSK 3.0, bản 2026).` : lv < 8 ? " Bài chia theo chủ đề; “họ chữ” là các từ dùng chung một chữ Hán." : ""}</p>
    <div class="row">${next >= 0 ? `<a class="btn main" href="#lib/${lv}/tu/${next + 1}/hoc">Học tiếp bài ${next + 1}</a>` : ""}<a class="btn" href="#lib/${lv}/tatca">Xem tất cả từ</a></div>
    <ol class="lss">${ls.map((l, i) => { const k = knownIn(l.words), ns = GRAM_BOOK[lv]?.[i] || [], go = `#lib/${lv}/tu/${i + 1}`;
      return `<li><a class="lsgo" href="${go}/hoc"><span class="lno">Bài ${i + 1}</span><b>${esc(l.name)}</b></a>${ptile("voc", "Từ vựng", go + "/hoc", k, l.words.length)}${ns.length ? ptile("gra", "Ngữ pháp", `#lib/${lv}/np/${nextGram(lv, ns)}`, ns.filter(n => S.gram[gramKey(gramOf(lv)[n - 1])]).length, ns.length) : ""}<a class="lsl" href="${go}" aria-label="Xem danh sách từ bài ${i + 1}" title="Danh sách từ"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/></svg></a></li>`; }).join("")}</ol>${lv == 8 ? `<h2 class="gap">Số và chữ viết tắt khi nhắn tin</h2><dl class="abbr">${ABBR.map(([a, b, c]) => `<div><dt>${a}</dt><dd>${esc(c)}<br><span class="muted">${esc(b)}</span></dd></div>`).join("")}</dl>` : ""}</div>`;
}
function lessonPage(lv, n, now) { // now: bấm từ trang HSK thì vào học luôn, thoát ra vẫn ở trang bài này
  if (now) { try { history.replaceState(history.state, "", `#lib/${lv}/tu/${n}`); } catch { /* vẫn học được */ } trail[trail.length - 1] = location.hash; }
  visit(`lib/${lv}/tu/${n}`);
  const ls = lessonsOf(lv), l = ls[n - 1], left = l.words.filter(w => !rec(w)), batch = left.slice(0, 10);
  const grams = (GRAM_BOOK[lv]?.[n - 1] || []).map(k => gramOf(lv)[k - 1]);
  const plus = EXTRA_AT[`${lv}-${n}`] || [], plusNew = plus.filter(w => !rec(w));
  const quizTypes = ["mean", "hanzi", "pin", "audio"];
  app.innerHTML = `<div class="stack">${crumbs(["Thư viện", "#lib"], [NAME(lv), `#lib/${lv}/tu`], ["Bài " + n])}<h1>${esc(l.name)}</h1>
    <p class="muted">${left.length ? `Còn ${left.length} từ chưa học trong bài này. Từ đã học sẽ tự vào lịch ôn hằng ngày.` : "Bạn đã học hết bài này. Các từ đang nằm trong lịch ôn hằng ngày."}</p>
    <div class="row">${batch.length ? `<button class="btn main" data-m="learn">Học ${batch.length} từ mới</button>` : ""}<button class="btn ${batch.length ? "" : "main"}" data-m="flash">Flashcard</button><button class="btn" data-m="type">Gõ pinyin</button></div>
    <details class="ways"><summary>Cách luyện khác</summary><div class="row"><button class="btn" data-m="game">Chơi game gõ chữ</button><button class="btn" data-m="video">Xem như video</button><button class="btn" data-m="match">Ghép cặp</button><button class="btn" data-m="quiz">Trắc nghiệm</button><button class="btn" data-m="write">Tập viết</button></div></details>
    ${plus.length || grams.length ? `<div class="jump">${[["voc", `Từ vựng ${l.words.length}`], plus.length && ["xtr", `Từ thêm ${plus.length}`], grams.length && ["gra", `Ngữ pháp ${grams.length}`]].filter(Boolean).map(([k, t]) => `<button class="${k}" data-jump="${k}">${t}</button>`).join("")}</div>` : ""}
    <h2 class="sech voc" id="s-voc">Từ vựng <small>${l.words.length} từ</small></h2>
    <div class="row fbar"><select id="side" aria-label="Mặt úp hiện gì"><option value="h">Hiện chữ Hán trước</option><option value="m">Hiện nghĩa trước</option></select><button class="link" id="all">Mở hết</button></div>
    <div id="tbl">${flipGrid(l.words)}</div>
    ${plus.length ? `<section class="stack"><h2 class="sech xtr" id="s-xtr">Từ thêm trong sách <small>${plus.length} từ</small></h2><p class="muted">Sách có dạy nhưng nằm ngoài danh sách từ ${NAME(lv)}. Học để hiểu bài khóa, không tính vào tiến độ của cấp.</p>
      <div class="row">${plusNew.length ? `<button class="btn" data-m="plus">Học ${plusNew.length} từ thêm</button>` : ""}<button class="btn" data-m="plusf">Flashcard từ thêm</button></div><div id="tblx">${flipGrid(plus)}</div></section>` : ""}
    ${grams.length ? `<section class="stack"><h2 class="sech gra" id="s-gra">Ngữ pháp <small>${grams.length} mục</small></h2><ul class="list">${grams.map(g => gramRow(g)).join("")}</ul></section>` : ""}
    <div class="row" style="justify-content:space-between">${n > 1 ? `<a class="btn" href="#lib/${lv}/tu/${n - 1}">Bài trước</a>` : "<span></span>"}${n < ls.length ? `<a class="btn" href="#lib/${lv}/tu/${n + 1}">Bài sau</a>` : ""}</div></div>`;
  let opened = false;
  const flipAll = v => { opened = v; app.querySelectorAll("[data-flip]").forEach(b => setFlip(b, v)); $("#all").textContent = v ? "Úp hết" : "Mở hết"; };
  on("#all", () => flipAll(!opened));
  $("#side").addEventListener("change", e => { $("#tbl").innerHTML = flipGrid(l.words, e.target.value); if (plus.length) $("#tblx").innerHTML = flipGrid(plus, e.target.value); flipAll(false); });
  const all = type => { act(type || "ca"); runSession(shuffle(l.words).map((w, i) => ({ w, type: type || quizTypes[i % 4] })), summary); };
  const few = () => l.words.length > 20 ? shuffle(l.words) : l.words; // các phần này chỉ lấy 20 từ mỗi lượt
  const modes = { plus: () => startLesson([], plusNew), plusf: () => startFlash(plus, "Từ thêm trong sách"), game: () => startGame(l.words, l.name, `${lv}-${l.name}`), video: () => playWords(few()), match: () => startMatch(shuffle(l.words), false), learn: () => startLesson([], batch), flash: () => startFlash(few(), l.name), quiz: () => all(), type: () => all("type"), write: () => startWriting(l.words.slice(0, 10)) };
  on("[data-m]", b => modes[b.dataset.m]());
  on("[data-jump]", b => $("#s-" + b.dataset.jump).scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }));
  if (now) batch.length ? modes.learn() : modes.flash();
}
function allWords(lv) {
  const ws = BY_LV[lv]; let shown = 100;
  app.innerHTML = `<div class="stack">${crumbs(["Thư viện", "#lib"], [NAME(lv), `#lib/${lv}/tu`], ["Tất cả từ"])}<h1>${NAME(lv)}: tất cả từ</h1>
    <div class="tools"><select id="sort" aria-label="Sắp xếp"><option value="">Theo bài học</option><option value="p">Theo pinyin A–Z</option><option value="new">Chưa học trước</option></select></div><div id="tbl"></div><button class="btn" id="more"></button></div>`;
  let list = ws;
  const draw = () => { $("#tbl").innerHTML = wordTable(list.slice(0, shown)); const m = $("#more"), r = list.length - shown; m.hidden = r <= 0; m.textContent = `Xem thêm ${Math.min(100, r)} từ`; };
  $("#sort").addEventListener("change", e => {
    const v = e.target.value; shown = 100;
    list = v === "p" ? ws.map(w => [plain(w.p), w]).sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0).map(x => x[1]) : v === "new" ? [...ws.filter(w => !rec(w)), ...ws.filter(rec)] : ws;
    draw();
  });
  on("#more", () => { shown += 100; draw(); });
  draw();
}

/* ---------- Ngữ pháp ---------- */
const gramRow = (g, showLv) => `<li><a class="grow" href="#lib/${g[0]}/np/${gramOf(g[0]).indexOf(g) + 1}"><span class="gpat">${gramPat(g)}</span><span class="gvi2">${esc(g[3])}${showLv ? ` <span class="muted">(HSK ${LV(g[0])})</span>` : ""}</span><span class="gok">${S.gram[gramKey(g)] ? "✓ Đã hiểu" : lastAt(`lib/${g[0]}/np/${gramOf(g[0]).indexOf(g) + 1}`)}</span></a></li>`;
const SYL_VI = { 前缀: "Tiền tố", 后缀: "Hậu tố", 类前缀: "Tiền tố", 类后缀: "Hậu tố", 名词: "Danh từ", 动词: "Động từ", 代词: "Đại từ", 形容词: "Tính từ", 数词: "Số từ", 量词: "Lượng từ", 副词: "Phó từ", 介词: "Giới từ", 连词: "Liên từ", 助词: "Trợ từ", 叹词: "Thán từ", 结构类型: "Loại cụm từ", 功能类型: "Loại cụm từ", 固定短语: "Cụm cố định", 固定格式: "Cấu trúc cố định", 主语: "Chủ ngữ", 谓语: "Vị ngữ", 宾语: "Tân ngữ", 定语: "Định ngữ", 状语: "Trạng ngữ", 补语: "Bổ ngữ", 句型: "Kiểu câu", 句类: "Loại câu", 特殊句型: "Câu đặc biệt", 特殊句式: "Câu đặc biệt", 复句: "Câu ghép", 简单复句: "Câu ghép", 多重复句: "Câu ghép nhiều tầng", 时间表示法: "Cách nói thời gian", 数的表达法: "Cách nói số", 数的表示法: "Cách nói số", 动作的态: "Thể của động từ", 句子成分: "Thành phần câu", 比较句3: "Câu so sánh", 双重否定句: "Phủ định hai lần", "语段（句群）": "Đoạn văn" };
function gramList(lv) {
  const gs = gramOf(lv), groups = {}, nx = gramOrder(lv).find(n => !S.gram[gramKey(gs[n - 1])]), book = GRAM_BOOK[lv];
  gs.forEach(g => (groups[g[1]] ||= []).push(g));
  app.innerHTML = `<div class="stack">${crumbs(["Thư viện", "#lib"], [NAME(lv)])}<h1>${NAME(lv)}</h1>${tabs(lv, "np")}
    <p class="muted">${gs.length} bài ngữ pháp. Đã hiểu ${gramKnown(lv)} bài.${book ? ` Xếp theo ${book.length} bài của giáo trình <span lang="zh-CN">新HSK教程 ${lv}</span>.` : ""}</p>
    <div class="row">${nx ? `<a class="btn main" href="#lib/${lv}/np/${nx}">Học tiếp${book ? ` bài ${gramLesson(lv, nx)}` : ` ngữ pháp ${nx}`}</a>` : ""}<button class="btn" id="gq">Luyện nhận nghĩa</button><button class="btn" id="go">Sắp xếp câu</button><button class="btn" id="gw">Tự viết câu</button>${gs.some(hasErr) ? `<button class="btn" id="gf">Sửa lỗi</button>` : ""}</div>
    ${book ? book.map((l, i) => `<section class="gbook"><div class="row"><h2>Bài ${i + 1}: ${esc(lessonsOf(lv)[i].name)}</h2><a href="#lib/${lv}/tu/${i + 1}">Từ vựng bài này</a></div><ul class="list">${l.map(n => gramRow(gs[n - 1])).join("")}</ul></section>`).join("") : Object.entries(groups).map(([t, l]) => `<section style="margin-top:2rem"><h2 style="margin-bottom:.75rem">${esc(t)}</h2><ul class="list">${l.map(g => gramRow(g)).join("")}</ul></section>`).join("")}
    <details class="gap"><summary>Danh mục ngữ pháp gốc của đại cương HSK ${LV(lv)} (${SYLLABUS[lv].length} mục)</summary><p class="muted">Dùng để đối chiếu khi ôn thi. Các bài ở trên gộp những mục gần nhau lại.</p>
      <ul class="syl">${SYLLABUS[lv].map(([a, b, c]) => `<li><b>${esc(SYL_VI[a] || a)}</b> <span lang="zh-CN">${esc([b, c].filter(Boolean).join("："))}</span></li>`).join("")}</ul></details></div>`;
  on("#gq", () => startGrammar(gs));
  on("#gf", () => startFix(gs));
  on("#gw", () => startWrite(shuffle(gs.flatMap(gramSents0)).slice(0, 6)));
  on("#go", () => startOrder(shuffle(gramSents(gs)).slice(0, 8)));
}
const exBox = g => { const l = gramSents0(g); return `<div class="gex"><div class="row"><h2>Ví dụ</h2>${gramKeyNote(l.flatMap(x => gramMark(g, x.s)))}<button class="link" data-hidepy aria-pressed="false">Ẩn pinyin</button></div>${l.map(sentBox).join("")}</div>`; };
document.addEventListener("click", e => { const b = e.target.closest("[data-hidepy]"); if (!b) return; const h = b.closest(".gex").classList.toggle("nopy"); b.textContent = h ? "Hiện pinyin" : "Ẩn pinyin"; b.setAttribute("aria-pressed", h); });
function gramPage(lv, n) {
  visit(`lib/${lv}/np/${n}`);
  const od = gramOrder(lv), at = od.indexOf(n), bk = gramLesson(lv, n), gs = gramOf(lv), g = gs[n - 1], key = gramKey(g), sents = gramSents([g]);
  app.innerHTML = `<article class="study stack">${crumbs(["Thư viện", "#lib"], [NAME(lv), `#lib/${lv}/np`], ...(bk ? [["Bài " + bk, `#lib/${lv}/tu/${bk}`], ["Ngữ pháp"]] : [["Ngữ pháp " + n]]))}
    <h1 class="gmean">${esc(g[3])}</h1>${gramFrame(g)}${gramNote(g)}
    ${exBox(g)}
    <div class="row" style="padding-top:1rem"><button class="btn main" id="ok"></button>${sents.length ? `<button class="btn" id="ord">Ghép lại câu</button>` : ""}<button class="btn" id="wri">Tự viết câu</button></div>
    <div class="row" style="justify-content:space-between;padding-top:1rem">${at > 0 ? `<a class="btn" href="#lib/${lv}/np/${od[at - 1]}">Bài trước</a>` : "<span></span>"}${at < od.length - 1 ? `<a class="btn" href="#lib/${lv}/np/${od[at + 1]}">Bài sau</a>` : ""}</div></article>`;
  const label = () => { $("#ok").textContent = S.gram[key] ? "✓ Đã hiểu (bấm để bỏ)" : "Đánh dấu đã hiểu"; };
  on("#ok", () => { const h = `lib/${lv}/np/${n}`;
    if (S.gram[key]) { delete S.gram[key]; S.hist = S.hist.filter(x => !(x.k === "hieu" && x.h === h)); }
    else { S.gram[key] = 1; S.hist.push({ t: Date.now(), k: "hieu", h, a: 0, ok: 0, n: 0 }); if (S.hist.length > HIST_MAX) S.hist.shift(); }
    save(); label(); });
  on("#ord", () => startOrder(sents)); on("#wri", () => startWrite(gramSents0(g)));
  label();
}
function startGrammar(gs) {
  act("gram");
  runRounds(shuffle(gs).slice(0, 10), (box, g, done) => {
    const opts = shuffle([g, ...shuffle(gs.filter(x => x[3] !== g[3])).slice(0, 3)]);
    setFont();
    box.innerHTML = `<p class="muted" style="text-align:center">Cấu trúc này nghĩa là gì?</p><div class="q"><p class="gtitle">${gramPat(g)}</p></div>
      <div class="opts">${opts.map((o, i) => `<button class="opt"><kbd>${i + 1}</kbd><span>${esc(o[3])}</span><span class="mark"></span></button>`).join("")}</div><div class="ans" aria-live="polite"></div>`;
    const btns = [...box.querySelectorAll(".opt")]; let used = false;
    const pick = i => {
      if (used || !opts[i]) return; used = true;
      const ok = opts[i] === g;
      btns.forEach((b, j) => { b.disabled = true; if (opts[j] === g) { b.classList.add("good"); $(".mark", b).textContent = "✓"; } else if (j === i) { b.classList.add("bad"); $(".mark", b).textContent = "✗"; } });
      finish(box, `<p class="verdict ${ok ? "yes" : "no"}">${ok ? "Đúng rồi" : "Chưa đúng, xem lại nhé"}</p>${exBox(g)}${gramNote(g)}`, ok, done);
    };
    btns.forEach((b, i) => b.addEventListener("click", () => pick(i)));
    keyHandler = e => { if (/^[1-4]$/.test(e.key)) pick(+e.key - 1); };
  });
}

