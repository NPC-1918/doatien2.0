// HỆ THỐNG: dùng đan dược và luyện đan.
import { state, chance, heal, getMaxHp, weeklyGain, artLv, getSense } from './core-state.js';
import { PILLS } from './data-items.js';
import { say, choices, renderHud } from './core-ui.js';

// Dùng 1 viên đan, trả về câu thông báo.
export function usePill(key) {
  const p = PILLS[key];
  if (!state.pills[key]) return 'Không còn đan dược này.';
  state.pills[key]--;
  if (key === 'hoi') return `Uống ${p.name}, hồi ${heal(getMaxHp() * 0.4)} HP.`;
  if (key === 'tu') {
    const g = weeklyGain() * 3;
    state.exp += g;
    return `Uống ${p.name}, tu vi +${g}.`;
  }
  state.ward = 1;
  return `Uống ${p.name}, lần đột phá cảnh giới tới sẽ dễ hơn.`;
}

// Luyện đan (nghệ 1). back = quay về menu Lục nghệ
export function alchemy(back) {
  renderHud();
  const list = ['hoi', 'tu', 'co'].map((k) => ({
    label: `${PILLS[k].name} (${PILLS[k].herb} thảo)`,
    fn: () => brew(k, back),
  }));
  list.push({ label: '↩️ Quay lại', fn: back });
  say(`Luyện đan cấp ${artLv('dan')}.`);
  choices(list);
}

function brew(key, back) {
  const p = PILLS[key];
  if (state.herb < p.herb) say(`Thiếu linh thảo (cần ${p.herb}).`, 'warn');
  else {
    state.herb -= p.herb;
    state.art.dan++;
    if (chance(Math.min(0.95, 0.7 + artLv('dan') * 0.03 + (getSense() - 5) * 0.01))) { state.pills[key]++; say(`Luyện thành 1 viên ${p.name}. ${p.desc}.`, 'good'); }
    else say('Đan lô nổ tung, luyện thất bại, mất hết linh thảo.', 'bad');
  }
  alchemy(back);
}
