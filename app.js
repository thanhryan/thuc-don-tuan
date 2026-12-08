{
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clone = o => JSON.parse(JSON.stringify(o));
const DAYS = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật'];
const DS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
const MEALS = [['sang', 'Sáng', 'b'], ['trua', 'Trưa', 'l'], ['toi', 'Tối', 'd']];
const MEAL_NAME = { sang: 'bữa sáng', trua: 'bữa trưa', toi: 'bữa tối' };
const PSHORT = { heo: 'Lợn', bo: 'Bò', ga: 'Gà', ca: 'Cá', hs: 'Hải sản', trung: 'Trứng', dau: 'Đậu phụ', chay: 'Không thịt' };
const THEMES = {
  'can-bang': ['Cân bằng, đủ loại', 'Xen kẽ đều lợn, gà, bò, cá, hải sản, trứng, đậu phụ.'],
  'theo-ngay': ['Mỗi ngày một loại thịt', 'Mỗi ngày có một loại thịt, cá chủ đạo (ngày gà, ngày cá…), mỗi bữa có một món mặn dùng loại đó.'],
  'ca-hs': ['Nhiều cá, hải sản', 'Ưu tiên cá, tôm, mực, ngao cho món mặn.'],
  'ga': ['Ưu tiên thịt gà', 'Món gà xuất hiện nhiều hơn.'],
  'it-do': ['Ít thịt đỏ', 'Hạn chế thịt lợn, bò; thay bằng gà, cá, trứng, đậu phụ.'],
  'thanh-dam': ['Thanh đạm: luộc, hấp', 'Ưu tiên món luộc, hấp; ít món chiên.'],
  'dam-da': ['Đậm đà: kho, rim, sốt', 'Ưu tiên món kho, rim, rang, sốt đưa cơm.'],
  'tu-chon': ['Tự chọn loại thịt', 'Chỉ ưu tiên các loại đạm bạn tích bên dưới.']
};
const BY = Object.fromEntries(DISHES.map(d => [d.id, d]));
const RICE = 80; // g gạo / khẩu phần người lớn cho bữa cơm
const KEY = 'thucdontuan.v1';
const cfg0 = () => ({ mot: false, man: 2, canh: 1, rau: 1 });
const DEF = {
  adults: 2, kids: 2, portion: 1, plates: 0,
  meals: { sang: true, trua: true, toi: true }, sang: 1, cfg: { trua: cfg0(), toi: cfg0() },
  gop: false, dessert: true, tay: 20, ex: { bo: false, heo: false, hs: false, ca: false, cay: false }, kcal: 2200,
  luoc: false,
  theme: 'can-bang', prefP: [], target: 'this'
};
const OLDMAP = { 1: [1, 0, 0, 0], 2: [0, 1, 1, 0], 3: [0, 1, 1, 1], 4: [0, 2, 1, 1], 5: [0, 2, 1, 2], 6: [0, 3, 1, 2] };

/* ---------- tuần ---------- */
const keyOf = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const parseKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const dm = d => String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0');
function monday() { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d; }
const THIS = keyOf(monday()), NEXT = keyOf(addDays(monday(), 7));
const weekLabel = k => `${dm(parseKey(k))} – ${dm(addDays(parseKey(k), 6))}`;

let S = clone(DEF), plan = null, planWeek = THIS, checked = {}, shopDays = [0, 1, 2, 3, 4, 5, 6], favs = {}, history = [];
let libType = 'all', libCui = 'all', libProt = 'all', libQ = '', fresh = false, flashKey = '';
const validPlan = p => Array.isArray(p) && p.length === 7 && p.every(d => d && MEALS.every(([k]) => Array.isArray(d[k]) && d[k].every(id => BY[id])));
try {
  const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
  if (raw) {
    const o = raw.S || {};
    S = Object.assign(S, o);
    S.meals = Object.assign({}, DEF.meals, o.meals); S.ex = Object.assign({}, DEF.ex, o.ex);
    ['noRepeat', 'balanceFat', 'vegSide', 'avoidPrev'].forEach(k => delete S[k]); // nay luôn áp dụng
    if (!o.cfg && o.count) { // chuyển cài đặt cũ (tổng số món) sang mặn/canh/rau
      ['trua', 'toi'].forEach(k => { const [m, a, b, c] = OLDMAP[o.count[k]] || OLDMAP[4]; S.cfg[k] = { mot: !!m, man: a, canh: b, rau: c }; });
      S.sang = o.count.sang || 1;
    }
    S.cfg = { trua: Object.assign(cfg0(), S.cfg && S.cfg.trua), toi: Object.assign(cfg0(), S.cfg && S.cfg.toi) };
    if (!THEMES[S.theme]) S.theme = 'can-bang';
    if (!Array.isArray(S.prefP)) S.prefP = [];
    delete S.count;
    if (validPlan(raw.plan)) { plan = raw.plan; planWeek = raw.planWeek || THIS; }
    checked = raw.checked || {};
    if (Array.isArray(raw.shopDays)) shopDays = raw.shopDays;
    favs = raw.favs || {};
    history = (raw.history || []).filter(h => h && h.wk && validPlan(h.plan));
  }
} catch (e) { }
function save() { try { localStorage.setItem(KEY, JSON.stringify({ S, plan, planWeek, checked, shopDays, favs, history })); } catch (e) { } }
function storeWeek(auto) { // lưu thực đơn đang có vào danh sách tuần đã lưu
  if (!plan) return;
  history = history.filter(h => h.wk !== planWeek);
  history.push({ wk: planWeek, at: Date.now(), auto: !!auto, plan: clone(plan) });
  history.sort((a, b) => b.wk.localeCompare(a.wk));
  history = history.slice(0, 12);
}
// thực đơn của tuần đã qua được tự lưu để tuần mới không trùng
if (plan && planWeek < THIS && !history.some(h => h.wk === planWeek)) { storeWeek(true); save(); }

const dateOf = i => addDays(parseKey(planWeek), i);
const todayIdx = () => planWeek === THIS ? (new Date().getDay() + 6) % 7 : -1;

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
const isVeg = key => INGS[key][1] === 'rau' && !['khoaitay', 'khoailang', 'nuocdua', 'traicay', 'chuoi'].includes(key);
const FAT = Object.fromEntries(DISHES.map(d => [d.id, dishN(d)[3]])); // g béo / suất
const VEGG = Object.fromEntries(DISHES.map(d => [d.id, d.ing.reduce((s, [k, q]) => s + (isVeg(k) ? grams(k, q) : 0), 0)]));
const oily = d => d.t !== 'trang' && (d.k === 'chien' || FAT[d.id] >= 22);
const light = d => d.k === 'luoc';
const hasMeat = d => d.meat.length > 0;
const protText = d => d.p[0] === 'chay' ? 'Không thịt, cá' : d.p.map(p => PROTS[p]).join(' + ');
const hasRice = ids => ids.some(id => ['man', 'canh', 'rau'].includes(BY[id].t));
function factors(ids) {
  const cnt = {};
  ids.forEach(id => { const t = BY[id].t; cnt[t] = (cnt[t] || 0) + 1; });
  return ids.map(id => {
    const t = BY[id].t, k = cnt[t];
    let f = (t === 'man' || t === 'rau' || t === 'canh') && k > 1 ? (1 + 0.05 * (k - 1)) / k : 1;
    if (t === 'canh' && S.gop && !cnt.rau) f *= 1.3; // canh rau thay luôn món rau
    return f;
  });
}
function mealN(ids) { // dinh dưỡng / 1 người lớn
  const fs = factors(ids), r = [0, 0, 0, 0];
  ids.forEach((id, j) => nutr(BY[id].ing, fs[j]).forEach((v, i) => r[i] += v));
  if (hasRice(ids)) nutr([['gao', RICE]]).forEach((v, i) => r[i] += v);
  return r.map(v => v * S.portion);
}
function dayN(i) { const r = [0, 0, 0, 0]; MEALS.forEach(([k]) => mealN(plan[i][k] || []).forEach((v, j) => r[j] += v)); return r; }
function dayVeg(i) {
  let g = 0;
  MEALS.forEach(([k]) => { const ids = plan[i][k] || [], fs = factors(ids); ids.forEach((id, j) => BY[id].ing.forEach(([key, q]) => { if (INGS[key][1] === 'rau' && !['khoaitay', 'khoailang', 'nuocdua'].includes(key)) g += grams(key, q) * fs[j]; })); });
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
  if (k === 'sang') return S.sang >= 2 ? ['mot', 'trang'] : ['mot'];
  const c = S.cfg[k];
  let s = c.mot ? ['mot'] : [...Array(c.man).fill('man'), ...Array(c.canh).fill('canh'), ...(S.gop ? [] : Array(c.rau).fill('rau'))];
  if (!s.length) s = ['man'];
  if (S.dessert) s.push('trang');
  return s;
}
const excluded = d => d.p.some(p => S.ex[p]) || (S.ex.cay && d.cay);
const letter = k => MEALS.find(m => m[0] === k)[2];
const pool = (t, k) => DISHES.filter(d => d.t === t && d.m.includes(letter(k)) && !excluded(d) && !(t === 'canh' && S.gop && VEGG[d.id] < 80));
function usage(skipMeal) { const u = {}; if (plan) plan.forEach(day => MEALS.forEach(([k]) => { if (k !== skipMeal) (day[k] || []).forEach(id => u[id] = (u[id] || 0) + 1); })); return u; }
const ORDER = DAYS.flatMap((_, i) => MEALS.map(([k]) => [i, k]));
function neighbors(i, k) { // bữa liền trước và liền sau (bỏ qua bữa trống)
  const at = i * 3 + MEALS.findIndex(m => m[0] === k), out = [];
  for (const dir of [-1, 1]) {
    for (let j = at + dir; j >= 0 && j < ORDER.length; j += dir) {
      const [a, b] = ORDER[j], ids = plan && plan[a] && plan[a][b];
      if (ids && ids.length) { out.push(...ids); break; }
    }
  }
  return out;
}
function prevWeek(target) { // tuần đã lưu gần nhất trước tuần đang lập
  return history.filter(h => h.wk < target).sort((a, b) => b.wk.localeCompare(a.wk))[0] || null;
}
function avoidMap(target) {
  const h = prevWeek(target), m = {};
  if (h) h.plan.forEach(day => MEALS.forEach(([k]) => day[k].forEach(id => { if (BY[id].t !== 'trang') m[id] = (m[id] || 0) + 1; })));
  return m;
}
// chủ đề ưu tiên một vài loại đạm: mỗi bữa nên có 1 món mặn thuộc loại đó
const themeProts = () => S.theme === 'ga' ? ['ga'] : S.theme === 'ca-hs' ? ['ca', 'hs'] : S.theme === 'tu-chon' ? S.prefP : [];
function themeScore(d, t, ctx) {
  if (t !== 'man' && t !== 'mot') return 0;
  const p = d.p[0], TP = themeProts();
  if (TP.length) {
    if (!TP.includes(p)) return S.theme === 'tu-chon' ? 8 : 0;
    const has = ctx.meal.some(id => (BY[id].t === 'man' || BY[id].t === 'mot') && TP.includes(BY[id].p[0]));
    return has ? -6 : -32;
  }
  switch (S.theme) {
    case 'it-do': return d.p.some(x => x === 'heo' || x === 'bo') ? 14 : 0;
    case 'thanh-dam': return light(d) ? -12 : oily(d) ? 10 : 0;
    case 'dam-da': return ['kho', 'rim', 'sot'].includes(d.k) ? -12 : 0;
    case 'theo-ngay': {
      if (!ctx.dayTheme) return 0;
      const has = ctx.meal.some(id => (BY[id].t === 'man' || BY[id].t === 'mot') && BY[id].p[0] === ctx.dayTheme);
      return p === ctx.dayTheme && !has ? -45 : 0;
    }
  }
  return 0;
}
function pick(t, k, ctx) {
  let c = pool(t, k).filter(d => !ctx.meal.includes(d.id) && d.id !== ctx.not);
  if (!c.length) c = pool(t, k).filter(d => d.id !== ctx.not);
  if (!c.length) return null;
  const wantTay = Math.random() * 100 < S.tay;
  const M = ctx.meal.map(id => BY[id]), N = ctx.near.map(id => BY[id]);
  const mealProts = M.filter(d => d.t !== 'trang' && d.t !== 'rau').map(d => d.p[0]);
  const mealFams = M.filter(d => d.t === 'man').map(d => d.k);
  const mealOily = M.some(oily);
  const meatCount = M.filter(hasMeat).length;
  const core = N.filter(d => d.t === 'man' || d.t === 'mot');
  const TP = themeProts(); // loại đạm theo chủ đề được phép lặp ở bữa kề nhau
  const nearProts = core.flatMap(d => d.p).filter(p => p !== 'chay' && !TP.includes(p));
  const nearFams = core.map(d => d.f);
  const avoid = ctx.avoid || {};
  const scored = c.map(d => {
    let s = (ctx.used[d.id] || 0) * 10 + Math.random() * 4;
    if (t !== 'trang') {
      const isTay = d.c === 't';
      if (S.tay === 0 && isTay) s += 100; else if (isTay !== wantTay) s += 6;
      if (avoid[d.id]) s += 22 + Math.min(3, avoid[d.id]) * 6; // đã ăn ở tuần đã lưu trước đó
    } else if (dishN(d)[0] > 150) s += 8; // ưu tiên trái cây, sữa chua
    if (favs[d.id]) s -= 14; // món yêu thích xuất hiện nhiều hơn
    const main = d.p[0];
    if (main !== 'chay') {
      if (mealProts.includes(main)) s += t === 'man' ? 25 : 8;
      if (ctx.day.includes(main)) s += 3;
    }
    if (k !== 'sang' && isMain(d)) { // bữa trưa, tối luôn có món thịt hoặc cá; mỗi ngày có ít nhất 1 món thịt
      const mains = M.filter(isMain);
      if (!d.meat.length && !mains.some(x => x.meat.length)) s += 60;
      if (ctx.needThit && !isThit(d) && !mains.some(isThit)) s += 50;
    }
    if (t === 'man' && mealFams.includes(d.k)) s += 8; // không 2 món kho / 2 món chiên trong một bữa
    {
      if (ctx.near.includes(d.id)) s += 40;
      if (t === 'man' || t === 'mot') {
        if (d.p.some(p => p !== 'chay' && nearProts.includes(p))) s += 30;
        if (nearFams.includes(d.f)) s += 10;
      }
    }
    if ((t === 'canh' || t === 'rau') && hasMeat(d)) s += meatCount >= 2 ? 90 : meatCount >= 1 ? 8 : 0; // đủ món thịt rồi thì canh, rau thuần rau
    if (t !== 'trang') {
      if (oily(d)) { s += 2; if (mealOily) s += 30; }
      else if (mealOily && light(d)) s -= 3;
    }
    if (S.luoc && light(d) && t !== 'trang') s -= 6;
    s += themeScore(d, t, ctx);
    return [s, d];
  }).sort((a, b) => a[0] - b[0]);
  return scored[0][1];
}
let AVOID = {};
const THIT = ['heo', 'ga', 'bo'];
const isMain = d => d.t === 'man' || d.t === 'mot';
const isThit = d => d.meat.some(p => THIT.includes(p));
// bữa trưa/tối này có phải "cơ hội cuối" để ngày có món thịt (lợn, gà, bò) không
function needThit(i, k) {
  if (k === 'sang') return false;
  const others = ['trua', 'toi'].filter(m => m !== k && S.meals[m]);
  if (others.some(m => (plan[i][m] || []).some(id => isMain(BY[id]) && isThit(BY[id])))) return false;
  return others.every(m => (plan[i][m] || []).length);
}
function fillMeal(i, k, used) {
  const ids = [];
  plan[i][k] = ids;
  if (!S.meals[k]) return;
  const day = MEALS.filter(([m]) => m !== k).flatMap(([m]) => (plan[i][m] || []).map(id => BY[id].p[0]));
  const near = neighbors(i, k);
  for (const t of slotsFor(k)) {
    const d = pick(t, k, { used, meal: ids, day, near, avoid: AVOID, dayTheme: plan[i].theme, needThit: needThit(i, k) });
    if (d) { ids.push(d.id); used[d.id] = (used[d.id] || 0) + 1; }
  }
}
function dayThemes() {
  const base = ['ga', 'ca', 'heo', 'hs', 'bo'].filter(p => !S.ex[p]);
  const off = Math.floor(Math.random() * base.length);
  return DAYS.map((_, i) => base[(i + off) % base.length]);
}
function generate() {
  const target = S.target === 'next' ? NEXT : THIS;
  let note = '';
  if (plan && planWeek !== target && !history.some(h => h.wk === planWeek)) { storeWeek(true); note = ` · đã tự lưu tuần ${weekLabel(planWeek)}`; }
  planWeek = target;
  AVOID = avoidMap(target);
  const used = {}, th = S.theme === 'theo-ngay' ? dayThemes() : null;
  plan = DAYS.map((_, i) => th ? { theme: th[i], sang: [], trua: [], toi: [] } : { sang: [], trua: [], toi: [] });
  plan.forEach((_, i) => MEALS.forEach(([k]) => fillMeal(i, k, used)));
  checked = {}; fresh = true; save(); render();
  return note;
}
function regenMeal(k) { // đổi cấu trúc một bữa: tạo lại bữa đó cả tuần, giữ các bữa khác
  if (!plan) return generate();
  AVOID = avoidMap(planWeek);
  const used = usage(k);
  plan.forEach((_, i) => fillMeal(i, k, used));
  save(); render();
}
function regenDay(i) {
  AVOID = avoidMap(planWeek);
  const used = usage();
  MEALS.forEach(([k]) => (plan[i][k] || []).forEach(id => used[id] = (used[id] || 0) + 2)); // tránh ra lại món cũ
  plan[i] = Object.assign({ sang: [], trua: [], toi: [] }, plan[i].theme ? { theme: plan[i].theme } : {});
  MEALS.forEach(([k]) => fillMeal(i, k, used));
  flashKey = 'day' + i; save(); render(); toast(`Đã đổi toàn bộ món ${DAYS[i]}`);
}
function swap(i, k, j, toId) {
  const ids = plan[i][k], cur = ids[j];
  let next = toId ? BY[toId] : null;
  if (!next) {
    const others = ids.filter((_, x) => x !== j);
    const day = MEALS.filter(([m]) => m !== k).flatMap(([m]) => (plan[i][m] || []).map(id => BY[id].p[0]));
    next = pick(BY[cur].t, k, { used: usage(), meal: others, day, near: neighbors(i, k), not: cur, avoid: avoidMap(planWeek), dayTheme: plan[i].theme, needThit: needThit(i, k) });
  }
  if (next) { ids[j] = next.id; flashKey = `${i}|${k}|${j}`; save(); render(); toast(`Đã đổi sang: ${next.n}`); }
}

/* ---------- thông báo, tải ---------- */
let toastT, toastFn = null;
function toast(msg, act, fn) {
  const t = $('#toast');
  $('#tmsg').textContent = msg;
  $('#tact').hidden = !act; $('#tact').textContent = act || ''; toastFn = fn || null;
  t.classList.add('show'); t.classList.toggle('act', !!act);
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), act ? 6000 : 2600);
}
$('#tact').addEventListener('click', () => { if (toastFn) toastFn(); $('#toast').classList.remove('show'); });
const mobile = window.matchMedia('(max-width: 899px)');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
function scrollToMenu() {
  const el = $('.content');
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 4, behavior: reduce.matches ? 'auto' : 'smooth' });
}
let busy = false;
function runGenerate() {
  if (busy) return;
  busy = true;
  $$('.genbtn').forEach(b => { b.disabled = true; b.classList.add('loading'); b.querySelector('.lbl').textContent = 'Đang tạo thực đơn…'; });
  setTimeout(() => {
    const note = generate();
    if (location.hash !== '#thuc-don') location.hash = '#thuc-don'; else route();
    if (mobile.matches) $('#setbox').open = false;
    $$('.genbtn').forEach(b => { b.classList.remove('loading'); b.classList.add('done'); b.querySelector('.lbl').textContent = 'Đã tạo xong'; });
    toast(`Đã tạo xong thực đơn tuần ${weekLabel(planWeek)} cho ${heads()} người${note}`);
    scrollToMenu();
    setTimeout(() => { $$('.genbtn').forEach(b => { b.disabled = false; b.classList.remove('done'); b.querySelector('.lbl').textContent = b.dataset.label; }); busy = false; }, 1500);
  }, 450);
}

/* ---------- cài đặt ---------- */
const swapIcon = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M4 8a6 6 0 0 1 10.5-3.5L16 6M16 2v4h-4M16 12a6 6 0 0 1-10.5 3.5L4 14M4 18v-4h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const bookIcon = '<svg class="bk" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const heart = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M10 17s-6.5-4-6.5-8.6A3.6 3.6 0 0 1 10 6a3.6 3.6 0 0 1 6.5 2.4C16.5 13 10 17 10 17z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>';
function structText(k) {
  if (!S.meals[k]) return 'không ăn';
  if (k === 'sang') return S.sang >= 2 ? 'món chính + đồ kèm' : '1 món chính';
  const c = S.cfg[k];
  if (c.mot) return 'một món: phở, bún, mì…';
  const parts = [c.man && c.man + ' mặn', c.canh && c.canh + (S.gop ? ' canh rau' : ' canh'), !S.gop && c.rau && c.rau + ' rau'].filter(Boolean);
  return (parts.join(' · ') || '1 mặn') + ' + cơm';
}
function syncSettings() {
  $('#adults').textContent = S.adults; $('#kids').textContent = S.kids; $('#c-sang').textContent = S.sang;
  MEALS.forEach(([k]) => { $('#m-' + k).checked = S.meals[k]; $('#box-' + k).classList.toggle('off', !S.meals[k]); $('#st-' + k).textContent = structText(k); });
  ['trua', 'toi'].forEach(k => {
    const c = S.cfg[k];
    $$(`#mode-${k} button`).forEach(b => b.setAttribute('aria-pressed', (b.dataset.mode === 'mot') === c.mot));
    $('#grp-' + k).hidden = c.mot;
    ['man', 'canh', 'rau'].forEach(f => $(`#c-${k}-${f}`).textContent = c[f]);
    $('#lab-canh-' + k).textContent = S.gop ? 'Canh rau' : 'Canh';
    $('#row-rau-' + k).hidden = S.gop;
  });
  $$('#portion button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === S.portion));
  $$('#weekSel button').forEach(b => b.setAttribute('aria-pressed', b.dataset.week === S.target));
  $('#wk-this').textContent = dm(parseKey(THIS)); $('#wk-next').textContent = dm(parseKey(NEXT));
  $('#plates').value = S.plates; $('#tay').value = S.tay; $('#tay-v').textContent = S.tay + '%';
  ['dessert', 'gop', 'luoc'].forEach(k => $('#' + k).checked = S[k]);
  $('#theme').value = S.theme; $('#themeNote').textContent = THEMES[S.theme][1];
  $('#prefbox').hidden = S.theme !== 'tu-chon';
  $$('#prefbox input').forEach(i => i.checked = S.prefP.includes(i.value));
  $('#kcal').value = S.kcal;
  Object.keys(S.ex).forEach(k => $('#ex-' + k).checked = S.ex[k]);
  const p = people();
  $('#ppl-note').textContent = `≈ ${nf(p, 1)} suất người lớn · tự động ${Math.max(1, Math.ceil(p / 5))} đĩa mỗi món`;
  const sum = [`${heads()} người`, ...MEALS.filter(([k]) => S.meals[k]).map(([k, lab]) => `${lab.toLowerCase()}: ${structText(k)}`)];
  if (S.theme !== 'can-bang') sum.push('chủ đề: ' + THEMES[S.theme][0].toLowerCase());
  $('#setsum').textContent = sum.join(' · ');
  $('#sum').textContent = sum.join(' · ');
}
function toggleFav(id) {
  if (favs[id]) delete favs[id]; else favs[id] = 1;
  save(); renderMenu(); renderLib();
  const b = $('#dfav'); if (b && b.dataset.fav === id) { b.setAttribute('aria-pressed', !!favs[id]); b.lastChild.textContent = favs[id] ? ' Đã thích' : ' Yêu thích'; }
  toast(favs[id] ? `Đã thêm vào yêu thích: ${BY[id].n}. Món này sẽ xuất hiện nhiều hơn.` : `Đã bỏ yêu thích: ${BY[id].n}`);
}
const LIM = { adults: [1, 30], kids: [0, 20], sang: [1, 2], man: [0, 3], canh: [0, 2], rau: [0, 3] };
document.addEventListener('click', e => {
  const st = e.target.closest('[data-step]');
  if (st) {
    const [k, d] = st.dataset.step.split(':');
    if (k === 'adults' || k === 'kids') { const [lo, hi] = LIM[k]; S[k] = Math.min(hi, Math.max(lo, S[k] + +d)); save(); render(); return; }
    if (k === 'sang') { const v = Math.min(2, Math.max(1, S.sang + +d)); if (v !== S.sang) { S.sang = v; regenMeal('sang'); toast('Đã cập nhật bữa sáng'); } return; }
    const [m, f] = k.split('.'), c = S.cfg[m], [lo, hi] = LIM[f], v = Math.min(hi, Math.max(lo, c[f] + +d));
    if (v === c[f]) return;
    const after = Object.assign({}, c, { [f]: v });
    if (after.man + after.canh + (S.gop ? 0 : after.rau) === 0) { toast('Mỗi bữa cần ít nhất 1 món'); return; }
    c[f] = v; regenMeal(m); toast(`Đã cập nhật ${MEAL_NAME[m]}: ${structText(m)}`);
    return;
  }
  const md = e.target.closest('[data-mode]');
  if (md) { const k = md.closest('.seg').id.slice(5); const mot = md.dataset.mode === 'mot'; if (S.cfg[k].mot !== mot) { S.cfg[k].mot = mot; regenMeal(k); toast(`Đã cập nhật ${MEAL_NAME[k]}: ${structText(k)}`); } return; }
  const wb = e.target.closest('[data-week]');
  if (wb) { S.target = wb.dataset.week; save(); syncSettings(); toast(`Bấm "Tạo thực đơn" để lập cho tuần ${weekLabel(S.target === 'next' ? NEXT : THIS)}`); return; }
  const pb = e.target.closest('#portion button');
  if (pb) { S.portion = +pb.dataset.v; save(); render(); return; }
  if (e.target.closest('.genbtn')) { runGenerate(); return; }
  if (e.target.closest('#openset')) { $('#setbox').open = true; window.scrollTo({ top: $('.panel').getBoundingClientRect().top + window.scrollY - 8, behavior: reduce.matches ? 'auto' : 'smooth' }); return; }
  const fv = e.target.closest('[data-fav]');
  if (fv) { toggleFav(fv.dataset.fav); return; }
  if (e.target.closest('#saveWeek')) {
    storeWeek(false); save(); renderMenu(); renderSaved();
    toast(`Đã lưu thực đơn tuần ${weekLabel(planWeek)}. Tuần sau sẽ tránh trùng các món này.`); return;
  }
  const ld = e.target.closest('[data-load]');
  if (ld) {
    const h = history.find(x => x.wk === ld.dataset.load); if (!h) return;
    const back = { plan: clone(plan), planWeek };
    plan = clone(h.plan); planWeek = h.wk; fresh = true; save(); render(); scrollToMenu();
    toast(`Đang xem thực đơn tuần ${weekLabel(h.wk)}`, 'Hoàn tác', () => { plan = back.plan; planWeek = back.planWeek; save(); render(); });
    return;
  }
  const dl = e.target.closest('[data-del]');
  if (dl) {
    const i = history.findIndex(x => x.wk === dl.dataset.del); if (i < 0) return;
    const [h] = history.splice(i, 1); save(); renderSaved(); renderMenu();
    toast(`Đã xóa thực đơn tuần ${weekLabel(h.wk)}`, 'Hoàn tác', () => { history.push(h); history.sort((a, b) => b.wk.localeCompare(a.wk)); save(); renderSaved(); renderMenu(); });
    return;
  }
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
  if (pr) { shopDays = pr.dataset.preset === 'TODAY' ? [Math.max(0, todayIdx())] : pr.dataset.preset.split(',').map(Number); save(); renderShop(); return; }
  const lt = e.target.closest('[data-lt]');
  if (lt) { libType = lt.dataset.lt; renderLib(); return; }
  const lc = e.target.closest('[data-lc]');
  if (lc) { libCui = lc.dataset.lc; renderLib(); return; }
  const lp = e.target.closest('[data-lp]');
  if (lp) { libProt = lp.dataset.lp; renderLib(); return; }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id && t.id.startsWith('m-')) { const k = t.id.slice(2); S.meals[k] = t.checked; regenMeal(k); toast(t.checked ? `Đã thêm ${MEAL_NAME[k]}` : `Đã bỏ ${MEAL_NAME[k]}`); return; }
  if (t.id && t.id.startsWith('ex-')) { S.ex[t.id.slice(3)] = t.checked; generate(); toast('Đã tạo lại thực đơn theo món kiêng'); return; }
  if (t.id === 'plates') { S.plates = +t.value; save(); render(); }
  if (t.id === 'tay') { S.tay = +t.value; generate(); toast(`Đã tạo lại với ${S.tay}% món Tây`); }
  if (t.id === 'dessert' || t.id === 'gop') {
    S[t.id] = t.checked;
    if (t.id === 'gop') ['trua', 'toi'].forEach(k => { if (t.checked && !S.cfg[k].canh && S.cfg[k].rau) S.cfg[k].canh = 1; });
    regenMeal('trua'); regenMeal('toi');
    toast(t.id === 'gop' ? (t.checked ? 'Đã gộp canh và rau thành món canh rau' : 'Đã tách canh và rau') : (t.checked ? 'Đã thêm tráng miệng' : 'Đã bỏ tráng miệng'));
  }
  if (t.id === 'luoc') { S[t.id] = t.checked; generate(); toast('Đã tạo lại thực đơn theo tùy chọn mới'); }
  if (t.id === 'theme') { S.theme = t.value; generate(); toast(`Đã tạo lại theo chủ đề: ${THEMES[S.theme][0]}`); }
  if (t.closest && t.closest('#prefbox')) { S.prefP = $$('#prefbox input').filter(i => i.checked).map(i => i.value); generate(); toast('Đã tạo lại theo loại thịt bạn chọn'); }
  if (t.id === 'kcal') { S.kcal = +t.value; save(); render(); }
  if (t.classList.contains('buy')) { checked[t.dataset.k] = t.checked; save(); renderShop(); }
});
$('#tay').addEventListener('input', e => { $('#tay-v').textContent = e.target.value + '%'; });
$('#libq').addEventListener('input', e => { libQ = e.target.value.trim().toLowerCase(); renderLib(); });
$$('.genbtn').forEach(b => b.dataset.label = b.querySelector('.lbl').textContent);
$('#theme').innerHTML = Object.entries(THEMES).map(([k, [n]]) => `<option value="${k}">${n}</option>`).join('');

/* ---------- thực đơn ---------- */
function tagsOf(d) {
  const showP = d.t === 'man' || d.t === 'mot' || ((d.t === 'canh' || d.t === 'rau') && hasMeat(d));
  return [showP ? `<i class="tg pr">${PSHORT[d.p[0]]}</i>` : '', d.c === 't' ? '<i class="tg tay">Tây</i>' : '', light(d) ? '<i class="tg lu">Luộc/hấp</i>' : '',
    oily(d) ? '<i class="tg oi">Nhiều dầu mỡ</i>' : '', favs[d.id] ? `<i class="tg fv" title="Món yêu thích">${heart}</i>` : ''].join('');
}
function renderMenu() {
  const P = people(), pl = plates();
  const avg = plan.reduce((s, _, i) => s + dayN(i)[0], 0) / 7;
  const total = plan.reduce((s, d) => s + MEALS.reduce((a, [k]) => a + (d[k] || []).length, 0), 0);
  const saved = history.some(h => h.wk === planWeek);
  const pw = prevWeek(planWeek);
  const am = pw ? avoidMap(planWeek) : {}, avoidN = Object.keys(am).length;
  const dup = new Set(plan.flatMap(d => MEALS.flatMap(([k]) => d[k])).filter(id => am[id])).size;
  const rel = planWeek === THIS ? 'tuần này' : planWeek === NEXT ? 'tuần sau' : planWeek < THIS ? 'tuần đã qua' : 'tuần khác';
  $('#wk').innerHTML = `<b>Tuần ${weekLabel(planWeek)} <small>(${rel})</small></b><span>${total} lượt món · ${heads()} người · mỗi món chia ${pl} đĩa/tô</span><span>Trung bình ${nf(Math.round(avg))} kcal / người lớn / ngày</span>`;
  $('#wkbar').innerHTML = `<button class="ghost sm" id="saveWeek">${saved ? 'Lưu lại' : 'Lưu'} thực đơn ${rel === 'tuần khác' ? 'này' : rel}</button>
    <span class="note">${saved ? 'Đã lưu. ' : ''}${pw ? `Đang tránh trùng với tuần ${weekLabel(pw.wk)}: ${dup ? `${dup}/${avoidN} món của tuần đó còn lặp lại` : 'không lặp món nào'}.` : saved ? 'Tuần sau sẽ tránh trùng các món này.' : 'Lưu thực đơn để tuần sau tránh trùng món.'}</span>`;
  $('#oldNote').hidden = planWeek >= THIS;
  $('#days').innerHTML = plan.map((day, i) => {
    const n = dayN(i);
    const meals = MEALS.filter(([k]) => S.meals[k]).map(([k, lab]) => {
      const ids = day[k] || [];
      const items = ids.map((id, j) => {
        const d = BY[id], key = `${i}|${k}|${j}`;
        const sv = d.t === 'mot' ? `${heads()} bát/phần` : d.t === 'trang' ? '' : `${pl} ${plateWord(d.t)}`;
        return `<li class="dish t-${d.t}${flashKey === key ? ' flash' : ''}"><span class="dot" aria-hidden="true"></span>
          <div class="dx"><button class="dn" data-open="${key}" aria-label="Xem cách nấu ${esc(d.n)}"><span>${esc(d.n)}</span>${bookIcon}</button>
          <span class="meta">${sv ? `<i>${sv}</i>` : ''}${tagsOf(d)}</span></div>
          <button class="sw" data-swap="${key}" aria-label="Đổi món ${esc(d.n)}" title="Đổi món khác">${swapIcon}</button></li>`;
      }).join('');
      const rice = hasRice(ids) ? `<li class="rice">Cơm trắng · ${fmtQty('gao', RICE * P, 'shop')} gạo</li>` : '';
      return `<div class="meal"><h4>${lab}<small>${nf(Math.round(mealN(ids)[0]))} kcal</small></h4><ul>${items}${rice}</ul></div>`;
    }).join('');
    return `<article class="day${i === todayIdx() ? ' today' : ''}${fresh ? ' fresh' : ''}${flashKey === 'day' + i ? ' flash' : ''}" style="--i:${i}">
      <div class="dh"><div class="dt"><h3>${DAYS[i]}</h3><span class="date">${dm(dateOf(i))}${i === todayIdx() ? ' · hôm nay' : ''}</span>${day.theme ? `<span class="dtheme">Ngày ${PROTS[day.theme].toLowerCase()}</span>` : ''}</div>
      <button class="ghost sm" data-reday="${i}">${swapIcon}<span>Đổi cả ngày</span></button>
      <span class="kc">${nf(Math.round(n[0]))} kcal · ${nf(Math.round(n[1]))} g đạm / người lớn</span></div>
      <div class="meals">${meals || '<p class="empty">Chưa chọn bữa nào.</p>'}</div></article>`;
  }).join('');
  fresh = false; flashKey = '';
  renderSaved();
}
function renderSaved() {
  const pw = prevWeek(planWeek);
  $('#savedList').innerHTML = history.length ? history.map(h => {
    const n = h.plan.reduce((s, d) => s + MEALS.reduce((a, [k]) => a + d[k].length, 0), 0);
    const at = new Date(h.at);
    const tags = [h.wk === planWeek ? '<i class="tg pr">đang mở</i>' : '', pw && pw.wk === h.wk ? '<i class="tg lu">đang dùng để tránh trùng</i>' : '', h.auto ? '<i class="tg">tự lưu</i>' : ''].join('');
    return `<li><div><b>Tuần ${weekLabel(h.wk)}</b><span class="meta">${n} lượt món · lưu ${dm(at)}${tags}</span></div>
      <span class="sbtn"><button class="ghost sm" data-load="${h.wk}">Xem lại</button><button class="ghost sm" data-del="${h.wk}" aria-label="Xóa thực đơn tuần ${weekLabel(h.wk)}">Xóa</button></span></li>`;
  }).join('') : '<li class="empty">Chưa lưu tuần nào. Bấm "Lưu thực đơn tuần này" ở trên.</li>';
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
  try { await navigator.clipboard.writeText(txt); toast('Đã chép danh sách đi chợ'); }
  catch (e) { const ta = $('#copytxt'); ta.hidden = false; ta.value = txt; ta.select(); toast('Chưa chép tự động được, hãy chép ở ô bên dưới'); }
});
$('#uncheck').addEventListener('click', () => { checked = {}; save(); renderShop(); toast('Đã bỏ hết đánh dấu'); });

/* ---------- dinh dưỡng ---------- */
function renderNutr() {
  const T = S.kcal, rows = plan.map((_, i) => ({ i, n: dayN(i), v: dayVeg(i) }));
  const max = Math.max(T * 1.25, ...rows.map(r => r.n[0]));
  const avg = [0, 1, 2, 3].map(j => rows.reduce((s, r) => s + r.n[j], 0) / 7);
  const vAvg = rows.reduce((s, r) => s + r.v, 0) / 7;
  const pct = j => avg[0] ? avg[j] * (j === 3 ? 9 : 4) / avg[0] * 100 : 0;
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
    return `<tr><td>${DS[i]}</td>
      <td class="barc"><div class="kbar"><i style="width:${n[0] / max * 100}%"></i><em style="left:${T / max * 100}%"></em></div></td>
      <td class="num">${nf(Math.round(n[0]))}</td><td class="num">${nf(Math.round(n[1]))}</td><td class="num">${nf(Math.round(n[2]))}</td><td class="num">${nf(Math.round(n[3]))}</td><td class="num">${nf(Math.round(v))}</td>
      <td class="barc"><div class="mbar"><i class="p" style="width:${n[1] * 4 / tot * 100}%"></i><i class="c" style="width:${n[2] * 4 / tot * 100}%"></i><i class="f" style="width:${n[3] * 9 / tot * 100}%"></i></div></td></tr>`;
  }).join('');
}

/* ---------- kho món ---------- */
function libMatch(d) {
  if (libType !== 'all' && !(d.t === libType || (libType === 'luoc' && light(d)))) return false;
  if (libCui !== 'all' && d.c !== libCui) return false;
  if (libProt === 'fav' && !favs[d.id]) return false;
  if (libProt === 'chay' && hasMeat(d)) return false;
  if (!['all', 'fav', 'chay'].includes(libProt) && !d.p.includes(libProt)) return false;
  return !libQ || d.n.toLowerCase().includes(libQ) || d.ing.some(([k]) => INGS[k][0].toLowerCase().includes(libQ));
}
function renderLib() {
  const nFav = Object.keys(favs).length;
  const types = [['all', 'Tất cả loại món'], ...Object.entries(TYPES), ['luoc', 'Luộc / hấp']];
  $('#ltypes').innerHTML = types.map(([k, n]) => `<button class="chip" data-lt="${k}" aria-pressed="${libType === k}">${n}</button>`).join('');
  const prots = [['all', 'Mọi loại đạm'], ['fav', `Yêu thích (${nFav})`], ['heo', 'Lợn'], ['ga', 'Gà'], ['bo', 'Bò'], ['ca', 'Cá'], ['hs', 'Hải sản'], ['trung', 'Trứng'], ['dau', 'Đậu phụ'], ['chay', 'Không thịt, cá']];
  $('#lprot').innerHTML = prots.map(([k, n]) => `<button class="chip${k === 'fav' ? ' favc' : ''}" data-lp="${k}" aria-pressed="${libProt === k}">${k === 'fav' ? heart : ''}${n}</button>`).join('');
  $('#lcui').innerHTML = [['all', 'Việt + Tây'], ['v', 'Món Việt'], ['t', 'Món Tây']].map(([k, n]) => `<button class="chip alt" data-lc="${k}" aria-pressed="${libCui === k}">${n}</button>`).join('');
  const list = DISHES.filter(libMatch);
  $('#lcount').textContent = `${list.length} món`;
  $('#lgrid').innerHTML = list.map(d => {
    const n = dishN(d);
    return `<div class="card t-${d.t}"><button class="cb" data-dish="${d.id}"><b>${esc(d.n)}</b>
      <span>${TYPES[d.t]}${d.c === 't' ? ' · Tây' : ''}${light(d) ? ' · luộc/hấp' : ''} · ${d.time} phút</span>
      <span class="cp">Đạm: ${protText(d)}</span>
      <span>${nf(Math.round(n[0]))} kcal · ${nf(Math.round(n[1]))} g đạm / suất</span></button>
      <button class="favb" data-fav="${d.id}" aria-pressed="${!!favs[d.id]}" aria-label="${favs[d.id] ? 'Bỏ yêu thích' : 'Yêu thích'} ${esc(d.n)}">${heart}</button></div>`;
  }).join('') || `<p class="empty">${libProt === 'fav' ? 'Chưa có món yêu thích. Bấm hình trái tim trên thẻ món để thêm.' : 'Không tìm thấy món phù hợp.'}</p>`;
}

/* ---------- công thức ---------- */
const dlg = $('#dlg');
function openDish(id, ctx) {
  const d = BY[id], P = people();
  const f = ctx ? factors(plan[ctx.i][ctx.k])[ctx.j] : 1;
  const mult = P * f, n = nutr(d.ing, f * S.portion), pl = plates();
  const serve = d.t === 'mot' ? `${heads()} bát/phần riêng` : d.t === 'trang' ? `${heads()} phần` :
    `chia ${pl} ${plateWord(d.t)}, mỗi ${plateWord(d.t)} cho khoảng ${nf(heads() / pl, 1)} người`;
  const note = f > 1 ? ', tăng lượng vì canh rau thay luôn món rau' : f < 1 ? `, còn ${nf(f * 100)}% vì bữa có nhiều món cùng loại` : '';
  $('#dbody').innerHTML = `
    <header class="dhd t-${d.t}"><span class="kind">${TYPES[d.t]} · ${d.c === 't' ? 'Món Tây quen thuộc' : 'Món Việt'} · ${d.time} phút${light(d) ? ' · luộc/hấp' : ''}${oily(d) ? ' · nhiều dầu mỡ' : ''}${d.cay ? ' · có ớt' : ''}</span>
      <h2 id="dtitle">${esc(d.n)}</h2>
      <p>Đạm chính: <b>${protText(d)}</b></p>
      <p>${ctx ? `${DAYS[ctx.i]}, ${MEAL_NAME[ctx.k]} · ` : ''}Lượng cho <b>${heads()} người</b> (${nf(P, 1)} suất người lớn)${note} · ${serve}</p>
      <button class="favd" id="dfav" data-fav="${d.id}" aria-pressed="${!!favs[d.id]}">${heart}<span>${favs[d.id] ? ' Đã thích' : ' Yêu thích'}</span></button></header>
    <div class="dgrid">
      <section><h3>Nguyên liệu</h3><ul class="ings">${d.ing.map(([k, q]) => `<li><span>${esc(INGS[k][0])}</span><b>${fmtQty(k, q * mult, 'recipe')}</b></li>`).join('')}</ul>
        <div class="nut"><b>Mỗi người lớn ăn khoảng</b><span>${nf(Math.round(n[0]))} kcal</span><span>${nf(Math.round(n[1]))} g đạm</span><span>${nf(Math.round(n[2]))} g bột đường</span><span>${nf(Math.round(n[3]))} g béo</span></div></section>
      <section><h3>Cách làm</h3><ol class="steps">${d.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
        ${d.tip ? `<p class="tip"><b>Mẹo:</b> ${esc(d.tip)}</p>` : ''}
      </section></div>`;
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

function render() { syncSettings(); renderMenu(); renderShop(); renderNutr(); renderLib(); }

if (window.self === window.top) $('#print').hidden = false;
$('#print').addEventListener('click', () => window.print());
const wide = window.matchMedia('(min-width: 900px)');
const setOpen = () => { if (wide.matches) $('#setbox').open = true; };
setOpen(); wide.addEventListener('change', setOpen);
route();
if (!plan) generate(); else render();
}
