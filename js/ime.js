"use strict";
/* Bộ gõ pinyin kiểu bàn phím máy Mac: gõ pinyin, số 1–4 đặt dấu thanh, phím cách hoặc số để chọn chữ.
   Danh sách chữ lấy từ chính kho từ của web, cấp thấp đứng trước. */
const PY_ALL = new Set(`b:a ai an ang ao ei en eng i ian iao ie in ing o u|p:a ai an ang ao ei en eng i ian iao ie in ing o ou u|m:a ai an ang ao e ei en eng i ian iao ie in ing iu o ou u|f:a an ang ei en eng o ou u|d:a ai an ang ao e ei en eng i ia ian iao ie ing iu ong ou u uan ui un uo|t:a ai an ang ao e eng i ian iao ie ing ong ou u uan ui un uo|n:a ai an ang ao e ei en eng i ian iang iao ie in ing iu ong ou u uan uo ü üe|l:a ai an ang ao e ei eng i ia ian iang iao ie in ing iu o ong ou u uan un uo ü üe|g,k,h:a ai an ang ao e ei en eng ong ou u ua uai uan uang ui un uo|j,q,x:i ia ian iang iao ie in ing iong iu u uan ue un|zh,ch,sh:a ai an ang ao e ei en eng i ong ou u ua uai uan uang ui un uo|r:an ang ao e en eng i ong ou u ua uan ui un uo|z,c,s:a ai an ang ao e ei en eng i ong ou u uan ui un uo|y:a an ang ao e i in ing o ong ou u uan ue un|w:a ai an ang ao ei en eng o u|:a ai an ang ao e ei en eng er o ou`
  .split("|").flatMap(l => { const [i, f] = l.split(":"); return i.split(",").flatMap(a => f.split(" ").map(b => a + b)); }));
const PY_INIT = /^(?:[zcs]h?|[bpmfdtnlgkhjqxryw])/;
const imeKey = s => s.normalize("NFC").toLowerCase().replace(/[\s'’·-]/g, "");
const toned = s => noTone(s) !== s;
// Một âm chỉ có một dấu, đặt đúng nguyên âm chính; xīan là xī + an
const markAt = x => { for (const v of ["a", "e", "ou"]) if (x.includes(v)) return x.indexOf(v); return Math.max(...[..."iouü"].map(v => x.lastIndexOf(v))); };
const isSyl = s => { const x = noTone(s); return PY_ALL.has(x) && [...s].every((c, i) => c === x[i] || i === markAt(x)); };
// Cắt phần đang gõ thành âm tiết; phụ âm giữa đi với âm sau (keneng là ke neng)
function pyChunks(text) {
  const out = [];
  for (let s of text.normalize("NFC").toLowerCase().split(/[\s'’]+/)) while (s) {
    let n = Math.min(6, s.length);
    while (n && !isSyl(s.slice(0, n))) n--;
    if (n > 1 && /^[aeo]/.test(noTone(s.slice(n))) && /[ngr]$/.test(s.slice(0, n)) && isSyl(s.slice(0, n - 1))) n--;
    n ||= (s.match(PY_INIT) || [s[0]])[0].length;
    out.push(s.slice(0, n)); s = s.slice(n);
  }
  return out;
}
// Cắt pinyin của một từ thành đúng n âm, để lấy cách đọc từng chữ
function pySplit(s, n) {
  if (!n) return s ? null : [];
  for (let k = Math.min(6, s.length); k; k--) { const a = s.slice(0, k); if (!isSyl(a) && a !== "r") continue; const r = pySplit(s.slice(k), n - 1); if (r) return [a, ...r]; }
  return null;
}
let imeDict = null;
const imeEntry = (h, p, m = "") => ({ h, p, m, k: imeKey(p) });
function imeWords() {
  if (imeDict) return imeDict;
  const map = new Map(), list = [], singles = [], seen = new Set();
  const add = (e, to) => { const id = e.h + e.k; if (seen.has(id)) return; seen.add(id); to.push(e); };
  for (const w of ALL) { if (!w.h || onlyHan(w.h) !== w.h) continue;
    const e = imeEntry(w.h, w.p, w.m), cs = [...w.h]; add(e, list); e.s = pySplit(e.k, cs.length);
    if (e.s && cs.length > 1) cs.forEach((c, i) => e.s[i] !== "r" && singles.push(imeEntry(c, e.s[i]))); }
  const chars = []; singles.forEach(e => add(e, chars));
  for (const e of [...list, ...chars]) { const k = plain(e.k); map.has(k) ? map.get(k).push(e) : map.set(k, [e]); }
  return imeDict = { map, list };
}
// Dấu nào đã gõ thì phải đúng; 一 và 不 đổi thanh khi nói nên bỏ qua dấu
const imeFits = (typed, e) => /[一不]/.test(e.h) || [...typed].every((c, i) => !toned(c) || c === e.k[i]);
function imeFind(text, extra = []) {
  const { map, list } = imeWords(), chunks = pyChunks(text), k = imeKey(text), pk = plain(k), out = [], seen = new Set();
  const look = (n, any) => [...extra.filter(e => e.top && plain(e.k) === pk.slice(0, n)), ...(map.get(pk.slice(0, n)) || []), ...extra.filter(e => plain(e.k) === pk.slice(0, n))].filter(e => any || imeFits(k.slice(0, n), e));
  const push = (e, n) => { if (!seen.has(e.h)) { seen.add(e.h); out.push({ ...e, n }); } };
  look(k.length).forEach(e => push(e, k.length));
  if (!out.length) look(k.length, true).forEach(e => push(e, k.length)); // sai dấu vẫn gợi ý
  const ends = []; chunks.reduce((a, c) => (ends.push(a + c.length), a + c.length), 0);
  if (!out.length && chunks.length > 1) { // ghép nhiều từ thành cả cụm
    let at = 0; const got = [];
    while (at < k.length) {
      let hit = null;
      for (const n of ends.filter(x => x > at).reverse()) { hit = (map.get(pk.slice(at, n)) || []).find(e => imeFits(k.slice(at, n), e)); if (hit) { at = n; break; } }
      if (!hit) break; got.push(hit);
    }
    if (at === k.length && got.length > 1) push(imeEntry(got.map(e => e.h).join(""), got.map(e => e.k).join("")), k.length);
    // Gõ tắt: xx hoặc xuex ra 学习
    list.filter(e => e.s?.length === chunks.length && chunks.every((c, i) => (isSyl(c) && i < chunks.length - 1 ? noTone(e.s[i]) === noTone(c) : noTone(e.s[i]).startsWith(noTone(c))) && (!toned(c) || c === e.s[i]))).slice(0, 14).forEach(e => push(e, k.length));
  }
  for (const n of ends.slice(0, -1).reverse()) look(n).forEach(e => push(e, n));
  return out.length || !toned(text) ? out : imeFind(noTone(text), extra);
}

// Vị trí từng âm trong phần đang gõ
function pySpans(tail) { let at = 0; const low = tail.toLowerCase(); return pyChunks(tail).map(c => { const i = low.indexOf(c, at); at = i + c.length; return [i, at, c]; }); }
// Đặt hoặc đổi dấu của âm thứ i; 5 và 0 là bỏ dấu
function setTone(tail, i, d) {
  const sp = pySpans(tail); while (i > 0 && !/[aeiouü]/.test(noTone(sp[i]?.[2] || ""))) i--;
  if (!sp[i]) return tail;
  const [a, b, c] = sp[i]; return tail.slice(0, a) + toneMark(noTone(c) + d) + tail.slice(b);
}

const IME_PAGE = 7;
/* Gắn bộ gõ vào một ô nhập. onPick(chữ, phần pinyin đã gõ, chữ đứng trước) trả về false thì không nhận chữ đó.
   Số 1–4 luôn là dấu thanh: gõ lại số khác là đổi dấu. Bấm vào một âm (hoặc Tab) để đổi dấu của âm đó */
function attachIme(inp, bar, { onPick, onChange = () => {}, words = [] } = {}) {
  const extra = words.map(w => ({ ...imeEntry(w.h, w.p, w.m), top: w.top })); // top: xếp trước các chữ đồng âm
  let sel = 0, found = [], syl = -1; // syl: âm đang chờ đổi dấu, -1 là âm cuối
  const split = () => { const tail = inp.value.match(/[\p{Script=Latin}\p{M}\d'’ ]*$/u)[0]; return [inp.value.slice(0, inp.value.length - tail.length), tail]; };
  const page = () => Math.floor(sel / IME_PAGE) * IME_PAGE;
  bar.classList.add("ime");
  bar.innerHTML = `<div class="ibox"></div><div class="tones" role="group" aria-label="Dấu thanh">${["ā", "á", "ǎ", "à"].map((t, i) => `<button type="button" class="btn" data-t="${i + 1}" aria-label="Thanh ${i + 1}"><kbd>${i + 1}</kbd> ${t}</button>`).join("")}</div>`;
  const box = $(".ibox", bar);
  const draw = () => {
    const tail = split()[1].trim(), from = page();
    if (!tail) { box.innerHTML = `<p class="muted ihelp"><kbd>1</kbd>–<kbd>4</kbd> đặt hoặc đổi dấu. <kbd>Phím cách</kbd> hoặc bấm vào chữ để chọn. Âm ü gõ <kbd>v</kbd>.</p>`; return; }
    box.innerHTML = `<div class="ipre" role="group" aria-label="Chọn âm để đổi dấu">${pyChunks(tail).map((c, i, a) => `<button type="button" data-s="${i}" aria-pressed="${i === (syl < 0 ? a.length - 1 : syl)}">${esc(c)}</button>`).join("")}</div>` + (found.length
      ? `<div class="icand" lang="zh-CN">${found.slice(from, from + IME_PAGE).map((c, i) => `<button type="button" data-c="${from + i}" ${from + i === sel ? 'aria-current="true"' : ""}>${c.h}${from + i === sel ? "<small>cách</small>" : ""}</button>`).join("")}${found.length > IME_PAGE ? `<span class="ipage"><button type="button" data-pg="-1" aria-label="Trang trước" ${from ? "" : "disabled"}>‹</button><button type="button" data-pg="1" aria-label="Trang sau" ${from + IME_PAGE < found.length ? "" : "disabled"}>›</button></span>` : ""}</div>`
      : `<p class="muted ihelp">${/[đăâêôơư]/i.test(noTone(tail)) ? "Bàn phím đang để tiếng Việt. Đổi sang bàn phím ABC rồi gõ lại nhé." : "Không có chữ nào đọc như vậy. Xem lại pinyin nhé."}</p>`);
  };
  const refresh = () => { const tail = split()[1].trim(); sel = 0; found = tail ? imeFind(tail, extra) : []; draw(); onChange(split()[0], tail); };
  const pick = i => {
    const c = found[i], [head, tail] = split(); if (!c || inp.disabled) return;
    let at = 0, n = 0; while (at < tail.length && n < c.n) { if (!/[\s'’]/.test(tail[at])) n++; at++; }
    if (onPick && onPick(c, imeKey(tail.slice(0, at)), head) === false) return;
    if (inp.disabled) return;
    syl = -1; inp.value = head + c.h + tail.slice(at).replace(/^[\s'’]+/, ""); refresh();
  };
  const turn = d => { const p = page() + d * IME_PAGE; if (p >= 0 && p < found.length) { sel = p; draw(); } };
  const tone = (d, i = syl) => { const [head, tail] = split(), body = tail.trimEnd(), n = pyChunks(body).length; if (!n) return; inp.value = head + setTone(body, i < 0 ? n - 1 : i, d); refresh(); };
  const typed = () => {
    const [head, tail] = split(), at = inp.selectionEnd, last = inp.value[at - 1] || "";
    if (at < inp.value.length) { // con trỏ ở giữa: số đổi dấu âm ngay trước con trỏ
      if (/\d/.test(last) && at > head.length) {
        const p = at - 1 - head.length, body = tail.slice(0, p) + tail.slice(p + 1), i = pySpans(body).findLastIndex(x => x[0] < p);
        const next = i < 0 || +last > 5 ? body : setTone(body, i, last);
        inp.value = head + next; inp.setSelectionRange(at - 1, at - 1);
      }
      syl = -1; return refresh();
    }
    if (/\d/.test(last)) { inp.value = head + toneMark(tail.slice(0, -1)); return +last > 5 ? refresh() : tone(last); }
    if (last === " ") { inp.value = head + toneMark(tail.slice(0, -1)); return found.length ? pick(sel) : refresh(); }
    syl = -1; const body = toneMark(tail); if (body !== tail) inp.value = head + body;
    refresh();
  };
  inp.addEventListener("input", e => { if (!e.isComposing) typed(); });
  inp.addEventListener("compositionend", typed);
  inp.addEventListener("keydown", e => {
    if (e.isComposing) return;
    const n = pyChunks(split()[1]).length;
    if (e.key === "Tab" && !e.shiftKey && n > 1) { e.preventDefault(); syl = ((syl < 0 ? n - 1 : syl) + 1) % n; return draw(); }
    if (!found.length) return;
    const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key], pg = { ArrowDown: 1, ArrowUp: -1, PageDown: 1, PageUp: -1 }[e.key];
    if (move) { sel = Math.min(found.length - 1, Math.max(0, sel + move)); draw(); } else if (pg) turn(pg); else if (e.key === "Enter") pick(sel); else return;
    e.preventDefault();
  });
  bar.addEventListener("pointerdown", e => { if (e.target.closest("button")) e.preventDefault(); }); // giữ bàn phím điện thoại đang mở
  bar.addEventListener("mousedown", e => { if (e.target.closest("button")) e.preventDefault(); });
  bar.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b || inp.disabled) return;
    if (b.dataset.t) tone(b.dataset.t); else if (b.dataset.s) { syl = +b.dataset.s; draw(); } else if (b.dataset.pg) turn(+b.dataset.pg); else pick(+b.dataset.c);
    if (!inp.disabled) inp.focus({ preventScroll: true });
  });
  draw();
  return { mark(i) { syl = i; draw(); } };
}
