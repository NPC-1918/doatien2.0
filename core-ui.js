// LÕI: giao diện (thanh trạng thái, ảnh cảnh, lời kể, nút, tab).
import { state, getMaxHp } from './core-state.js';
import { REALMS, expNeed } from './data-realms.js';
import { IMAGES, FOCUS, EMBED } from './data-assets.js';

const el = (id) => document.getElementById(id);
function make(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}
export const fmt = (n) => Math.floor(n).toLocaleString('vi-VN');

function bar(cls, label, value, max) {
  const wrap = make('div', 'bar ' + cls);
  const fill = make('div', 'bar-fill');
  fill.style.width = Math.max(0, Math.min(100, (value / max) * 100)) + '%';
  wrap.append(fill, make('span', 'bar-label', label));
  return wrap;
}

export function renderHud() {
  const max = getMaxHp(), need = expNeed(state.realm, state.stage);
  el('hud').replaceChildren(
    make('div', 'hud-title', `${state.name} · ${REALMS[state.realm].name} tầng ${state.stage}`),
    bar('hp', `HP ${fmt(state.hp)}/${fmt(max)}`, state.hp, max),
    bar('exp', `Tu vi ${fmt(state.exp)}/${fmt(need)}`, state.exp, need),
    make('div', 'hud-line',
      `💎${fmt(state.stone)} 🌿${state.herb} ⛏${state.ore} 🏅${state.contrib} · ${state.age}/${state.lifespan} tuổi`)
  );
}

export function say(text, cls) {
  const story = el('story');
  story.appendChild(make('p', cls, text));
  while (story.children.length > 40) story.removeChild(story.firstChild);
  story.scrollTop = story.scrollHeight;
}
export function clearStory() { el('story').replaceChildren(); }

export function choices(list) {
  const box = el('choices');
  box.replaceChildren();
  list.forEach((c) => {
    const b = make('button', '', c.label);
    b.type = 'button';
    if (c.disabled) b.disabled = true;
    b.onclick = c.fn;
    box.appendChild(b);
  });
}

// Thanh 5 tab ở dưới cùng
export function renderTabs(tabs, active, onPick) {
  el('tabs').replaceChildren(...tabs.map((t) => {
    const b = make('button', t.id === active ? 'on' : '');
    b.append(make('span', 'seal', t.seal), make('span', 'name', t.label));
    b.type = 'button';
    b.onclick = () => onPick(t.id);
    return b;
  }));
}

export function clearStage() { el('stage').replaceChildren(); }

// Ô nhập đạo hiệu (không dùng prompt để chạy được mọi nơi)
export function askName(cb) {
  const i = make('input'); i.placeholder = 'Đạo hiệu của bạn'; i.maxLength = 20;
  const b = make('button', '', 'Xác nhận'); b.type = 'button';
  b.onclick = () => { clearStage(); cb(i.value.trim()); };
  el('stage').replaceChildren(i, b);
}

// key: tuluyen | lichluyen | tongmon | lucnghe
export function setBg(key) {
  // Tâm ma dùng ảnh động phủ phủ sắc đỏ (trước đây thiếu ảnh nên báo lỗi "undefined")
  el('scene').classList.toggle('tamma', key === 'tamma');
  if (key === 'tamma') key = 'tuluyen';
  const name = key === 'tuluyen' ? (state.gender === 'nu' ? IMAGES.tuluyen_nu : IMAGES.tuluyen_nam) : IMAGES[key];
  const src = EMBED[name] || name;
  const img = el('scene-img');
  img.src = src;
  img.style.objectPosition = `50% ${FOCUS[key] ?? 50}%`;
  el('bg').style.backgroundImage = `url("${src}")`;
}
