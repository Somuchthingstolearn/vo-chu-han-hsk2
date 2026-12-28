"use strict";
/* Học tiếp chỗ đang dở. Sau mỗi câu, phần còn lại được ghi vào S.ses; bấm dừng hay đóng trang đều mở lại được.
   Mỗi phần: { id, k: mã trong ACTS, h: trang, t: lúc lưu, m: s|f|r, i: đã làm, n: tổng, ... }. Từ, bài ngữ pháp, câu chỉ lưu mã */
const SES_MAX = 10, SES_DAYS = 30;
const GRAM_AT = new Map(GRAMMAR.map(g => [gramKey(g), g]));
const herePlace = () => { const h = location.hash.slice(1); return isPlace(h) ? h : ""; };
const extraTag = w => w && EXTRA.includes(w) ? "x" : "";
const sesId = (k, h, tag) => `${k}@${h}@${tag}`;
const bits = it => (it.graded ? 1 : 0) + (it.last ? 2 : 0) + (it.again ? 4 : 0);
// Một câu <-> mã ngắn
const packRound = x => x.st !== undefined ? ["t", x.st, x.li] : x.id && BY_ID[x.id] ? ["w", x.id] : Array.isArray(x) ? ["g", gramKey(x)] : x.w ? ["c", x.w.id, x.c] : x.s && !x.g ? ["", 0] : x.s ? ["e", gramKey(x.g), x.g[5].findIndex(e => e[0] === x.s.join(" "))] : ["d", CONFUSE.indexOf(x.g), x.g.indexOf(x.c)];
function openRound(p) {
  if (!Array.isArray(p)) return null;
  const [t, a, b] = p, g = GRAM_AT.get(a), c = CONFUSE[a];
  if (t === "w") return Object.hasOwn(BY_ID, a) ? BY_ID[a] : null;
  if (t === "t") return STORIES[a]?.lines[b] ? storySents(a)[b] : null;
  if (t === "g") return g || null;
  if (t === "c") return Object.hasOwn(BY_ID, a) && [...BY_ID[a].h].includes(b) ? { w: BY_ID[a], c: b } : null;
  if (t === "e") return g?.[5][b] ? gramSents0(g)[b] : null;
  if (t === "d") return c?.[b] ? { g: c, c: c[b] } : null;
  return null;
}
const ROUND_RUN = { phan: (l, x) => startReact(l, x), viet: (l, x) => startWrite(l, x, true), fix: (l, x) => startFix(l, x), gram: (l, x) => startGrammar(l, x), write: (l, x) => startWrite(l, x), order: (l, x) => startOrder(l, x), stroke: (l, x) => startWriting(l, x), conf: (l, x) => startConfuse(l, x) };
// Chỉ nhận phần đúng dạng, vì tệp tiến độ nhập vào có thể hỏng
function cleanSes(list) {
  const n = x => Number.isInteger(x) && x >= 0 && x < 1e4 ? x : 0, words = a => (Array.isArray(a) ? a : []).filter(id => typeof id === "string" && Object.hasOwn(BY_ID, id));
  return (Array.isArray(list) ? list.slice(-SES_MAX) : []).flatMap(x => {
    if (!x || !Object.hasOwn(ACTS, x.k) || !isPlace(x.h) || !(x.t > 0) || today() - dayOf(x.t) > SES_DAYS || !Array.isArray(x.list)) return [];
    const tag = x.tag === "x" ? "x" : "", o = { id: sesId(x.k, x.h, tag), k: x.k, h: x.h, tag, t: x.t, m: x.m, i: n(x.i), n: n(x.n), a: n(x.a), r: n(x.r), miss: words(x.miss), nw: words(x.nw) };
    if (x.m === "s") o.list = x.list.filter(p => Array.isArray(p) && ["intro", "recall", "type", ...Object.keys(TYPES)].includes(p[0]) && words([p[1]]).length && (p[0] !== "cloze" || BY_ID[p[1]].s)).map(p => [p[0], p[1], n(p[2]) & 7]);
    else if (x.m === "f") { o.list = x.list.filter(p => Array.isArray(p) && words([p[0]]).length).map(p => [p[0], Math.min(2, n(p[1]) || 1), n(p[2])]); o.title = String(x.title || "").slice(0, 80); }
    else if (x.m === "r" && Object.hasOwn(ROUND_RUN, x.k)) { o.list = x.list.filter(openRound); o.bad = (Array.isArray(x.bad) ? x.bad : []).filter(k => GRAM_AT.has(k)); }
    else return [];
    return o.list.length ? [o] : [];
  });
}
S.ses = cleanSes(S.ses);

function keepSes(m, first, data) {
  if (!cur || data.n <= 5) return; // bài quá ngắn thì làm lại cũng nhanh
  const tag = extraTag(first), id = sesId(cur.k, cur.h, tag);
  S.ses = S.ses.filter(x => x.id !== id);
  if (data.list.length && data.i) { S.ses.push({ id, k: cur.k, h: cur.h, tag, t: Date.now(), m, ...data }); if (S.ses.length > SES_MAX) S.ses.shift(); }
  save();
}
// Bài hằng ngày đổi từ theo ngày nên chỉ học tiếp trong ngày
const sesLive = x => x.k !== "bai" || dayOf(x.t) === today();
const findSes = (k, tag = "", h = herePlace()) => S.ses.find(x => x.id === sesId(k, h, tag) && sesLive(x));
const sesLeft = x => `còn ${x.list.length} ${x.m === "f" ? "thẻ" : "câu"}`;
let pendingSes = null;
function openSes(x) {
  if (x.h && location.hash !== "#" + x.h) { pendingSes = x; go(x.h); return; }
  act(x.k);
  if (x.m === "s") { const nw = x.nw.map(id => BY_ID[id]); runSession(x.list.map(([type, id, f]) => ({ type, w: BY_ID[id], graded: !!(f & 1), last: !!(f & 2), again: !!(f & 4) })), nw.length ? r => summary(r, nw) : summary, { nw, from: x }); }
  else if (x.m === "f") startFlash(x.nw.map(id => BY_ID[id]), x.title, x);
  else ROUND_RUN[x.k](x.list.map(openRound), x);
}
function afterRoute() { const x = pendingSes; pendingSes = null; if (x && location.hash === "#" + x.h) openSes(x); }
// Có phần đang dở thì học tiếp, không thì bắt đầu mới
const orResume = (k, fn, tag = "") => { const x = findSes(k, tag); x ? openSes(x) : fn(); };
const sesName = x => x.tag ? `${ACTS[x.k]} (từ thêm)` : ACTS[x.k];
const sesBar = x => `<span class="bar"><i style="width:${x.i / (x.i + x.list.length) * 100}%"></i></span>`;
const sesBox = (h = herePlace()) => { const l = S.ses.filter(x => x.h === h && sesLive(x)).reverse(); return l.length ? `<section class="sesbox" aria-label="Đang học dở"><h2>Đang học dở</h2>${l.map(x => `<div class="sesrow"><span><b>${sesName(x)}</b><span class="muted">${sesLeft(x)}</span>${sesBar(x)}</span><button class="btn main" data-ses="${esc(x.id)}">Học tiếp</button><button class="btn" data-drop="${esc(x.id)}" aria-label="Bỏ phần đang dở: ${sesName(x)}">Bỏ</button></div>`).join("")}</section>` : ""; };
document.addEventListener("click", e => {
  const a = e.target.closest("[data-ses]"), b = e.target.closest("[data-drop]");
  if (a) { const x = S.ses.find(x => x.id === a.dataset.ses); x && openSes(x); }
  if (b) { S.ses = S.ses.filter(x => x.id !== b.dataset.drop); save(); const y = scrollY; route(); scrollTo(0, y); }
});
