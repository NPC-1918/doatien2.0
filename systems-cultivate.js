// HỆ THỐNG: tu luyện theo thời gian thực (mỗi giây một nhịp) và đột phá.
import { state, pick, chance, heal, getMaxHp, advanceTime, getTraits, stat, getSense,
  cultivateRate, isBinhCanh, DAY_PER_SEC } from './core-state.js';
import { REALMS, expNeed } from './data-realms.js';
import { TAMMA } from './data-events.js';
import { say, choices, renderHud, setBg, fmt } from './core-ui.js';

const fmtRate = (n) => n.toLocaleString('vi-VN', { maximumFractionDigits: n < 10 ? 2 : 1 });

// Dòng trạng thái tu luyện (nằm trong khung #stage ở tab Tu luyện)
export function showCultLine() {
  const box = document.getElementById('stage');
  let d = document.getElementById('cult-line');
  if (!d) { d = document.createElement('div'); d.id = 'cult-line'; box.replaceChildren(d); }
  const full = state.exp >= expNeed(state.realm, state.stage);
  const rate = `${fmtRate(cultivateRate())} tu vi/giây`;
  d.className = isBinhCanh() ? 'bc' : '';
  d.textContent = full ? '✅ Tu vi đã đầy, hãy đột phá.'
    : `${state.cultivating ? '🧘 Đang tu luyện' : '💤 Đang nghỉ'} · ${rate}${isBinhCanh() ? ' · ⛰️ Bình cảnh' : ''}`;
}

// Mỗi giây gọi một lần (main.js). dt = số giây thật đã trôi. Trả true nếu vừa dừng tu luyện.
export function cultivateTick(dt, onStop) {
  if (!state.cultivating) return false;
  const battle = document.getElementById('battle');
  if (battle && !battle.hidden) return false;
  const need = expNeed(state.realm, state.stage);
  const stop = (why) => { state.cultivating = false; say(why, 'warn'); onStop(); return true; };
  if (state.exp >= need) { state.exp = need; return stop('Linh lực đã đầy, không thể tu thêm. Hãy đột phá.'); }

  const rate = cultivateRate();
  let g = rate * dt;
  if (chance((0.002 + stat('khivan') * 0.0006) * dt)) { g += rate * 20; say('Linh quang lóe lên, bạn ngộ đạo!', 'good'); }
  state.exp = Math.min(need, state.exp + g);   // đầy là đầy, phần dư bỏ đi

  // Thời gian game trôi theo: 5 giây = 1 ngày
  state.dayAcc = (state.dayAcc || 0) + DAY_PER_SEC * dt;
  let why = '';
  while (state.dayAcc >= 1 && !why) {
    state.dayAcc -= 1;
    advanceTime(1, true);
    heal(getMaxHp() * 0.004 * (0.7 + stat('khihuyet') * 0.06));
    if (state.hp < getMaxHp() * 0.15) why = 'Thân thể suy kiệt, buộc phải xuất quan.';
    else if (state.age >= state.lifespan) why = 'Thọ nguyên đã cạn.';
  }
  if (!why && state.exp >= need) why = isBinhCanh()
    ? 'Phá được bình cảnh, linh lực đã đầy. Hãy đột phá cảnh giới.' : 'Linh lực đầy tràn. Hãy đột phá.';
  renderHud();
  if (why) return stop(why);
  showCultLine();
  return false;
}

export function toggleCultivate(done) {
  if (!state.cultivating && state.exp >= expNeed(state.realm, state.stage)) {
    say('Linh lực đã đầy, không thể tu thêm. Hãy đột phá.', 'warn');
    return done();
  }
  state.cultivating = !state.cultivating;
  if (state.cultivating && isBinhCanh()) say('Gặp bình cảnh: tu vi tăng rất chậm, nên tìm đan dược hoặc cơ duyên.', 'warn');
  done();
}

export function breakthrough(done) {
  const need = expNeed(state.realm, state.stage);
  if (state.exp < need) {
    say(`Tu vi chưa đủ (${fmt(state.exp)}/${fmt(need)}).`, 'warn');
    return done();
  }
  state.cultivating = false;
  if (state.stage < 9) {
    state.exp = 0;
    state.stage++;
    heal(getMaxHp());
    say(`Đột phá thành công! Đạt ${REALMS[state.realm].name} tầng ${state.stage}.`, 'good');
    if (state.stage >= 9) say('Đã tới đỉnh phong, gặp bình cảnh: tu vi tăng rất chậm.', 'warn');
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
