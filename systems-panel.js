// HỆ THỐNG: bảng Nhân vật (2 tab: Căn cơ | Túi đồ), dùng lại khung #status.
import { state, getTraits, getMaxHp, getAtk, getDef, getSense, cultivateFactors, cultivateRate,
  getWeather, isBinhCanh } from './core-state.js';
import { STATS } from './data-char.js';
import { REALMS, expNeed } from './data-realms.js';
import { PILLS, TALISMANS, SWORDS } from './data-items.js';
import { usePill } from './systems-alchemy.js';
import { say, fmt, fmtExp, renderHud } from './core-ui.js';

const el = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const row = (k, v) => `<div class="pr"><span>${k}</span><b>${v}</b></div>`;
const sec = (title, body, open = true) =>
  `<details class="psec"${open ? ' open' : ''}><summary>${title}</summary><div>${body}</div></details>`;

let ptab = 'can', msg = '', closeCb = null;

function bar(id, name, v, max, text) {
  return `<div class="pbar"><span>${name}</span><div class="trk"><i id="${id}" style="width:${Math.max(0, Math.min(100, v / max * 100))}%"></i></div><em id="${id}-t">${text}</em></div>`;
}
const barVals = () => {
  const need = expNeed(state.realm, state.stage), max = getMaxHp();
  return { need, max, expT: `${fmtExp(state.exp)} / ${fmt(need)}`, hpT: `${fmt(state.hp)} / ${fmt(max)}`, lifeT: `${state.age} / ${state.lifespan}` };
};

// Gọi mỗi giây khi bảng đang mở: chỉ cập nhật 3 thanh, không dựng lại cả bảng
export function updatePanelLive() {
  if (!el('pb-exp') || el('status').hidden) return;
  const v = barVals(), set = (id, p, t) => { el(id).style.width = Math.max(0, Math.min(100, p)) + '%'; el(id + '-t').textContent = t; };
  set('pb-exp', state.exp / v.need * 100, v.expT);
  set('pb-hp', state.hp / v.max * 100, v.hpT);
  set('pb-life', state.age / state.lifespan * 100, v.lifeT);
}

function tabCan() {
  const t = getTraits(), c = state.char || {};
  const tuchat = (state.reborn ? row('Luân hồi', `Kiếp thứ ${state.reborn + 1}`) : '') + row('Linh căn', `${esc(t.linhcan.name)} (x${t.linhcan.speed})`) + row('Thể chất', esc(t.thechat.name)) +
    `<p class="pd">${esc(t.thechat.desc || '')}</p>` + row('Thế gia', esc(t.xuatthan.name)) + `<p class="pd">${esc(t.xuatthan.desc || '')}</p>`;
  const chiso = Object.keys(STATS).map((k) => row(STATS[k].name, k === 'thanthuc' ? getSense() : `${c[k] ?? 5}/10`)).join('') +
    row('Công / Thủ', `${fmt(getAtk())} / ${fmt(getDef())}`);
  const w = getWeather();
  const van = row('Tốc độ tu luyện', `${cultivateRate().toLocaleString('vi-VN', { maximumFractionDigits: 2 })}/giây`) +
    (isBinhCanh() ? '<p class="pd bc">⛰️ Bình cảnh: tốc độ tu luyện giảm mạnh cho tới khi phá cảnh giới.</p>' : '') +
    cultivateFactors().map(([n, v]) => row(n, `x${+v.toFixed(2)}`)).join('') +
    row('Tâm cảnh', `${Math.round(state.mind)}/100`) + row('Thời tiết', `${w.icon} ${esc(w.name)}`);
  return sec('Tư chất', tuchat) + sec('Chỉ số', chiso) + sec('Vận hành', van);
}

function tabTui() {
  const hanh = row('Kiếm', esc(SWORDS[state.sword].name)) + row('Linh thạch', fmt(state.stone)) + row('Linh thảo', state.herb) +
    row('Khoáng', state.ore) + row('Cống hiến', state.contrib) +
    row('Bùa', Object.keys(TALISMANS).map((k) => `${esc(TALISMANS[k].name)} x${state.tal[k]}`).join(', ')) +
    row('Linh thú', state.pets.length ? state.pets.map((p) => `${esc(p.name)} (+${p.bonus})`).join(', ') : 'chưa có');
  const dan = ['hoi', 'tu', 'co'].map((k) =>
    `<div class="pr"><span>${esc(PILLS[k].name)} (${state.pills[k]})</span><button type="button" data-act="pill" data-k="${k}"${state.pills[k] ? '' : ' disabled'}>Dùng</button></div>`).join('');
  return sec('Hành trang', hanh) + sec('Đan dược', dan);
}

function render() {
  const v = barVals(), box = el('status');
  box.innerHTML = `<div class="paper panel">
    <div class="ph"><div><b>${esc(state.name)}</b><small>${REALMS[state.realm].name} tầng ${state.stage}</small></div><button type="button" data-act="close" aria-label="Đóng">✕</button></div>
    ${bar('pb-exp', 'Tu vi', state.exp, v.need, v.expT)}${bar('pb-hp', 'Khí huyết', state.hp, v.max, v.hpT)}${bar('pb-life', 'Thọ', state.age, state.lifespan, v.lifeT)}
    <div class="ptabs"><button type="button" data-act="tab" data-k="can"${ptab === 'can' ? ' class="on"' : ''}>Căn cơ</button><button type="button" data-act="tab" data-k="tui"${ptab === 'tui' ? ' class="on"' : ''}>Túi đồ</button></div>
    ${msg ? `<p class="pmsg">${esc(msg)}</p>` : ''}
    <div class="pbody">${ptab === 'can' ? tabCan() : tabTui()}</div></div>`;
}

function close() { el('status').hidden = true; const cb = closeCb; closeCb = null; if (cb) cb(); }

export function openCharacter(onClose) {
  closeCb = onClose; msg = '';
  const box = el('status');
  render();
  box.hidden = false;
  box.onclick = (e) => {
    if (e.target === box) return close();
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const a = b.dataset.act;
    if (a === 'close') close();
    else if (a === 'tab') { ptab = b.dataset.k; msg = ''; render(); }
    else if (a === 'pill') { msg = usePill(b.dataset.k); say(msg); renderHud(); render(); }
  };
}
