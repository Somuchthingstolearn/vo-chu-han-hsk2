"use strict";
/* Nhật ký học: phần đang học dở, lịch 5 tuần, chi tiết từng ngày và tiến độ theo cấp.
   Dữ liệu ghi ở act(), count(), save() trong app.js; mỗi dòng là { t, k, h, a, ok, n } */
const dateOf = d => { const x = new Date(d * 864e5); return `${x.getUTCDate()}/${x.getUTCMonth() + 1}`; };
const relDay = d => { const n = today() - d; return n <= 0 ? "hôm nay" : n === 1 ? "hôm qua" : n < 7 ? `${n} ngày trước` : `ngày ${dateOf(d)}`; };
const WEEKDAY = ["Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy", "Chủ nhật"], wdOf = d => (d + 3) % 7;
// "lib/2/tu/5" -> tên bài; trả về null nếu bài không còn
function placeOf(h) {
  const [p, lv, part, n] = h.split("/");
  if (p === "nghe") return lv && !STORIES[lv - 1] ? null : { name: lv ? STORIES[lv - 1].vi : "Nghe thụ động", sub: "" };
  if (p === "chat") return CHATS[lv - 1] ? { name: "Đoạn chat", sub: "" } : null;
  if (p !== "lib" || !BY_LV[lv]) return null;
  if (!n) return { name: `${part === "np" ? "Ngữ pháp " : ""}${NAME(lv)}`, sub: "" };
  if (part === "np") { const g = gramOf(lv)[n - 1]; const od = gramOrder(lv), nx = od[od.indexOf(+n) + 1], bk = gramLesson(lv, n); return g ? { name: g[3], sub: `${NAME(lv)}, ngữ pháp ${bk ? `bài ${bk}` : n}`, done: !!S.gram[gramKey(g)], next: nx && `lib/${lv}/np/${nx}` } : null; }
  const ls = lessonsOf(lv), l = ls[n - 1]; if (!l) return null;
  const k = knownIn(l.words);
  return { name: l.name, sub: `${NAME(lv)}, bài ${n}`, k, all: l.words.length, done: k === l.words.length, next: ls[n] && `lib/${lv}/tu/${+n + 1}` };
}
// Nhớ bài vừa mở để lần sau học tiếp
const visit = h => { if (S.last !== h) { S.last = h; save(); } };
function resumeCard() {
  const x = S.ses.filter(x => sesLive(x) && (x.h ? x.h === S.last || !isPlace(S.last) || !S.last : dayOf(x.t) === today())).at(-1);
  if (x) { const p = x.h && placeOf(x.h); return `<button class="resume" data-ses="${esc(x.id)}"><span class="rtext"><span class="muted">Đang học dở</span><b>${sesName(x)}</b><span class="muted">${p ? `${esc(p.sub ? `${p.sub}: ${p.name}` : p.name)}, ` : ""}${sesLeft(x)}</span>${sesBar(x)}</span><span class="btn main">Học tiếp</span></button>`; }
  let h = S.last, p = h && placeOf(h), label = "Đang học dở";
  if (!p) {
    const lv = S.set.deck === "28" ? 2 : +S.set.deck[0], i = lessonsOf(lv).findIndex(l => l.words.some(w => !rec(w)));
    if (i < 0) return "";
    h = `lib/${lv}/tu/${i + 1}`; p = placeOf(h); label = "Bài nên học";
  } else if (p.done && p.next) { h = p.next; p = placeOf(h); label = "Bài tiếp theo"; }
  return `<a class="resume" href="#${h}"><span class="rtext"><span class="muted">${label}</span><b>${esc(p.name)}</b><span class="muted">${p.sub}${p.all ? `, đã học ${p.k}/${p.all} từ` : p.done ? ", đã hiểu" : ""}</span>${p.all ? `<span class="bar"><i style="width:${p.k / p.all * 100}%"></i></span>` : ""}</span><span class="btn main">Học tiếp</span></a>`;
}
const todayLine = () => {
  const l = S.log[today()], n = S.hist.filter(x => dayOf(x.t) === today()).length;
  return l?.a || n ? `Hôm nay: ${n ? `${n} phần, ` : ""}${l?.a || 0} câu${l?.n ? `, ${l.n} từ mới` : ""}.` : "Hôm nay chưa luyện phần nào.";
};
const lastDone = k => { const x = S.hist.findLast(x => x.k === k); return x ? `${relDay(dayOf(x.t)).replace(/^./, c => c.toUpperCase())}, đúng ${x.ok}/${x.a} câu` : ""; };
const lastAt = h => { const x = S.hist.findLast(x => x.h === h); return x ? `Luyện ${relDay(dayOf(x.t))}` : ""; };

let jDay = null;
function journal() {
  jDay = null;
  const t = today(), first = t - wdOf(t) - 28, ls = learned(), days = Object.values(S.log).filter(x => x.a).length;
  const shade = a => !a ? 0 : a < 20 ? 1 : a < 60 ? 2 : 3;
  const cal = Array.from({ length: 35 }, (_, i) => { const d = first + i, a = S.log[d]?.a || 0; return d > t ? "<span></span>" : `<button class="day s${shade(a)}" data-day="${d}" aria-pressed="false" aria-label="${WEEKDAY[wdOf(d)]} ${dateOf(d)}, ${a} câu">${dateOf(d).split("/")[0]}</button>`; }).join("");
  const lvs = LEVELS.concat(8).filter(lv => knownIn(BY_LV[lv]) || lv < 8 && gramKnown(lv));
  const line = (t, k, n) => `<div class="jbar"><span>${t}</span><span class="bar"><i style="width:${k / n * 100}%"></i></span><span class="muted">${fmt(k)}/${fmt(n)}</span></div>`;
  app.innerHTML = `<div class="stack journal"><h1>Nhật ký học</h1><p class="muted">Mỗi phần bạn học hoặc luyện đều tự lưu ở đây, kể cả khi dừng giữa chừng.</p>
    ${resumeCard()}
    <dl class="jstat"><div><dt>Ngày đã học</dt><dd>${days}</dd></div><div><dt>Ngày liên tiếp</dt><dd>${streak()}</dd></div><div><dt>Từ đã học</dt><dd>${fmt(ls.length)}</dd></div><div><dt>Từ nhớ chắc</dt><dd>${fmt(ls.filter(w => ink(w) === 3).length)}</dd></div></dl>
    <div class="jcols"><section class="panel"><h2>5 tuần gần đây</h2><p class="muted">Màu càng đậm là học càng nhiều. Bấm một ngày để xem lại.</p>
      <div class="cal"><i>T2</i><i>T3</i><i>T4</i><i>T5</i><i>T6</i><i>T7</i><i>CN</i>${cal}</div></section>
      <section class="panel" id="jd" aria-live="polite"></section></div>
    <section class="panel"><h2>Tiến độ theo cấp</h2>${lvs.length ? lvs.map(lv => `<div class="jlv"><h3>${NAME(lv)}</h3>${line("Từ vựng", knownIn(BY_LV[lv]), BY_LV[lv].length)}${lv < 8 ? line("Ngữ pháp", gramKnown(lv), gramOf(lv).length) : ""}</div>`).join("") : `<p class="muted">Học bài đầu tiên thì tiến độ sẽ hiện ở đây.</p>`}</section></div>`;
  const show = d => {
    jDay = d;
    app.querySelectorAll("[data-day]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.day === d));
    const l = S.log[d], xs = S.hist.filter(x => dayOf(x.t) === d).reverse();
    $("#jd").innerHTML = `<h2>${d === t ? "Hôm nay" : d === t - 1 ? "Hôm qua" : `${WEEKDAY[wdOf(d)]}, ${dateOf(d)}`}</h2>
      <p class="muted">${l?.a ? `Trả lời ${l.a} câu, đúng ${l.ok}${l.n ? `, thêm ${l.n} từ mới` : ""}.` : xs.length ? "" : "Chưa học gì trong ngày này."}</p>
      ${xs.length ? `<ul class="jlist">${xs.map(x => { const p = x.h && placeOf(x.h), at = new Date(x.t); return `<li><time>${at.getHours()}:${String(at.getMinutes()).padStart(2, "0")}</time><span><b>${ACTS[x.k]}</b>${p ? `<a href="#${x.h}">${esc(p.sub ? `${p.sub}: ${p.name}` : p.name)}</a>` : ""}</span><span class="muted">${x.a ? `${x.ok}/${x.a} câu` : ""}${x.n ? `<br>+${x.n} từ` : ""}</span></li>`; }).join("")}</ul>` : l?.a ? `<p class="muted">Ngày này chưa có chi tiết từng phần.</p>` : ""}`;
  };
  on("[data-day]", b => show(+b.dataset.day)); show(t);
}
