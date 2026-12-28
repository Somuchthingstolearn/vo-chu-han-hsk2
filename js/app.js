"use strict";
/* ---------- Dữ liệu ---------- */
const LV = n => n == 7 ? "7–9" : String(n), LEVELS = [1, 2, 3, 4, 5, 6, 7];
const onlyHan = s => s.replace(/[^\p{Script=Han}]/gu, "");
const H2 = HSK2_RAW.trim().split("\n").map(l => {
  const [no, h, p, hv, m, tip, s, sp, sm] = l.split("|");
  return { id: "2-" + no, lv: 2, no, h, p, hv, m, tip, s: s.split(" "), sp: sp.split(" "), sm };
});
const H1 = HSK1_RAW.trim().split("\n").map((l, i) => {
  const [h, p, hv, m] = l.split("|");
  return { id: "1-" + (i + 1), lv: 1, h, p, hv, m, topic: "HSK 1" };
});
const ORDER2 = TOPICS.flatMap(([name, list]) => list.split(" ").map(t => {
  const [h, no] = t.split("@"), w = H2.find(x => x.h === h && (!no || x.no === no));
  w.topic = name;
  return w;
}));
// HSK 3 trở lên: cấp 7 nghĩa là 7–9. Mã từ giữ nguyên theo chữ để tiến độ không mất khi cập nhật dữ liệu
const HIGH = [3, 4, 5, 6, 7].flatMap(lv => {
  const seen = new Set();
  return HSK_RAW[lv].trim().split("\n").map((l, i) => {
    const [h, p, hv, m, tr] = l.split("|"), id = `${lv}-${h}` + (seen.has(h) ? "-" + p : "");
    seen.add(h);
    return { id, lv, h, p, hv, m, tr, topic: `HSK ${LV(lv)}, bài ${(i / 20 | 0) + 1}` };
  });
});
const ALL = [...ORDER2, ...H1, ...HIGH], BY_LV = { 1: H1, 2: ORDER2 };
HIGH.forEach(w => (BY_LV[w.lv] ||= []).push(w));
const BY_CHAR = new Map(); // chữ -> các từ có chữ đó, từ cấp thấp lên cao
[...H1, ...ORDER2, ...HIGH].forEach(w => new Set(w.h).forEach(c => BY_CHAR.has(c) ? BY_CHAR.get(c).push(w) : BY_CHAR.set(c, [w])));
const BY_ID = Object.fromEntries(ALL.map(w => [w.id, w]));

const gramKey = g => g[0] + "-" + g[2];

/* ---------- Lưu tiến độ ---------- */
const KEY = "vo-chu-han-v1", GAPS = [0, 1, 2, 4, 8, 16, 35, 70]; // số ngày chờ ôn theo bậc nhớ
const DEFAULTS = { perDay: 6, deck: "2", font: "kai", rate: 0.8, auto: true };
const fresh = () => ({ words: {}, log: {}, gram: {}, set: { ...DEFAULTS } });
// Chỉ nhận dữ liệu đúng dạng, vì tệp nhập vào có thể hỏng
function sanitize(d) {
  const out = fresh(), num = (x, lo, hi) => Number.isFinite(x) ? Math.min(hi, Math.max(lo, x)) : lo;
  for (const [id, r] of Object.entries(d?.words || {}))
    if (BY_ID[id] && r) out.words[id] = { s: Math.round(num(r.s, 0, 7)), d: num(r.d, 0, 1e6), ok: num(r.ok, 0, 1e6), no: num(r.no, 0, 1e6) };
  for (const [k, r] of Object.entries(d?.log || {}))
    if (/^\d+$/.test(k) && r) out.log[k] = { n: num(r.n, 0, 1e5), a: num(r.a, 0, 1e6), ok: num(r.ok, 0, 1e6) };
  const keys = new Set(GRAMMAR.map(gramKey));
  for (const k of Object.keys(d?.gram || {})) if (keys.has(k)) out.gram[k] = 1;
  const s = d?.set || {};
  if ([3, 6, 10, 15].includes(s.perDay)) out.set.perDay = s.perDay;
  if (["1", "2", "12", "3", "4", "5", "6", "7"].includes(s.deck)) out.set.deck = s.deck;
  if (["kai", "song", "hei", "mix"].includes(s.font)) out.set.font = s.font;
  if ([0.6, 0.8, 1].includes(s.rate)) out.set.rate = s.rate;
  if (typeof s.auto === "boolean") out.set.auto = s.auto;
  return out;
}
let S, saveFailed = false;
try { S = sanitize(JSON.parse(localStorage.getItem(KEY))); } catch { S = fresh(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); saveFailed = false; } catch { saveFailed = true; } };
const today = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5); };
const log = () => S.log[today()] ||= { n: 0, a: 0, ok: 0 };
const rec = w => S.words[w.id];
const count = ok => { const l = log(); l.a++; if (ok) l.ok++; };
function grade(w, ok) { // ôn tập: đúng lên một bậc, sai lùi hai bậc
  const r = rec(w);
  r.s = ok ? Math.min(7, r.s + 1) : Math.max(1, r.s - 2);
  r.d = today() + (ok ? GAPS[r.s] : 1);
}
const tally = (w, ok) => { const r = rec(w); if (r) ok ? r.ok++ : r.no++; count(ok); };
const deck = () => [...S.set.deck].flatMap(lv => BY_LV[lv]);
const learned = () => Object.keys(S.words).map(id => BY_ID[id]);
const due = () => learned().filter(w => rec(w).d <= today()).sort((a, b) => rec(a).d - rec(b).d);
const nextNew = n => deck().filter(w => !rec(w)).slice(0, n);
const newLeft = () => Math.max(0, S.set.perDay - (S.log[today()]?.n || 0));
const ink = w => { const s = rec(w)?.s || 0; return s === 0 ? 0 : s <= 2 ? 1 : s <= 4 ? 2 : 3; };
const INK = ["chưa học", "mới học", "đang nhớ", "nhớ chắc"];
function streak() {
  let d = today(), n = 0;
  if (!S.log[d]?.a) d--;
  while (S.log[d]?.a) { n++; d--; }
  return n;
}

/* ---------- Tiện ích ---------- */
const app = document.getElementById("app"), dlg = document.getElementById("dlg");
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const cells = (h, k = "") => `<span class="cells n${h.length}" lang="zh-CN">${[...h].map(c => `<span class="cell ${k}">${c}</span>`).join("")}</span>`;
const plain = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase().replace(/[\s'’]/g, "");
const $ = (sel, root = app) => root.querySelector(sel);
const on = (sel, fn, root = app) => root.querySelectorAll(sel).forEach(e => e.addEventListener("click", ev => fn(e, ev)));

let voice = null;
const synth = window.speechSynthesis;
function findVoice() {
  const v = synth?.getVoices().filter(x => /^zh([-_](CN|Hans))/i.test(x.lang)) || [];
  voice = v.find(x => /tingting|xiaoxiao|google/i.test(x.name)) || v[0] || null;
}
findVoice(); synth?.addEventListener?.("voiceschanged", findVoice);
function speak(text) {
  if (!synth) return;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "zh-CN"; u.rate = S.set.rate; if (voice) u.voice = voice;
  synth.speak(u);
}
const autoSpeak = t => S.set.auto && speak(t);
function setFont() {
  const f = S.set.font === "mix" ? ["kai", "song", "hei"][Math.random() * 3 | 0] : S.set.font;
  document.documentElement.dataset.font = f;
}

const sentence = (toks, pys, key) => `<div class="sent" lang="zh-CN">${toks.map((t, i) =>
  `<button class="tok ${key && onlyHan(t) === key ? "key" : ""}" aria-label="${esc(t)}, ${esc(pys[i])}"><i lang="zh-Latn">${esc(pys[i])}</i><span class="hz">${esc(t)}</span></button>`).join("")}</div>`;
const sentBox = w => w.s ? `<div class="sentbox">${sentence(w.s, w.sp, w.h)}<p class="muted">${esc(w.sm)}</p>
  <div class="row"><button class="link" data-say="${esc(w.s.join(""))}">Nghe câu</button><button class="link" data-py>Hiện pinyin</button></div></div>` : "";
document.addEventListener("click", e => {
  const say = e.target.closest("[data-say]"), tok = e.target.closest(".tok"), py = e.target.closest("[data-py]"), wd = e.target.closest("[data-word]");
  if (say) speak(say.dataset.say);
  if (tok) { if (tok.classList.toggle("on")) speak(onlyHan(tok.querySelector(".hz").textContent)); }
  if (py) {
    const all = py.closest(".sentbox").querySelectorAll(".sent"), show = !all[0].classList.contains("all");
    all.forEach(s => s.classList.toggle("all", show));
    py.textContent = show ? "Ẩn pinyin" : "Hiện pinyin";
  }
  if (wd) openWord(BY_ID[wd.dataset.word]);
});

/* ---------- Câu và từ liên quan ---------- */
let sentIndex = null;
function sentencesWith(h) { // tìm câu có từ này trong bài ngữ pháp, câu HSK 2 và bài đọc
  if (!sentIndex) {
    sentIndex = new Map();
    const put = (s, sp, sm) => new Set(s.map(onlyHan)).forEach(t => sentIndex.has(t) ? sentIndex.get(t).push({ s, sp, sm }) : sentIndex.set(t, [{ s, sp, sm }]));
    H2.forEach(w => put(w.s, w.sp, w.sm));
    GRAMMAR.forEach(g => g[5].forEach(e => put(e[0].split(" "), e[1].split(" "), e[2])));
    READINGS.forEach(r => r.lines.forEach(l => put(l[0].split(" "), l[1].split(" "), l[2])));
  }
  return sentIndex.get(h) || [];
}
const wordSent = w => w.s ? sentBox(w) : sentencesWith(w.h).slice(0, 2).map(x => sentBox({ ...x, h: w.h })).join("");
function family(w, n = 5) { // các từ khác dùng chung chữ
  return [...new Set(w.h)].map(c => {
    const l = (BY_CHAR.get(c) || []).filter(x => x.h !== w.h && x.h.length > 1).slice(0, n);
    return l.length ? `<p><span class="hz" style="font-size:1.5rem">${c}</span> còn có trong: ${l.map(x => `<button class="link fam" data-word="${x.id}"><span class="hz" lang="zh-CN">${x.h}</span> ${esc(x.m.split(/[;,(]/)[0].trim() || x.m)}</button>`).join(" ")}</p>` : "";
  }).join("");
}

/* ---------- Nét chữ (thư viện HanziWriter, cần mạng) ---------- */
function writer(el, ch, opts = {}, fail) {
  if (!window.HanziWriter) { fail?.(); return null; }
  const size = el.clientWidth;
  el.innerHTML = "";
  return HanziWriter.create(el, ch, { width: size, height: size, padding: size * .08, strokeColor: "#16243a", radicalColor: "#176b4d", outlineColor: "#d3e2db",
    drawingColor: "#16243a", drawingWidth: 18, highlightColor: "#176b4d", strokeAnimationSpeed: 1.3, delayBetweenStrokes: 180, onLoadCharDataError: () => fail?.(), ...opts });
}

function openWord(w) {
  dlg.innerHTML = `<div class="stack"><div class="row" style="justify-content:space-between">${cells(w.h)}<button class="btn" data-close>Đóng</button></div>
    <p class="py">${esc(w.p)}</p><p class="mean">${esc(w.m)}</p><p class="muted">HSK ${LV(w.lv)}. Hán Việt: ${esc(w.hv)}.${w.tr ? ` Phồn thể: <span class="hz" lang="zh-Hant">${w.tr}</span>.` : ""} Mức nhớ: ${INK[ink(w)]}.</p>
    ${w.tip ? `<p class="tip">${esc(w.tip)}</p>` : ""}${wordSent(w)}${family(w)}
    <div class="row"><button class="btn main" data-say="${w.h}">Nghe từ</button><button class="btn" data-write>Tập viết</button>${rec(w) ? "" : `<button class="btn" data-learn>Học từ này</button>`}</div></div>`;
  dlg.open ? dlg.scrollTo(0, 0) : dlg.showModal();
  on("[data-close]", () => dlg.close(), dlg);
  on("[data-write]", () => { dlg.close(); startWriting([w]); }, dlg);
  on("[data-learn]", () => { dlg.close(); startLesson([], [w]); }, dlg);
}
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

/* ---------- Trang: Hôm nay ---------- */
const wordBtn = (w, k = "") => `<button class="w" data-word="${w.id}">${cells(w.h, k)}<small>${esc(w.p)}<br>${esc(w.m)}</small></button>`;
function home() {
  const rv = due(), nw = nextNew(newLeft()), l = S.log[today()], st = streak(), n = Math.min(rv.length, 40);
  const show = nw[0] || rv[0] || learned().at(-1) || ORDER2[0], ch = [...show.h][0];
  const doneToday = !rv.length && !nw.length, more = nextNew(5);
  const parts = [n && `ôn ${n} từ cũ`, nw.length && `học ${nw.length} từ mới`].filter(Boolean).join(" và ");
  const names = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
  const week = Array.from({ length: 7 }, (_, i) => { const d = today() - 6 + i; return `<li><i>${S.log[d]?.a ? "✓" : ""}</i>${i === 6 ? "Nay" : names[(d + 4) % 7]}</li>`; }).join("");
  const weak = learned().filter(w => rec(w).no >= 2 && rec(w).s < 4).sort((a, b) => rec(b).no - rec(a).no).slice(0, 8);
  app.innerHTML = `${saveFailed ? `<p class="note">Trình duyệt không cho lưu tiến độ. Hãy tắt chế độ ẩn danh rồi mở lại.</p>` : ""}
  <section class="hero"><div class="pad" id="pad" aria-hidden="true"><span class="hz">${ch}</span></div>
    <div class="stack"><h1>${doneToday ? (more.length ? "Xong bài hôm nay" : "Hôm nay không có từ cần ôn") : `Hôm nay: ${parts}`}</h1>
      <p class="muted">${doneToday ? "Mai quay lại ôn, lúc sắp quên là lúc ôn có ích nhất." : `Khoảng ${Math.max(2, Math.round(n * .2 + nw.length * 1.2))} phút. Bài học tự nhắc lại từ cũ đúng lúc bạn sắp quên.`}</p>
      <div class="row">${doneToday ? (more.length ? `<button class="btn main big" id="more">Học thêm ${more.length} từ</button>` : "") + `<a class="btn" style="text-decoration:none" href="#practice">Luyện thêm</a>` : `<button class="btn main big" id="go">Bắt đầu học</button>`}</div>
      <ul class="week" aria-label="Bảy ngày gần đây">${week}</ul>
      <p class="muted">${st ? `Đã học ${st} ngày liên tiếp.` : "Học bài đầu tiên để nhận dấu tích hôm nay."}${l?.a ? ` Hôm nay trả lời đúng ${l.ok}/${l.a} câu.` : ""}</p></div></section>
  ${nw.length ? `<section class="gap stack"><h2>Từ mới hôm nay</h2><div class="words">${nw.map(w => wordBtn(w)).join("")}</div></section>` : ""}
  ${weak.length ? `<section class="gap stack"><h2>Từ bạn hay sai</h2><div class="words">${weak.map(w => wordBtn(w)).join("")}</div></section>` : ""}`;
  on("#go", () => startLesson(rv.slice(0, 40), nw));
  on("#more", () => startLesson([], more));
  const pad = $("#pad"), draw = () => {
    if (!pad.isConnected || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const back = () => { pad.innerHTML = `<span class="hz">${ch}</span>`; };
    const hw = writer(pad, ch, { showCharacter: false }, back);
    hw?.animateCharacter();
  };
  window.HanziWriter ? draw() : document.querySelector("script[async]").addEventListener("load", draw, { once: true });
}

/* ---------- Câu hỏi ---------- */
const parts = m => m.replace(/\(.*?\)/g, "").split(/[,;]/).map(x => x.trim()).filter(Boolean);
const clash = (a, b) => a.h === b.h || parts(a.m).some(x => parts(b.m).includes(x)) || SYNONYMS.some(g => g.includes(a.h) && g.includes(b.h));
const LOOK = CONFUSE.map(g => g.map(x => x[0]));
// Ưu tiên đáp án nhiễu có mặt chữ giống, để luyện nhìn kỹ
function others(w, n, bad = () => false) {
  const like = x => { let s = Math.random() * 1.5; if (x.h.length === w.h.length) s += 2; if (x.lv === w.lv) s += .5; if (rec(x)) s += .7;
    for (const c of w.h) { if (x.h.includes(c)) s += 1.5; if (LOOK.some(g => g.includes(c) && [...x.h].some(y => y !== c && g.includes(y)))) s += 2; } return s; };
  const out = [];
  const lv = BY_LV[w.lv], near = lv.length > 500 ? shuffle(lv).slice(0, 400) : [...H1, ...ORDER2, ...(w.lv > 2 ? lv : [])];
  const pool = [...new Set([...near, ...[...w.h].flatMap(c => BY_CHAR.get(c))])];
  for (const [x] of pool.filter(x => x !== w && !clash(x, w) && !bad(x)).map(x => [x, like(x)]).sort((a, b) => b[1] - a[1])) {
    if (out.every(y => !clash(x, y) && y.p !== x.p)) out.push(x);
    if (out.length === n) break;
  }
  return out;
}
const hzOpt = x => `<span class="hz" lang="zh-CN">${x.h}</span>`;
const TYPES = {
  mean: { ask: "Từ này nghĩa là gì?", top: w => cells(w.h), opt: x => esc(x.m) },
  pin: { ask: "Đọc từ này thế nào?", top: w => cells(w.h), opt: x => esc(x.p), bad: w => x => x.p === w.p },
  hanzi: { ask: "Chọn chữ đúng", top: w => `<p class="mean">${esc(w.m)}</p>`, opt: hzOpt },
  audio: { ask: "Nghe rồi chọn chữ", top: w => `<button class="btn big" data-say="${w.h}">Nghe lại</button>${voice ? "" : `<p class="muted">Máy chưa có giọng tiếng Trung. Gợi ý: ${esc(w.p)}</p>`}`, opt: hzOpt, bad: w => x => x.p === w.p, sound: true },
  cloze: { ask: "Điền từ còn thiếu", top: w => `<div class="sent" style="justify-content:center" lang="zh-CN">${blank(w)}</div><p class="muted" style="margin-top:.75rem">${esc(w.sm)}</p>`, opt: hzOpt },
};
const blank = w => { let done = false; return w.s.map(t => { if (!done && onlyHan(t) === w.h) { done = true; return `<span class="gapbox">&nbsp;</span><span class="hz" style="font-size:1.75rem">${esc(t.replace(w.h, ""))}</span>`; }
  return `<span class="hz" style="font-size:1.75rem;padding:0 .15rem">${esc(t)}</span>`; }).join(""); };

let keyHandler = null;
document.addEventListener("keydown", e => { if (keyHandler && !dlg.open && !e.metaKey && !e.ctrlKey && !e.altKey && !e.repeat) keyHandler(e); });
const answerBox = (w, ok) => `<p class="verdict ${ok ? "yes" : "no"}">${ok ? "Đúng rồi" : "Chưa đúng, xem lại nhé"}</p>
  <div class="row">${ok ? "" : cells(w.h).replace('class="cells', 'style="--s:3.5rem" class="cells')}<div><span class="py">${esc(w.p)}</span> <span class="hz" style="font-size:1.5rem">${w.h}</span><br>${esc(w.m)} <span class="muted">(Hán Việt: ${esc(w.hv)})</span></div></div>
  ${!ok && w.tip ? `<p class="tip">${esc(w.tip)}</p>` : ""}${wordSent(w)}`;

function askChoice(box, type, w, done) {
  const T = TYPES[type], opts = shuffle([w, ...others(w, 3, T.bad?.(w))]);
  setFont();
  box.innerHTML = `<p class="muted" style="text-align:center">${T.ask}</p><div class="q">${T.top(w)}</div>
    <div class="opts">${opts.map((x, i) => `<button class="opt" data-i="${i}"><kbd>${i + 1}</kbd><span>${T.opt(x)}</span><span class="mark"></span></button>`).join("")}</div><div class="ans" aria-live="polite"></div>`;
  if (T.sound) speak(w.h);
  let answered = false;
  const pick = i => {
    if (answered || !opts[i]) return;
    answered = true;
    const ok = opts[i] === w;
    box.querySelectorAll(".opt").forEach((b, j) => {
      b.disabled = true;
      if (opts[j] === w) { b.classList.add("good"); $(".mark", b).textContent = "✓"; }
      else if (j === i) { b.classList.add("bad"); $(".mark", b).textContent = "✗"; }
    });
    finish(box, answerBox(w, ok), ok, done);
    autoSpeak(w.h);
  };
  on(".opt", b => pick(+b.dataset.i), box);
  keyHandler = e => { if (/^[1-4]$/.test(e.key)) pick(+e.key - 1); if (e.key === "r") speak(w.h); };
}
function finish(box, html, ok, done) {
  $(".ans", box).innerHTML = `<div class="answer stack">${html}<button class="btn main big" data-next>Tiếp tục</button></div>`;
  const b = $("[data-next]", box), go = () => { keyHandler = null; done(ok); };
  b.addEventListener("click", go, { once: true });
  b.focus({ preventScroll: true });
  b.scrollIntoView({ block: "nearest" });
}
function askType(box, w, done) {
  setFont();
  box.innerHTML = `<p class="muted" style="text-align:center">Gõ pinyin, không cần dấu</p><div class="q">${cells(w.h)}<p class="muted">${esc(w.m)}</p></div>
    <form class="tools"><input type="search" id="py" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Pinyin"><button class="btn main">Kiểm tra</button></form><div class="ans" aria-live="polite"></div>`;
  $("#py", box).focus();
  $("form", box).addEventListener("submit", e => {
    e.preventDefault();
    const v = plain($("#py", box).value).replace(/v/g, "u");
    if (!v || $("#py", box).disabled) return;
    $("#py", box).disabled = true; $("form button", box).disabled = true;
    const ok = v === plain(w.p);
    finish(box, answerBox(w, ok), ok, done);
    autoSpeak(w.h);
  });
}
// Tự nhớ lại: nhìn chữ, đọc to, rồi tự chấm
function askRecall(box, w, done) {
  setFont();
  box.innerHTML = `<p class="muted" style="text-align:center">Đọc to và nói nghĩa, rồi xem đáp án</p><div class="q">${cells(w.h)}</div><div class="ans" style="text-align:center"><button class="btn main big" data-show>Xem đáp án</button></div>`;
  on("[data-show]", () => {
    $(".ans", box).innerHTML = `<div class="answer stack" style="text-align:left"><p><span class="py">${esc(w.p)}</span><br>${esc(w.m)} <span class="muted">(Hán Việt: ${esc(w.hv)})</span></p>${wordSent(w)}
      <div class="row"><button class="btn main big" data-ok>Tôi nhớ đúng</button><button class="btn danger big" data-no>Tôi quên</button></div></div>`;
    autoSpeak(w.h);
    on("[data-ok]", () => done(true), box); on("[data-no]", () => done(false), box);
    $("[data-ok]", box).scrollIntoView({ block: "nearest" });
  }, box);
  $("[data-show]", box).focus({ preventScroll: true });
}
function showIntro(box, w, done) {
  setFont();
  box.innerHTML = `<div class="intro q"><p class="muted">Từ mới, chủ đề ${esc(w.topic)}</p>${cells(w.h)}<div><p class="py">${esc(w.p)}</p><p class="mean">${esc(w.m)}</p><p class="muted">Hán Việt: ${esc(w.hv)}</p></div>
    ${w.tip ? `<p class="tip">${esc(w.tip)}</p>` : `<div class="tip">${family(w, 3)}</div>`}${wordSent(w)}<div class="row"><button class="btn big" data-say="${w.h}">Nghe lại</button><button class="btn main big" data-next>Tôi đã nhìn kỹ</button></div></div>`;
  autoSpeak(w.h);
  $("[data-next]", box).addEventListener("click", () => done(), { once: true });
  $("[data-next]", box).focus({ preventScroll: true });
}

/* ---------- Phiên học ---------- */
let busy = false;
function runSession(items, end) {
  busy = true;
  const missed = new Set(); let i = 0, asked = 0, right = 0;
  app.innerHTML = `<div class="study"><div class="row"><div class="bar"><i></i></div><button class="link" id="quit">Dừng lại</button></div><div id="box"></div></div>`;
  on("#quit", () => leave());
  const box = $("#box");
  const leave = () => { busy = false; keyHandler = null; synth?.cancel(); route(); };
  const step = () => {
    keyHandler = null;
    if (!box.isConnected) return;
    $(".bar i").style.width = i / items.length * 100 + "%";
    if (i >= items.length) { busy = false; end({ asked, right, missed: [...missed] }); return; }
    window.scrollTo(0, 0);
    const it = items[i++], w = it.w;
    if (it.type === "intro") return showIntro(box, w, step);
    let saved = false;
    const done = ok => {
      if (saved) return; saved = true;
      if (!it.again) { asked++; if (ok) right++; }
      if (it.graded) grade(w, ok);
      if (it.last && !rec(w)) { S.words[w.id] = { s: 1, d: today() + 1, ok: 0, no: 0 }; log().n++; }
      tally(w, ok);
      if (!ok) { missed.add(w); items.splice(Math.min(items.length, i + 3), 0, { type: it.type === "recall" ? "mean" : it.type, w, again: true }); }
      save(); step();
    };
    it.type === "recall" ? askRecall(box, w, done) : it.type === "type" ? askType(box, w, done) : askChoice(box, it.type, w, done);
  };
  step();
}
function startLesson(rv, nw) {
  const byStage = ["mean", "mean", "pin", "audio", "cloze", "recall", "hanzi", "recall"];
  const items = shuffle(rv).map(w => { let type = byStage[rec(w).s]; if (type === "cloze" && !w.s) type = "hanzi"; return { type, w, graded: true }; });
  for (let i = 0; i < nw.length; i += 3) {
    const g = nw.slice(i, i + 3);
    items.push(...g.map(w => ({ type: "intro", w })), ...shuffle(g).map(w => ({ type: "mean", w })), ...shuffle(g).map(w => ({ type: "hanzi", w })), ...shuffle(g).map(w => ({ type: w.s ? "cloze" : "pin", w, last: true })));
  }
  runSession(items, r => summary(r, nw));
}
function summary({ asked, right, missed }, nw = []) {
  app.innerHTML = `<div class="study stack"><h1>${asked ? `Đúng ngay lần đầu ${right}/${asked} câu` : "Đã xong"}</h1>
    <p class="muted">${missed.length ? "Các từ sai sẽ quay lại sớm hơn. Xem lại một lượt trước khi nghỉ nhé." : "Không sai từ nào. Các từ này sẽ quay lại sau vài ngày."}</p>
    ${missed.length ? `<h2>Từ cần xem lại</h2><div class="words">${missed.map(w => wordBtn(w)).join("")}</div>` : ""}
    <div class="row" style="padding-top:1rem"><a class="btn main" style="text-decoration:none" href="${esc(location.hash || "#home")}" id="back">Xong</a>${nw.length ? `<button class="btn" id="wr">Tập viết từ vừa học</button>` : ""}</div></div>`;
  on("#back", (_, e) => { e.preventDefault(); route(); });
  on("#wr", () => startWriting(nw));
}

/* ---------- Trang: Luyện thêm ---------- */
function pool(n, filter = () => true) { // từ đã học, nếu còn ít thì thêm từ sắp học
  const l = learned().filter(filter), extra = l.length < 8 ? deck().concat(ORDER2).filter(w => !rec(w) && filter(w)).slice(0, 8 - l.length) : [];
  return shuffle([...new Set([...l, ...extra])]).slice(0, n);
}
const GAMES = [
  ["认", "Nhìn chữ, chọn nghĩa", "Luyện nhận mặt chữ thật nhanh, 12 câu.", () => quiz("mean")],
  ["读", "Nhìn chữ, chọn pinyin", "Luyện đọc đúng âm và thanh điệu, 12 câu.", () => quiz("pin")],
  ["听", "Nghe, chọn chữ", "Nối âm thanh với mặt chữ, 12 câu.", () => quiz("audio")],
  ["填", "Điền từ vào câu", "Nhớ từ qua câu ví dụ, 12 câu.", () => quiz("cloze", w => w.s)],
  ["句", "Sắp xếp câu", "Ghép các từ thành câu đúng, 8 câu.", () => startOrder()],
  ["法", "Ngữ pháp", "Nhìn cấu trúc, chọn nghĩa. Theo cấp bạn đang học, 10 câu.", () => startGrammar(GRAMMAR.filter(g => S.set.deck.includes(g[0])))],
  ["辨", "Phân biệt chữ dễ nhầm", "远 hay 近, 买 hay 卖? Tìm dấu hiệu nhận ra, 12 câu.", () => startConfuse()],
  ["写", "Tập viết theo nét", "Viết đúng thứ tự nét, 6 từ. Cần có mạng.", () => startWriting(pool(6))],
  ["错", "Ôn từ hay sai", "Chỉ gồm những từ bạn từng trả lời sai.", () => runSession(shuffle(wrongs()).slice(0, 12).map((w, i) => ({ w, type: i % 2 ? "hanzi" : "mean" })), summary), () => wrongs().length],
];
const wrongs = () => learned().filter(w => rec(w).no > 0).sort((a, b) => rec(b).no / (rec(b).ok + 1) - rec(a).no / (rec(a).ok + 1)).slice(0, 24);
const quiz = (type, f) => runSession(pool(12, f).map(w => ({ type, w })), summary);
function practice() {
  app.innerHTML = `<div class="stack"><h1>Luyện thêm</h1><p class="muted">Luyện bao nhiêu cũng được, lịch ôn hằng ngày không thay đổi.</p>
    <ul class="list">${GAMES.map(([h, t, d, , ok], i) => `<li><button class="item" data-g="${i}" ${ok && !ok() ? "disabled" : ""}>${cells(h)}<span><b>${t}</b><span class="muted">${ok && !ok() ? "Chưa có từ nào sai." : d}</span></span></button></li>`).join("")}</ul></div>`;
  on("[data-g]", b => GAMES[b.dataset.g][3]());
}
// Khung chung cho các bài không theo từ vựng
function runRounds(rounds, render) {
  busy = true; let i = 0, right = 0;
  app.innerHTML = `<div class="study"><div class="row"><div class="bar"><i></i></div><button class="link" id="quit">Dừng lại</button></div><div id="box"></div></div>`;
  on("#quit", () => { busy = false; keyHandler = null; route(); });
  const box = $("#box"), step = () => {
    keyHandler = null;
    if (!box.isConnected) return;
    $(".bar i").style.width = i / rounds.length * 100 + "%";
    window.scrollTo(0, 0);
    if (i >= rounds.length) { busy = false; return summary({ asked: rounds.length, right, missed: [] }); }
    render(box, rounds[i++], ok => { if (ok) right++; count(ok); save(); step(); });
  };
  step();
}
function startConfuse() {
  const all = CONFUSE.flatMap(g => g.map(c => ({ g, c })));
  runRounds(shuffle(all).slice(0, 12), (box, { g, c }, done) => {
    const [h, p, m, why] = c.split("|"), opts = shuffle([c, ...shuffle(g.filter(x => x !== c)).slice(0, 3)]);
    setFont();
    box.innerHTML = `<p class="muted" style="text-align:center">Chữ nào có nghĩa này?</p><div class="q"><p class="mean">${esc(m)}</p><p class="py">${esc(p)}</p></div>
      <div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}"><kbd>${i + 1}</kbd><span class="hz" style="font-size:3.25rem" lang="zh-CN">${o[0]}</span><span class="mark"></span></button>`).join("")}</div><div class="ans" aria-live="polite"></div>`;
    let used = false;
    const pick = i => {
      if (used || !opts[i]) return; used = true;
      const ok = opts[i] === c;
      box.querySelectorAll(".opt").forEach((b, j) => { b.disabled = true; if (opts[j] === c) { b.classList.add("good"); $(".mark", b).textContent = "✓"; } else if (j === i) { b.classList.add("bad"); $(".mark", b).textContent = "✗"; } });
      finish(box, `<p class="verdict ${ok ? "yes" : "no"}">${ok ? "Đúng rồi" : "Chưa đúng, nhìn dấu hiệu nhé"}</p><ul style="margin:0;padding-left:1.25rem">${opts.map(o => { const [a, b, d, y] = o.split("|"); return `<li><span class="hz" style="font-size:1.5rem">${a}</span> ${esc(b)}, ${esc(d)}: ${esc(y)}</li>`; }).join("")}</ul>`, ok, done);
      autoSpeak(h);
    };
    on(".opt", b => pick(+b.dataset.i), box);
    keyHandler = e => { if (/^[1-4]$/.test(e.key)) pick(+e.key - 1); };
  });
}
const gramSents = gs => gs.flatMap(g => g[5].map(e => ({ s: e[0].split(" "), sp: e[1].split(" "), sm: e[2] }))).filter(x => x.s.length >= 3);
function startOrder(list) {
  runRounds(list || pool(8, w => w.s && w.s.length >= 4), (box, w, done) => {
    const goal = w.s.map(onlyHan); let bank = shuffle(goal.map((t, i) => ({ t, i }))), line = [];
    if (bank.every((x, i) => x.t === goal[i])) bank.reverse();
    setFont();
    box.innerHTML = `<p class="muted" style="text-align:center">Bấm các từ theo đúng thứ tự</p><div class="q"><p class="mean">${esc(w.sm)}</p></div>
      <div class="stack" lang="zh-CN"><div class="tray" id="line" aria-label="Câu của bạn"></div><div class="row" id="bank" aria-label="Các từ"></div></div><div class="ans" aria-live="polite" style="margin-top:1.5rem"><button class="btn main big" data-check disabled>Kiểm tra</button></div>`;
    const draw = () => {
      const chip = x => `<button class="chip" data-i="${x.i}">${x.t}</button>`;
      $("#line").innerHTML = line.map(chip).join(""); $("#bank").innerHTML = bank.map(chip).join("");
      on("#line .chip", b => { const x = line.find(y => y.i == b.dataset.i); line = line.filter(y => y !== x); bank.push(x); draw(); });
      on("#bank .chip", b => { const x = bank.find(y => y.i == b.dataset.i); bank = bank.filter(y => y !== x); line.push(x); draw(); });
      const c = $("[data-check]"); if (c) c.disabled = bank.length > 0;
    };
    draw();
    on("[data-check]", () => {
      const ok = line.every((x, i) => x.t === goal[i]);
      box.querySelectorAll(".chip").forEach(b => b.disabled = true);
      finish(box, `<p class="verdict ${ok ? "yes" : "no"}">${ok ? "Đúng rồi" : "Khác câu mẫu"}</p>${ok ? "" : `<p class="muted">Đôi khi thứ tự khác vẫn đúng, ví dụ 今天我 và 我今天. Câu mẫu là:</p>`}${sentBox(w)}`, ok, done);
      autoSpeak(w.s.join(""));
    }, box);
  });
}
function startWriting(words) {
  const seen = new Set(), list = words.flatMap(w => [...w.h].map(c => ({ c, w }))).filter(x => !seen.has(x.c) && seen.add(x.c));
  runRounds(list, (box, { c, w }, done) => {
    box.innerHTML = `<div class="stack" style="display:grid;justify-items:center;text-align:center;padding-top:1rem"><div><span class="py">${esc(w.p)}</span><p>${esc(w.m)}, viết chữ <span class="hz" style="font-size:1.75rem">${c}</span></p></div>
      <div class="pad writer" id="pad" style="touch-action:none"></div><p class="muted" id="msg" aria-live="polite">Xem mẫu một lần, sau đó tự viết bằng chuột hoặc ngón tay.</p>
      <div class="row"><button class="btn" id="anim">Xem mẫu lại</button><button class="btn" id="hide">Viết không nhìn mẫu</button><button class="btn main" id="next">Bỏ qua chữ này</button></div></div>`;
    let errs = 0, over = false;
    const msg = $("#msg"), next = $("#next");
    const fail = () => { msg.textContent = "Không tải được nét chữ. Kiểm tra mạng rồi mở lại bài này, hoặc bỏ qua."; };
    next.addEventListener("click", () => done(over), { once: true });
    const hw = writer($("#pad"), c, { showCharacter: false, showOutline: true }, fail);
    if (!hw) return fail();
    const quizNow = () => { errs = 0; hw.quiz({ showHintAfterMisses: 2, onMistake: () => { errs++; msg.textContent = "Nét này chưa đúng, thử lại."; }, onCorrectStroke: d => { msg.textContent = d.strokesRemaining ? `Còn ${d.strokesRemaining} nét.` : ""; },
      onComplete: () => { over = true; msg.textContent = errs ? `Viết xong, sai ${errs} lần. Có thể viết lại không nhìn mẫu.` : "Viết đúng hết các nét."; next.textContent = "Chữ tiếp theo"; autoSpeak(w.h); } }); };
    const demo = () => { hw.cancelQuiz(); hw.showOutline(); hw.animateCharacter({ onComplete: r => { if (r && r.canceled) return; setTimeout(() => { if (box.contains(msg)) { hw.hideCharacter(); quizNow(); } }, 500); } }); };
    on("#anim", demo); on("#hide", () => { hw.cancelQuiz(); hw.hideCharacter(); hw.hideOutline(); quizNow(); msg.textContent = "Viết từ trí nhớ. Sai hai lần sẽ có gợi ý."; });
    autoSpeak(w.h); demo();
  });
}

/* ---------- Trang: Bài đọc ---------- */
function read() {
  app.innerHTML = `<div class="stack"><h1>Bài đọc ngắn</h1><p class="muted">Thử đọc chữ trước. Quên từ nào thì bấm vào từ đó để xem pinyin và nghe.</p>
    <ul class="list">${READINGS.map((r, i) => `<li><button class="item" data-r="${i}">${cells(r.t[0])}<span><b class="hz" style="font-size:1.5rem" lang="zh-CN">${r.t}</b><span class="muted">${r.vi}</span></span></button></li>`).join("")}</ul></div>`;
  on("[data-r]", b => openReading(READINGS[b.dataset.r]));
}
function openReading(r) {
  setFont(); window.scrollTo(0, 0);
  const opts = shuffle(r.ask.slice(1));
  app.innerHTML = `<div class="study stack"><button class="link" id="back">Về danh sách bài đọc</button><h1 class="hz" style="font-size:2.25rem" lang="zh-CN">${r.t}</h1>
    <div class="sentbox stack">${r.lines.map(l => sentence(l[0].split(" "), l[1].split(" "))).join("")}
    <div class="row"><button class="btn main" data-say="${esc(r.lines.map(l => l[0].replace(/ /g, "")).join(""))}">Nghe cả bài</button><button class="btn" data-py>Hiện pinyin</button><button class="btn" id="vi">Hiện bản dịch</button></div></div>
    <ol id="tr" hidden>${r.lines.map(l => `<li>${esc(l[2])}</li>`).join("")}</ol>
    <h2 style="padding-top:1rem">${r.ask[0]}</h2><div class="opts">${opts.map(o => `<button class="opt"><span>${o}</span><span class="mark"></span></button>`).join("")}</div><p id="res" aria-live="polite"></p></div>`;
  on("#back", read);
  on("#vi", b => { const t = $("#tr"); t.hidden = !t.hidden; b.textContent = t.hidden ? "Hiện bản dịch" : "Ẩn bản dịch"; });
  on(".opt", b => {
    const ok = b.firstChild.textContent === r.ask[1];
    app.querySelectorAll(".opt").forEach(x => { x.disabled = true; if (x.firstChild.textContent === r.ask[1]) { x.classList.add("good"); $(".mark", x).textContent = "✓"; } });
    if (!ok) { b.classList.add("bad"); $(".mark", b).textContent = "✗"; }
    $("#res").innerHTML = `<span class="verdict ${ok ? "yes" : "no"}">${ok ? "Đúng rồi" : "Chưa đúng, bật bản dịch để xem lại"}</span>`;
    count(ok); save();
  });
}

/* ---------- Trang: Cài đặt ---------- */
function settings(note = "") {
  const sel = (id, opts) => `<select id="${id}">${opts.map(([v, t]) => `<option value="${v}" ${String(S.set[id]) === String(v) ? "selected" : ""}>${t}</option>`).join("")}</select>`;
  app.innerHTML = `<div class="stack"><h1>Cài đặt</h1><div class="set">
    <label>Số từ mới mỗi ngày ${sel("perDay", [[3, "3 từ, nhẹ nhàng"], [6, "6 từ, vừa sức"], [10, "10 từ, nhanh"], [15, "15 từ, gấp"]])}</label>
    <label>Học từ của ${sel("deck", [["1", "HSK 1"], ["2", "HSK 2"], ["12", "HSK 1 rồi HSK 2"], ["3", "HSK 3"], ["4", "HSK 4"], ["5", "HSK 5"], ["6", "HSK 6"], ["7", "HSK 7–9"]])}</label>
    <label>Kiểu chữ Hán ${sel("font", [["kai", "Khải thư, giống viết tay"], ["song", "Chữ in sách"], ["hei", "Chữ trên điện thoại"], ["mix", "Đổi ngẫu nhiên"]])}</label>
    <label>Tốc độ đọc ${sel("rate", [[0.6, "Chậm"], [0.8, "Vừa"], [1, "Bình thường"]])}</label>
    <label>Tự phát âm khi học <input type="checkbox" id="auto" ${S.set.auto ? "checked" : ""}></label>
    <div class="row"><button class="btn" data-say="你好，我们一起学汉语吧。">Nghe thử giọng đọc</button></div>
    ${voice ? "" : `<p class="note">Chưa thấy giọng tiếng Trung. Trên Mac: mở Cài đặt hệ thống, Trợ năng, Nội dung được đọc, rồi thêm giọng tiếng Trung.</p>`}
    </div><h2 class="gap">Sao lưu tiến độ</h2><p class="muted">Tiến độ chỉ nằm trong trình duyệt này. Lưu ra tệp để chuyển sang máy khác hoặc phòng khi mất.</p>
    <div class="row"><button class="btn" id="exp">Lưu ra tệp</button><button class="btn" id="imp">Mở tệp đã lưu</button><input type="file" id="file" accept=".json,application/json" hidden><button class="btn danger" id="reset">Xóa tiến độ</button></div><p id="note" role="status">${note}</p></div>`;
  for (const id of ["perDay", "deck", "font", "rate"]) $("#" + id).addEventListener("change", e => { S.set[id] = ["perDay", "rate"].includes(id) ? +e.target.value : e.target.value; save(); setFont(); });
  $("#auto").addEventListener("change", e => { S.set.auto = e.target.checked; save(); });
  on("#exp", () => {
    const a = document.createElement("a"), url = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: "application/json" }));
    a.href = url; a.download = "tien-do-tieng-trung.json"; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  on("#imp", () => $("#file").click());
  $("#file").addEventListener("change", async e => {
    try {
      const d = JSON.parse(await e.target.files[0].text());
      if (!d || typeof d.words !== "object" || !d.words) throw 0;
      const next = sanitize(d);
      if (!confirm(`Tệp có ${Object.keys(next.words).length} từ đã học. Thay tiến độ hiện tại bằng tệp này?`)) return;
      S = next; save(); setFont(); settings("Đã mở tiến độ từ tệp.");
    } catch { $("#note").textContent = "Tệp này không phải tệp tiến độ. Chọn tệp tien-do-tieng-trung.json."; }
  });
  on("#reset", () => { if (confirm("Xóa toàn bộ tiến độ học? Không thể khôi phục nếu chưa lưu ra tệp.")) { const set = S.set; S = fresh(); S.set = set; save(); settings("Đã xóa tiến độ."); } });
}

/* ---------- Điều hướng ---------- */
const PAGES = { home, practice, read, lib: (...a) => library(...a), book: () => library(), settings: () => settings() };
function route() {
  const [name, ...rest] = decodeURIComponent(location.hash.slice(1)).split("/"), p = Object.hasOwn(PAGES, name) ? name : "home";
  busy = false; keyHandler = null; synth?.cancel(); if (dlg.open) dlg.close();
  document.querySelectorAll("#nav a").forEach(a => a.hash === "#" + p ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  setFont(); PAGES[p](...rest); window.scrollTo(0, 0);
}
const go = p => location.hash === "#" + p ? route() : (location.hash = p);
window.addEventListener("hashchange", route);
// Bấm lại đúng mục đang mở khi đang trong bài học
document.getElementById("nav").addEventListener("click", e => { if (e.target.hash === location.hash) route(); });
// Mở web qua đêm: cập nhật ngày mới, trừ khi đang học dở
let openedDay = today();
document.addEventListener("visibilitychange", () => { if (!document.hidden && !busy && today() !== openedDay) { openedDay = today(); route(); } });
