// HỆ THỐNG: chợ búa. Làng, trấn thành, chợ đen, tông môn (cống hiến, quyên góp), hội đấu giá.
// market(done) là tab Chợ trong main.js. sectHall(done) (cống hiến, quyên góp, đổi đồ) được systems-sect.js gọi cho tab Tông môn.
import { state, chance, rand, advanceTime, getSense, getRoot, cpState } from './core-state.js';
import { REALMS } from './data-realms.js';
import { TALISMANS, HERB_PRICE } from './data-items.js';
import {
  CONGPHAP, CONGPHAP_BY_ID, ELEM_ORDER, ELEM_NAME, TYPES, TYPE_NAME, RACE_ICON, ROOT_CLASSES,
} from './data-congphap.js';
import { price, reqRealm, learnCongPhap } from './systems-congphap.js';
import { say, choices, renderHud, fmt } from './core-ui.js';
import * as D from './data-market.js';

const G = () => Math.pow(3, state.realm);
const mk = () => (state.market ||= { auc: null, bm: null });
const stars = (n) => '★'.repeat(n);
const owned = (id) => cpState().owned.includes(id);

// ---- Số lượng giao dịch (bấm để đổi 1 / 5 / 10 / hết) ----
const QTYS = [1, 5, 10, 'all'];
let qi = 0;
const want = (have) => (QTYS[qi] === 'all' ? have : Math.min(QTYS[qi], have));
const qtyBtn = (again) => ({ label: `Số lượng: ${QTYS[qi] === 'all' ? 'hết' : '×' + QTYS[qi]} (bấm để đổi)`, fn: () => { qi = (qi + 1) % QTYS.length; again(); } });

// ---- Hàng hóa: linh thảo, khoáng, đan dược, bùa (bùa lấy từ TALISMANS) ----
function goods() {
  const list = [
    { id: 'herb', name: 'Linh thảo', base: HERB_PRICE, get: () => state.herb, add: (n) => { state.herb += n; } },
    { id: 'ore', name: 'Khoáng thạch', base: D.ORE_BASE, get: () => state.ore, add: (n) => { state.ore += n; } },
  ];
  for (const k of Object.keys(D.PILLS)) {
    list.push({ id: k, name: D.PILLS[k].name, base: D.PILLS[k].base,
      get: () => state.pills[k] || 0, add: (n) => { state.pills[k] = (state.pills[k] || 0) + n; } });
  }
  for (const k of Object.keys(TALISMANS)) {
    const t = TALISMANS[k];
    list.push({ id: 'tal_' + k, name: t.name, base: t.stone + t.herb * HERB_PRICE,
      get: () => state.tal[k] || 0, add: (n) => { state.tal[k] = (state.tal[k] || 0) + n; } });
  }
  return list;
}
const goodOf = (id) => goods().find((g) => g.id === id);

// Biến động giá theo tuần, cố định trong tuần nên không cần lưu
const hash = (s) => { let x = 2166136261; for (const c of s) { x ^= c.charCodeAt(0); x = Math.imul(x, 16777619); } return ((x >>> 0) % 1000) / 1000; };
const swing = (id, vid) => 1 - D.PRICE_SWING + 2 * D.PRICE_SWING * hash(`${id}|${vid}|${Math.floor(state.day / 7)}`);
const unit = (g, v, mode) => Math.max(1, Math.round(g.base * G() * swing(g.id, v.id) * (mode === 'buy' ? v.buy : v.sell)));
const arrow = (g, v) => (swing(g.id, v.id) > 1.1 ? ' ▲' : swing(g.id, v.id) < 0.9 ? ' ▼' : '');
const goodsOf = (v) => goods().filter((g) => !v.goods || v.goods.includes(g.id));

// ================= MENU CHÍNH =================
export function market(done) {
  renderHud();
  choices([
    ...['lang', 'thanh', 'choden'].map((id) => ({
      label: `${D.VENUES[id].icon} ${D.VENUES[id].name}${D.VENUES[id].days ? ` (${D.VENUES[id].days} ngày)` : ''}`,
      fn: () => enter(id, done),
    })),
    { label: '🏯 Tông môn (cống hiến, quyên góp)', fn: () => sectHall(() => market(done)) },
    { label: '🔨 Hội đấu giá', fn: () => auction(() => market(done)) },
    { label: '↩️ Quay lại', fn: done },
  ]);
}

function enter(vid, done) {
  const v = D.VENUES[vid];
  if (v.days) advanceTime(v.days);
  say(v.desc);
  if (vid === 'choden' && state.stone > 0 && chance(Math.max(0.02, D.ROB_BASE - (getSense() - 5) * 0.01))) {
    const loss = Math.floor(state.stone * D.ROB_LOSS);
    state.stone -= loss;
    say(`Trên đường vào chợ đen bị cướp mất ${fmt(loss)} linh thạch.`, 'bad');
  }
  venue(v, done);
}

function venue(v, done) {
  renderHud();
  const list = [
    { label: '🛒 Mua', fn: () => buyList(v, done) },
    { label: '💰 Bán', fn: () => sellList(v, done) },
  ];
  if (v.techSell) list.push({ label: '📖 Bán công pháp đã học', fn: () => sellTech(v, done) });
  if (v.id === 'choden') list.push({ label: '🕶️ Công pháp lưu hành', fn: () => bmList(v, done) });
  list.push({ label: '↩️ Rời đi', fn: () => market(done) });
  choices(list);
}

// ================= MUA / BÁN HÀNG =================
function buyList(v, done) {
  const again = () => buyList(v, done);
  renderHud();
  choices([
    qtyBtn(again),
    ...goodsOf(v).map((g) => ({
      label: `${g.name} · ${fmt(unit(g, v, 'buy'))} thạch${arrow(g, v)}`,
      fn: () => {
        const u = unit(g, v, 'buy'), afford = Math.floor(state.stone / u);
        const n = QTYS[qi] === 'all' ? afford : Math.min(QTYS[qi], afford);
        if (n < 1) say('Không đủ linh thạch.', 'warn');
        else { state.stone -= n * u; g.add(n); say(`Mua ${n} ${g.name}, tốn ${fmt(n * u)} thạch.`, 'good'); }
        again();
      },
    })),
    { label: '↩️ Quay lại', fn: () => venue(v, done) },
  ]);
}

function sellList(v, done) {
  const again = () => sellList(v, done);
  renderHud();
  choices([
    qtyBtn(again),
    ...goodsOf(v).filter((g) => g.get() > 0).map((g) => ({
      label: `${g.name} (có ${g.get()}) · ${fmt(unit(g, v, 'sell'))} thạch${arrow(g, v)}`,
      fn: () => {
        const n = want(g.get()), u = unit(g, v, 'sell');
        state.stone += n * u; g.add(-n);
        say(`Bán ${n} ${g.name}, thu ${fmt(n * u)} thạch.`, 'good');
        again();
      },
    })),
    { label: '↩️ Quay lại', fn: () => venue(v, done) },
  ]);
}

// Công pháp đã học mà đang không trang bị, giá cao trước (tối đa 12 món)
const sellable = () => {
  const worn = new Set(Object.values(cpState().eq));
  return cpState().owned.map((id) => CONGPHAP_BY_ID[id]).filter((c) => c && !worn.has(c.id))
    .sort((a, b) => price(b) - price(a)).slice(0, 12);
};
const dropTech = (c) => { const o = cpState().owned; o.splice(o.indexOf(c.id), 1); };

function sellTech(v, done) {
  const list = sellable();
  renderHud();
  if (!list.length) { say('Không có công pháp nào để bán (món đang trang bị không bán được).', 'warn'); return venue(v, done); }
  choices([
    ...list.map((c) => ({
      label: `${stars(c.tier)} ${RACE_ICON[c.race]} ${c.name} · ${fmt(Math.round(price(c) * v.techSell))} thạch`,
      fn: () => { const p = Math.round(price(c) * v.techSell); dropTech(c); state.stone += p; say(`Bán ${c.name}, thu ${fmt(p)} thạch.`, 'good'); sellTech(v, done); },
    })),
    { label: '↩️ Quay lại', fn: () => venue(v, done) },
  ]);
}

// ================= CHỢ ĐEN: CÔNG PHÁP LƯU HÀNH =================
function bmStock() {
  const m = mk(), wk = Math.floor(state.day / 7);
  if (!m.bm || m.bm.wk !== wk) {
    const pool = CONGPHAP.filter((c) => c.tier <= Math.min(5, state.realm + 3) && (!c.root || c.root === getRoot()) && !owned(c.id));
    const items = [];
    for (let i = 0; i < D.BM_ITEMS && pool.length; i++) {
      const c = pool.splice(rand(0, pool.length - 1), 1)[0];
      items.push({ id: c.id, cost: Math.round(price(c) * (0.55 + Math.random() * 0.5)), fake: chance(D.FAKE_CHANCE), sold: false });
    }
    m.bm = { wk, items };
  }
  return m.bm.items;
}

function bmList(v, done) {
  const items = bmStock();
  renderHud();
  say('Hàng chợ đen đổi mỗi tuần, giá hời nhưng không ai bảo đảm thật giả.');
  choices([
    ...items.map((it) => {
      const c = CONGPHAP_BY_ID[it.id];
      const lock = state.realm < reqRealm(c) ? ` 🔒 ${REALMS[reqRealm(c)].name}` : '';
      return {
        label: it.sold ? `✔ ${c.name}` : `${stars(c.tier)} ${RACE_ICON[c.race]} ${c.name} · ${fmt(it.cost)} thạch${lock}`,
        fn: () => {
          if (it.sold) say('Món này đã bán.');
          else if (state.realm < reqRealm(c)) say(`Cần đạt ${REALMS[reqRealm(c)].name} mới học được.`, 'warn');
          else if (state.stone < it.cost) say('Không đủ linh thạch.', 'warn');
          else {
            state.stone -= it.cost; it.sold = true;
            if (it.fake) say(`${c.name} là sách giả, bạn mất ${fmt(it.cost)} thạch.`, 'bad');
            else { learnCongPhap(c.id); say(`Học được ${c.name}. ${c.desc}`, 'good'); }
          }
          bmList(v, done);
        },
      };
    }),
    { label: '↩️ Quay lại', fn: () => venue(v, done) },
  ]);
}

// ================= TÔNG MÔN: CỐNG HIẾN, QUYÊN GÓP, ĐỔI ĐỒ =================
const contribOf = (g) => Math.max(1, Math.floor(g.base * G() * D.CONTRIB_PER_VALUE));
const exchCost = (g) => Math.max(1, Math.ceil(g.base * G() * D.SECT_EXCHANGE));
const techCost = (c) => Math.max(1, Math.ceil(price(c) * D.SECT_EXCHANGE));

export function sectHall(done) {
  renderHud();
  say(`Cống hiến hiện có: ${fmt(state.contrib)}.`);
  choices([
    { label: '📦 Cống hiến vật phẩm', fn: () => donateGoods(done) },
    { label: '💎 Quyên góp linh thạch', fn: () => donateStone(done) },
    { label: '🎁 Đổi vật phẩm', fn: () => exchangeGoods(done) },
    { label: '📖 Đổi công pháp', fn: () => exchangeTech(done) },
    { label: '↩️ Quay lại', fn: done },
  ]);
}

function donateGoods(done) {
  const again = () => donateGoods(done);
  renderHud();
  choices([
    qtyBtn(again),
    ...goods().filter((g) => g.get() > 0).map((g) => ({
      label: `${g.name} (có ${g.get()}) · +${fmt(contribOf(g))} cống hiến/cái`,
      fn: () => { const n = want(g.get()); g.add(-n); state.contrib += n * contribOf(g); say(`Cống hiến ${n} ${g.name}, nhận ${fmt(n * contribOf(g))} cống hiến.`, 'good'); again(); },
    })),
    { label: '↩️ Quay lại', fn: () => sectHall(done) },
  ]);
}

function donateStone(done) {
  renderHud();
  choices([
    ...[50, 500, D.BIG_DONATE].map((m) => {
      const a = m * G();
      return {
        label: `Quyên ${fmt(a)} thạch · +${fmt(Math.floor(a * D.CONTRIB_PER_STONE))} cống hiến${m === D.BIG_DONATE ? ' + khí vận' : ''}`,
        fn: () => {
          if (state.stone < a) say('Không đủ linh thạch.', 'warn');
          else {
            state.stone -= a; state.contrib += Math.floor(a * D.CONTRIB_PER_STONE);
            if (m === D.BIG_DONATE) { state.luck = 1; say('Chưởng môn khen ngợi, lần thám hiểm tới thu hoạch gấp đôi.', 'good'); }
            else say('Tông môn ghi nhận tấm lòng của bạn.', 'good');
          }
          donateStone(done);
        },
      };
    }),
    { label: '↩️ Quay lại', fn: () => sectHall(done) },
  ]);
}

function exchangeGoods(done) {
  renderHud();
  choices([
    ...goods().map((g) => ({
      label: `${g.name} · ${fmt(exchCost(g))} cống hiến`,
      fn: () => {
        if (state.contrib < exchCost(g)) say('Không đủ cống hiến.', 'warn');
        else { state.contrib -= exchCost(g); g.add(1); say(`Đổi được 1 ${g.name}.`, 'good'); }
        exchangeGoods(done);
      },
    })),
    { label: '↩️ Quay lại', fn: () => sectHall(done) },
  ]);
}

// Đổi công pháp: chỉ có Nhân tộc (công pháp chính phái) và căn pháp đúng linh căn của mình
function exchangeTech(done) {
  renderHud();
  choices([
    ...TYPES.map((t) => ({ label: TYPE_NAME[t], fn: () => exchangeElem(t, done) })),
    { label: '↩️ Quay lại', fn: () => sectHall(done) },
  ]);
}
function exchangeElem(t, done) {
  renderHud();
  choices([
    ...ELEM_ORDER.map((e) => ({ label: `${ELEM_NAME[e]} hệ`, fn: () => exchangeList((c) => c.race === 'nhan' && c.type === t && c.elem === e, () => exchangeElem(t, done)) })),
    { label: `🌿 Căn pháp · ${ROOT_CLASSES[getRoot()].name}`, fn: () => exchangeList((c) => c.root === getRoot() && c.type === t, () => exchangeElem(t, done)) },
    { label: '↩️ Quay lại', fn: () => exchangeTech(done) },
  ]);
}
function exchangeList(filter, back) {
  renderHud();
  choices([
    ...CONGPHAP.filter(filter).map((c) => {
      const lock = state.realm < reqRealm(c) ? ` 🔒 ${REALMS[reqRealm(c)].name}` : '';
      return {
        label: owned(c.id) ? `✔ ${c.name}` : `${stars(c.tier)} ${c.name} · ${fmt(techCost(c))} cống hiến${lock}`,
        fn: () => {
          if (owned(c.id)) say(`${c.name}: ${c.desc}`);
          else if (state.realm < reqRealm(c)) say(`Cần đạt ${REALMS[reqRealm(c)].name} mới học được.`, 'warn');
          else if (state.contrib < techCost(c)) say('Không đủ cống hiến.', 'warn');
          else { state.contrib -= techCost(c); learnCongPhap(c.id); say(`Học được ${c.name}. ${c.desc}`, 'good'); }
          exchangeList(filter, back);
        },
      };
    }),
    { label: '↩️ Quay lại', fn: back },
  ]);
}

// ================= HỘI ĐẤU GIÁ =================
const lotName = (l) => (l.kind === 'tech'
  ? `${stars(CONGPHAP_BY_ID[l.id].tier)} ${RACE_ICON[CONGPHAP_BY_ID[l.id].race]} ${CONGPHAP_BY_ID[l.id].name}`
  : `${goodOf(l.id).name} ×${l.qty}`);

function genAuction(no) {
  const lo = Math.min(5, state.realm + 1), hi = Math.min(5, state.realm + 2); // phẩm cao nhất học được trở lên
  const pool = CONGPHAP.filter((c) => c.tier >= lo && c.tier <= hi && (!c.root || c.root === getRoot()) && !owned(c.id));
  const lots = [];
  for (let i = 0; i < D.AUC_LOTS - 2 && pool.length; i++) {
    const c = pool.splice(rand(0, pool.length - 1), 1)[0];
    lots.push({ kind: 'tech', id: c.id, base: price(c) });
  }
  lots.push({ kind: 'good', id: 'ore', qty: 10, base: D.ORE_BASE * G() * 10 });
  lots.push({ kind: 'good', id: 'co', qty: 2, base: D.PILLS.co.base * G() * 2 });
  lots.forEach((l) => { l.start = Math.round(l.base * 0.6); l.aiMax = Math.round(l.base * (1 + Math.random() * 0.8)); l.sold = false; });
  return { no, lots };
}

export function auction(done) {
  const m = mk(), no = Math.floor(state.day / D.AUC_EVERY);
  renderHud();
  if (state.day % D.AUC_EVERY >= D.AUC_OPEN) {
    const wait = (no + 1) * D.AUC_EVERY - state.day;
    say(`Hội đấu giá đang đóng cửa. Phiên tới mở sau ${wait} ngày (mỗi ${D.AUC_EVERY} ngày mở ${D.AUC_OPEN} ngày).`);
    return choices([
      { label: `⏳ Đợi phiên tới (${wait} ngày)`, fn: () => { advanceTime(wait); auction(done); } },
      { label: '↩️ Quay lại', fn: done },
    ]);
  }
  if (!m.auc || m.auc.no !== no) m.auc = genAuction(no);
  choices([
    ...m.auc.lots.map((l, i) => ({
      label: l.sold ? `✔ ${lotName(l)} (đã chốt)` : `🔨 ${lotName(l)} · khởi giá ${fmt(l.start)}`,
      fn: () => {
        if (l.sold) { say('Lô này đã chốt.'); return auction(done); }
        if (l.kind === 'tech' && state.realm < reqRealm(CONGPHAP_BY_ID[l.id])) { say(`Cần đạt ${REALMS[reqRealm(CONGPHAP_BY_ID[l.id])].name} mới học được.`, 'warn'); return auction(done); }
        bidRound(l, l.start, true, done);
      },
    })),
    { label: '📦 Ký gửi vật phẩm', fn: () => consign(done) },
    { label: '📖 Ký gửi công pháp', fn: () => consignTech(done) },
    { label: '↩️ Quay lại', fn: done },
  ]);
}

// cur = giá cao nhất hiện tại. Lần đầu có thể trả đúng giá khởi điểm; sau đó phải cao hơn 10% (hoặc ép giá 30%).
function bidRound(lot, cur, first, done) {
  renderHud();
  say(`${lotName(lot)}: ${first ? 'khởi giá' : 'giá hiện tại'} ${fmt(cur)}.`);
  const ups = [first ? cur : Math.ceil(cur * 1.1), Math.ceil(cur * 1.3)];
  choices([
    ...ups.map((p, k) => ({
      label: `Ra giá ${fmt(p)}${k ? ' (ép giá)' : ''}`,
      fn: () => {
        if (state.stone < p) { say('Không đủ linh thạch.', 'warn'); return bidRound(lot, cur, first, done); }
        const counter = Math.ceil(p * 1.08);
        if (lot.aiMax < counter || (k && chance(0.3))) {
          state.stone -= p; lot.sold = true;
          if (lot.kind === 'tech') { learnCongPhap(lot.id); say(`Chốt ${fmt(p)} thạch, học được ${CONGPHAP_BY_ID[lot.id].name}.`, 'good'); }
          else { goodOf(lot.id).add(lot.qty); say(`Chốt ${fmt(p)} thạch, nhận ${lotName(lot)}.`, 'good'); }
          auction(done);
        } else { say(`Có người trả ${fmt(counter)}.`, 'warn'); bidRound(lot, counter, false, done); }
      },
    })),
    { label: '🚪 Bỏ cuộc', fn: () => auction(done) },
  ]);
}

// Ký gửi: bán qua đấu giá, giá thường cao hơn tiệm nhưng trừ phí, và có 10% không ai mua (đồ trả lại)
const consignPay = (base) => Math.round(base * (0.9 + Math.random() * 0.8) * (1 - D.AUC_FEE));

function consign(done) {
  const again = () => consign(done);
  renderHud();
  choices([
    qtyBtn(again),
    ...goods().filter((g) => g.get() > 0).map((g) => ({
      label: `${g.name} (có ${g.get()}) · ước ~${fmt(Math.round(g.base * G() * 1.3 * (1 - D.AUC_FEE)))}/cái`,
      fn: () => {
        const n = want(g.get());
        if (chance(0.1)) say('Không ai trả giá, đồ được trả lại.', 'warn');
        else { const p = consignPay(g.base * G() * n); g.add(-n); state.stone += p; say(`Ký gửi ${n} ${g.name}, thu ${fmt(p)} thạch (đã trừ phí).`, 'good'); }
        again();
      },
    })),
    { label: '↩️ Quay lại', fn: () => auction(done) },
  ]);
}

function consignTech(done) {
  const list = sellable();
  renderHud();
  if (!list.length) { say('Không có công pháp nào để ký gửi.', 'warn'); return auction(done); }
  choices([
    ...list.map((c) => ({
      label: `${stars(c.tier)} ${RACE_ICON[c.race]} ${c.name} · ước ~${fmt(Math.round(price(c) * 1.3 * (1 - D.AUC_FEE)))}`,
      fn: () => {
        if (chance(0.1)) say('Không ai trả giá, công pháp được trả lại.', 'warn');
        else { const p = consignPay(price(c)); dropTech(c); state.stone += p; say(`Ký gửi ${c.name}, thu ${fmt(p)} thạch (đã trừ phí).`, 'good'); }
        consignTech(done);
      },
    })),
    { label: '↩️ Quay lại', fn: () => auction(done) },
  ]);
}
