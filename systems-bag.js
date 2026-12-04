// HỆ THỐNG: Túi đồ (xem hành trang, dùng đan dược).
import { state } from './core-state.js';
import { PILLS, TALISMANS, SWORDS } from './data-items.js';
import { usePill } from './systems-alchemy.js';
import { say, choices, fmt } from './core-ui.js';

export function bag(done) {
  const list = [{ label: '📦 Xem hành trang', fn: () => {
    say(`Kiếm: ${SWORDS[state.sword].name}. Linh thạch ${fmt(state.stone)}, linh thảo ${state.herb}, khoáng ${state.ore}.`);
    say('Bùa: ' + Object.keys(TALISMANS).map((k) => `${TALISMANS[k].name} x${state.tal[k]}`).join(', ') + '.');
    say('Linh thú: ' + (state.pets.length ? state.pets.map((p) => `${p.name} (+${p.bonus})`).join(', ') : 'chưa có') + '.');
  } }];
  ['hoi', 'tu', 'co'].forEach((k) => list.push({
    label: `${PILLS[k].name} (${state.pills[k]})`, disabled: !state.pills[k],
    fn: () => { say(usePill(k)); done(); },
  }));
  choices(list);
}
