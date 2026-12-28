// Kiểm tra dữ liệu: node scripts/check-data.js
const fs = require("fs"), path = require("path"), vm = require("vm");
const src = ["extra", "data-hsk2", "data-hsk1", "data-hsk3", "data-hsk4", "data-hsk5", "data-hsk6", "data-hsk7", "grammar"].map(f => fs.readFileSync(path.join(__dirname, "../js", f + ".js"), "utf8")).join("\n");
const { HSK2_RAW, HSK1_RAW, TOPICS, CONFUSE, READINGS, SYNONYMS, HSK_RAW, GRAMMAR } =
  vm.runInNewContext(src + "\n;({HSK2_RAW,HSK1_RAW,TOPICS,CONFUSE,READINGS,SYNONYMS,HSK_RAW,GRAMMAR})");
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
const gk = new Set();
GRAMMAR.forEach(g => {
  if (g.length !== 6 || !g[5].length) err("ngữ pháp: " + g[2]);
  if (gk.has(g[0] + g[2])) err("ngữ pháp trùng: " + g[2]);
  gk.add(g[0] + g[2]);
  g[5].forEach(e => pairOk(e[0], e[1], "ngữ pháp " + g[2]));
});
console.log(bad ? `${bad} lỗi` : `Dữ liệu ổn: ${h1.length} từ HSK 1, ${rows.length} từ HSK 2, ${high} từ HSK 3–9, ${GRAMMAR.length} bài ngữ pháp, ${READINGS.length} bài đọc`);
process.exit(bad ? 1 : 0);
