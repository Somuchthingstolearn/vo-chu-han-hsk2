"use strict";
/* ---------- Dữ liệu ---------- */
const LV = n => n == 7 ? "7–9" : String(n), LEVELS = [1, 2, 3, 4, 5, 6, 7];
// Cấp 8 là bộ từ giới trẻ, không thuộc HSK
const NAME = lv => lv == 8 ? "Từ giới trẻ" : "HSK " + LV(lv);
const onlyHan = s => s.replace(/[^\p{Script=Han}]/gu, "");
const H2 = HSK2_RAW.trim().split("\n").map(l => {
  const [no, h, p, hv, m, tip, s, sp, sm] = l.split("|");
  return { id: "2-" + no, lv: 2, no, h, p, hv, m, tip, s: s.split(" "), sp: sp.split(" "), sm };
});
const EX1 = Object.fromEntries(HSK1_EX.trim().split("\n").map(l => l.split("|")).map(a => [a[0], a]));
const H1 = HSK1_RAW.trim().split("\n").map((l, i) => {
  const [h, p, hv, m] = l.split("|");
  const e = EX1[h];
  return { id: "1-" + (i + 1), lv: 1, h, p, hv, m, topic: "HSK 1", ...(e && { s: e[1].split(" "), sp: e[2].split(" "), sm: e[3] }) };
});
const ORDER2 = TOPICS.flatMap(([name, list]) => list.split(" ").map(t => {
  const [h, no] = t.split("@"), w = H2.find(x => x.h === h && (!no || x.no === no));
  w.topic = name;
  return w;
}));
const slangTopic = i => { for (const [name, n] of SLANG_TOPICS) if ((i -= n) < 0) return name; };
// HSK 3 trở lên: cấp 7 nghĩa là 7–9. Mã từ giữ nguyên theo chữ để tiến độ không mất khi cập nhật dữ liệu
const HIGH = [3, 4, 5, 6, 7, 8].flatMap(lv => {
  const seen = new Set(), ex = {};
  (HSK_EX[lv] || "").trim().split("\n").forEach(l => { const [h, p, tip, s, sp, sm] = l.split("|"); if (s) ex[h + p] = { tip, s: s.split(" "), sp: sp.split(" "), sm }; });
  return HSK_RAW[lv].trim().split("\n").map((l, i) => {
    const [h, p, hv, m, tr] = l.split("|"), id = `${lv}-${h}` + (seen.has(h) ? "-" + p : "");
    seen.add(h);
    return { id, lv, h, p, hv, m, tr, ...ex[h + p], topic: lv === 8 ? slangTopic(i) : `HSK ${LV(lv)}, bài ${(i / 20 | 0) + 1}` };
  });
});
// Từ thêm trong giáo trình: "cấp-bài" -> các từ. Từ đã có ở cấp khác thì dùng chung để tiến độ không bị tách đôi
const EXTRA_AT = {}, EXTRA = [];
{ const have = [...H1, ...ORDER2, ...HIGH.filter(w => w.lv < 8)];
  for (const row of BOOK_EXTRA.trim().split("\n")) {
    const [at, h, p, hv, m, s, sp, sm, pic] = row.split("|"), ex = s && { s: s.split(" "), sp: sp.split(" "), sm };
    let w = p ? EXTRA.find(x => x.h === h) : have.find(x => x.h === h);
    if (!w && p) EXTRA.push(w = { id: "sach-" + h, lv: +at[0], h, p, hv, m, x: true, topic: "từ thêm trong sách", ...(pic && { pic }) });
    if (!w) continue;
    if (ex && !w.s) Object.assign(w, ex);
    (EXTRA_AT[at] ||= []).push(w);
  } }
const ALL = [...ORDER2, ...H1, ...HIGH, ...EXTRA], BY_LV = { 1: H1, 2: ORDER2 };
HIGH.forEach(w => (BY_LV[w.lv] ||= []).push(w));
const BY_CHAR = new Map(); // chữ -> các từ có chữ đó, từ cấp thấp lên cao
[...H1, ...ORDER2, ...HIGH, ...EXTRA].forEach(w => new Set(w.h).forEach(c => BY_CHAR.has(c) ? BY_CHAR.get(c).push(w) : BY_CHAR.set(c, [w])));
const BY_ID = Object.fromEntries(ALL.map(w => [w.id, w]));

const gramKey = g => g[0] + "-" + g[2];

/* ---------- Lưu tiến độ ---------- */
const KEY = "vo-chu-han-v1", GAPS = [0, 1, 2, 4, 8, 16, 35, 70]; // số ngày chờ ôn theo bậc nhớ
const DEFAULTS = { perDay: 6, deck: "28", font: "kai", rate: 0.8, auto: true };
const fresh = () => ({ words: {}, log: {}, gram: {}, game: {}, hist: [], ses: [], last: "", book: 1, set: { ...DEFAULTS } });
// Tên các phần học trong nhật ký
const ACTS = { bai: "Bài hằng ngày", moi: "Học từ mới", ca: "Ôn cả bài", flash: "Flashcard", match: "Ghép hình, ghép cặp", mean: "Nhìn chữ, chọn nghĩa", hanzi: "Chọn chữ Hán", pin: "Nhìn chữ, chọn pinyin", audio: "Nghe, chọn chữ", cloze: "Điền từ vào câu", type: "Gõ pinyin", wrong: "Ôn từ hay sai", gram: "Nhận nghĩa ngữ pháp", fix: "Sửa lỗi ngữ pháp", order: "Sắp xếp câu", write: "Tự viết câu", stroke: "Tập viết theo nét", conf: "Phân biệt chữ dễ nhầm", game: "Game gõ chữ", doc: "Bài đọc", xem: "Xem truyện hoạt hình", nen: "Nghe nền", phan: "Phản xạ nhanh", viet: "Nghe rồi viết", hinh: "Hoạt hình YouTube", chat: "Đoạn chat", hieu: "Đã hiểu ngữ pháp" };
const HIST_MAX = 400, isPlace = h => typeof h === "string" && /^(|nghe(\/\d{1,2})?|chat\/\d{1,3}|lib\/[1-8]\/(tu|np)(\/\d{1,4})?)$/.test(h);
// Chỉ nhận dữ liệu đúng dạng, vì tệp nhập vào có thể hỏng
function sanitize(d) {
  const out = fresh(), num = (x, lo, hi) => Number.isFinite(x) ? Math.min(hi, Math.max(lo, x)) : lo;
  for (const [id, r] of Object.entries(d?.words || {}))
    if (BY_ID[id] && r) out.words[id] = { s: Math.round(num(r.s, 0, 7)), d: num(r.d, 0, 1e6), ok: num(r.ok, 0, 1e6), no: num(r.no, 0, 1e6) };
  for (const [k, r] of Object.entries(d?.log || {}))
    if (/^\d+$/.test(k) && r) out.log[k] = { n: num(r.n, 0, 1e5), a: num(r.a, 0, 1e6), ok: num(r.ok, 0, 1e6) };
  const keys = new Set(GRAMMAR.map(gramKey));
  for (const k of Object.keys(d?.gram || {})) if (keys.has(k)) out.gram[k] = 1;
  for (const [k, r] of Object.entries(d?.game || {})) // số sao game theo bài: "2-Màu sắc": [3, 1, 0, 0]
    if (/^\d-.{1,80}$/.test(k) && Array.isArray(r)) out.game[k] = [0, 1, 2, 3].map(i => Math.round(num(r[i], 0, 3)));
  for (const x of Array.isArray(d?.hist) ? d.hist.slice(-HIST_MAX) : [])
    if (x && Object.hasOwn(ACTS, x.k) && isPlace(x.h) && x.t > 0) out.hist.push({ t: num(x.t, 0, 8e15), k: x.k, h: x.h, a: num(x.a, 0, 1e5), ok: num(x.ok, 0, 1e5), n: num(x.n, 0, 1e5) });
  if (isPlace(d?.last)) out.last = d.last;
  out.ses = typeof cleanSes === "function" ? cleanSes(d?.ses) : d?.ses || []; // lúc mở trang, resume.js lọc lại sau
  out.hear = typeof cleanHear === "function" ? cleanHear(d?.hear) : d?.hear; // như trên, listen.js lọc
  if (d && !d.book) { // trước 12/2026, bài từ vựng HSK 1–3 đánh số khác: giữ nhật ký nhưng bỏ số bài cũ
    const fix = h => h.replace(/^(lib\/[1-3]\/tu)\/\d+$/, "$1");
    out.hist.forEach(x => { x.h = fix(x.h); }); if (fix(out.last) !== out.last) out.last = "";
  }
  const s = d?.set || {};
  if ([3, 6, 10, 15].includes(s.perDay)) out.set.perDay = s.perDay;
  if (["1", "2", "12", "28", "8", "3", "4", "5", "6", "7"].includes(s.deck)) out.set.deck = s.deck;
  if (["kai", "song", "hei", "mix"].includes(s.font)) out.set.font = s.font;
  if ([0.6, 0.8, 1].includes(s.rate)) out.set.rate = s.rate;
  if (typeof s.auto === "boolean") out.set.auto = s.auto;
  return out;
}
let S, saveFailed = false;
try { S = sanitize(JSON.parse(localStorage.getItem(KEY))); } catch { S = fresh(); }
const save = () => { syncAct(); try { localStorage.setItem(KEY, JSON.stringify(S)); saveFailed = false; } catch { saveFailed = true; } };
const dayOf = t => { const d = new Date(t); return Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5); };
const today = () => dayOf(Date.now());
const log = () => S.log[today()] ||= { n: 0, a: 0, ok: 0 };
const rec = w => S.words[w.id];
const count = ok => {
  const l = log(); l.a++; if (ok) l.ok++;
  if (!cur) return;
  if (!S.hist.includes(cur)) { S.hist.push(cur); if (S.hist.length > HIST_MAX) S.hist.shift(); }
  cur.a++; if (ok) cur.ok++;
};
// Phần đang học. Chỉ vào nhật ký khi đã trả lời câu đầu tiên; làm lại cùng phần trong 30 phút thì cộng dồn
let cur = null, curBase = 0;
const newToday = () => S.log[today()]?.n || 0;
function act(k) {
  const h = location.hash.slice(1), here = isPlace(h) ? h : "", old = S.hist.at(-1);
  if (cur?.k === k && cur.h === here) return;
  cur = old && old.k === k && old.h === here && dayOf(old.t) === today() && Date.now() - old.t < 18e5 ? old : { t: Date.now(), k, h: here, a: 0, ok: 0, n: 0 };
  curBase = newToday();
}
function syncAct() { if (!cur) return; const n = newToday(); if (n > curBase) cur.n += n - curBase; curBase = n; }
function grade(w, ok) { // ôn tập: đúng lên một bậc, sai lùi hai bậc
  const r = rec(w);
  r.s = ok ? Math.min(7, r.s + 1) : Math.max(1, r.s - 2);
  r.d = today() + (ok ? GAPS[r.s] : 1);
}
const tally = (w, ok) => { const r = rec(w); if (r) ok ? r.ok++ : r.no++; count(ok); };
// Từ mới đổi ngẫu nhiên mỗi ngày, nhưng trong cùng một ngày thì giữ nguyên để học dở vẫn học tiếp được
const daily = ws => {
  const r = w => { let h = 2166136261 ^ today(); for (const c of w.id + today()) h = Math.imul(h ^ c.codePointAt(0), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822507); return (h ^ h >>> 13) >>> 0; };
  return ws.map(w => [r(w), w]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
};
let deckMemo = {};
const deck = () => { const k = today() + "/" + S.set.deck; return deckMemo[k] || (deckMemo = { [k]: makeDeck() })[k]; };
const makeDeck = () => {
  if (S.set.deck !== "28") return [...S.set.deck].flatMap(lv => daily(BY_LV[lv]));
  const out = [], a = daily(BY_LV[2]), b = daily(BY_LV[8]); // trộn: hai từ HSK 2 rồi một từ giới trẻ
  for (let i = 0, j = 0; i < a.length || j < b.length;) out.push(...a.slice(i, i += 2), ...b.slice(j, j += 1));
  return out;
};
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
const letters = s => plain(s).replace(/[^\p{L}]/gu, "");
const $ = (sel, root = app) => root.querySelector(sel);
const on = (sel, fn, root = app) => root.querySelectorAll(sel).forEach(e => e.addEventListener("click", ev => fn(e, ev)));

let voice = null;
const synth = window.speechSynthesis;
function findVoice() {
  const v = synth?.getVoices().filter(x => /^zh([-_](CN|Hans))/i.test(x.lang)) || [];
  voice = v.find(x => /tingting|xiaoxiao|google/i.test(x.name)) || v[0] || null;
}
findVoice(); synth?.addEventListener?.("voiceschanged", findVoice);
// Có trình duyệt nhận lệnh đọc rồi kết thúc ngay mà không ra tiếng: báo cho người học biết
let muteTold = false;
function muteNote() {
  if (muteTold) return; muteTold = true;
  const p = document.createElement("p"); p.className = "toast"; p.setAttribute("role", "status");
  p.innerHTML = `<span>Trình duyệt này không phát được giọng đọc. Hãy mở web bằng Chrome hoặc Safari.</span><button class="btn">Đã hiểu</button>`;
  p.querySelector("button").onclick = () => p.remove(); (dlg.open ? dlg : document.body).append(p);
}
// Gọi onmute nếu câu đọc kết thúc mà chưa hề bắt đầu
function watchMute(u, onmute = () => {}) {
  let began = false; const t = performance.now();
  u.addEventListener("start", () => { began = true; });
  u.addEventListener("end", () => { if (!began && performance.now() - t < 150) { muteNote(); onmute(); } });
}
function speak(text, rate = S.set.rate) {
  if (!synth) return muteNote();
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "zh-CN"; u.rate = rate; if (voice) u.voice = voice; watchMute(u);
  synth.speak(u);
}
const autoSpeak = t => S.set.auto && speak(t);
function setFont() {
  const f = S.set.font === "mix" ? ["kai", "song", "hei"][Math.random() * 3 | 0] : S.set.font;
  document.documentElement.dataset.font = f;
}

const sentence = (toks, pys, key) => `<div class="sent" lang="zh-CN">${toks.map((t, i) =>
  `<button class="tok ${key && onlyHan(t) === key ? "key" : ""}" aria-label="${esc(t)}, ${esc(pys[i])}"><i lang="zh-Latn">${esc(pys[i])}</i><span class="hz">${esc(t)}</span></button>`).join("")}</div>`;
/* Ví dụ: mỗi từ là một ô có pinyin ở trên, nghĩa ở dưới; từ đang học tô vàng; khi đọc thì sáng dần từng từ */
const glossOf = (t, p) => {
  const h = onlyHan(t), key = letters(p); if (!h) return "";
  const pk = pinKey(p).replace(/[^\p{L}]/gu, "");
  if (GLOSS[h + ":" + pk] || GLOSS[h]) return GLOSS[h + ":" + pk] || GLOSS[h];
  const c = (BY_CHAR.get(h[0]) || []).filter(x => x.h === h), w = c.find(x => pinKey(x.p) === pk) || c.find(x => letters(x.p) === key) || c[0];
  return w ? parts(w.m)[0] || "" : "";
};
// Từ đổi nghĩa khi đứng sau một động từ
const AFTER = { 笑起来: "lên", 胖起来: "lên", 站起来: "lên", 做起来: "khi làm" };
const sentBox = w => { if (!w.s) return ""; const mk = w.g && gramMark(w.g, w.s); return `<div class="exbox"><div class="ex" lang="zh-CN">${w.s.map((t, i) => onlyHan(t)
  ? `<button class="ext ${mk ? mk[i].cls : isKey(t, w.h, w.s) ? "key" : ""}" data-say="${esc(onlyHan(t))}"><i>${esc(w.sp[i])}</i><span class="hz">${mk ? mk[i].html : esc(t)}</span><small lang="vi">${esc(AFTER[onlyHan(w.s[i - 1] || "") + onlyHan(t)] || glossOf(t, w.sp[i]))}</small></button>`
  : `<span class="expunc hz">${esc(t)}</span>`).join("")}</div><p class="exvi">${esc(w.sm)}</p><button class="icon" data-sing="${esc(w.s.join(""))}">${ICON.say}<span>Nghe câu</span></button></div>`; };
/* Ngữ pháp: tìm phần cấu trúc trong câu. Trả về cho mỗi từ: lớp màu của cả ô, hoặc chỉ tô vài chữ trong từ */
const HAN_RUN = /\p{Script=Han}+/gu;
function gramMark(g, s) {
  const text = s.join(""), kind = Array(text.length).fill(""), hand = GRAM_MARK[text];
  if (hand) { let k = "", i = 0; for (const c of hand) { if (c === "[") k = "key"; else if (c === "{") k = "slot"; else if (c === "]" || c === "}") k = ""; else kind[i++] = k; } }
  else for (const r of g[2].match(HAN_RUN) || []) for (let i = text.indexOf(r); i >= 0; i = text.indexOf(r, i + 1)) kind.fill("key", i, i + r.length);
  let at = 0;
  return s.map(t => {
    const ks = [...t].map((c, i) => onlyHan(c) ? kind[at + i] : null), han = ks.filter(k => k !== null); at += t.length;
    return new Set(han).size === 1 ? { cls: han[0], html: esc(t) } : { cls: "", html: [...t].map((c, i) => ks[i] ? `<b class="in ${ks[i]}">${c}</b>` : esc(c)).join("") };
  });
}
const gramPy = (r, g) => GRAM_PY_AT[g[2]]?.[r] || GRAM_PY[r] || findWord(r)?.p || "";
// Cấu trúc: mỗi chữ Hán là một ô tô màu có pinyin ở trên. Lời giải thích: pinyin đứng ngay cạnh chữ
// Thêm dấu + giữa chữ cố định và chỗ trống trong tên cấu trúc: "是 … 的" thành "是 + … + 的". Dấu … cuối một danh sách từ thì giữ nguyên
const plusPat = p => { const tail = /^[^…]*、[^…]*…$/.test(p) ? "…" : ""; if (tail) p = p.slice(0, -1);
  return p.replace(/(…|(?<!\p{L})[ABXY](?= ))\s*(?=\p{Script=Han})/gu, "$1 + ").replace(/(\p{Script=Han})(?:\s*(?=…)|\s+(?=[ABXY](?!\p{L})))/gu, "$1 + ")
    .replace(/(…|(?<!\p{L})[ABXY]) (?=\((?!\+))/gu, "$1 + ").replace(/\) ?(?=…|[ABXY](?!\p{L}))/gu, ") + ").replace(/(\([^()]*\p{Script=Han}\)) (?=\p{Script=Han})/gu, "$1 + ") + tail; };
const gramPat = g => { let last = 0, out = ""; const p = plusPat(g[2].replace(/ ?\((děi|liǎo)\)/, "")), txt = t => t.trim() ? `<span class="pn">${esc(t.trim())}</span>` : "";
  for (const m of p.matchAll(HAN_RUN)) { out += txt(p.slice(last, m.index)) + `<span class="pt"><i>${gramPy(m[0], g)}</i><span lang="zh-CN">${m[0]}</span></span>`; last = m.index + m[0].length; }
  return `<span class="gp">${out}${txt(p.slice(last))}</span>`; };
const gramTip = (g, t = g[4]) => esc(t).replace(HAN_RUN, r => `<span class="ih"><span lang="zh-CN">${r}</span> <i>${gramPy(r, g)}</i></span>`);
// Lời giải thích soạn thành từng ý cách nhau " // ". "chữ = nghĩa" thành một dòng có ô chữ; "…: câu (nghĩa)" thành ví dụ bấm nghe được
const EX_ONE = "[\\p{Script=Han}，、。？?！…]+ \\([^()]+\\)", EX_RE = new RegExp(`(?:^|: )(${EX_ONE}(?:(?:,|;| và) ${EX_ONE})*)(?=[.,]? |[.,]?$)`, "gu");
const exTile = (h, vi, g, keys) => { const mark = keys.length ? h.replace(new RegExp(keys.join("|"), "gu"), k => `<mark>${k}</mark>`) : h;
  return `<button class="gx" data-say="${onlyHan(h)}"><span class="hz" lang="zh-CN">${mark}</span><i>${h.match(HAN_RUN).map(r => gramPy(r, g)).join(", ")}</i><span>${esc(vi)}</span></button>`; };
function gramUse(g, text = g[4]) {
  const runs = s => [...new Set(s.match(HAN_RUN) || [])].sort((a, b) => b.length - a.length);
  const bit = (t, keys) => { const exs = [];
    const rest = t.replace(EX_RE, (m, l) => { for (const e of l.matchAll(new RegExp(EX_ONE, "gu"))) { const at = e[0].indexOf(" ("); exs.push(exTile(e[0].slice(0, at), e[0].slice(at + 2, -1), g, keys)); } return ""; }).replace(/^[.,]? */, "").replace(/([.?!])\.$/, "$1").trim();
    return `${/[\p{L}]/u.test(rest) ? `<p>${gramTip(g, /[.?!:"]$/.test(rest) ? rest : rest + ".")}</p>` : ""}${exs.length ? `<div class="gxs">${exs.join("")}</div>` : ""}`; };
  const all = runs(g[2]), [head, ...more] = text.split(" // ");
  const rows = more.map(t => { const i = t.indexOf(" = "); if (i < 0) return `<li>${bit(t, all)}</li>`;
    const term = t.slice(0, i), def = t.slice(i + 3);
    return `<li class="gterm"><span class="gtk">${esc(term).replace(HAN_RUN, r => `<span class="pt"><i>${gramPy(r, g)}</i><span lang="zh-CN">${r}</span></span>`)}</span><div>${bit(def, runs(term))}</div></li>`; });
  return `<div class="guse"><div class="ghead">${bit(head, all)}</div>${rows.length ? `<ul>${rows.join("")}</ul>` : ""}</div>`;
}
// Ưu tiên từ trùng hẳn; không có mới tô từ dài hơn chứa nó
const isKey = (t, h, all) => { const x = onlyHan(t); return !!h && (x === h || (!all.some(y => onlyHan(y) === h) && x.includes(h))); };
// Bản gọn cho thẻ nhỏ, không có nút bên trong
const miniSent = w => { const x = exampleOf(w); return x ? `<span class="mini" lang="zh-CN">${x.s.map(t => `<span class="${isKey(t, w.h, x.s) ? "key" : onlyHan(t) ? "" : "pu"}">${esc(t)}</span>`).join("")}</span><small class="muted">${esc(x.sm)}</small>` : ""; };
const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ICON = { say: svg('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11"/>'), try: svg('<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.600 2.200c-.8.4-1.100.9-1.100 1.800M12 16.800v.1"/>'),
  more: svg('<path d="M5 6h14M5 12h14M5 18h9"/>'), pic: svg('<rect x="3.500" y="5" width="17" height="14" rx="2.500"/><path d="M4 16.500 9 12l3.500 3 3-2.500 4.500 4"/><circle cx="15.500" cy="9" r="1.300"/>'), swap: svg('<path d="M4 8.500h14l-3.500-3.500M20 15.500H6l3.500 3.500"/>') };
// Loa cạnh từ. spk là nút riêng; spkIn nằm trong một thẻ bấm được nên chỉ là vùng chạm
const spk = w => `<button class="spk" data-say="${w.h}" aria-label="Nghe ${w.h}">${ICON.say}</button>`;
const spkIn = w => `<span class="spk" data-say="${w.h}" title="Nghe" aria-hidden="true">${ICON.say}</span>`;
const iconSay = w => `<button class="icon" data-say="${w.h}">${ICON.say}<span>Nghe</span></button>`;
const iconTry = w => `<button class="icon" data-try="${w.id}">${ICON.try}<span>Thử</span></button>`;
let singId = 0;
function sing(b) { // đọc cả câu và tô sáng từng từ theo giọng đọc
  const me = ++singId, toks = [...b.closest(".exbox").querySelectorAll(".ext,.expunc")], ends = []; let n = 0, at = -1;
  toks.forEach(t => { n += (t.querySelector(".hz") || t).textContent.length; ends.push(n); });
  const lit = i => { if (me !== singId || i <= at) return; at = i; toks.forEach((t, k) => t.classList.toggle("lit", k === i)); };
  const stop = () => { if (me === singId) toks.forEach(t => t.classList.remove("lit")); };
  let bound = false, i = -1;
  const tick = () => { // máy không báo vị trí đang đọc thì ước lượng theo số chữ
    if (me !== singId || bound || !b.isConnected) return;
    if (++i >= toks.length) return stop();
    lit(i); setTimeout(tick, Math.max(120, (ends[i] - (ends[i - 1] || 0)) * 230 / S.set.rate));
  };
  if (!synth || !voice) return tick();
  synth.cancel();
  const u = new SpeechSynthesisUtterance(b.dataset.sing); u.lang = "zh-CN"; u.rate = S.set.rate; u.voice = voice;
  u.onstart = tick; u.onend = u.onerror = stop;
  u.onboundary = e => { bound = true; lit(ends.findIndex(x => x > e.charIndex)); };
  synth.speak(u);
}
document.addEventListener("click", e => {
  const say = e.target.closest("[data-say]"), tok = e.target.closest(".tok"), py = e.target.closest("[data-py]"), wd = e.target.closest("[data-word]");
  const sg = e.target.closest("[data-sing]"); if (sg) sing(sg);
  if (say) speak(say.dataset.say);
  if (tok) { if (tok.classList.toggle("on")) speak(onlyHan(tok.querySelector(".hz").textContent)); }
  if (py) {
    const all = py.closest(".sentbox").querySelectorAll(".sent"), show = !all[0].classList.contains("all");
    all.forEach(s => s.classList.toggle("all", show));
    py.textContent = show ? "Ẩn pinyin" : "Hiện pinyin";
  }
  if (wd && !say) openWord(BY_ID[wd.dataset.word]);
});

/* ---------- Câu và từ liên quan ---------- */
let sentIndex = null;
function sentencesWith(h) { // tìm câu có từ này trong bài ngữ pháp, câu HSK 2 và bài đọc
  if (!sentIndex) {
    sentIndex = new Map();
    const put = (s, sp, sm) => new Set(s.map(onlyHan)).forEach(t => sentIndex.has(t) ? sentIndex.get(t).push({ s, sp, sm }) : sentIndex.set(t, [{ s, sp, sm }]));
    ALL.forEach(w => w.s && put(w.s, w.sp, w.sm));
    GRAMMAR.forEach(g => g[5].forEach(e => put(e[0].split(" "), e[1].split(" "), e[2])));
    READINGS.forEach(r => r.lines.forEach(l => put(l[0].split(" "), l[1].split(" "), l[2])));
  }
  return sentIndex.get(h) || [];
}
// Một ví dụ cho mỗi từ: câu riêng của từ, không có thì câu ngắn nhất trong web chứa từ đó
function exampleOf(w) {
  if (w.s) return w;
  if (w.ex !== undefined) return w.ex;
  let l = sentencesWith(w.h);
  if (!l.length && w.h.length > 1) for (const [t, xs] of sentIndex) if (t.length > w.h.length && t.includes(w.h)) l = l.concat(xs);
  l = l.filter(x => x.sm); const good = l.filter(x => x.s.length > 2);
  return w.ex = (good.length ? good : l).reduce((a, b) => !a || b.s.join("").length < a.s.join("").length ? b : a, null);
}
const wordSent = w => { const x = exampleOf(w); return x ? sentBox({ s: x.s, sp: x.sp, sm: x.sm, h: w.h }) : ""; };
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
  return HanziWriter.create(el, ch, { width: size, height: size, padding: size * .08, strokeColor: "#1b3350", radicalColor: "#2b6cab", outlineColor: "#d5e4f1",
    drawingColor: "#1b3350", drawingWidth: 18, highlightColor: "#2b6cab", strokeAnimationSpeed: 1.3, delayBetweenStrokes: 180, onLoadCharDataError: () => fail?.(), ...opts });
}

// Từ cùng chữ: mỗi chữ tối đa 3 từ, cấp thấp trước
const kin = w => { const used = new Set([w.h]); return [...new Set(w.h)].map(c => {
  const l = (BY_CHAR.get(c) || []).filter((x, i, a) => !used.has(x.h) && x.h.length > 1 && a.findIndex(y => y.h === x.h) === i).slice(0, 3); l.forEach(x => used.add(x.h));
  return l.length ? `<div class="kin"><h4><span class="hz" lang="zh-CN">${c}</span> còn có trong</h4><ul>${l.map(x => `<li><button data-word="${x.id}"><span class="hz" lang="zh-CN">${x.h}</span><span><b>${esc(x.p)}</b>${esc(x.m.split(/[;,(]/)[0].trim() || x.m)}</span></button></li>`).join("")}</ul></div>` : "";
}).join(""); };
let wordTrail = []; // các từ vừa xem trong khung, để quay lại
function openWord(w, back) {
  const now = dlg.open && dlg.dataset.id && BY_ID[dlg.dataset.id];
  if (!dlg.open) wordTrail = []; else if (now && now !== w && !back) wordTrail.push(now);
  const prev = wordTrail.at(-1), k = kin(w);
  dlg.className = "wd"; dlg.dataset.id = w.id; dlg.setAttribute("aria-label", w.h);
  dlg.innerHTML = `<div class="wtop">${prev ? `<button class="link" data-prev>Quay lại <span class="hz" lang="zh-CN">${prev.h}</span></button>` : ""}<button class="wx" data-close aria-label="Đóng"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
    <div class="wbody"><div class="whero"><div class="wline1"><span class="wsp">${cells(w.h)}${spk(w)}</span>${picHtml(picOf(w))}</div>
      <p class="py">${esc(w.p)}</p><p class="mean">${esc(w.m)}</p><p class="whv">Phiên âm Hán Việt: ${esc(w.hv)}</p></div>
    <div class="wrest">${w.tip ? `<section><h3>Mẹo nhớ</h3><p>${esc(w.tip)}</p></section>` : ""}${exampleOf(w) ? `<section><h3>Ví dụ</h3>${wordSent(w)}</section>` : ""}${k ? `<section><h3>Từ cùng chữ</h3>${k}</section>` : ""}
      <p class="winfo">${NAME(w.lv)}. Mức nhớ: ${INK[ink(w)]}.${w.tr ? ` Phồn thể: <span class="hz" lang="zh-Hant">${w.tr}</span>.` : ""}</p></div></div>
    <div class="wfoot">${rec(w) ? "" : `<button class="btn main" data-learn>Học từ này</button>`}<button class="btn" data-write>Tập viết</button></div>`;
  if (!dlg.open) dlg.showModal();
  on("[data-prev]", () => openWord(wordTrail.pop(), true), dlg);
  on("[data-close]", () => dlg.close(), dlg);
  on("[data-write]", () => { dlg.close(); startWriting([w]); }, dlg);
  on("[data-learn]", () => { dlg.close(); startLesson([], [w]); }, dlg);
}
dlg.addEventListener("close", () => { if (dlg.open) return; dlg.className = ""; delete dlg.dataset.id; dlg.removeAttribute("aria-label"); });
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

/* ---------- Thẻ úp: bấm mới thấy từ và hình ---------- */
const flipCard = (w, i) => `<li><button class="flip" data-flip="${w.id}" aria-expanded="false"><span class="fno">${i + 1}</span><span class="fq"></span></button></li>`;
const flipFront = (w, side) => side === "h" ? `<span class="wsp"><span class="hz fhz" lang="zh-CN">${w.h}</span>${spkIn(w)}</span>` : `<span>${esc(w.m)}</span>`;
const flipBack = w => { const s = miniSent(w); return `<span class="fz">${picHtml(picOf(w), "sm")}<span class="wsp">${cells(w.h)}${spkIn(w)}</span><span class="py">${esc(w.p)}</span></span><b class="fm">${esc(w.m)}</b>${s ? `<span class="fex">${s}</span>` : ""}`; };
function flipGrid(ws, side = "h") {
  return `<ul class="flips" data-side="${side}">${ws.map((w, i) => flipCard(w, i).replace('<span class="fq"></span>', `<span class="fq">${flipFront(w, side)}</span>`)).join("")}</ul>`;
}
function setFlip(b, open) {
  const w = BY_ID[b.dataset.flip], side = b.closest(".flips").dataset.side;
  b.setAttribute("aria-expanded", open);
  b.querySelector(".fq").innerHTML = open ? flipBack(w) : flipFront(w, side);
  b.nextElementSibling?.remove();
  if (open) b.insertAdjacentHTML("afterend", `<span class="fact">${iconTry(w)}<button class="icon" data-word="${w.id}">${ICON.more}<span>Thêm</span></button></span>`);
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-flip]");
  if (b && !e.target.closest("[data-say]")) { const open = b.getAttribute("aria-expanded") !== "true"; setFlip(b, open); if (open) autoSpeak(BY_ID[b.dataset.flip].h); }
});

/* ---------- Trang: Hôm nay ---------- */
const wordBtn = (w, k = "") => `<button class="w" data-word="${w.id}">${picHtml(picOf(w), "sm")}<span class="wsp">${cells(w.h, k)}${spkIn(w)}</span><small><b>${esc(w.p)}</b>${esc(w.m)}</small></button>`;
// 0.1% mỗi ngày: đường cong 1,001^n trong một năm, chấm tròn là số ngày đã học
function growth() {
  const d = Object.values(S.log).filter(x => x.a).length, pct = n => ((1.001 ** n - 1) * 100).toLocaleString("en", { maximumFractionDigits: 1 });
  const x = n => 8 + n / 365 * 304, y = n => 84 - (1.001 ** n - 1) / .4403 * 70, at = Math.min(d, 365);
  const line = to => Array.from({ length: 41 }, (_, i) => `${i ? "L" : "M"}${x(to * i / 40).toFixed(1)} ${y(to * i / 40).toFixed(1)}`).join("");
  return `<section class="growth"><div><h2>${d ? `${d} ngày học, tốt hơn ${pct(d)}%` : "Mỗi ngày tốt hơn 0.1%"}</h2>
    <p class="muted">${d ? "Mỗi ngày có học, bạn tiến thêm 0.1%." : "Chỉ cần học một bài ngắn."} Đủ 365 ngày là tốt hơn ${pct(365)}%.</p></div>
    <svg viewBox="0 0 320 96" aria-hidden="true"><path class="area" d="${line(365)}L312 90L8 90Z"/><path class="path" d="${line(365)}"/>${at ? `<path class="done" d="${line(at)}"/>` : ""}<circle cx="${x(at)}" cy="${y(at)}" r="6"/></svg></section>`;
}
function home() {
  const rv = due(), nw = nextNew(newLeft()), l = S.log[today()], st = streak(), n = Math.min(rv.length, 40);
  const show = nw[0] || rv[0] || learned().at(-1) || ORDER2[0], ch = [...show.h][0];
  const doneToday = !rv.length && !nw.length, more = nextNew(5), half = findSes("bai", "", "");
  const parts = [n && `ôn ${n} từ cũ`, nw.length && `học ${nw.length} từ mới`].filter(Boolean).join(" và ");
  const names = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
  const week = Array.from({ length: 7 }, (_, i) => { const d = today() - 6 + i; return `<li><i>${S.log[d]?.a ? "✓" : ""}</i>${i === 6 ? "Nay" : names[(d + 4) % 7]}</li>`; }).join("");
  const weak = learned().filter(w => rec(w).no >= 2 && rec(w).s < 4).sort((a, b) => rec(b).no - rec(a).no).slice(0, 8);
  app.innerHTML = `${saveFailed ? `<p class="note">Trình duyệt không cho lưu tiến độ. Hãy tắt chế độ ẩn danh rồi mở lại.</p>` : ""}
  <section class="hero"><button class="today" data-word="${show.id}" aria-label="Xem từ ${show.h}"><span class="pad" id="pad" aria-hidden="true"><span class="hz">${ch}</span></span>
      <span class="cap"><span><b>Chữ hôm nay</b><br>Bấm để xem nghĩa và hình</span></span></button>
    <div class="stack"><h1>${doneToday ? (more.length ? "Xong bài hôm nay" : "Hôm nay không có từ cần ôn") : `Hôm nay: ${parts}`}</h1>
      <p class="muted">${doneToday ? "Mai quay lại ôn, lúc sắp quên là lúc ôn có ích nhất." : `Khoảng ${Math.max(2, Math.round(n * .2 + nw.length * 1.2))} phút. Bài học tự nhắc lại từ cũ đúng lúc bạn sắp quên.`}</p>
      <div class="row">${doneToday ? (more.length ? `<button class="btn main big" id="more">${half ? `Học tiếp, ${sesLeft(half)}` : `Học thêm ${more.length} từ`}</button>` : "") + `<a class="btn" style="text-decoration:none" href="#practice">Luyện thêm</a>` : `<button class="btn main big" id="go">${half ? `Học tiếp, ${sesLeft(half)}` : "Bắt đầu học"}</button>`}</div>
      <ul class="week" aria-label="Bảy ngày gần đây">${week}</ul>
      <p class="muted">${st ? `Đã học ${st} ngày liên tiếp.` : "Học bài đầu tiên để nhận dấu tích hôm nay."}${l?.a ? ` Hôm nay trả lời đúng ${l.ok}/${l.a} câu.` : ""} <a href="#nhatky">Xem nhật ký học</a></p></div></section>
  ${growth()}
  <section class="gap stack"><h2>Học vui mỗi ngày</h2>${funRow()}${S.set.deck === "2" ? `<div class="row"><button class="btn" id="mix">Trộn từ giới trẻ vào bài hằng ngày</button></div>` : ""}</section>
  ${nw.length ? `<section class="gap stack"><h2>Từ mới hôm nay</h2><p class="muted">Chọn ngẫu nhiên, mỗi ngày một nhóm khác. Đoán nghĩa rồi bấm để mở.</p>${flipGrid(nw)}</section>` : ""}
  ${weak.length ? `<section class="gap stack"><h2>Từ bạn hay sai</h2><div class="words">${weak.map(w => wordBtn(w)).join("")}</div></section>` : ""}`;
  on("#go", () => orResume("bai", () => startLesson(rv.slice(0, 40), nw)));
  on("#more", () => orResume("bai", () => startLesson([], more)));
  on("#mix", () => { S.set.deck = "28"; save(); route(); });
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
const blank = w => { return w.s.map(t => { if (onlyHan(t) === w.h) { return `<span class="gapbox">&nbsp;</span><span class="hz" style="font-size:1.75rem">${esc(t.replace(w.h, ""))}</span>`; }
  return `<span class="hz" style="font-size:1.75rem;padding:0 .15rem">${esc(t)}</span>`; }).join(""); };

let keyHandler = null;
document.addEventListener("keydown", e => { if (keyHandler && !dlg.open && !e.metaKey && !e.ctrlKey && !e.altKey && !e.repeat) keyHandler(e); });
const answerBox = (w, ok) => `<p class="verdict ${ok ? "yes" : "no"}">${ok ? "Đúng rồi" : "Chưa đúng, xem lại nhé"}</p>
  <div class="row">${picHtml(picOf(w), "sm")}${ok ? "" : cells(w.h).replace('class="cells', 'style="--s:3.5rem" class="cells')}<div><span class="py">${esc(w.p)}</span> <span class="hz" style="font-size:1.5rem">${w.h}</span> ${spk(w)}<br>${esc(w.m)} <span class="muted">(Phiên âm Hán Việt: ${esc(w.hv)})</span></div></div>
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
/* Pinyin có thanh điệu: gõ số 1–4 sau âm tiết, 5 là thanh nhẹ, v là ü */
const TONES = ["", "\u0304", "\u0301", "\u030c", "\u0300"], TONE_RE = /[\u0304\u0301\u030c\u0300]/g;
const noTone = s => s.normalize("NFD").replace(TONE_RE, "").normalize("NFC");
function toneMark(text) {
  let out = "";
  for (const ch of text.normalize("NFC").replace(/u:/gi, "ü").replace(/v/g, "ü").replace(/V/g, "Ü")) {
    if (!/[0-5]/.test(ch)) { out += ch; continue; }
    const m = [...out.matchAll(/[aeiouü\u0100-\u01dc\u00e0-\u00fc]+/gi)].pop(); // cụm nguyên âm cuối cùng
    if (!m || /[\s'’]/.test(out.slice(m.index + m[0].length))) continue;
    const spot = g => { const x = noTone(g).toLowerCase(); return x.includes("a") ? x.indexOf("a") : x.includes("e") ? x.indexOf("e") : x.includes("ou") ? x.indexOf("ou") : x.length - 1; };
    let start = 0;
    const marked = [...m[0]].findLastIndex(c => noTone(c) !== c);
    // Dấu cũ đặt đúng chỗ của cả cụm thì là sửa dấu; nếu không, phần sau là âm tiết mới (kě + ai)
    if (marked >= 0 && marked < m[0].length - 1 && spot(m[0]) !== marked) start = marked + 1;
    const g = noTone(m[0].slice(start)), k = spot(g);
    out = out.slice(0, m.index + start) + (g.slice(0, k + 1) + (TONES[ch] || "")).normalize("NFC") + g.slice(k + 1) + out.slice(m.index + m[0].length);
  }
  return out;
}
const pinKey = s => s.normalize("NFC").toLowerCase().replace(/[\s'’·-]/g, "");
// 一 và 不 đổi thanh khi nói, nên nhận cả cách ghi trong từ điển lẫn cách đọc thật
const pinOk = (v, w) => { const f = s => /^[一不]/.test(w.h) ? pinKey(s).replace(/^[yb][īíǐìiūúǔùu]/, x => noTone(x)) : pinKey(s); return f(v) === f(w.p); };
// Gõ như bàn phím máy Mac: gõ pinyin có dấu rồi chọn đúng chữ. Từ đã quen thì giấu chữ đi để tự nhớ
function askType(box, w, done) {
  setFont();
  const hide = rec(w)?.s >= 2; let miss = false, help = false;
  box.innerHTML = `<p class="muted" style="text-align:center">${hide ? "Nhớ lại từ này, gõ pinyin, rồi chọn chữ" : "Gõ pinyin, rồi chọn chữ"}</p><div class="q"><span id="show">${hide ? "" : cells(w.h)}</span><p class="mean">${esc(w.m)}</p><p class="py" id="hp" hidden>${esc(w.p)}</p></div>
    <form class="stack"><input type="text" id="py" class="pyin" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="ví dụ: xue2xi2" aria-label="Gõ pinyin"><div id="ime"></div>
    <p id="hint" class="ihint" aria-live="polite"></p></form><div class="ans" aria-live="polite"><div class="row"><button class="btn" data-say="${w.h}">Nghe</button><button class="btn" id="th">Hiện pinyin</button><button class="btn" id="tx">Xem đáp án</button></div></div>`;
  const inp = $("#py", box), hint = t => { $("#hint", box).textContent = t; };
  const end = ok => { inp.disabled = true; $("#ime", box).remove(); hint(""); $("#show", box).innerHTML = ""; finish(box, answerBox(w, ok).replace("Đúng rồi", miss ? "Đúng chữ, nhớ xem lại nhé" : "Đúng rồi"), ok && !miss && !help, done); autoSpeak(w.h); };
  $("form", box).addEventListener("submit", e => e.preventDefault());
  const want = pySplit(imeKey(w.p), [...w.h].length) || [];
  const wrongAt = tail => { const c = pyChunks(tail); return letters(tail) === letters(w.p) && c.length === want.length ? c.findIndex((x, i) => toned(x) && x !== want[i] && !/[一不]/.test([...w.h][i])) : -1; };
  const ime = attachIme(inp, $("#ime", box), { words: [w],
    onChange: (head, tail) => { // chỉ ra âm sai dấu và chọn sẵn âm đó, bấm số khác là sửa
      if (!tail) return;
      const c = pyChunks(tail), bad = head ? -1 : wrongAt(tail), ready = bad >= 0 && (bad === c.length - 1 || toned(c.at(-1)) || !toned(want.at(-1)));
      if (ready) ime.mark(bad);
      hint(ready ? `Âm "${c[bad]}" chưa đúng dấu. Bấm 1, 2, 3 hoặc 4 để đổi.` : "");
    },
    onPick: (c, typed, head) => {
      const now = head + c.h;
      if (w.h.startsWith(now) && (!imeFits(typed, c) || !head && wrongAt(typed) >= 0)) miss = true; // đúng chữ nhưng sai dấu
      if (now === w.h && (head || pinKey(noTone(c.k)) === pinKey(noTone(w.p)))) { inp.value = w.h; end(true); return false; }
      if (w.h.startsWith(now) && now !== w.h) return hint("");
      miss = true; hint(`${c.h}${c.m ? ` nghĩa là "${c.m}"` : ""}, không phải từ này. Chọn chữ khác nhé.`); return false;
    } });
  on("#th", b => { help = true; $("#hp", box).hidden = false; b.disabled = true; inp.focus(); }, box);
  on("#tx", () => end(false), box);
  inp.focus({ preventScroll: true });
}
// Tự nhớ lại: nhìn chữ, đọc to, rồi tự chấm
function askRecall(box, w, done) {
  setFont();
  box.innerHTML = `<p class="muted" style="text-align:center">Đọc to và nói nghĩa, rồi xem đáp án</p><div class="q">${cells(w.h)}</div><div class="ans" style="text-align:center"><button class="btn main big" data-show>Xem đáp án</button></div>`;
  on("[data-show]", () => {
    $(".ans", box).innerHTML = `<div class="answer stack" style="text-align:left">${picHtml(picOf(w), "sm")}<p><span class="py">${esc(w.p)}</span><br>${esc(w.m)} <span class="muted">(Phiên âm Hán Việt: ${esc(w.hv)})</span></p>${wordSent(w)}
      <div class="row"><button class="btn main big" data-ok>Tôi nhớ đúng</button><button class="btn danger big" data-no>Tôi quên</button></div></div>`;
    autoSpeak(w.h);
    on("[data-ok]", () => done(true), box); on("[data-no]", () => done(false), box);
    $("[data-ok]", box).scrollIntoView({ block: "nearest" });
  }, box);
  $("[data-show]", box).focus({ preventScroll: true });
}
function showIntro(box, w, done) {
  setFont();
  box.innerHTML = `<div class="intro q"><p class="muted">${NAME(w.lv)}: ${esc(topicOf(w))}</p><div class="ihide" hidden>${picHtml(picOf(w))}</div>${cells(w.h)}<p class="py">${esc(w.p)}</p><div class="row iopen"><button class="btn big" data-say="${w.h}">Nghe lại</button><button class="btn main big" data-open>Xem nghĩa và hình</button></div><div class="ihide" hidden><p class="mean">${esc(w.m)}</p><p class="muted">Phiên âm Hán Việt: ${esc(w.hv)}</p></div>
    <div class="ihide stack" hidden>${w.tip ? `<p class="tip">${esc(w.tip)}</p>` : `<div class="tip">${family(w, 3)}</div>`}${wordSent(w)}</div><div class="row ihide" hidden><button class="btn big" data-say="${w.h}">Nghe lại</button><button class="btn main big" data-next>Tôi đã nhìn kỹ</button></div></div>`;
  autoSpeak(w.h);
  $("[data-next]", box).addEventListener("click", () => done(), { once: true });
  on("[data-open]", () => { box.querySelectorAll(".ihide").forEach(x => { x.hidden = false; }); $(".iopen", box).remove(); $("[data-next]", box).focus({ preventScroll: true }); }, box);
  $("[data-open]", box).focus({ preventScroll: true });
}

/* ---------- Phiên học ---------- */
let busy = false;
function runSession(items, end, { nw = [], from } = {}) {
  enter(); busy = true;
  const missed = new Set((from?.miss || []).map(id => BY_ID[id])), first = nw[0] || items[0]?.w, base = from?.i || 0; let i = 0, asked = from?.a || 0, right = from?.r || 0;
  app.innerHTML = `<div class="study"><div class="row"><div class="bar"><i></i></div><button class="link" id="quit">Lưu và dừng</button></div><div id="box"></div></div>`;
  on("#quit", () => leave());
  const box = $("#box");
  const leave = () => { busy = false; keyHandler = null; synth?.cancel(); exit(); };
  const step = () => {
    keyHandler = null;
    if (!box.isConnected) return;
    $(".bar i").style.width = (base + i) / (base + items.length) * 100 + "%";
    keepSes("s", first, { i: base + i, n: base + items.length, a: asked, r: right, miss: [...missed].map(w => w.id), nw: nw.map(w => w.id), list: items.slice(i).map(x => [x.type, x.w.id, bits(x)]) });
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
  const byStage = ["mean", "mean", "pin", "audio", "cloze", "type", "recall", "type"];
  const items = shuffle(rv).map(w => { let type = byStage[rec(w).s]; if (type === "cloze" && !w.s) type = "hanzi"; return { type, w, graded: true }; });
  for (let i = 0; i < nw.length; i += 3) {
    const g = nw.slice(i, i + 3);
    items.push(...g.map(w => ({ type: "intro", w })), ...shuffle(g).map(w => ({ type: "mean", w })), ...shuffle(g).map(w => ({ type: onlyHan(w.h) === w.h ? "type" : "hanzi", w })), ...shuffle(g).map(w => ({ type: w.s ? "cloze" : "pin", w, last: true })));
  }
  act(/^#lib|^#chat/.test(location.hash) ? "moi" : "bai");
  runSession(items, r => summary(r, nw), { nw });
}
function summary({ asked, right, missed }, nw = []) {
  app.innerHTML = `<div class="study stack"><h1>${asked ? `Đúng ngay lần đầu ${right}/${asked} câu` : "Đã xong"}</h1>
    <p class="muted">${missed.length ? "Các từ sai sẽ quay lại sớm hơn. Xem lại một lượt trước khi nghỉ nhé." : "Không sai từ nào. Các từ này sẽ quay lại sau vài ngày."}</p>
    ${missed.length ? `<h2>Từ cần xem lại</h2><div class="words">${missed.map(w => wordBtn(w)).join("")}</div>` : ""}
    <div class="row" style="padding-top:1rem"><a class="btn main" style="text-decoration:none" href="${esc(location.hash || "#home")}" id="back">Xong</a>${nw.length ? `<button class="btn" id="mt">Ghép cặp ôn lại</button><button class="btn" id="vd">Xem video ôn lại</button><button class="btn" id="wr">Tập viết</button>` : ""}</div></div>`;
  on("#back", (_, e) => { e.preventDefault(); exit(); });
  on("#wr", () => startWriting(nw)); on("#mt", () => startMatch(nw, false)); on("#vd", () => playWords(nw));
}

/* ---------- Trang: Luyện thêm ---------- */
function pool(n, filter = () => true) { // từ đã học, nếu còn ít thì thêm từ sắp học
  const l = learned().filter(filter), extra = l.length < 8 ? deck().concat(ORDER2).filter(w => !rec(w) && filter(w)).slice(0, 8 - l.length) : [];
  return shuffle([...new Set([...l, ...extra])]).slice(0, n);
}
// Mỗi thẻ: chữ, tên, mô tả, cách mở, mã trong nhật ký, điều kiện mở
const GAMES = [
  ["Ghi nhớ từ", [
    ["卡", "Flashcard ghi nhớ", "Lật thẻ rồi tự chấm.", () => startFlash(dailyCards(), "Thẻ hôm nay"), "flash"],
    ["图", "Ghép hình", "Nối hình với chữ, có tính giờ.", () => go("ghep"), "match"],
    ["认", "Nhìn chữ, chọn nghĩa", "Nhận mặt chữ thật nhanh, 12 câu.", () => quiz("mean"), "mean"],
    ["错", "Ôn từ hay sai", "Chỉ gồm từ bạn từng trả lời sai.", () => { act("wrong"); runSession(shuffle(wrongs()).slice(0, 12).map((w, i) => ({ w, type: i % 2 ? "hanzi" : "mean" })), summary); }, "wrong", () => wrongs().length],
  ]],
  ["Nghe và phát âm", [
    ["闻", "Nghe thụ động", "Truyện hoạt hình, nghe nền và nói theo.", () => go("nghe")],
    ["快", "Phản xạ nhanh", "Nghe một câu, chọn nghĩa trong 6 giây.", () => startReact(reactPool()), "phan"],
    ["听", "Nghe, chọn chữ", "Nối âm thanh với mặt chữ, 12 câu.", () => quiz("audio"), "audio"],
    ["读", "Nhìn chữ, chọn pinyin", "Đọc đúng âm và thanh điệu, 12 câu.", () => quiz("pin"), "pin"],
    ["拼", "Gõ như bàn phím Mac", "Gõ xue2xi2 rồi chọn 学习, 10 câu.", () => { act("type"); runSession(pool(10).map(w => ({ type: "type", w })), summary); }, "type"],
  ]],
  ["Câu và ngữ pháp", [
    ["法", "Nhận nghĩa ngữ pháp", "Nhìn cấu trúc, chọn nghĩa, 10 câu.", () => startGrammar(GRAMMAR.filter(g => (S.set.deck === "8" ? "2" : S.set.deck).includes(g[0]))), "gram"],
    ["改", "Sửa lỗi ngữ pháp", "Chọn câu đúng rồi xem vì sao, 10 câu.", () => { const l = GRAMMAR.filter(g => hasErr(g) && S.set.deck.includes(g[0])); startFix(l.length ? l : GRAMMAR); }, "fix"],
    ["句", "Sắp xếp câu", "Ghép các từ thành câu đúng, 8 câu.", () => startOrder(), "order"],
    ["填", "Điền từ vào câu", "Nhớ từ qua câu ví dụ, 12 câu.", () => quiz("cloze", w => w.s), "cloze"],
  ]],
  ["Mặt chữ", [
    ["写", "Tập viết theo nét", "Đúng thứ tự nét, 6 từ. Cần có mạng.", () => startWriting(pool(6)), "stroke"],
    ["辨", "Phân biệt chữ dễ nhầm", "远 hay 近, 买 hay 卖? 12 câu.", () => startConfuse(), "conf"],
  ]],
  ["Chơi và xem", [
    ["跑", "Game gõ chữ", "Gõ đúng để bánh bao nhảy qua.", () => startGame(pool(12), "Các từ bạn đang học", "0-luyen"), "game"],
    ["看", "Video", "Xem từ mới như một đoạn phim ngắn.", () => go("video")],
    ["聊", "Đoạn chat", "Đọc tin nhắn kiểu giới trẻ.", () => go("chat"), "chat"],
    ["潮", "Từ giới trẻ", "Từ mạng và câu cửa miệng.", () => go("lib/8/tu")],
  ]],
];
const wrongs = () => learned().filter(w => rec(w).no > 0).sort((a, b) => rec(b).no / (rec(b).ok + 1) - rec(a).no / (rec(a).ok + 1)).slice(0, 24);
const quiz = (type, f) => { act(type); runSession(pool(12, f).map(w => ({ type, w })), summary); };
function practice() {
  const card = ([h, t, d, , k, ok], id) => { const off = ok && !ok(), last = k && (findSes(k) ? `Đang dở, ${sesLeft(findSes(k))}` : lastDone(k)); return `<li><button class="item" data-g="${id}" ${off ? "disabled" : ""}>${cells(h)}<span><b>${t}</b><span class="muted">${off ? "Chưa có từ nào sai." : d}</span>${last ? `<span class="ilast">${last}</span>` : ""}</span></button></li>`; };
  app.innerHTML = `<div class="practice"><h1>Luyện tập</h1>
    ${resumeCard()}<p class="jlink"><span>${todayLine()}</span><a href="#nhatky">Xem nhật ký học</a></p>
    <section aria-label="Lối tắt">${funRow()}</section>
    ${GAMES.map(([name, l], a) => `<section><h2>${name}</h2><ul class="list cards">${l.map((g, b) => card(g, `${a}-${b}`)).join("")}</ul></section>`).join("")}</div>`;
  on("[data-g]", b => { const [x, y] = b.dataset.g.split("-"); const g = GAMES[x][1][y]; orResume(g[4], g[3]); });
}
// Khung chung cho các bài không theo từ vựng
function runRounds(rounds, render, end, { from, again } = {}) {
  enter(); busy = true; const base = from?.i || 0; let i = 0, right = from?.r || 0;
  app.innerHTML = `<div class="study"><div class="row"><div class="bar"><i></i></div><button class="link" id="quit">Lưu và dừng</button></div><div id="box"></div></div>`;
  on("#quit", () => { busy = false; keyHandler = null; exit(); });
  const box = $("#box"), step = () => {
    keyHandler = null;
    if (!box.isConnected) return;
    $(".bar i").style.width = (base + i) / (base + rounds.length) * 100 + "%";
    keepSes("r", null, { i: base + i, n: base + rounds.length, a: 0, r: right, miss: [], nw: [], bad: [...again || []].map(gramKey), list: rounds.slice(i).map(packRound) });
    window.scrollTo(0, 0);
    if (i >= rounds.length) { busy = false; return end ? end() : summary({ asked: base + rounds.length, right, missed: [] }); }
    render(box, rounds[i++], ok => { if (ok) right++; count(ok); save(); step(); });
  };
  step();
}
function startConfuse(list, from) {
  act("conf");
  const all = CONFUSE.flatMap(g => g.map(c => ({ g, c })));
  runRounds(list || shuffle(all).slice(0, 12), (box, { g, c }, done) => {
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
  }, null, { from });
}
const gramSents0 = g => g[5].map(e => ({ s: e[0].split(" "), sp: e[1].split(" "), sm: e[2], g }));
const gramSents = gs => gs.flatMap(gramSents0).filter(x => x.s.length >= 3);
const gramKeyNote = s => `<p class="gkey"><span><i class="key"></i>cấu trúc</span>${s.some(m => m.cls === "slot" || m.html.includes("slot")) ? `<span><i class="slot"></i>thay được</span>` : ""}</p>`;
const gramHint = (g, s) => `<div class="ghint">${gramPat(g)}${gramKeyNote(gramMark(g, s))}</div>`;
// Lưu ý: hiện thẳng trong bài, dưới khung cấu trúc; khi luyện tập thì hiện sau khi trả lời
// Sửa lỗi: chọn câu đúng trong hai câu lấy từ mục Dễ sai; chọn sai thì câu đó quay lại cuối bài
const gramErr = g => (GRAM_FRAME[gramKey(g)]?.e || "").split(" > ");
const gramVi = t => GRAM_VI[onlyHan(t)] || "";
const hasErr = g => gramErr(g).length > 1;
const errPy = (t, g) => t.split(" ").map(r => gramPy(r, g)).filter(Boolean).join(" ");
let fixPy = true;
function startFix(gs, from) {
  const again = new Set((from?.bad || []).map(k => GRAM_AT.get(k))), list = from ? gs : shuffle(gs.filter(hasErr)).slice(0, 10), total = from ? from.i + list.length - again.size : list.length;
  if (!total) return;
  act("fix");
  runRounds(list, (box, g, done) => {
    const e = gramErr(g), opts = shuffle([e[0], e[1]]); let used = false; setFont();
    box.innerHTML = `<div class="q"><p class="mean">Câu nào đúng?</p><p class="fixvi">${esc(gramVi(e[1]))}</p><p class="muted">${again.has(g) ? "Câu này vừa sai, thử lại nhé. " : ""}Bài: ${esc(g[3])}</p></div>
      <div class="opts fix ${fixPy ? "" : "nopy"}">${opts.map((t, i) => `<button class="opt" data-i="${i}"><kbd>${i + 1}</kbd><span><span class="hz" lang="zh-CN">${t.replace(/ /g, "")}</span><i>${esc(errPy(t, g))}</i></span><span class="mark"></span></button>`).join("")}</div>
      <button class="link" id="fpy">${fixPy ? "Ẩn pinyin" : "Hiện pinyin"}</button><div class="ans" aria-live="polite"></div>`;
    on("#fpy", b => { fixPy = !fixPy; $(".fix", box).classList.toggle("nopy", !fixPy); b.textContent = fixPy ? "Ẩn pinyin" : "Hiện pinyin"; }, box);
    const pick = i => {
      if (used || !opts[i]) return; used = true;
      const ok = opts[i] === e[1];
      if (!ok) { again.add(g); list.push(g); }
      $(".fix", box).classList.remove("nopy"); $("#fpy", box).hidden = true;
      box.querySelectorAll(".opt").forEach((b, j) => { b.disabled = true; if (opts[j] === e[1]) { b.classList.add("good"); $(".mark", b).textContent = "✓"; } else if (j === i) { b.classList.add("bad"); $(".mark", b).textContent = "✗"; } });
      finish(box, `<p class="verdict ${ok ? "yes" : "no"}">${ok ? "Đúng rồi" : "Chưa đúng, câu này sẽ quay lại"}</p><section class="lnote"><h2>Vì sao</h2>${e[2] ? `<p>${gramTip(g, e[2])}</p>` : gramUse(g)}</section>${gramFrame(g)}`, ok, done);
      autoSpeak(e[1].replace(/ /g, ""));
    };
    on(".opt", b => pick(+b.dataset.i), box);
    keyHandler = ev => { if (/^[12]$/.test(ev.key)) pick(+ev.key - 1); };
  }, () => {
    app.innerHTML = `<div class="study stack gend"><h1>Đúng ngay ${total - again.size}/${total} câu</h1><p class="muted">${again.size ? "Xem lại các bài dưới đây rồi làm thêm một lượt nhé." : "Không sai câu nào."}</p>
      <div class="row"><button class="btn main" id="more">Làm lượt khác</button><button class="btn" id="back">Xong</button></div>
      ${again.size ? `<h2 class="gap">Bài cần xem lại</h2><ul class="list">${[...again].map(g => gramRow(g, true)).join("")}</ul>` : ""}</div>`;
    on("#more", () => startFix(from ? GRAMMAR.filter(g => g[0] === gs[0][0]) : gs)); on("#back", exit); window.scrollTo(0, 0);
  }, { from, again });
}
const gramNote = g => {
  const err = GRAM_FRAME[gramKey(g)]?.e.split(" > "), line = (t, ok) => { const ws = t.split(" ");
    if (ok) return `<div class="gerr ok"><b aria-label="Đúng">✓</b><div><span class="gws" lang="zh-CN">${ws.map(r => { const p = gramPy(r, g); return onlyHan(r) ? `<span class="gw"><i>${p}</i><span class="hz">${r}</span><small lang="vi">${esc(glossOf(r, p))}</small></span>` : `<span class="hz">${r}</span>`; }).join("")}</span><p class="gvi">${esc(gramVi(t))}</p></div></div>`;
    return `<p class="gerr ${ok ? "ok" : ""}"><b aria-label="${ok ? "Đúng" : "Sai"}">${ok ? "✓" : "✗"}</b><span><span class="hz" lang="zh-CN">${ws.join("")}</span><i>${ws.map(r => gramPy(r, g)).filter(Boolean).join(" ")}</i></span></p>`; };
  const voc = gramWords(g);
  return `<section class="lnote" aria-label="Lưu ý"><h2>Cách dùng</h2>${gramUse(g)}</section>
    ${err?.length > 1 ? `<section class="gwrong"><h2>Dễ sai</h2>${line(err[0])}${line(err[1], true)}${err[2] ? `<p class="gwhy">${gramTip(g, err[2])}</p>` : ""}</section>` : ""}
    ${voc.length ? `<section class="gwith"><h2>Từ hay đi kèm</h2><div class="gvoc">${voc.map(w => `<button data-word="${w.id}"><span class="hz" lang="zh-CN">${w.h}</span><i>${esc(w.p)}</i><span>${esc(parts(w.m)[0] || w.m)}</span></button>`).join("")}</div></section>` : ""}`;
};
// Từ đi kèm: danh sách soạn sẵn, không có thì lấy từ trong cấu trúc và câu ví dụ
const findWord = h => (BY_CHAR.get(h[0]) || []).find(x => x.h === h);
const COMMON = new Set("我 你 他 她 它 我们 你们 他们 这 那 这个 那个 是 的 了 不 没 很 在 有 都 也 就 一 个 人 吗 呢 吧 说 去 来 要 会 得 地 着 过 和 上 里 到 给".split(" "));
function gramWords(g) {
  const f = GRAM_FRAME[gramKey(g)], pat = g[2].match(HAN_RUN) || [];
  const list = f?.v ? f.v.split(" ") : [...pat.filter(r => r.length > 1 || !COMMON.has(r)), ...gramSents0(g).flatMap(x => x.s.map(onlyHan)).filter(h => h && !COMMON.has(h))];
  return [...new Set(list)].map(findWord).filter(Boolean).slice(0, 8);
}
/* Khung công thức ở đầu bài: chữ cố định màu vàng, chỗ trống màu xanh; A và B khác màu để thấy rõ AABB, ABAB */
const SLOT = { ĐT: "động từ", TT: "tính từ", DT: "danh từ", LT: "lượng từ", CN: "chủ ngữ", TN: "tân ngữ" };
const PLAIN = /^[\/，、？！；,?:+]+$/;
function frameTok(t, g) {
  const opt = /^\(.+\)$/.test(t); if (opt) t = t.slice(1, -1);
  if (PLAIN.test(t)) return `<span class="fp">${esc(t)}</span>`;
  const o = opt ? " opt" : "";
  if (/^\p{Script=Han}+$/u.test(t)) return `<span class="pt${o}"><i>${gramPy(t, g)}</i><span lang="zh-CN">${t}</span></span>`;
  return `<span class="fs${/^[BY]$/.test(t) ? " two" : ""}${/^[ABXY]$/.test(t) ? " let" : ""}${o}">${esc(SLOT[t] || (t.length > 1 ? t[0].toLowerCase() + t.slice(1).replace(/_/g, " ") : t))}</span>`;
}
const SLOT_WORD = /^(động từ|tính từ|danh từ|vật|nơi|người|ai|số|lượng|cảm xúc|thời gian|kết quả|hướng|cả câu|tân ngữ|bổ ngữ|khoảng|chủ ngữ|định ngữ|số lượng)/i;
// Ghép các ô của khung, chen dấu + ở giữa; bỏ qua cạnh dấu câu, dấu / và chữ lặp như AABB
const PLUS = `<span class="fp plus">+</span>`;
const joinToks = ts => { const sep = t => t.startsWith('<span class="fp'), let1 = t => t.match(/class="fs[^"]* let[^"]*">(.)</)?.[1], ls = ts.map(let1).filter(Boolean), twin = new Set(ls).size < ls.length;
  return ts.map((t, i) => { const a = ts[i - 1]; const slot = x => x.startsWith('<span class="fs'), par = c => `<span class="fp">${c}</span>`;
    const need = a && (sep(a) || sep(t) ? (a === par(")") && slot(t)) || (slot(a) && t === par("(") && ts[i + 1] !== PLUS) : !(twin && let1(a) && let1(t)));
    return (need ? PLUS : "") + t; }).join(""); };
function autoFrame(g) { // cấp cao: đọc thẳng từ tên cấu trúc
  return g[2].replace(/ ?\((děi|liǎo)\)/, "").split(/ ?; ?/).map(p => {
    let label = ""; const m = p.match(/^([^:\p{Script=Han}…]+): /u); if (m) { label = m[1]; p = p.slice(m[0].length); }
    const toks = []; let last = 0, text = t => t.split(/([+\/()，、？?！,；]|\b[ABXY]\b)/).map(x => x.trim()).filter(Boolean).forEach(x => { if (x === "+") { if (toks.length && toks.at(-1) !== PLUS) toks.push(PLUS); return; } toks.push(/^[()]$/.test(x) ? `<span class="fp">${x}</span>` : PLAIN.test(x) || /^[ABXY]$/.test(x) || SLOT_WORD.test(x) ? frameTok(x, g) : `<span class="fp">${esc(x)}</span>`); });
    for (const k of p.matchAll(/\p{Script=Han}+|…+/gu)) { text(p.slice(last, k.index)); toks.push(k[0][0] === "…" ? `<span class="fs">…</span>` : frameTok(k[0], g)); last = k.index + k[0].length; }
    text(p.slice(last));
    if (/^[^…]*、[^…]*…$/.test(p)) { const end = toks.pop(); return { label, html: joinToks(toks) + end }; }
    return { label, html: joinToks(toks) };
  });
}
function gramFrame(g) {
  const f = GRAM_FRAME[gramKey(g)];
  const rows = f?.f ? f.f.split(" ; ").map(r => {
    const m = r.match(/^([^:=]+): /), body = m ? r.slice(m[0].length) : r, [form, eg] = body.split(" =");
    return { label: m?.[1], html: joinToks(form.split(" ").map(t => frameTok(t, g))), eg };
  }) : autoFrame(g);
  return `<section class="gframe" aria-label="Cấu trúc"><h2 class="gft">Cấu trúc</h2>${rows.map(r => `<div class="frow">${r.label ? `<span class="flab">${esc(r.label)}</span>` : ""}<span class="fform">${r.html}</span>${r.eg ? `<button class="feg" data-say="${esc(onlyHan(r.eg))}">${ICON.say}<span class="hz" lang="zh-CN">${esc(r.eg.split(" ")[0])}</span><i>${esc(r.eg.split(" ").slice(1).join(" "))}</i><small>${esc(gramVi(r.eg.split(" ")[0]))}</small></button>` : ""}</div>`).join("")}</section>`;
}
// Tự gõ lại cả câu bằng chữ Hán hoặc pinyin; từ nào gõ đúng thì hiện ra, phần cấu trúc giữ màu
function startWrite(list, from, ear) { // ear: chỉ nghe, không cho xem nghĩa trước
  act(ear ? "viet" : "write");
  runRounds(list, (box, w, done) => {
    const text = w.s.join(""), mk = w.g && gramMark(w.g, w.s); let help = 0, over = false; setFont();
    box.innerHTML = `<p class="muted" style="text-align:center">${ear ? "Nghe rồi gõ pinyin, chọn chữ để viết lại câu" : "Gõ pinyin rồi chọn chữ để viết câu này"}</p><div class="q">${ear ? `<div class="row" style="justify-content:center"><button class="btn big" id="e1">Nghe lại</button><button class="btn big" id="e2">Nghe chậm</button></div><p class="mean" id="em" ${voice ? "hidden" : ""}>${esc(w.sm)}</p>` : `<p class="mean">${esc(w.sm)}</p>`}${w.g ? gramHint(w.g, w.s) : ""}</div>
      <div class="wline" id="wl" lang="zh-CN"></div><input class="pyin" id="wi" aria-label="Viết cả câu" placeholder="${ear ? "gõ pinyin bạn nghe được" : `ví dụ: ${esc(letters(w.sp[0]))}…`}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><div id="ime"></div>
      <div class="ans" aria-live="polite" style="margin-top:1rem"><div class="row">${ear && voice ? `<button class="btn" id="wm">Hiện nghĩa</button>` : ""}<button class="btn" id="wh">Gợi ý một từ</button><button class="btn" id="wx">Xem đáp án</button></div></div>`;
    const inp = $("#wi", box);
    const end = ok => { over = true; inp.disabled = true; $("#ime", box).remove(); draw(w.s.length); finish(box, `<p class="verdict ${ok ? "yes" : "no"}">${ok ? help ? "Viết xong rồi, có dùng gợi ý" : "Viết đúng rồi" : "Xem lại câu mẫu nhé"}</p>${sentBox(w)}${w.g ? gramNote(w.g) : ""}`, ok && !help, done); autoSpeak(w.s.join("")); };
    const draw = n => { $("#wl", box).innerHTML = w.s.map((t, i) => { const h = onlyHan(t); return h ? `<span class="wt ${mk ? mk[i].cls : ""} ${i < n ? "" : "off"}"><i>${i < n || i < help ? esc(w.sp[i]) : ""}</i><span class="hz">${i < n ? mk ? mk[i].html : esc(t) : "＿".repeat(h.length)}</span></span>` : `<span class="hz">${esc(t)}</span>`; }).join(""); };
    const written = () => inp.value.match(/^[^\p{Script=Latin}]*/u)[0]; // phần đã chọn thành chữ
    const check = () => { if (over) return; const r = eatSentence(written(), w), all = eatSentence(inp.value, w); draw(r.n); if (r.done || all.done && w.s.slice(r.n).every(t => !onlyHan(t))) end(true); };
    attachIme(inp, $("#ime", box), { onChange: check, words: w.s.map((t, i) => ({ h: onlyHan(t), p: letters(w.sp[i]) && w.sp[i], m: "", top: ear })).filter(x => x.h && x.p) });
    on("#wh", () => { help = Math.min(w.s.length, Math.max(help, eatSentence(written(), w).n) + 1); check(); inp.focus(); }, box);
    on("#wx", () => end(false), box);
    if (ear) { on("#e1", () => speak(text), box); on("#e2", () => speak(text, 0.5), box); on("#wm", b => { $("#em", box).hidden = false; b.remove(); }, box); speak(text); }
    draw(0); inp.focus({ preventScroll: true });
  }, null, { from });
}
function startOrder(list, from) {
  act("order");
  runRounds(list || pool(8, w => w.s && w.s.length >= 4), (box, w, done) => {
    const goal = w.s.map(onlyHan); let bank = shuffle(goal.map((t, i) => ({ t, i }))), line = [];
    if (bank.every((x, i) => x.t === goal[i])) bank.reverse();
    const mk = w.g && gramMark(w.g, w.s); setFont();
    box.innerHTML = `<p class="muted" style="text-align:center">Bấm các từ theo đúng thứ tự</p><div class="q"><p class="mean">${esc(w.sm)}</p>${w.g ? gramHint(w.g, w.s) : ""}</div>
      <div class="stack" lang="zh-CN"><div class="tray" id="line" aria-label="Câu của bạn"></div><div class="row" id="bank" aria-label="Các từ"></div></div><div class="ans" aria-live="polite" style="margin-top:1.5rem"><button class="btn main big" data-check disabled>Kiểm tra</button></div>`;
    const draw = () => {
      const chip = x => `<button class="chip ${mk ? mk[x.i].cls : ""}" data-i="${x.i}">${mk ? mk[x.i].html.replace(/[，。？！、“”：；…]/g, "") : x.t}</button>`;
      $("#line").innerHTML = line.map(chip).join(""); $("#bank").innerHTML = bank.map(chip).join("");
      on("#line .chip", b => { const x = line.find(y => y.i == b.dataset.i); line = line.filter(y => y !== x); bank.push(x); draw(); });
      on("#bank .chip", b => { const x = bank.find(y => y.i == b.dataset.i); bank = bank.filter(y => y !== x); line.push(x); draw(); });
      const c = $("[data-check]"); if (c) c.disabled = bank.length > 0;
    };
    draw();
    on("[data-check]", () => {
      const ok = line.every((x, i) => x.t === goal[i]);
      box.querySelectorAll(".chip").forEach(b => b.disabled = true);
      finish(box, `<p class="verdict ${ok ? "yes" : "no"}">${ok ? "Đúng rồi" : "Khác câu mẫu"}</p>${ok ? "" : `<p class="muted">Đôi khi thứ tự khác vẫn đúng, ví dụ 今天我 và 我今天. Câu mẫu là:</p>`}${sentBox(w)}${w.g ? gramNote(w.g) : ""}`, ok, done);
      autoSpeak(w.s.join(""));
    }, box);
  }, null, { from });
}
function startWriting(words, from) {
  act("stroke");
  const seen = new Set(), list = from ? words : words.flatMap(w => [...w.h].map(c => ({ c, w }))).filter(x => !seen.has(x.c) && seen.add(x.c));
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
  }, null, { from });
}

/* ---------- Trang: Bài đọc ---------- */
function read() {
  app.innerHTML = `<div class="stack"><h1>Bài đọc ngắn</h1><p class="muted">Thử đọc chữ trước. Quên từ nào thì bấm vào từ đó để xem pinyin và nghe.</p>
    <ul class="list cards">${READINGS.map((r, i) => `<li><button class="item" data-r="${i}">${cells(r.t[0])}<span><b class="hz" style="font-size:1.5rem" lang="zh-CN">${r.t}</b><span class="muted">${r.vi}</span></span></button></li>`).join("")}</ul></div>`;
  on("[data-r]", b => openReading(READINGS[b.dataset.r]));
}
function openReading(r) {
  enter(); act("doc");
  setFont(); window.scrollTo(0, 0);
  const opts = shuffle(r.ask.slice(1));
  app.innerHTML = `<div class="study stack"><h1 class="hz" style="font-size:2.25rem" lang="zh-CN">${r.t}</h1>
    <div class="sentbox stack">${r.lines.map(l => sentence(l[0].split(" "), l[1].split(" "))).join("")}
    <div class="row"><button class="btn main" data-say="${esc(r.lines.map(l => l[0].replace(/ /g, "")).join(""))}">Nghe cả bài</button><button class="btn" data-py>Hiện pinyin</button><button class="btn" id="vi">Hiện bản dịch</button></div></div>
    <ol id="tr" hidden>${r.lines.map(l => `<li>${esc(l[2])}</li>`).join("")}</ol>
    <h2 style="padding-top:1rem">${r.ask[0]}</h2><div class="opts">${opts.map(o => `<button class="opt"><span>${o}</span><span class="mark"></span></button>`).join("")}</div><p id="res" aria-live="polite"></p></div>`;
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
    <label>Học từ của ${sel("deck", [["1", "HSK 1"], ["2", "HSK 2"], ["12", "HSK 1 rồi HSK 2"], ["28", "HSK 2 trộn từ giới trẻ"], ["8", "Chỉ từ giới trẻ"], ["3", "HSK 3"], ["4", "HSK 4"], ["5", "HSK 5"], ["6", "HSK 6"], ["7", "HSK 7–9"]])}</label>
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
// Bài học và game mở đè lên trang: thêm một mốc lịch sử để nút quay lại (cả nút của máy) về đúng trang đang xem
let overlay = false, trail = [], replaceTop = false;
const navBack = document.getElementById("navback");
const showBack = () => { navBack.hidden = !overlay && (location.hash === "" || location.hash === "#home"); };
function enter() {
  overlay = true; showBack();
  if (!history.state?.s) try { history.pushState({ s: 1 }, ""); } catch { /* vẫn thoát được bằng route */ }
}
function exit() { cur = null; stopPlay(); synth?.cancel(); busy = false; keyHandler = null; history.state?.s ? history.back() : route(); }
const parentOf = h => { const a = h.replace("#", "").split("/"); return a[0] === "lib" && a.length > 1 ? (a.length > 3 ? a.slice(0, 3).join("/") : a[2] === "tatca" ? `lib/${a[1]}/tu` : "lib") : ["chat", "nghe", "hoathinh"].includes(a[0]) && a[1] ? a[0] : a[0] === "hoathinh" ? "nghe" : TAB[a[0]] || "home"; };
function goBack() {
  if (dlg.open) return dlg.close();
  if (overlay) return exit();
  if (trail.length > 1) return history.go(history.state?.s ? -2 : -1);
  replaceTop = true; location.replace("#" + parentOf(location.hash));
}
navBack.addEventListener("click", goBack);
window.addEventListener("popstate", () => {
  if (location.hash !== trail.at(-1)) return; // sang trang khác thì hashchange lo
  if (history.state?.s) { if (!overlay) history.back(); } else if (overlay) route();
});
const PAGES = { home, nhatky: () => journal(), practice, read, lib: (...a) => library(...a), book: () => library(), settings: () => settings(), ghep: () => matchHome(), video: () => videoHome(), chat: (...a) => chatPage(...a), nghe: (...a) => listenPage(...a), hoathinh: (...a) => toonPage(...a) };
const TAB = { nghe: "practice", hoathinh: "practice", nhatky: "practice", ghep: "practice", video: "practice", chat: "practice", book: "lib" };
function route() {
  const [name, ...rest] = decodeURIComponent(location.hash.slice(1)).split("/"), p = Object.hasOwn(PAGES, name) ? name : "home";
  overlay = false; busy = false; cur = null; keyHandler = null; synth?.cancel(); stopPlay(); if (dlg.open) dlg.close();
  const h = location.hash;
  if (replaceTop) { trail.pop(); replaceTop = false; }
  if (trail.at(-2) === h) trail.pop(); else if (trail.at(-1) !== h) trail.push(h);
  showBack();
  document.querySelectorAll("#nav a").forEach(a => a.hash === "#" + (TAB[p] || p) ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  setFont(); PAGES[p](...rest); window.scrollTo(0, 0); afterRoute();
}
const go = p => location.hash === "#" + p ? route() : (location.hash = p);
window.addEventListener("hashchange", route);
// Bấm lại đúng mục đang mở khi đang trong bài học
document.getElementById("nav").addEventListener("click", e => { if (e.target.closest("a")?.hash === location.hash) overlay ? exit() : route(); });
// Mở web qua đêm: cập nhật ngày mới, trừ khi đang học dở
let openedDay = today();
document.addEventListener("visibilitychange", () => { if (!document.hidden && !busy && today() !== openedDay) { openedDay = today(); route(); } });
