// LÕI: chỉ số khởi đầu và các hàm tính toán dùng chung.
import { SWORDS } from './data-items.js';
import { WEATHERS } from './data-weather.js';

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
    ascended: false,
    weather: null,                      // { id, until }: thời tiết hiện tại và ngày kết thúc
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

export const getMaxHp = () => 100 + state.realm * 200 + (state.stage - 1) * 20;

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

export const getBaseAtk = () =>
  10 + state.realm * 60 + (state.stage - 1) * 4 + SWORDS[state.sword].atk +
  state.pets.reduce((s, p) => s + p.bonus, 0);
export const getBaseDef = () => 2 + state.realm * 12 + (state.stage - 1);
export const getAtk = () => Math.round(getBaseAtk() * mod('atk'));
export const getDef = () => Math.round(getBaseDef() * mod('def'));
export const expMod = () => mod('exp');

// Cấp của một nghệ: cứ 5 lần luyện lên 1 cấp
export const artLv = (k) => 1 + Math.floor(state.art[k] / 5);
export const weeklyGain = () => rand(8, 14) * Math.pow(5, state.realm);

export function heal(n) {
  const before = state.hp;
  state.hp = Math.min(getMaxHp(), state.hp + Math.round(n));
  return state.hp - before;
}
export function hurt(n) { state.hp = Math.max(0, state.hp - Math.round(n)); }
export function advanceTime(days) {
  // Thời tiết xấu bào mòn máu trong những ngày còn hiệu lực (không làm chết)
  const w = getWeather();
  if (w.dmg) {
    const n = Math.min(days, state.weather.until - state.day);
    state.hp = Math.max(1, state.hp - Math.round(getMaxHp() * w.dmg * n));
  }
  state.day += days;
  state.age = 16 + Math.floor(state.day / 365);
  getWeather();
}
