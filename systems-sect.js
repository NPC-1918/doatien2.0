// HỆ THỐNG: Tông môn (nhiệm vụ, mua linh thảo, tàng kinh các).
import { state, rand, advanceTime, weeklyGain } from './core-state.js';
import { HERB_PRICE } from './data-items.js';
import { say, choices, renderHud, fmt } from './core-ui.js';

export function sect(done) {
  const G = Math.pow(3, state.realm), price = HERB_PRICE * G * 5;
  renderHud();
  choices([
    { label: '📋 Nhiệm vụ tông môn (3 ngày)', fn: () => {
      advanceTime(3);
      const s = rand(10, 25) * G, c = rand(5, 12);
      state.stone += s; state.contrib += c;
      say(`Hoàn thành nhiệm vụ: linh thạch +${s}, cống hiến +${c}.`, 'good'); done();
    } },
    { label: `🌿 Mua 5 linh thảo (${fmt(price)} thạch)`, fn: () => {
      if (state.stone < price) say('Không đủ linh thạch.', 'warn');
      else { state.stone -= price; state.herb += 5; say('Mua 5 linh thảo.'); }
      done();
    } },
    { label: '📚 Tàng Kinh Các (20 cống hiến)', fn: () => {
      if (state.contrib < 20) say('Cống hiến chưa đủ 20.', 'warn');
      else { state.contrib -= 20; const g = weeklyGain() * 4; state.exp += g; say(`Đọc kinh thư, tu vi +${g}.`, 'good'); }
      done();
    } },
  ]);
}
