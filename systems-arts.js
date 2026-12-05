// HỆ THỐNG: Lục nghệ (luyện đan ở systems-alchemy.js). Cứ 5 lần luyện lên 1 cấp, tỉ lệ thành công tăng.
import { state, chance, rand, pick, artLv, advanceTime, getSense } from './core-state.js';
import { TALISMANS, SWORDS } from './data-items.js';
import { REALMS } from './data-realms.js';
import { alchemy } from './systems-alchemy.js';
import { congPhap } from './systems-congphap.js';
import { say, choices, renderHud, fmt } from './core-ui.js';

const G = () => Math.pow(3, state.realm); // hệ số giá theo cảnh giới
const rate = (base, k) => Math.min(0.95, base + artLv(k) * 0.03 + (getSense() - 5) * 0.01);

export function arts(done) {
  renderHud();
  choices([
    { label: `🔥 Luyện đan (Lv${artLv('dan')})`, fn: () => alchemy(() => arts(done)) },
    { label: `📜 Luyện phù (Lv${artLv('phu')})`, fn: () => phu(done) },
    { label: `⚒️ Luyện khí (Lv${artLv('khi')})`, fn: () => khi(done) },
    { label: `🐺 Thuần hóa (Lv${artLv('thuan')})`, fn: () => thuan(done) },
    { label: `🔮 Toán (Lv${artLv('toan')})`, fn: () => toan(done) },
    { label: '📖 Công pháp', fn: () => congPhap(() => arts(done)) },
  ]);
}

function phu(done) {
  const list = Object.keys(TALISMANS).map((k) => {
    const t = TALISMANS[k], cost = t.stone * G();
    return { label: `${t.name} (${t.herb} thảo, ${fmt(cost)} thạch)`, fn: () => {
      if (state.herb < t.herb || state.stone < cost) say('Thiếu nguyên liệu.', 'warn');
      else {
        state.herb -= t.herb; state.stone -= cost; state.art.phu++;
        if (chance(rate(0.65, 'phu'))) { state.tal[k]++; say(`Vẽ thành ${t.name}. ${t.desc}.`, 'good'); }
        else say('Nét bút lệch, phù chú tan thành tro.', 'bad');
      }
      phu(done);
    } };
  });
  list.push({ label: '↩️ Quay lại', fn: () => arts(done) });
  renderHud(); choices(list);
}

function khi(done) {
  const next = SWORDS[state.sword + 1];
  renderHud();
  if (!next) { say('Bạn đã có thần kiếm tối cao.'); return arts(done); }
  choices([
    { label: `Rèn ${next.name} +${next.atk} ATK (${next.ore} khoáng, ${fmt(next.stone)} thạch)`, fn: () => {
      if (state.ore < next.ore || state.stone < next.stone) say('Thiếu khoáng thạch hoặc linh thạch.', 'warn');
      else {
        state.stone -= next.stone; state.art.khi++;
        if (chance(rate(0.7, 'khi'))) { state.ore -= next.ore; state.sword++; say(`Rèn thành ${next.name}!`, 'good'); }
        else { state.ore -= Math.floor(next.ore / 2); say('Kiếm phôi vỡ vụn, mất một nửa khoáng thạch.', 'bad'); }
      }
      khi(done);
    } },
    { label: '↩️ Quay lại', fn: () => arts(done) },
  ]);
}

function thuan(done) {
  renderHud();
  choices([
    { label: `Thuần hóa linh thú (3 thảo) · ${state.pets.length}/3`, fn: () => {
      if (state.herb < 3) say('Cần 3 linh thảo làm mồi.', 'warn');
      else {
        state.herb -= 3; state.art.thuan++;
        const ms = REALMS[state.realm].monsters, m = pick(ms.slice(0, Math.min(ms.length, 1 + Math.floor(state.stage / 4))));
        if (chance(rate(0.3, 'thuan'))) {
          const pet = { name: m.name, bonus: Math.round(m.atk * 0.4) };
          if (state.pets.length < 3) state.pets.push(pet);
          else { state.pets.sort((a, b) => a.bonus - b.bonus); if (state.pets[0].bonus < pet.bonus) state.pets[0] = pet; }
          say(`${m.name} nhận bạn làm chủ, sức công kích +${pet.bonus}.`, 'good');
        } else say(`${m.name} cắn mồi rồi bỏ chạy mất.`, 'bad');
      }
      thuan(done);
    } },
    { label: '↩️ Quay lại', fn: () => arts(done) },
  ]);
}

function toan(done) {
  const cost = 10 * G();
  renderHud();
  choices([
    { label: `Bói một quẻ (${fmt(cost)} thạch, 1 ngày)`, fn: () => {
      if (state.stone < cost) say('Không đủ linh thạch.', 'warn');
      else {
        state.stone -= cost; state.art.toan++; advanceTime(1);
        if (chance(rate(0.45, 'toan'))) { state.luck = 1; say('Quẻ Đại Cát! Lần thám hiểm tới thu hoạch gấp đôi.', 'good'); }
        else say('Quẻ Hung, thiên cơ khó lường. Không có gì xảy ra.', 'warn');
      }
      toan(done);
    } },
    { label: '↩️ Quay lại', fn: () => arts(done) },
  ]);
}
