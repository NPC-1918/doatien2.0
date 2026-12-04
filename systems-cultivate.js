// HỆ THỐNG: tu luyện và đột phá.
import { state, rand, pick, chance, weeklyGain, heal, getMaxHp, advanceTime, expMod } from './core-state.js';
import { REALMS, expNeed } from './data-realms.js';
import { TAMMA } from './data-events.js';
import { say, choices, renderHud, setBg } from './core-ui.js';

// days = 7 (tu luyện) hoặc 30 (bế quan)
export function cultivate(days, done) {
  let gain = Math.round((weeklyGain() * days) / 7 * (days > 7 ? 1.2 : 1) * expMod());
  if (chance(0.1)) { gain *= 2; say('Linh quang lóe lên, bạn ngộ đạo!', 'good'); }
  state.exp += gain;
  advanceTime(days);
  const h = heal(getMaxHp() * 0.05 * (days / 7));
  say(`Tu luyện ${days} ngày, tu vi +${gain}${h ? `, hồi ${h} HP` : ''}.`);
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
  const p = 0.6 + (state.ward ? 0.25 : 0) + (good ? 0.15 : -0.2);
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
