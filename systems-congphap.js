// HỆ THỐNG: công pháp. Mua ở Tàng Kinh Các, trang bị mỗi ô một cái (tâm pháp, công pháp, thủ pháp, đặc biệt).
// Chỉ số cộng thêm được tính trong core-state.js (cpBonus). Dữ liệu ở data-congphap.js.
import { state, cpState } from './core-state.js';
import { REALMS } from './data-realms.js';
import { CONGPHAP, CONGPHAP_BY_ID, ELEM_ORDER, ELEM_NAME, TYPES, TYPE_NAME, bonusText } from './data-congphap.js';
import { say, choices, renderHud, fmt } from './core-ui.js';

// ---- CHỈNH GIÁ VÀ ĐIỀU KIỆN Ở ĐÂY ----
export const PRICE = [15, 90, 600, 4500, 35000]; // linh thạch theo phẩm ★1..★5
const SPECIAL_MUL = 4;                            // công pháp đặc biệt đắt gấp mấy lần
export const price = (c) => PRICE[c.tier - 1] * (c.type === 'dacbiet' ? SPECIAL_MUL : 1);
// Cảnh giới tối thiểu để học: phẩm ★n cần cảnh giới thứ n-1 (Luyện Khí là 0)
export const reqRealm = (c) => Math.min(c.tier - 1, REALMS.length - 1);

const SLOTS = [...TYPES, 'dacbiet'];
const stars = (n) => '★'.repeat(n);
const owned = (id) => cpState().owned.includes(id);

// Dùng cho sự kiện/phần thưởng: tặng công pháp. Trả false nếu id sai hoặc đã có.
export function learnCongPhap(id) {
  if (!CONGPHAP_BY_ID[id] || owned(id)) return false;
  cpState().owned.push(id);
  return true;
}

// Hiện 4 ô công pháp đang trang bị (kèm icon) trong khung #stage
function showStage() {
  const box = document.getElementById('stage');
  if (!box) return;
  const wrap = document.createElement('div');
  wrap.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:6px';
  SLOTS.forEach((s) => {
    const c = CONGPHAP_BY_ID[cpState().eq[s]];
    const d = document.createElement('div');
    d.style.cssText = 'text-align:center;font-size:11px;line-height:1.25;opacity:' + (c ? 1 : 0.55);
    if (c) {
      const im = new Image();
      im.src = c.img; im.alt = c.name;
      im.style.cssText = 'width:100%;max-width:72px;border-radius:8px;display:block;margin:0 auto 2px';
      d.append(im, document.createTextNode(c.name));
    } else d.textContent = `${TYPE_NAME[s]}: trống`;
    wrap.append(d);
  });
  box.replaceChildren(wrap);
}

export function congPhap(done) {
  renderHud(); showStage();
  choices([
    { label: '🏯 Tàng Kinh Các (học công pháp)', fn: () => shop(done) },
    { label: '🎒 Trang bị / gỡ công pháp', fn: () => equip(done) },
    { label: '↩️ Quay lại', fn: done },
  ]);
}

// ---- MUA ----
function shop(done) {
  renderHud(); showStage();
  choices([
    ...TYPES.map((t) => ({ label: TYPE_NAME[t], fn: () => shopElem(t, done) })),
    { label: '🌟 Đặc biệt', fn: () => shopList('dacbiet', null, done) },
    { label: '↩️ Quay lại', fn: () => congPhap(done) },
  ]);
}

function shopElem(t, done) {
  renderHud();
  choices([
    ...ELEM_ORDER.map((e) => ({ label: `${ELEM_NAME[e]} hệ`, fn: () => shopList(t, e, done) })),
    { label: '↩️ Quay lại', fn: () => shop(done) },
  ]);
}

function shopList(t, e, done) {
  const list = CONGPHAP.filter((c) => c.type === t && (!e || c.elem === e));
  renderHud();
  choices([
    ...list.map((c) => {
      const lock = state.realm < reqRealm(c) ? ` 🔒 ${REALMS[reqRealm(c)].name}` : '';
      return {
        label: owned(c.id) ? `✔ ${c.name}` : `${stars(c.tier)} ${c.name} · ${fmt(price(c))} thạch${lock}`,
        fn: () => { buy(c); shopList(t, e, done); },
      };
    }),
    { label: '↩️ Quay lại', fn: () => (e ? shopElem(t, done) : shop(done)) },
  ]);
}

function buy(c) {
  if (owned(c.id)) say(`${c.name}: ${c.desc}`);
  else if (state.realm < reqRealm(c)) say(`Cần đạt ${REALMS[reqRealm(c)].name} mới học được ${c.name}.`, 'warn');
  else if (state.stone < price(c)) say('Không đủ linh thạch.', 'warn');
  else {
    state.stone -= price(c);
    cpState().owned.push(c.id);
    say(`Học được ${c.name}. ${c.desc} Hãy trang bị để có hiệu lực.`, 'good');
  }
}

// ---- TRANG BỊ ----
function equip(done) {
  const cp = cpState();
  renderHud(); showStage();
  choices([
    ...SLOTS.map((s) => ({
      label: `${TYPE_NAME[s]}: ${CONGPHAP_BY_ID[cp.eq[s]]?.name || 'trống'}`,
      fn: () => pickSlot(s, done),
    })),
    { label: '↩️ Quay lại', fn: () => congPhap(done) },
  ]);
}

function pickSlot(s, done) {
  const cp = cpState();
  const mine = cp.owned.map((id) => CONGPHAP_BY_ID[id]).filter((c) => c && c.type === s);
  if (!mine.length) { say(`Chưa học ${TYPE_NAME[s].toLowerCase()} nào.`, 'warn'); return equip(done); }
  renderHud();
  const list = mine.map((c) => ({
    label: `${cp.eq[s] === c.id ? '✔ ' : ''}${stars(c.tier)} ${c.name} (${bonusText(c.bonus)})`,
    fn: () => { cp.eq[s] = c.id; say(`Đã trang bị ${c.name}.`, 'good'); equip(done); },
  }));
  if (cp.eq[s]) list.push({ label: '✖ Gỡ ra', fn: () => { delete cp.eq[s]; say('Đã gỡ công pháp.'); equip(done); } });
  list.push({ label: '↩️ Quay lại', fn: () => equip(done) });
  choices(list);
}
