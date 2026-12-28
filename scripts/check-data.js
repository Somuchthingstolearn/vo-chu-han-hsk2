// Kiểm tra dữ liệu: node scripts/check-data.js
const fs = require("fs"), path = require("path"), vm = require("vm");
const src = ["extra", "data-hsk2", "data-hsk1", "data-hsk3", "data-hsk4", "data-hsk5", "data-hsk6", "data-hsk7", "examples-hsk1", "examples-hsk3", "data-slang", "pictures", "stories", "scenes", "grammar", "grammar-marks", "grammar-frames", "book-extra", "grammar-vi"].map(f => fs.readFileSync(path.join(__dirname, "../js", f + ".js"), "utf8")).join("\n");
const { HSK2_RAW, HSK1_RAW, TOPICS, CONFUSE, READINGS, SYNONYMS, HSK_RAW, HSK_EX, GRAMMAR, SLANG_TOPICS, CHATS, PICS, VIDEOS, STORIES, TOONS, SCENES, HSK1_EX, GRAM_PY, GRAM_MARK, GRAM_FRAME, BOOK_EXTRA, GRAM_VI } =
  vm.runInNewContext(src + "\n;({HSK2_RAW,HSK1_RAW,TOPICS,CONFUSE,READINGS,SYNONYMS,HSK_RAW,HSK_EX,GRAMMAR,SLANG_TOPICS,CHATS,PICS,VIDEOS,STORIES,TOONS,SCENES,HSK1_EX,GRAM_PY,GRAM_MARK,GRAM_FRAME,BOOK_EXTRA,GRAM_VI})");
let bad = 0;
const err = m => { bad++; console.log("LỖI:", m); };
const clean = s => s.replace(/[^\p{Script=Han}]/gu, "");
const pairOk = (zh, py, where) => {
  const a = zh.split(" "), b = py.split(" ");
  if (a.length !== b.length) err(`${where}: ${a.length} từ nhưng ${b.length} pinyin`);
  a.forEach(t => clean(t) || err(`${where}: có từ rỗng`));
};
const rows = HSK2_RAW.trim().split("\n").map(l => l.split("|"));
const h1 = HSK1_RAW.trim().split("\n").map(l => l.split("|"));
if (rows.length !== 200) err("HSK 2 có " + rows.length + " từ");
if (h1.length !== 300) err("HSK 1 có " + h1.length + " từ");
h1.forEach(r => (r.length === 4 && r.every(Boolean)) || err("HSK 1: " + r.join("|")));
if (new Set(h1.map(r => r[0])).size !== h1.length) err("HSK 1 có từ trùng");
rows.forEach((r, i) => {
  if (r.length !== 9 || !r.every(Boolean)) err("thiếu cột: " + r.join("|"));
  if (+r[0] !== 301 + i) err("sai số thứ tự " + r[0]);
  pairOk(r[6], r[7], r[0] + " " + r[1]);
  const k = r[6].split(" ").findIndex(t => clean(t) === r[1]);
  if (k < 0) err(`${r[0]} ${r[1]}: câu không chứa từ`);
  else if (r[7].split(" ")[k] !== r[2]) err(`${r[0]} ${r[1]}: pinyin trong câu "${r[7].split(" ")[k]}" khác "${r[2]}"`);
});
const seen = {};
TOPICS.forEach(([n, l]) => l.split(" ").forEach(t => {
  const [h, id] = t.split("@"), m = rows.filter(r => r[1] === h && (!id || r[0] === id));
  if (m.length !== 1) return err(`chủ đề ${n}: ${t} khớp ${m.length}`);
  if (seen[m[0][0]]) err("trùng chủ đề: " + t);
  seen[m[0][0]] = 1;
}));
rows.forEach(r => seen[r[0]] || err("chưa có chủ đề: " + r[1]));
CONFUSE.flat().forEach(c => c.split("|").length === 4 || err("chữ dễ nhầm: " + c));
READINGS.forEach(r => r.lines.forEach((l, i) => pairOk(l[0], l[1], `${r.t} câu ${i + 1}`)));
const all = new Set([...rows.map(r => r[1]), ...h1.map(r => r[0])]);
SYNONYMS.flat().forEach(w => all.has(w) || err("từ gần nghĩa không có trong danh sách: " + w));
const ids = new Set(); let high = 0;
for (const [lv, raw] of Object.entries(HSK_RAW)) raw.trim().split("\n").forEach(l => {
  const [h, p, hv, m] = l.split("|"), id = lv + h + p; high++;
  if (l.split("|").length !== 5 || !h || !p || !hv || !m || clean(h) !== h) err(`HSK ${lv}: ${l}`);
  if (ids.has(id)) err(`HSK ${lv} trùng: ${h}`);
  ids.add(id);
  if (/[\p{Script=Han}]/u.test(hv)) err(`HSK ${lv} thiếu Hán Việt: ${l}`);
});
const h3 = new Set(HSK_RAW[3].trim().split("\n").map(l => l.split("|").slice(0, 2).join("|"))), ex = HSK_EX[3].trim().split("\n");
ex.forEach(l => {
  const r = l.split("|"), t = (r[3] || "").split(" ").map(clean);
  if (r.length !== 6 || !r.every(Boolean)) return err("ví dụ HSK 3 thiếu cột: " + l);
  if (!h3.delete(r[0] + "|" + r[1])) err("ví dụ HSK 3 thừa: " + r[0]);
  if (!t.includes(r[0])) err("ví dụ HSK 3 không chứa từ: " + r[0]);
  pairOk(r[3], r[4], "ví dụ HSK 3 " + r[0]);
});
h3.forEach(x => err("HSK 3 chưa có ví dụ: " + x));
const sl = HSK_RAW[8].trim().split("\n").map(l => l.split("|")[0]);
HSK_EX[8].trim().split("\n").forEach((l, i) => {
  const r = l.split("|");
  if (r.length !== 6 || !r.every(Boolean) || r[0] !== sl[i] || !r[3].split(" ").map(clean).includes(r[0])) return err("từ giới trẻ: " + l);
  pairOk(r[3], r[4], r[0]);
});
if (SLANG_TOPICS.reduce((a, t) => a + t[1], 0) !== sl.length) err("số từ theo chủ đề giới trẻ không khớp");
CHATS.forEach(c => { if (c.ask.length !== 4) err("câu hỏi đoạn chat " + c.t); c.lines.forEach(l => pairOk(l[1], l[2], "đoạn chat " + c.t)); });
const every = new Set([...all, ...Object.values(HSK_RAW).flatMap(r => r.trim().split("\n").map(l => l.split("|")[0]))]);
Object.entries(GRAM_FRAME).forEach(([k, f]) => { // câu đúng và ví dụ trong khung phải có nghĩa
  const need = [(f.e || "").split(" > ")[1], ...(f.f || "").split(" ; ").map(r => r.split(" =")[1]?.split(" ")[0])];
  need.filter(Boolean).forEach(t => GRAM_VI[clean(t)] || err(`${k}: thiếu nghĩa của "${t}"`));
});
BOOK_EXTRA.trim().split("\n").forEach(l => { // từ thêm trong giáo trình
  const r = l.split("|"), at = `từ thêm ${r[0]} ${r[1]}`;
  if (!/^[1-3]-\d+$/.test(r[0]) || ![2, 9].includes(r.length)) return err(at + ": sai số cột");
  if (!r[2] && !every.has(r[1])) err(at + ": thiếu nghĩa mà chưa có trong từ vựng");
  if (r[2] && every.has(r[1])) err(at + ": đã có trong từ vựng");
  if (r.length === 9) { pairOk(r[5], r[6], at); if (!r[5].split(" ").some(t => clean(t) === r[1])) err(at + ": câu không chứa từ"); if (!r[7]) err(at + ": thiếu bản dịch"); }
});
{ const ks = new Set(GRAMMAR.map(g => g[0] + "-" + g[2]));
  Object.entries(GRAM_FRAME).forEach(([k, x]) => { if (!ks.has(k)) err("khung công thức không khớp bài: " + k); x.v.split(" ").filter(Boolean).forEach(h => { if (!every.has(h)) err("từ đi kèm không có trong từ vựng: " + h); }); if (x.e && ![2, 3].includes(x.e.split(" > ").length)) err("lỗi dễ sai thiếu dấu >: " + k); }); }
{ const all = new Set(GRAMMAR.flatMap(g => g[5].map(e => e[0].replace(/ /g, "")))), hanRun = /\p{Script=Han}+/gu;
  Object.keys(GRAM_MARK).forEach(k => { if (!all.has(k)) err("câu tô màu không có trong ngữ pháp: " + k); });
  GRAMMAR.forEach(g => { [g[2], g[4]].forEach(t => (t.match(hanRun) || []).forEach(r => { if (!GRAM_PY[r]) err("thiếu pinyin: " + r); }));
    g[5].forEach(e => { const t = e[0].replace(/ /g, ""); if (!GRAM_MARK[t] && !(g[2].match(hanRun) || []).some(r => t.includes(r))) err("chưa tô cấu trúc: " + t); }); }); }
HSK1_EX.trim().split("\n").forEach(l => { const [h, a, b, c] = l.split("|"); if (!c || !every.has(h) || a.split(" ").length !== b.split(" ").length || !a.split(" ").includes(h)) err("ví dụ HSK 1 sai: " + l); });
Object.keys(SCENES).filter(k => !/^\d-/.test(k)).forEach(k => every.has(k.split(":")[0]) || err("cảnh cho từ không có trong web: " + k));
Object.keys(PICS).forEach(h => every.has(h) || err("hình cho từ không có trong web: " + h));
if (new Set(VIDEOS.map(v => v[0])).size !== VIDEOS.length) err("video trùng");
if (new Set(TOONS.map(v => v[0])).size !== TOONS.length) err("hoạt hình trùng");
STORIES.forEach(s => s.lines.forEach((l, i) => { pairOk(l[1], l[2], `truyện ${s.t} câu ${i + 1}`); if (l.length !== 4 || !s.cast[l[0]] || !l[3]) err(`truyện ${s.t} câu ${i + 1}`); }));
const gk = new Set();
GRAMMAR.forEach(g => {
  if (g.length !== 6 || !g[5].length) err("ngữ pháp: " + g[2]);
  if (gk.has(g[0] + g[2])) err("ngữ pháp trùng: " + g[2]);
  gk.add(g[0] + g[2]);
  g[5].forEach(e => pairOk(e[0], e[1], "ngữ pháp " + g[2]));
});
console.log(bad ? `${bad} lỗi` : `Dữ liệu ổn: ${h1.length} từ HSK 1, ${rows.length} từ HSK 2, ${high - sl.length} từ HSK 3–9, ${sl.length} từ giới trẻ, ${CHATS.length} đoạn chat, ${Object.keys(PICS).length + Object.keys(SCENES).length} hình và cảnh, ${ex.length} câu ví dụ HSK 3, ${GRAMMAR.length} bài ngữ pháp, ${READINGS.length} bài đọc`);
process.exit(bad ? 1 : 0);
