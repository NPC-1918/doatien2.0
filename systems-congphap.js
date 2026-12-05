// HỆ THỐNG: công pháp. Mua ở Tàng Kinh Các, trang bị vào 8 ô (4 ô đầu mở sẵn, 4 ô phụ mở theo cảnh giới).
// Công pháp chia theo chủng tộc (Nhân / Yêu / Ma), có căn pháp riêng cho từng loại linh căn,
// và aura hiển thị theo chủng tộc + cảnh giới. Chỉ số cộng thêm được tính trong core-state.js (cpBonus).
import { state, cpState, getRace, getRoot } from './core-state.js';
import { REALMS } from './data-realms.js';
import {
  CONGPHAP, CONGPHAP_BY_ID, ELEM_ORDER, ELEM_NAME, TYPES, TYPE_NAME, SLOT_DEFS,
  RACES, RACE_NAME, RACE_ICON, CROSS_RACE_MUL, ROOT_CLASSES,
  effBonus, isCrossRace, bonusText, fallbackIconOf,
} from './data-congphap.js';
import { say, choices, renderHud, fmt } from './core-ui.js';
import { auraBadge } from './systems-aura.js';

// ---- CHỈNH GIÁ VÀ ĐIỀU KIỆN Ở ĐÂY ----
export const PRICE = [15, 90, 600, 4500, 35000]; // linh thạch theo phẩm ★1..★5
const SPECIAL_MUL = 4;                            // công pháp đặc biệt đắt gấp mấy lần
export const price = (c) => Math.round(
  PRICE[c.tier - 1] * (c.type === 'dacbiet' ? SPECIAL_MUL : 1) * (c.root ? ROOT_CLASSES[c.root].priceMul : 1));
// Cảnh giới tối thiểu để học: phẩm ★n cần cảnh giới thứ n-1 (Luyện Khí là 0)
export const reqRealm = (c) => Math.min(c.tier - 1, REALMS.length - 1);
// Chủng tộc nay đã random lúc tạo nhân vật (systems-char.js), nên mặc định không cho đổi. Đặt true để thử nghiệm.
const ALLOW_RACE_SWITCH = false;

const stars = (n) => '★'.repeat(n);
const owned = (id) => cpState().owned.includes(id);
const slotRealm = (s) => Math.min(s.unlock, REALMS.length - 1);
const slotOpen = (s) => state.realm >= slotRealm(s);

// Dùng cho sự kiện/phần thưởng: tặng công pháp. Trả false nếu id sai hoặc đã có.
export function learnCongPhap(id) {
  if (!CONGPHAP_BY_ID[id] || owned(id)) return false;
  cpState().owned.push(id);
  return true;
}

// Hiện aura + 8 ô công pháp (kèm icon) trong khung #stage
function showStage() {
  const box = document.getElementById('stage');
  if (!box) return;
  const wrap = document.createElement('div');
  wrap.style.cssText = 'padding:6px';
  const grid = document.createElement('div');
  grid.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:6px';
  SLOT_DEFS.forEach((s) => {
    const open = slotOpen(s);
    const c = open ? CONGPHAP_BY_ID[cpState().eq[s.id]] : null;
    const d = document.createElement('div');
    d.style.cssText = 'text-align:center;font-size:11px;line-height:1.25;opacity:' + (c ? 1 : 0.5);
    if (c) {
      const im = new Image();
      im.src = c.img; im.alt = c.name;
      im.style.cssText = 'width:100%;max-width:72px;border-radius:8px;display:block;margin:0 auto 2px';
      // Chưa có icon riêng (Yêu/Ma/Căn pháp): dùng icon dự phòng, nhuộm màu theo tộc
      im.onerror = () => {
        im.onerror = null;
        im.src = fallbackIconOf(c);
        if (c.race === 'yeu') im.style.filter = 'hue-rotate(90deg)';
        else if (c.race === 'ma') im.style.filter = 'hue-rotate(250deg) saturate(1.3)';
      };
      d.append(im, document.createTextNode(c.name));
    } else {
      d.textContent = open ? `${s.label}: trống` : `🔒 ${s.label} (${REALMS[slotRealm(s)].name})`;
    }
    grid.append(d);
  });
  wrap.append(auraBadge(getRace(), state.realm), grid);
  box.replaceChildren(wrap);
}

export function congPhap(done) {
  renderHud(); showStage();
  choices([
    { label: '🏯 Tàng Kinh Các (học công pháp)', fn: () => shop(done) },
    { label: '🎒 Trang bị / gỡ công pháp', fn: () => equip(done) },
    { label: `🧬 Chủng tộc: ${RACE_ICON[getRace()]} ${RACE_NAME[getRace()]}`, fn: () => raceMenu(done) },
    { label: '↩️ Quay lại', fn: done },
  ]);
}

// ---- CHỦNG TỘC ----
function raceMenu(done) {
  renderHud(); showStage();
  const lc = ROOT_CLASSES[getRoot()];
  say(`Chủng tộc quyết định aura và hệ số công pháp. Công pháp khác tộc chỉ nhận ${CROSS_RACE_MUL * 100}% chỉ số. Linh căn của bạn thuộc ${lc.name}.`);
  choices([
    ...(ALLOW_RACE_SWITCH ? RACES.map((r) => ({
      label: `${r === getRace() ? '✔ ' : ''}${RACE_ICON[r]} ${RACE_NAME[r]}`,
      fn: () => { state.race = r; say(`Bạn nay thuộc ${RACE_NAME[r]}.`, 'good'); congPhap(done); },
    })) : []),
    { label: '↩️ Quay lại', fn: () => congPhap(done) },
  ]);
}

// ---- MUA ----
function shop(done) {
  renderHud(); showStage();
  choices([
    ...RACES.map((r) => ({
      label: `${RACE_ICON[r]} ${RACE_NAME[r]}${r === getRace() ? ' (tộc của bạn)' : ''}`,
      fn: () => shopType(r, done),
    })),
    { label: `🌿 Căn pháp · ${ROOT_CLASSES[getRoot()].name}`, fn: () => shopRoot(done) },
    { label: '🌟 Đặc biệt', fn: () => shopList({ type: 'dacbiet' }, () => shop(done), done) },
    { label: '↩️ Quay lại', fn: () => congPhap(done) },
  ]);
}

function shopType(r, done) {
  renderHud();
  choices([
    ...TYPES.map((t) => ({ label: TYPE_NAME[t], fn: () => shopElem(r, t, done) })),
    { label: '↩️ Quay lại', fn: () => shop(done) },
  ]);
}

function shopElem(r, t, done) {
  renderHud();
  choices([
    ...ELEM_ORDER.map((e) => ({
      label: `${ELEM_NAME[e]} hệ`,
      fn: () => shopList({ race: r, type: t, elem: e }, () => shopElem(r, t, done), done),
    })),
    { label: '↩️ Quay lại', fn: () => shopType(r, done) },
  ]);
}

// Căn pháp: chỉ bán bộ của đúng loại linh căn mình đang có
function shopRoot(done) {
  renderHud();
  choices([
    ...TYPES.map((t) => ({
      label: `${TYPE_NAME[t]} · ${ROOT_CLASSES[getRoot()].name}`,
      fn: () => shopList({ root: getRoot(), type: t }, () => shopRoot(done), done),
    })),
    { label: '↩️ Quay lại', fn: () => shop(done) },
  ]);
}

// f: bộ lọc { race, type, elem, root }; back: hàm quay lại menu trước
function shopList(f, back, done) {
  const list = CONGPHAP.filter((c) =>
    (!f.race || c.race === f.race) && (!f.type || c.type === f.type) &&
    (!f.elem || c.elem === f.elem) && (!f.root || c.root === f.root));
  renderHud();
  choices([
    ...list.map((c) => {
      const lock = state.realm < reqRealm(c) ? ` 🔒 ${REALMS[reqRealm(c)].name}` : '';
      return {
        label: owned(c.id) ? `✔ ${c.name}` : `${stars(c.tier)} ${c.name} · ${fmt(price(c))} thạch${lock}`,
        fn: () => { buy(c); shopList(f, back, done); },
      };
    }),
    { label: '↩️ Quay lại', fn: back },
  ]);
}

function buy(c) {
  const eff = bonusText(effBonus(c, getRace()));
  const cross = isCrossRace(c, getRace()) ? ` Khác tộc nên chỉ nhận ${CROSS_RACE_MUL * 100}%: ${eff}.` : '';
  if (owned(c.id)) say(`${c.name}: ${c.desc}${cross}`);
  else if (state.realm < reqRealm(c)) say(`Cần đạt ${REALMS[reqRealm(c)].name} mới học được ${c.name}.`, 'warn');
  else if (state.stone < price(c)) say('Không đủ linh thạch.', 'warn');
  else {
    state.stone -= price(c);
    cpState().owned.push(c.id);
    say(`Học được ${c.name}. ${c.desc}${cross} Hãy trang bị để có hiệu lực.`, 'good');
  }
}

// ---- TRANG BỊ (8 ô) ----
function equip(done) {
  const cp = cpState();
  renderHud(); showStage();
  choices([
    ...SLOT_DEFS.map((s) => (slotOpen(s)
      ? { label: `${s.label}: ${CONGPHAP_BY_ID[cp.eq[s.id]]?.name || 'trống'}`, fn: () => pickSlot(s, done) }
      : {
        label: `🔒 ${s.label} (${REALMS[slotRealm(s)].name})`,
        fn: () => { say(`Ô ${s.label} mở khi đạt ${REALMS[slotRealm(s)].name}.`, 'warn'); equip(done); },
      })),
    { label: '↩️ Quay lại', fn: () => congPhap(done) },
  ]);
}

function pickSlot(s, done) {
  const cp = cpState(), race = getRace(), root = getRoot();
  // Không cho một công pháp chiếm hai ô; căn pháp sai linh căn thì ẩn đi
  const usedElsewhere = new Set(Object.entries(cp.eq).filter(([k]) => k !== s.id).map(([, v]) => v));
  const mine = cp.owned.map((id) => CONGPHAP_BY_ID[id])
    .filter((c) => c && c.type === s.type && (!c.root || c.root === root) && !usedElsewhere.has(c.id));
  if (!mine.length) { say(`Chưa có ${s.label.toLowerCase()} nào dùng được.`, 'warn'); return equip(done); }
  renderHud();
  const list = mine.map((c) => ({
    label: `${cp.eq[s.id] === c.id ? '✔ ' : ''}${stars(c.tier)} ${RACE_ICON[c.race]} ${c.name} ` +
      `(${bonusText(effBonus(c, race))}${isCrossRace(c, race) ? ` · khác tộc ×${CROSS_RACE_MUL}` : ''})`,
    fn: () => { cp.eq[s.id] = c.id; say(`Đã trang bị ${c.name}.`, 'good'); equip(done); },
  }));
  if (cp.eq[s.id]) list.push({ label: '✖ Gỡ ra', fn: () => { delete cp.eq[s.id]; say('Đã gỡ công pháp.'); equip(done); } });
  list.push({ label: '↩️ Quay lại', fn: () => equip(done) });
  choices(list);
}
