// LÕI: chỉ số khởi đầu và các hàm tính toán dùng chung.
import { SWORDS } from './data-items.js';
import { WEATHERS } from './data-weather.js';
import { LINH_CAN, THE_CHAT, XUAT_THAN } from './data-char.js';
import { CONGPHAP_BY_ID, effBonus, rootClassOf } from './data-congphap.js';

export function newState(name, gender) {
  return {
    name: name || 'Vô Danh', gender: gender || 'nam',
    realm: 0, stage: 1, exp: 0, hp: 100,
    stone: 30, herb: 3, ore: 0, contrib: 0, sword: 0, ward: 0, guard: 0, luck: 0,
    day: 1, age: 16, lifespan: 80,
    pills: { hoi: 1, tu: 0, co: 0 },
    tal: { ward: 0, fire: 0 },          // bùa
    pets: [],                            // linh thú đã thuần hóa
    art: { dan: 0, phu: 0, khi: 0, thuan: 0, toan: 0 }, // số lần luyện từng nghệ
    cp: { owned: [], eq: {} },          // công pháp: đã học (id) và đang trang bị theo ô (8 ô: tam, cong, thu, dacbiet, tam2, cong2, thu2, dacbiet2)
    race: 'nhan',                       // chủng tộc: nhan | yeu | ma (quyết định aura và hệ số công pháp)
    ascended: false,
    char: null,                         // linh căn, thể chất, xuất thân, chỉ số
    mind: 100,                          // tâm cảnh 0-100
    weather: null,                      // { id, until }: thời tiết hiện tại và ngày kết thúc
    reborn: 0,                          // số lần luân hồi
    cultivating: false,                 // đang tu luyện theo thời gian thực
    dayAcc: 0,                          // phần ngày game tích lũy giữa các giây
  };
}

// state là một object cố định; setState ghi đè nội dung bên trong
export const state = newState();
export function setState(s) {
  Object.keys(state).forEach((k) => delete state[k]);
  Object.assign(state, s);
}

export const rand = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
export const pick = (arr) => arr[rand(0, arr.length - 1)];
export const chance = (p) => Math.random() < p;

// Căn cơ (xem data-char.js)
const find = (list, id, d) => list.find((x) => x.id === id) || list.find((x) => x.id === d);
export const getTraits = () => ({
  linhcan: find(LINH_CAN, state.char?.linhcan, 'tam'),
  thechat: find(THE_CHAT, state.char?.thechat, 'pham'),
  xuatthan: find(XUAT_THAN, state.char?.xuatthan, 'nong'),
});
export const stat = (k) => state.char?.[k] ?? 5;
// Thần thức mạnh thêm 3 điểm mỗi cảnh giới
export const getSense = () => stat('thanthuc') + state.realm * 3;
const body = (k) => getTraits().thechat[k] ?? 1;

// Công pháp (xem data-congphap.js). cpState tự tạo dữ liệu cho bản lưu cũ chưa có công pháp.
export const cpState = () => (state.cp ||= { owned: [], eq: {} });
// Chủng tộc và loại linh căn của nhân vật (bản lưu cũ chưa có race thì coi là Nhân)
export const getRace = () => state.race || 'nhan';
export const getRoot = () => rootClassOf(getTraits().linhcan);
// Tổng chỉ số k (tuvi, atk, def) của các công pháp đang trang bị.
// Khác tộc chỉ nhận một phần (effBonus); căn pháp sai linh căn thì không có hiệu lực.
export const cpBonus = (k) => Object.values(cpState().eq).reduce((s, id) => {
  const c = CONGPHAP_BY_ID[id];
  if (!c || (c.root && c.root !== getRoot())) return s;
  return s + (effBonus(c, getRace())[k] || 0);
}, 0);

export const getMaxHp = () => Math.round(
  (100 + state.realm * 200 + (state.stage - 1) * 20) * body('hp') * (0.85 + stat('khihuyet') * 0.03));

function rollWeather() {
  let r = Math.random() * WEATHERS.reduce((s, w) => s + w.w, 0);
  const w = WEATHERS.find((x) => (r -= x.w) <= 0) || WEATHERS[0];
  state.weather = { id: w.id, until: state.day + rand(...w.days) };
}
// Thời tiết hiện tại (tự đổi khi hết hạn)
export function getWeather() {
  if (!state.weather || state.day >= state.weather.until) rollWeather();
  return WEATHERS.find((w) => w.id === state.weather.id) || WEATHERS[0];
}
const mod = (k) => getWeather()[k] ?? 1;

export const getBaseAtk = () => Math.round(
  (10 + state.realm * 60 + (state.stage - 1) * 4 + SWORDS[state.sword].atk + cpBonus('atk') +
  state.pets.reduce((s, p) => s + p.bonus, 0)) * body('atk') * (getTraits().linhcan.atk ?? 1));
export const getBaseDef = () => Math.round(
  (2 + state.realm * 12 + (state.stage - 1)) * body('def') * (1 + cpBonus('def') / 100));
export const getAtk = () => Math.round(getBaseAtk() * mod('atk'));
export const getDef = () => Math.round(getBaseDef() * mod('def'));
export const expMod = () => mod('exp');

// Các hệ số tốc độ tu luyện (hiện trong bảng Thiên Cơ)
export function cultivateFactors() {
  const left = (state.lifespan - state.age) / state.lifespan;
  return [
    ['Linh căn', getTraits().linhcan.speed],
    ['Thể chất', body('speed')],
    ['Căn cốt', 0.75 + stat('cancot') * 0.05],
    ['Tâm cảnh', 0.5 + state.mind / 200],
    ['Thương thế', state.hp < getMaxHp() * 0.5 ? 0.7 : 1],
    ['Tuổi thọ', state.age < 30 ? 1.15 : left < 0.2 ? 0.7 : 1],
    ['Thời tiết', expMod()],
    ['Luân hồi', 1 + 0.1 * (state.reborn || 0)],
    ['Công pháp', 1 + cpBonus('tuvi') / 100],
  ];
}
// ---- TU LUYỆN THEO THỜI GIAN THỰC (chỉnh số ở đây) ----
export const BASE_RATE = 11;        // tu vi mỗi giây ở Luyện Khí (x5 mỗi cảnh giới)
export const BINH_CANH_RATE = 0.1;  // tu vi mỗi giây khi gặp bình cảnh (cũng x5 mỗi cảnh giới)
export const DAY_PER_SEC = 0.2;     // 1 giây thật = 0.2 ngày trong game (5 giây = 1 ngày)
// Bình cảnh: tầng 9 (đỉnh phong), chỉ còn chờ phá cảnh giới nên tu vi tăng rất chậm
export const isBinhCanh = () => state.stage >= 9;
export const cultivateRate = () => cultivateFactors().reduce(
  (v, f) => v * f[1], (isBinhCanh() ? BINH_CANH_RATE : BASE_RATE) * Math.pow(5, state.realm));

// Tu vi nhận mỗi ngày (bản cũ, không còn dùng cho tu luyện): trung bình 11 mỗi tuần ở Luyện Khí, x5 mỗi cảnh giới
export const dailyGain = () =>
  cultivateFactors().reduce((v, f) => v * f[1], (11 / 7) * Math.pow(5, state.realm) * (0.85 + Math.random() * 0.3));

// Cấp của một nghệ: cứ 5 lần luyện lên 1 cấp
export const artLv = (k) => 1 + Math.floor(state.art[k] / 5);
export const weeklyGain = () => rand(8, 14) * Math.pow(5, state.realm);

export function heal(n) {
  const before = state.hp;
  state.hp = Math.min(getMaxHp(), state.hp + Math.round(n));
  return state.hp - before;
}
export function hurt(n) { state.hp = Math.max(0, state.hp - Math.round(n)); }
export function advanceTime(days, secluded) {
  // Ngồi lâu thì tâm cảnh giảm, ra ngoài thì hồi lại
  state.mind = Math.max(0, Math.min(100, state.mind + days * (secluded ? -0.25 * Math.max(0.4, 1 - (getSense() - 5) * 0.05) : 4)));
  // Thời tiết xấu bào mòn máu trong những ngày còn hiệu lực (không làm chết)
  const w = getWeather();
  if (w.dmg && !getTraits().thechat.antiWeather) {
    const n = Math.min(days, state.weather.until - state.day);
    state.hp = Math.max(1, state.hp - getMaxHp() * w.dmg * n);
  }
  state.day += days;
  state.age = 16 + Math.floor(state.day / 365);
  getWeather();
}
