// HỆ THỐNG: thám hiểm và chiến đấu.
import { state, rand, chance, heal, hurt, getMaxHp, getAtk, getDef, advanceTime, stat, getSense } from './core-state.js';
import { REALMS } from './data-realms.js';
import { EVENTS } from './data-events.js';
import { usePill } from './systems-alchemy.js';
import { say, choices, renderHud, clearStage, setBg } from './core-ui.js';
import { openBattle, syncBattle, act, closeBattle } from './systems-battle.js';

function weightedPick(list) {
  let r = Math.random() * list.reduce((s, e) => s + e.w, 0);
  for (const e of list) { r -= e.w; if (r <= 0) return e; }
  return list[0];
}

export function explore(done) {
  setBg('lichluyen');
  advanceTime(2);
  const ev = weightedPick(EVENTS);
  const S = Math.pow(5, state.realm), G = Math.pow(3, state.realm);
  const L = state.luck > 0 || chance((stat('khivan') - 5) * 0.04) ? 2 : 1;
  if (L > 1) { state.luck = 0; say('Cơ duyên hưng thịnh, thu hoạch gấp đôi!', 'good'); }
  say(ev.text);
  if (ev.herb)  { const n = rand(...ev.herb) * L; state.herb += n; say(`Linh thảo +${n}`, 'good'); }
  if (ev.stone) { const n = rand(...ev.stone) * G * L; state.stone += n; say(`Linh thạch +${n}`, 'good'); }
  if (ev.exp)   { const n = rand(...ev.exp) * S * L; state.exp += n; say(`Tu vi +${n}`, 'good'); }
  if (ev.hurtPct) {
    hurt(getMaxHp() * ev.hurtPct);
    say('Mất máu.', 'bad');
    if (state.hp <= 0) state.hp = 1;
  }
  if (ev.ore)   { const n = rand(...ev.ore) * L; state.ore += n; say(`Khoáng thạch +${n}`, 'good'); }
  if (ev.healPct) say(`Hồi ${heal(getMaxHp() * ev.healPct)} HP.`, 'good');
  if (ev.fight) return fight(done);
  done();
}

export function hunt(done) { advanceTime(3); fight(done); }

function fight(done) {
  setBg('lichluyen');
  const monsters = REALMS[state.realm].monsters;
  const top = Math.min(monsters.length - 1, Math.floor((state.stage - 1) / 3));
  const base = monsters[rand(0, top)];
  const foe = { ...base, cur: base.hp };
  openBattle(foe);
  say(`${foe.name} xuất hiện!`, 'warn');
  round(foe, done);
}

function round(foe, done) {
  renderHud();
  syncBattle();
  const list = [{ label: '⚔️ Tấn công', fn: () => attack(foe, done) }];
  if (state.pills.hoi > 0) {
    list.push({
      label: `💊 Hồi Khí Đan (${state.pills.hoi})`,
      fn: () => { say(usePill('hoi'), 'good'); act('heal'); foeTurn(foe, done); },
    });
  }
  if (state.tal.ward > 0) list.push({ label: `📜 Hộ Thân Phù (${state.tal.ward})`, fn: () => { state.tal.ward--; state.guard = 1; say('Phù quang bao phủ, đòn tới sẽ yếu đi.', 'good'); act('ward'); foeTurn(foe, done); } });
  if (state.tal.fire > 0) list.push({ label: `🔥 Hỏa Diễm Phù (${state.tal.fire})`, fn: () => { state.tal.fire--; strike(foe, done, 3); } });
  list.push({ label: '🏃 Bỏ chạy', fn: () => flee(foe, done) });
  choices(list);
}

function attack(foe, done) { strike(foe, done, 1); }

function strike(foe, done, mult) {
  const dmg = Math.max(1, Math.round((getAtk() * mult * rand(85, 115)) / 100));
  foe.cur = Math.max(0, foe.cur - dmg);
  say(`Bạn chém ${foe.name}, gây ${dmg} sát thương.`);
  act(mult > 1 ? 'fire' : 'slash', dmg, foe.cur);
  if (foe.cur <= 0) return win(foe, done);
  foeTurn(foe, done);
}

function foeTurn(foe, done) {
  // Thần thức cao thì nhìn thấu đòn đánh (tối đa né 30%)
  if (chance(Math.min(0.3, (getSense() - 3) * 0.015))) {
    say(`Thần thức cảnh báo, bạn né được đòn của ${foe.name}!`, 'good');
    act('dodge');
    state.guard = 0;
    return round(foe, done);
  }
  let dmg = Math.max(1, Math.round((foe.atk * rand(85, 115)) / 100 - getDef()));
  if (state.guard) { dmg = Math.ceil(dmg * 0.4); state.guard = 0; }
  hurt(dmg);
  say(`${foe.name} tấn công, bạn mất ${dmg} HP.`, 'bad');
  act('foe', dmg, state.hp);
  if (state.hp <= 0) return lose(done);
  round(foe, done);
}

function flee(foe, done) {
  if (chance(0.5)) {
    say('Bạn thoát được!', 'good');
    closeBattle();
    clearStage();
    renderHud();
    return done();
  }
  say('Chạy không thoát!', 'warn');
  foeTurn(foe, done);
}

function win(foe, done) {
  state.exp += foe.exp;
  state.stone += foe.stone;
  say(`Hạ gục ${foe.name}! Tu vi +${foe.exp}, linh thạch +${foe.stone}.`, 'good');
  if (chance(0.4)) { state.herb++; say('Nhặt được 1 linh thảo.', 'good'); }
  finish('CHIẾN THẮNG', done);
}

function lose(done) {
  say('Bạn trọng thương ngất đi. Tỉnh lại thì mất một nửa linh thạch, đã qua 30 ngày.', 'bad');
  state.stone = Math.floor(state.stone / 2);
  state.hp = Math.ceil(getMaxHp() * 0.3);
  advanceTime(30);
  finish('BẠI TRẬN', done);
}

// Giữ chiến trường lại để xem kết quả, bấm Tiếp tục mới rời đi
function finish(result, done) {
  renderHud();
  syncBattle(result);
  choices([{ label: '➡️ Tiếp tục', fn: done }]);
}
