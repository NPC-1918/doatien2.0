// HỆ THỐNG: chiến trường (model 2 bên, thanh máu, hiệu ứng đánh).
// Chỉ lo hiển thị; tính sát thương nằm ở systems-explore.js.
import { state, getMaxHp } from './core-state.js';
import { HEROES, MODELS } from './data-models.js';
import { fmt } from './core-ui.js';

const el = (id) => document.getElementById(id);
let foe = null, root = null, clock = 0, timers = [];

const later = (ms, fn) => timers.push(setTimeout(fn, ms));
const q = (s) => root.querySelector(s);

function setHp(side, cur, max) {
  q(`.${side} .fill`).style.width = Math.max(0, (cur / max) * 100) + '%';
  q(`.${side} .num`).textContent = `${fmt(cur)}/${fmt(max)}`;
}

export function openBattle(f) {
  closeBattle();
  foe = f;
  const m = MODELS[f.name] || { icon: '👾', aura: '#ff5555' };
  root = el('battle');
  const plate = (name) => `<div class="plate"><b>${name}</b><div class="hpbar"><i class="fill"></i><span class="num"></span></div></div>`;
  root.innerHTML = `
    <div class="fighter me">${plate('')}<div class="body"><img src="${HEROES[state.gender] || HEROES.nam}" alt=""></div></div>
    <div class="fighter enemy" style="--aura:${m.aura}">${plate('')}<div class="body">${
      m.img ? `<img src="${m.img}" alt="">` : `<span class="beast">${m.icon}</span>`}</div></div>
    <div class="banner" hidden></div>`;
  q('.me b').textContent = state.name;
  q('.enemy b').textContent = f.name;
  setHp('me', state.hp, getMaxHp());
  setHp('enemy', f.cur, f.hp);
  root.hidden = false;
  el('app').classList.add('fighting');
}

export function closeBattle() {
  timers.forEach(clearTimeout);
  timers = []; clock = 0; foe = null;
  el('choices').classList.remove('busy');
  el('battle').hidden = true;
  el('battle').replaceChildren();
  el('app').classList.remove('fighting');
}

function play(node, cls, ms) {
  node.classList.remove(cls);
  void node.offsetWidth; // khởi động lại hiệu ứng
  node.classList.add(cls);
  later(ms, () => node.classList.remove(cls));
}

function float(side, text, cls) {
  const n = document.createElement('div');
  n.className = 'float ' + cls;
  n.textContent = text;
  q('.' + side).appendChild(n);
  later(900, () => n.remove());
}

// kind: slash | fire | foe | heal | ward. Các đòn xếp hàng lần lượt.
export function act(kind, dmg, hpAfter) {
  if (!foe) return;
  const now = Date.now(), start = Math.max(now, clock);
  clock = start + 450;
  // khóa nút trong lúc đang diễn đòn
  el('choices').classList.add('busy');
  later(clock - now, () => { if (Date.now() >= clock - 20) el('choices').classList.remove('busy'); });
  const f = foe, hp = state.hp, max = getMaxHp();
  later(start - now, () => {
    if (kind === 'heal') { float('me', '💊 +HP', 'heal'); play(q('.me'), 'healing', 600); setHp('me', hp, max); return; }
    if (kind === 'dodge') { float('me', '👁️ Né', 'heal'); return; }
    if (kind === 'ward') { float('me', '🛡️ Hộ thân', 'heal'); play(q('.me'), 'warded', 900); return; }
    const mine = kind !== 'foe', from = mine ? 'me' : 'enemy', to = mine ? 'enemy' : 'me';
    play(q('.' + from), 'lunge', 400);
    later(170, () => {
      play(q('.' + to), 'hit', 400);
      play(q('.' + to), kind === 'fire' ? 'burn' : kind === 'foe' ? 'claw' : 'slashed', 450);
      float(to, '-' + fmt(dmg), kind === 'fire' ? 'fire' : mine ? 'dmg' : 'hurt');
      setHp(to, hpAfter, mine ? f.hp : max);
    });
  });
}

// Đồng bộ thanh máu sau khi diễn xong; result = chữ kết quả khi hết trận
export function syncBattle(result) {
  if (!foe) return;
  const f = foe;
  later(Math.max(0, clock - Date.now()), () => {
    if (!result) return;
    setHp('me', state.hp, getMaxHp());
    setHp('enemy', f.cur, f.hp);
    q(f.cur <= 0 ? '.enemy' : '.me').classList.add('down');
    const b = q('.banner');
    b.textContent = result;
    b.hidden = false;
  });
}
