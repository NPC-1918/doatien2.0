// HỆ THỐNG: nút Thiên Cơ (ngày tháng, thời tiết, sức khỏe).
import { state, getWeather, getMaxHp, getAtk, getDef, getBaseAtk, getBaseDef } from './core-state.js';
import { say, fmt } from './core-ui.js';

const el = (id) => document.getElementById(id);
const MONTHS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

export function dateText(day = state.day) {
  let d = (day - 1) % 365, m = 0;
  while (d >= MONTHS[m]) d -= MONTHS[m++];
  return `Ngày ${d + 1} tháng ${m + 1}, năm tu hành thứ ${Math.floor((day - 1) / 365) + 1}`;
}

function effects(w) {
  const out = [];
  const pct = (v) => Math.round((1 - v) * 100) + '%';
  if (w.atk) out.push(`Công kích -${pct(w.atk)}`);
  if (w.def) out.push(`Phòng ngự -${pct(w.def)}`);
  if (w.exp) out.push(`Tu vi khi tu luyện -${pct(w.exp)}`);
  if (w.dmg) out.push(`Mất ${+(w.dmg * 100).toFixed(1)}% HP mỗi ngày trôi qua`);
  return out;
}

function health() {
  const p = state.hp / getMaxHp();
  if (p >= 0.9) return ['Khí huyết sung mãn', 'good'];
  if (p >= 0.6) return ['Thương nhẹ', 'warn'];
  if (p >= 0.3) return ['Thương nặng', 'bad'];
  return ['Nguy kịch', 'bad'];
}

let lastWeather = '';
// Báo vào khung truyện khi thời tiết đổi
export function weatherNews() {
  const w = getWeather(), key = `${state.name}:${w.id}:${state.weather.until}`;
  if (key === lastWeather) return;
  lastWeather = key;
  if (w.id !== 'quang') say(`${w.icon} ${w.name} kéo đến: ${effects(w).join(', ')}.`, 'warn');
}

export function statusButton(show) {
  const b = el('status-btn');
  b.hidden = !show;
  if (!show) return;
  const w = getWeather();
  b.innerHTML = `<span class="seal">天机</span><span class="sub">${w.icon} Thiên Cơ</span>`;
  b.classList.toggle('debuffed', w.id !== 'quang');
  b.onclick = openStatus;
}

export function closeStatus() { el('status').hidden = true; }

function openStatus() {
  const w = getWeather(), left = state.weather.until - state.day, [label, cls] = health();
  const max = getMaxHp(), eff = effects(w);
  const box = el('status');
  box.innerHTML = `<div class="scroll">
    <h2>Thiên Cơ</h2>
    <section><h3>📅 Thời gian</h3><p>${dateText()}</p></section>
    <section><h3>${w.icon} ${w.name}</h3><p>${w.desc}</p>
      ${eff.map((e) => `<p class="bad">▼ ${e}</p>`).join('')}
      <p class="dim">Còn ${left} ngày (đến ${dateText(state.weather.until).toLowerCase()})</p></section>
    <section><h3>❤️ Sức khỏe</h3><p class="${cls}">${label}</p>
      <div class="bar hp"><div class="bar-fill" style="width:${Math.min(100, (state.hp / max) * 100)}%"></div>
        <span class="bar-label">HP ${fmt(state.hp)}/${fmt(max)}</span></div>
      <p>⚔️ Công ${fmt(getAtk())}${getAtk() < getBaseAtk() ? ` <s>${fmt(getBaseAtk())}</s>` : ''}
       · 🛡️ Thủ ${fmt(getDef())}${getDef() < getBaseDef() ? ` <s>${fmt(getBaseDef())}</s>` : ''}</p>
      <p class="dim">Tuổi ${state.age}, thọ nguyên còn ${Math.max(0, state.lifespan - state.age)} năm</p></section>
    <button type="button" class="red-btn">Thu hồi thần thức</button>
  </div>`;
  box.hidden = false;
  box.onclick = (e) => { if (e.target === box || e.target.classList.contains('red-btn')) closeStatus(); };
}
