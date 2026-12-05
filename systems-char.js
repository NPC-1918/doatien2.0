// HỆ THỐNG: căn cơ (linh căn, thể chất, xuất thân, chỉ số).
import { state, rand, getTraits, getMaxHp, getSense, getRace } from './core-state.js';
import { LINH_CAN, THE_CHAT, XUAT_THAN, STATS } from './data-char.js';
import { RACE_ROLL, RACE_NAME, RACE_ICON } from './data-congphap.js';
import { AURA_RACE } from './systems-aura.js';
import { say, choices } from './core-ui.js';

function weighted(list) {
  let r = Math.random() * list.reduce((s, e) => s + e.w, 0);
  return list.find((e) => (r -= e.w) <= 0) || list[0];
}

export function rollChar() {
  const x = weighted(XUAT_THAN);
  const stats = {};
  Object.keys(STATS).forEach((k) => { stats[k] = Math.min(10, rand(2, 8) + (x.stat?.[k] || 0)); });
  return { linhcan: weighted(LINH_CAN).id, thechat: weighted(THE_CHAT).id, xuatthan: x.id, race: weighted(RACE_ROLL).id, ...stats };
}

function applyStart() {
  const x = getTraits().xuatthan;
  Object.entries(x.start || {}).forEach(([k, v]) => { state[k] += v; });
}

export function charLines() {
  const t = getTraits(), c = state.char;
  return [
    `Chủng tộc: ${RACE_ICON[getRace()]} ${RACE_NAME[getRace()]} (aura ${AURA_RACE[getRace()].name})`,
    `Linh căn: ${t.linhcan.name} (tu luyện x${t.linhcan.speed})`,
    `Thể chất: ${t.thechat.name}. ${t.thechat.desc}`,
    `Xuất thân: ${t.xuatthan.name}. ${t.xuatthan.desc}`,
    Object.keys(STATS).map((k) => k === 'thanthuc' ? `${STATS[k].name} ${getSense()}` : `${STATS[k].name} ${c[k]}/10`).join(' · '),
  ];
}

// Màn nhận căn cơ khi tạo nhân vật: random MỘT lần (linh căn, thể chất, xuất thân, chủng tộc, chỉ số), không được trắc lại.
// Tham số `left` giữ lại cho khớp chỗ gọi cũ trong main.js, không còn tác dụng.
export function chooseChar(done, left, keepLinhcan) {
  state.char = rollChar();
  state.race = state.char.race;                         // chủng tộc random cùng lượt (luân hồi cũng random lại)
  if (keepLinhcan) state.char.linhcan = keepLinhcan;   // luân hồi: giữ linh căn
  say('— Trắc linh thạch phát sáng —', 'title');
  charLines().forEach((l) => say(l));
  choices([
    { label: '✅ Nhận mệnh', fn: () => { applyStart(); state.hp = getMaxHp(); done(); } },
  ]);
}

// Bản lưu cũ chưa có căn cơ: cấp một lần, không cộng đồ khởi đầu
export function ensureChar() {
  if (state.char) {
    // bản lưu trước khi có Thần thức
    if (state.char.thanthuc === undefined) { state.char.thanthuc = rand(2, 8); say(`Thần thức của ngươi đã khai mở: ${getSense()}.`, 'good'); }
    return;
  }
  state.char = rollChar();
  state.race = state.char.race;
  say('Ngươi tĩnh tâm nội thị, nhận ra căn cơ của mình:', 'title');
  charLines().forEach((l) => say(l));
}
