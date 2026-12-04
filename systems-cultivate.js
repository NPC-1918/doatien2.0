// HỆ THỐNG: tu luyện (tính theo từng ngày) và đột phá.
import { state, pick, chance, heal, getMaxHp, advanceTime, dailyGain, getTraits, stat, getSense } from './core-state.js';
import { REALMS, expNeed } from './data-realms.js';
import { TAMMA } from './data-events.js';
import { say, choices, renderHud, setBg, fmt } from './core-ui.js';

// days = 7, 30 hoặc 365. Tự xuất quan khi chạm bình cảnh, thương nặng hoặc hết thọ.
export function cultivate(days, done) {
  const need = expNeed(state.realm, state.stage);
  if (state.exp >= need) {
    say('Đã chạm bình cảnh, tu thêm cũng vô ích. Hãy đột phá.', 'warn');
    return done();
  }
  const startExp = state.exp, startHp = state.hp;
  let spent = 0, why = '';
  while (spent < days && !why) {
    let g = dailyGain();
    if (chance(0.002 + stat('khivan') * 0.0006)) { g += dailyGain() * 20; say('Linh quang lóe lên, bạn ngộ đạo!', 'good'); }
    state.exp = Math.min(need, state.exp + g);
    advanceTime(1, true);
    heal(getMaxHp() * 0.004 * (0.7 + stat('khihuyet') * 0.06));
    spent++;
    if (state.exp >= need) why = 'Linh lực đầy tràn, đã chạm bình cảnh.';
    else if (state.hp < getMaxHp() * 0.15) why = 'Thân thể suy kiệt, buộc phải xuất quan.';
    else if (state.age >= state.lifespan) why = 'Thọ nguyên đã cạn.';
  }
  const d = Math.round(state.hp - startHp);
  say(`Tu luyện ${spent} ngày, tu vi +${fmt(state.exp - startExp)}${d ? `, HP ${d > 0 ? '+' : ''}${d}` : ''}.`);
  if (why) say(why, 'warn');
  if (state.mind < 40) say('Tâm cảnh bất ổn, hiệu suất giảm. Nên ra ngoài lịch luyện.', 'warn');
  done();
}

export function breakthrough(done) {
  const need = expNeed(state.realm, state.stage);
  if (state.exp < need) {
    say(`Tu vi chưa đủ (${Math.floor(state.exp)}/${need}).`, 'warn');
    return done();
  }
  if (state.stage < 9) {
    state.exp -= need;
    state.stage++;
    heal(getMaxHp());
    say(`Đột phá thành công! Đạt ${REALMS[state.realm].name} tầng ${state.stage}.`, 'good');
    return done();
  }
  if (state.realm >= REALMS.length - 1) {
    state.ascended = true;
    return done();
  }
  tamMa(done);
}

function tamMa(done) {
  setBg('tamma');
  const t = pick(TAMMA);
  say('Bạn bắt đầu đột phá cảnh giới... tâm ma xuất hiện!', 'warn');
  say(t.text);
  choices(t.options.map((o) => ({ label: o.label, fn: () => resolve(o.good, done) })));
}

function resolve(good, done) {
  const p = 0.55 + (state.ward ? 0.25 : 0) + (good ? 0.15 : -0.2) + (getTraits().linhcan.brk || 0) +
    (stat('cancot') - 5) * 0.015 + (stat('khivan') - 5) * 0.02 + (state.mind - 70) * 0.002 +
    Math.min(0.1, (getSense() - 5) * 0.01);
  state.ward = 0;
  if (chance(p)) {
    state.realm++;
    state.stage = 1;
    state.exp = 0;
    state.lifespan += 60;
    heal(getMaxHp());
    say(`Phá cảnh thành công! Bạn đã bước vào ${REALMS[state.realm].name}. Thọ nguyên tăng thêm 60 năm.`, 'good');
  } else {
    state.exp = Math.floor(state.exp * 0.5);
    state.hp = Math.max(1, Math.floor(state.hp * 0.5));
    say('Đột phá thất bại! Linh lực phản phệ, tu vi hao hụt một nửa.', 'bad');
  }
  done();
}
