{
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const DAYS = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật'];
const DS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
const MEALS = [['sang', 'Sáng', 'b'], ['trua', 'Trưa', 'l'], ['toi', 'Tối', 'd']];
const BY = Object.fromEntries(DISHES.map(d => [d.id, d]));
const STRUCT = {
  1: ['mot'], 2: ['man', 'canh'], 3: ['man', 'canh', 'rau'], 4: ['man', 'man', 'canh', 'rau'],
  5: ['man', 'man', 'canh', 'rau', 'rau'], 6: ['man', 'man', 'man', 'canh', 'rau', 'rau']
};
const RICE = 80; // g gạo / khẩu phần người lớn cho bữa cơm
const KEY = 'thucdontuan.v1';
const DEF = {
  adults: 2, kids: 2, portion: 1, plates: 0,
  meals: { sang: true, trua: true, toi: true }, count: { sang: 1, trua: 4, toi: 4 },
  tay: 20, dessert: true, ex: { bo: false, heo: false, hs: false, ca: false, cay: false }, kcal: 2200
};

let S = JSON.parse(JSON.stringify(DEF)), plan = null, checked = {}, shopDays = [0, 1, 2, 3, 4, 5, 6];
let libType = 'all', libCui = 'all', libQ = '';
try {
  const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
  if (raw) {
    S = Object.assign(S, raw.S || {});
    S.meals = Object.assign({}, DEF.meals, S.meals); S.count = Object.assign({}, DEF.count, S.count); S.ex = Object.assign({}, DEF.ex, S.ex);
    if (Array.isArray(raw.plan) && raw.plan.length === 7 && raw.plan.every(d => MEALS.every(([k]) => (d[k] || []).every(id => BY[id])))) plan = raw.plan;
    checked = raw.checked || {};
    if (Array.isArray(raw.shopDays)) shopDays = raw.shopDays;
  }
} catch (e) { }
function save() { try { localStorage.setItem(KEY, JSON.stringify({ S, plan, checked, shopDays })); } catch (e) { } }

/* ---------- số liệu ---------- */
const people = () => (S.adults + 0.6 * S.kids) * S.portion;
const heads = () => S.adults + S.kids;
const plates = () => S.plates || Math.max(1, Math.ceil(people() / 5));
function grams(k, q) { const I = INGS[k]; return I[6] === 'quả' ? q * I[7] : q; }
function nutr(list, mul = 1) {
  const r = [0, 0, 0, 0];
  for (const [k, q] of list) { const I = INGS[k], g = grams(k, q) * mul / 100; r[0] += I[2] * g; r[1] += I[3] * g; r[2] += I[4] * g; r[3] += I[5] * g; }
  return r;
}
const dishN = d => nutr(d.ing);
const FAT = Object.fromEntries(DISHES.map(d => [d.id, dishN(d)[3]])); // g béo / suất
function factors(ids) {
  const cnt = {};
  ids.forEach(id => { const t = BY[id].t; cnt[t] = (cnt[t] || 0) + 1; });
  return ids.map(id => { const t = BY[id].t, k = cnt[t]; return (t === 'man' || t === 'rau' || t === 'canh') && k > 1 ? (1 + 0.05 * (k - 1)) / k : 1; });
}
const hasRice = ids => ids.some(id => BY[id].t === 'man');
function mealN(ids) { // dinh dưỡng / 1 người lớn
  const fs = factors(ids), r = [0, 0, 0, 0];
  ids.forEach((id, j) => nutr(BY[id].ing, fs[j]).forEach((v, i) => r[i] += v));
  if (hasRice(ids)) nutr([['gao', RICE]]).forEach((v, i) => r[i] += v);
  return r.map(v => v * S.portion);
}
function dayN(i) { const r = [0, 0, 0, 0]; MEALS.forEach(([k]) => mealN(plan[i][k] || []).forEach((v, j) => r[j] += v)); return r; }
function dayVeg(i) {
  let g = 0;
  MEALS.forEach(([k]) => { const ids = plan[i][k] || [], fs = factors(ids); ids.forEach((id, j) => BY[id].ing.forEach(([key, q]) => { if (INGS[key][1] === 'rau' && !['khoaitay', 'nuocdua'].includes(key)) g += grams(key, q) * fs[j]; })); });
  return g * S.portion;
}

/* ---------- định dạng ---------- */
const nf = (v, d = 0) => v.toLocaleString('vi-VN', { maximumFractionDigits: d, minimumFractionDigits: 0 });
const SPOON = new Set(['dau', 'nuocmam', 'nuoctuong', 'dauhao', 'duong', 'tieu', 'giam', 'tuongca', 'sotca', 'mayonnaise', 'matong', 'botnang', 'mamtom', 'mamruoc', 'nghe', 'me', 'ruouvang']);
const half = v => Math.max(0.5, Math.round(v * 2) / 2);
function fmtQty(k, q, mode) { // mode: 'recipe' | 'shop'
  const I = INGS[k], u = I[6];
  if (u === 'quả') return (mode === 'shop' ? nf(Math.ceil(q - 0.05)) : nf(half(q), 1)) + ' quả';
  if (I[8]) { const n = q / I[9]; return (mode === 'shop' ? nf(Math.ceil(n - 0.05)) : nf(half(n), 1)) + ' ' + I[8]; }
  if (mode === 'recipe' && SPOON.has(k)) {
    if (q < 2) return 'một ít';
    if (q < 15) return nf(half(q / 5), 1) + ' thìa cà phê';
    if (q <= 90) return nf(half(q / 15), 1) + ' thìa canh';
  }
  const big = u === 'ml' ? 'lít' : 'kg';
  if (q >= 1000) return nf(Math.round(q / 100) / 10, 1) + ' ' + big;
  const r = q < 20 ? Math.max(1, Math.round(q)) : q < 100 ? Math.round(q / 5) * 5 : Math.round(q / 10) * 10;
  return nf(r) + ' ' + u;
}
const plateWord = t => t === 'canh' ? 'tô' : 'đĩa';

/* ---------- tạo thực đơn ---------- */
function slotsFor(k) {
  if (k === 'sang') return S.count.sang >= 2 ? ['mot', 'trang'] : ['mot'];
  const s = [...STRUCT[S.count[k]]];
  if (S.dessert) s.push('trang');
  return s;
}
const excluded = d => d.p.some(p => S.ex[p]) || (S.ex.cay && d.cay);
const letter = k => MEALS.find(m => m[0] === k)[2];
const pool = (t, k) => DISHES.filter(d => d.t === t && d.m.includes(letter(k)) && !excluded(d));
function usage() { const u = {}; if (plan) plan.forEach(day => MEALS.forEach(([k]) => (day[k] || []).forEach(id => u[id] = (u[id] || 0) + 1))); return u; }
function pick(t, k, used, mealIds, dayProts, not) {
  let c = pool(t, k).filter(d => !mealIds.includes(d.id) && d.id !== not);
  if (!c.length) c = pool(t, k).filter(d => d.id !== not);
  if (!c.length) return null;
  const wantTay = Math.random() * 100 < S.tay;
  const mealProts = mealIds.map(id => BY[id]).filter(d => d.t !== 'trang' && d.t !== 'rau').flatMap(d => d.p);
  const scored = c.map(d => {
    let s = (used[d.id] || 0) * 10 + Math.random() * 4;
    if (t !== 'trang') {
      const isTay = d.c === 't';
      if (S.tay === 0 && isTay) s += 100; else if (isTay !== wantTay) s += 6;
    }
    if (t === 'trang' && dishN(d)[0] > 150) s += 8; // ưu tiên trái cây, sữa chua
    if ((t === 'man' || t === 'mot') && FAT[d.id] >= 24) { s += 3; if (mealIds.some(id => FAT[id] >= 24)) s += 18; } // tránh hai món nhiều mỡ một bữa
    const main = d.p[0];
    if (main !== 'chay') {
      if (mealProts.includes(main)) s += t === 'man' ? 25 : 8;
      if (dayProts.includes(main)) s += 3;
    }
    return [s, d];
  }).sort((a, b) => a[0] - b[0]);
  return scored[0][1];
}
function genDay(used) {
  const day = {}, dayProts = [];
  for (const [k] of MEALS) {
    day[k] = [];
    if (!S.meals[k]) continue;
    for (const t of slotsFor(k)) {
      const d = pick(t, k, used, day[k], dayProts);
      if (d) { day[k].push(d.id); used[d.id] = (used[d.id] || 0) + 1; if (d.t !== 'trang') dayProts.push(d.p[0]); }
    }
  }
  return day;
}
function generate() { const used = {}; plan = DAYS.map(() => genDay(used)); checked = {}; save(); render(); }
function regenDay(i) {
  const old = plan[i]; plan[i] = { sang: [], trua: [], toi: [] };
  const used = usage(); Object.values(old).flat().forEach(id => used[id] = (used[id] || 0) + 2); // tránh lặp lại món cũ
  plan[i] = genDay(used); save(); render();
}
function swap(i, k, j, toId) {
  const ids = plan[i][k], cur = ids[j];
  let next = toId ? BY[toId] : null;
  if (!next) {
    const used = usage(), others = ids.filter((_, x) => x !== j);
    const dayProts = MEALS.flatMap(([m]) => (plan[i][m] || []).filter((_, x) => !(m === k && x === j)).map(id => BY[id].p[0]));
    next = pick(BY[cur].t, k, used, others, dayProts, cur);
  }
  if (next) { ids[j] = next.id; save(); render(); }
}

/* ---------- ngày ---------- */
function monday() { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d; }
const MON = monday();
const dateOf = i => { const d = new Date(MON); d.setDate(d.getDate() + i); return d; };
const dm = d => String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0');
const todayIdx = (new Date().getDay() + 6) % 7;

/* ---------- cài đặt ---------- */
const swapIcon = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M4 8a6 6 0 0 1 10.5-3.5L16 6M16 2v4h-4M16 12a6 6 0 0 1-10.5 3.5L4 14M4 18v-4h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function structText(k) {
  if (k === 'sang') return S.count.sang >= 2 ? 'món chính + đồ kèm' : '1 món chính';
  const s = STRUCT[S.count[k]], c = {}; s.forEach(t => c[t] = (c[t] || 0) + 1);
  if (s[0] === 'mot') return 'một món (phở, bún, mì…)';
  return [c.man && c.man + ' mặn', c.canh && c.canh + ' canh', c.rau && c.rau + ' rau'].filter(Boolean).join(' · ') + ' + cơm';
}
function syncSettings() {
  $('#adults').textContent = S.adults; $('#kids').textContent = S.kids;
  ['sang', 'trua', 'toi'].forEach(k => {
    $('#c-' + k).textContent = S.count[k]; $('#st-' + k).textContent = structText(k);
    $('#m-' + k).checked = S.meals[k]; $('#row-' + k).classList.toggle('off', !S.meals[k]);
  });
  $$('#portion button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === S.portion));
  $('#plates').value = S.plates; $('#tay').value = S.tay; $('#tay-v').textContent = S.tay + '%';
  $('#dessert').checked = S.dessert; $('#kcal').value = S.kcal;
  Object.keys(S.ex).forEach(k => $('#ex-' + k).checked = S.ex[k]);
  const p = people();
  $('#ppl-note').textContent = `≈ ${nf(p, 1)} suất người lớn · tự động ${Math.max(1, Math.ceil(p / 5))} đĩa/món`;
}
const LIM = { adults: [1, 30], kids: [0, 20], sang: [1, 2], trua: [1, 6], toi: [1, 6] };
document.addEventListener('click', e => {
  const st = e.target.closest('[data-step]');
  if (st) {
    const [k, d] = st.dataset.step.split(':'), [lo, hi] = LIM[k];
    if (k === 'adults' || k === 'kids') { S[k] = Math.min(hi, Math.max(lo, S[k] + +d)); save(); render(); }
    else { const v = Math.min(hi, Math.max(lo, S.count[k] + +d)); if (v !== S.count[k]) { S.count[k] = v; regenMeal(k); } }
    return;
  }
  const pb = e.target.closest('#portion button');
  if (pb) { S.portion = +pb.dataset.v; save(); render(); return; }
  const sw = e.target.closest('[data-swap]');
  if (sw) { const [i, k, j] = sw.dataset.swap.split('|'); swap(+i, k, +j); return; }
  const op = e.target.closest('[data-open]');
  if (op) { const [i, k, j] = op.dataset.open.split('|'); openDish(plan[+i][k][+j], { i: +i, k, j: +j }); return; }
  const od = e.target.closest('[data-dish]');
  if (od) { openDish(od.dataset.dish); return; }
  const rd = e.target.closest('[data-reday]');
  if (rd) { regenDay(+rd.dataset.reday); return; }
  const sd = e.target.closest('[data-sday]');
  if (sd) { const i = +sd.dataset.sday; shopDays = shopDays.includes(i) ? shopDays.filter(x => x !== i) : [...shopDays, i].sort(); save(); renderShop(); return; }
  const pr = e.target.closest('[data-preset]');
  if (pr) { shopDays = pr.dataset.preset === 'TODAY' ? [todayIdx] : pr.dataset.preset.split(',').map(Number); save(); renderShop(); return; }
  const lt = e.target.closest('[data-lt]');
  if (lt) { libType = lt.dataset.lt; renderLib(); return; }
  const lc = e.target.closest('[data-lc]');
  if (lc) { libCui = lc.dataset.lc; renderLib(); return; }
});
function regenMeal(k) { // đổi số món của một bữa: tạo lại bữa đó cho cả tuần, giữ các bữa khác
  if (!plan) return generate();
  const used = {};
  plan.forEach((day, i) => MEALS.forEach(([m]) => { if (m !== k) (day[m] || []).forEach(id => used[id] = (used[id] || 0) + 1); }));
  plan.forEach(day => {
    const dayProts = MEALS.filter(([m]) => m !== k).flatMap(([m]) => (day[m] || []).map(id => BY[id].p[0]));
    day[k] = [];
    if (!S.meals[k]) return;
    for (const t of slotsFor(k)) { const d = pick(t, k, used, day[k], dayProts); if (d) { day[k].push(d.id); used[d.id] = (used[d.id] || 0) + 1; dayProts.push(d.p[0]); } }
  });
  save(); render();
}
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id && t.id.startsWith('m-')) { S.meals[t.id.slice(2)] = t.checked; regenMeal(t.id.slice(2)); return; }
  if (t.id && t.id.startsWith('ex-')) { S.ex[t.id.slice(3)] = t.checked; save(); generate(); return; }
  if (t.id === 'plates') { S.plates = +t.value; save(); render(); }
  if (t.id === 'tay') { S.tay = +t.value; save(); generate(); }
  if (t.id === 'dessert') { S.dessert = t.checked; regenMeal('trua'); regenMeal('toi'); }
  if (t.id === 'kcal') { S.kcal = +t.value; save(); render(); }
  if (t.classList.contains('buy')) { checked[t.dataset.k] = t.checked; save(); renderShop(); }
});
$('#tay').addEventListener('input', e => { $('#tay-v').textContent = e.target.value + '%'; });
$('#gen').addEventListener('click', generate);
$('#libq').addEventListener('input', e => { libQ = e.target.value.trim().toLowerCase(); renderLib(); });

/* ---------- thực đơn ---------- */
function renderMenu() {
  const P = people(), pl = plates();
  const avg = plan.reduce((s, _, i) => s + dayN(i)[0], 0) / 7;
  const total = plan.reduce((s, d) => s + MEALS.reduce((a, [k]) => a + (d[k] || []).length, 0), 0);
  $('#wk').innerHTML = `<b>Tuần ${dm(dateOf(0))} – ${dm(dateOf(6))}</b><span>${total} lượt món</span><span>${heads()} người · mỗi món mặn, canh, rau chia ${pl} ${pl > 1 ? 'đĩa/tô' : 'đĩa/tô'}</span><span>TB ${nf(Math.round(avg))} kcal / người lớn / ngày</span>`;
  $('#days').innerHTML = plan.map((day, i) => {
    const n = dayN(i);
    const meals = MEALS.filter(([k]) => S.meals[k]).map(([k, lab]) => {
      const ids = day[k] || [], fs = factors(ids);
      const items = ids.map((id, j) => {
        const d = BY[id], per = P * fs[j];
        const sv = d.t === 'mot' ? `${heads()} bát/phần` : d.t === 'trang' ? '' : `${pl} ${plateWord(d.t)}`;
        return `<li class="dish t-${d.t}">
          <button class="dn" data-open="${i}|${k}|${j}">${esc(d.n)}</button>
          <span class="meta">${d.c === 't' ? '<i class="tay">Tây</i>' : ''}${sv ? `<i>${sv}</i>` : ''}</span>
          <button class="sw" data-swap="${i}|${k}|${j}" aria-label="Đổi món ${esc(d.n)}" title="Đổi món khác">${swapIcon}</button></li>`;
      }).join('');
      const rice = hasRice(ids) ? `<li class="rice">Cơm trắng · ${fmtQty('gao', RICE * P, 'shop')} gạo</li>` : '';
      return `<div class="meal"><h4>${lab}<small>${nf(Math.round(mealN(ids)[0]))} kcal</small></h4><ul>${items}${rice}</ul></div>`;
    }).join('');
    return `<article class="day${i === todayIdx ? ' today' : ''}">
      <div class="dh"><h3>${DAYS[i]}</h3><span class="date">${dm(dateOf(i))}${i === todayIdx ? ' · hôm nay' : ''}</span>
      <span class="kc">${nf(Math.round(n[0]))} kcal · ${nf(Math.round(n[1]))} g đạm</span>
      <button class="ghost sm" data-reday="${i}">${swapIcon} Đổi cả ngày</button></div>
      <div class="meals">${meals || '<p class="empty">Chưa chọn bữa nào.</p>'}</div></article>`;
  }).join('');
}

/* ---------- đi chợ ---------- */
function shopping(days) {
  const P = people(), tot = {}, uses = {};
  days.forEach(i => MEALS.forEach(([k]) => {
    const ids = plan[i][k] || [], fs = factors(ids);
    ids.forEach((id, j) => BY[id].ing.forEach(([key, q]) => { tot[key] = (tot[key] || 0) + q * fs[j] * P; (uses[key] = uses[key] || new Set()).add(BY[id].n); }));
    if (hasRice(ids)) { tot.gao = (tot.gao || 0) + RICE * P; (uses.gao = uses.gao || new Set()).add('Cơm trắng'); }
  }));
  return { tot, uses };
}
function renderShop() {
  $('#sdays').innerHTML = DS.map((d, i) => `<button class="chip" data-sday="${i}" aria-pressed="${shopDays.includes(i)}">${d} <small>${dm(dateOf(i))}</small></button>`).join('');
  const { tot, uses } = shopping(shopDays);
  const keys = Object.keys(tot);
  const done = keys.filter(k => checked[k]).length;
  $('#sprog').textContent = shopDays.length ? `Đã mua ${done}/${keys.length} thứ · ${shopDays.length} ngày · ${heads()} người` : 'Chọn ít nhất một ngày';
  $('#sbar').style.width = keys.length ? (done / keys.length * 100) + '%' : '0';
  $('#slist').innerHTML = Object.entries(GROUPS).map(([g, gn]) => {
    const ks = keys.filter(k => INGS[k][1] === g).sort((a, b) => INGS[a][0].localeCompare(INGS[b][0], 'vi'));
    if (!ks.length) return '';
    return `<section class="grp g-${g}"><h3>${gn}<small>${ks.length}</small></h3><ul>${ks.map(k => {
      const u = [...uses[k]], more = u.length > 3 ? ` +${u.length - 3}` : '';
      return `<li class="${checked[k] ? 'got' : ''}"><label><input type="checkbox" class="buy" data-k="${k}" ${checked[k] ? 'checked' : ''}>
        <span class="nm">${esc(INGS[k][0])}<small>${esc(u.slice(0, 3).join(', '))}${more}</small></span></label><span class="q">${fmtQty(k, tot[k], 'shop')}</span></li>`;
    }).join('')}</ul></section>`;
  }).join('') || '<p class="empty">Chưa có nguyên liệu: hãy chọn ngày đi chợ.</p>';
}
$('#copy').addEventListener('click', async () => {
  const { tot } = shopping(shopDays);
  const lines = [`DANH SÁCH ĐI CHỢ (${shopDays.map(i => DS[i]).join(', ')}) · ${heads()} người`];
  Object.entries(GROUPS).forEach(([g, gn]) => {
    const ks = Object.keys(tot).filter(k => INGS[k][1] === g && !checked[k]);
    if (ks.length) { lines.push('', gn.toUpperCase()); ks.forEach(k => lines.push(`- ${INGS[k][0]}: ${fmtQty(k, tot[k], 'shop')}`)); }
  });
  const txt = lines.join('\n');
  try { await navigator.clipboard.writeText(txt); $('#copy').textContent = 'Đã chép'; }
  catch (e) { const ta = $('#copytxt'); ta.hidden = false; ta.value = txt; ta.select(); $('#copy').textContent = 'Chép thủ công ở ô dưới'; }
  setTimeout(() => $('#copy').textContent = 'Chép danh sách', 2200);
});
$('#uncheck').addEventListener('click', () => { checked = {}; save(); renderShop(); });

/* ---------- dinh dưỡng ---------- */
function renderNutr() {
  const T = S.kcal, rows = plan.map((_, i) => ({ i, n: dayN(i), v: dayVeg(i) }));
  const max = Math.max(T * 1.25, ...rows.map(r => r.n[0]));
  const avg = [0, 1, 2, 3].map(j => rows.reduce((s, r) => s + r.n[j], 0) / 7);
  const vAvg = rows.reduce((s, r) => s + r.v, 0) / 7;
  const pct = j => avg[j] * (j === 3 ? 9 : 4) / avg[0] * 100;
  const pc = pct(1), cc = pct(2), fc = pct(3);
  const ok = (v, lo, hi) => v < lo ? 'low' : v > hi ? 'high' : 'ok';
  $('#nsum').innerHTML = [
    ['Năng lượng TB', nf(Math.round(avg[0])) + ' kcal', `mục tiêu ${nf(T)} kcal`, ok(avg[0], T * 0.9, T * 1.1)],
    ['Chất đạm', nf(Math.round(avg[1])) + ' g', `${nf(pc, 0)}% năng lượng · nên 13–20%`, ok(pc, 13, 20)],
    ['Chất béo', nf(Math.round(avg[3])) + ' g', `${nf(fc, 0)}% năng lượng · nên 20–30%`, ok(fc, 20, 30)],
    ['Bột đường', nf(Math.round(avg[2])) + ' g', `${nf(cc, 0)}% năng lượng · nên 55–65%`, ok(cc, 55, 65)],
    ['Rau củ quả', nf(Math.round(vAvg)) + ' g', 'nên từ 400 g/ngày', vAvg >= 400 ? 'ok' : 'low']
  ].map(([a, b, c, s]) => `<div class="stat s-${s}"><span>${a}</span><b>${b}</b><small>${c}${s === 'low' ? ' · thấp' : s === 'high' ? ' · cao' : ' · đạt'}</small></div>`).join('');
  $('#nrows').innerHTML = rows.map(({ i, n, v }) => {
    const tot = n[1] * 4 + n[2] * 4 + n[3] * 9 || 1;
    return `<tr><td>${DAYS[i]}</td>
      <td class="barc"><div class="kbar"><i style="width:${n[0] / max * 100}%"></i><em style="left:${T / max * 100}%"></em></div></td>
      <td class="num">${nf(Math.round(n[0]))}</td><td class="num">${nf(Math.round(n[1]))}</td><td class="num">${nf(Math.round(n[2]))}</td><td class="num">${nf(Math.round(n[3]))}</td><td class="num">${nf(Math.round(v))}</td>
      <td class="barc"><div class="mbar"><i class="p" style="width:${n[1] * 4 / tot * 100}%"></i><i class="c" style="width:${n[2] * 4 / tot * 100}%"></i><i class="f" style="width:${n[3] * 9 / tot * 100}%"></i></div></td></tr>`;
  }).join('');
}

/* ---------- kho món ---------- */
function renderLib() {
  const types = [['all', 'Tất cả'], ...Object.entries(TYPES)];
  $('#ltypes').innerHTML = types.map(([k, n]) => `<button class="chip" data-lt="${k}" aria-pressed="${libType === k}">${n}</button>`).join('') +
    [['all', 'Việt + Tây'], ['v', 'Món Việt'], ['t', 'Món Tây']].map(([k, n]) => `<button class="chip alt" data-lc="${k}" aria-pressed="${libCui === k}">${n}</button>`).join('');
  const list = DISHES.filter(d => (libType === 'all' || d.t === libType) && (libCui === 'all' || d.c === libCui) &&
    (!libQ || d.n.toLowerCase().includes(libQ) || d.ing.some(([k]) => INGS[k][0].toLowerCase().includes(libQ))));
  $('#lcount').textContent = `${list.length} món`;
  $('#lgrid').innerHTML = list.map(d => {
    const n = dishN(d);
    return `<button class="card t-${d.t}" data-dish="${d.id}"><b>${esc(d.n)}</b>
      <span>${TYPES[d.t]}${d.c === 't' ? ' · Tây' : ''} · ${d.time} phút</span>
      <span>${nf(Math.round(n[0]))} kcal · ${nf(Math.round(n[1]))} g đạm / suất</span></button>`;
  }).join('') || '<p class="empty">Không tìm thấy món phù hợp.</p>';
}

/* ---------- công thức ---------- */
const dlg = $('#dlg');
function openDish(id, ctx) {
  const d = BY[id], P = people();
  let f = 1;
  if (ctx) f = factors(plan[ctx.i][ctx.k])[ctx.j];
  const mult = P * f, n = nutr(d.ing, f * S.portion), pl = plates();
  const serve = d.t === 'mot' ? `${heads()} bát/phần riêng` : d.t === 'trang' ? `${heads()} phần` :
    `chia ${pl} ${plateWord(d.t)}, mỗi ${plateWord(d.t)} cho ~${nf(heads() / pl, 1)} người`;
  const alts = ctx ? pool(d.t, ctx.k).filter(x => x.id !== d.id).sort((a, b) => a.n.localeCompare(b.n, 'vi')) : [];
  $('#dbody').innerHTML = `
    <header class="dhd t-${d.t}"><span class="kind">${TYPES[d.t]} · ${d.c === 't' ? 'Món Tây quen thuộc' : 'Món Việt'} · ${d.time} phút${d.cay ? ' · có ớt' : ''}</span>
      <h2 id="dtitle">${esc(d.n)}</h2>
      <p>${ctx ? `${DAYS[ctx.i]}, bữa ${MEALS.find(m => m[0] === ctx.k)[1].toLowerCase()} · ` : ''}Lượng cho <b>${heads()} người</b> (${nf(P, 1)} suất người lớn)${f < 1 ? `, đã giảm còn ${nf(f * 100)}% vì bữa có nhiều món cùng loại` : ''} · ${serve}</p></header>
    <div class="dgrid">
      <section><h3>Nguyên liệu</h3><ul class="ings">${d.ing.map(([k, q]) => `<li><span>${esc(INGS[k][0])}</span><b>${fmtQty(k, q * mult, 'recipe')}</b></li>`).join('')}</ul>
        <div class="nut"><b>Mỗi người lớn ăn khoảng</b><span>${nf(Math.round(n[0]))} kcal</span><span>${nf(Math.round(n[1]))} g đạm</span><span>${nf(Math.round(n[2]))} g bột đường</span><span>${nf(Math.round(n[3]))} g béo</span></div></section>
      <section><h3>Cách làm</h3><ol class="steps">${d.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
        ${d.tip ? `<p class="tip"><b>Mẹo:</b> ${esc(d.tip)}</p>` : ''}
        ${ctx && alts.length ? `<label class="alt">Thay bằng món khác<select id="altsel"><option value="">Chọn ${TYPES[d.t].toLowerCase()}…</option>${alts.map(a => `<option value="${a.id}">${esc(a.n)}${a.c === 't' ? ' (Tây)' : ''}</option>`).join('')}</select></label>` : ''}
      </section></div>`;
  const sel = $('#altsel');
  if (sel) sel.addEventListener('change', () => { if (sel.value) { swap(ctx.i, ctx.k, ctx.j, sel.value); openDish(sel.value, ctx); } });
  if (!dlg.open) { try { dlg.showModal(); } catch (e) { dlg.setAttribute('open', ''); } }
  $('#dbody').scrollTop = 0;
}
$('#dclose').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

/* ---------- điều hướng ---------- */
const VIEWS = ['thuc-don', 'di-cho', 'dinh-duong', 'mon-an'];
function route() {
  const v = VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'thuc-don';
  VIEWS.forEach(x => { $('#v-' + x).hidden = x !== v; });
  $$('.tabs a').forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === '#' + v ? 'page' : 'false'));
}
window.addEventListener('hashchange', route);

function render() {
  syncSettings();
  const parts = [`${heads()} người`, `${MEALS.filter(([k]) => S.meals[k]).length} bữa/ngày`];
  if (S.meals.trua) parts.push(`trưa ${S.count.trua} món`);
  if (S.meals.toi) parts.push(`tối ${S.count.toi} món`);
  $('#sum').textContent = parts.join(' · ');
  renderMenu(); renderShop(); renderNutr(); renderLib();
}

if (window.self === window.top) $('#print').hidden = false;
$('#print').addEventListener('click', () => window.print());
const mq = window.matchMedia('(min-width: 900px)');
const setOpen = () => { $('#setbox').open = mq.matches || $('#setbox').open; };
setOpen(); mq.addEventListener('change', setOpen);
route();
if (!plan) generate(); else render();
}
