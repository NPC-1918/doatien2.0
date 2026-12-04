// HỆ THỐNG: nút Thiên Cơ (ngày tháng, thời tiết, sức khỏe).
import { state, getWeather, getMaxHp, getAtk, getDef, getBaseAtk, getBaseDef, cultivateFactors } from './core-state.js';
import { say, fmt } from './core-ui.js';
import { charLines } from './systems-char.js';

const el = (id) => document.getElementById(id);
const MONTHS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function calendar(day = state.day) {
  let d = (day - 1) % 365, m = 0;
  while (d >= MONTHS[m]) d -= MONTHS[m++];
  return { year: Math.floor((day - 1) / 365) + 1, month: m + 1, date: d + 1 };
}
export function dateText(day = state.day) {
  const c = calendar(day);
  return `Ngày ${c.date} tháng ${c.month}, năm thứ ${c.year}`;
}

// Mùa và nhiệt độ theo tháng, cộng ảnh hưởng thời tiết
const TEMPS = [9, 12, 17, 22, 27, 30, 31, 30, 26, 21, 15, 10];
const SHIFT = { han: -10, viem: 8, loi: -3, doc: 1, huyet: -4 };
function climate(w) {
  const m = calendar().month;
  const season = ['Xuân', 'Hạ', 'Thu', 'Đông'][Math.floor((m - 1) / 3)];
  const temp = TEMPS[m - 1] + (SHIFT[w.id] || 0) + ((state.day * 7) % 5) - 2;
  const feel = temp <= 5 ? ['trời rét buốt', 'Hàn khí thấm vào tận xương.']
    : temp <= 15 ? ['trời lạnh', 'Gió lạnh luồn qua vạt áo.']
    : temp <= 27 ? ['trời mát', 'Gió nhẹ thoảng qua, tâm thần thư thái.']
    : ['trời nóng', 'Hơi nóng phả vào mặt, mồ hôi thấm áo.'];
  return { season, temp, feel };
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
  if (p >= 0.9) return 'Khí huyết thông suốt, bước chân nhẹ nhõm.';
  if (p >= 0.6) return 'Thương nhẹ, khí huyết hơi trì trệ.';
  if (p >= 0.3) return 'Thương nặng, mỗi bước đi đều đau nhói.';
  return 'Nguy kịch, hơi thở mong manh.';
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
  const w = getWeather(), c = climate(w);
  b.textContent = `${w.icon} ${c.season} · ${c.temp}°C`;
  b.classList.toggle('debuffed', w.id !== 'quang');
  b.onclick = openStatus;
}

export function closeStatus() { el('status').hidden = true; }

function openStatus() {
  const w = getWeather(), c = climate(w), d = calendar(), left = state.weather.until - state.day;
  const max = getMaxHp(), eff = effects(w);
  const speed = cultivateFactors().reduce((v, f) => v * f[1], (11 / 7) * Math.pow(5, state.realm));
  const ills = [];
  if (w.id !== 'quang') ills.push(`<p>${w.icon} ${w.name}: ${w.desc}</p>`,
    ...eff.map((e) => `<p class="bad">▼ ${e}</p>`), `<p class="dim">Còn ${left} ngày.</p>`);
  if (state.mind < 40) ills.push('<p class="bad">Tâm cảnh bất ổn.</p>');
  const box = el('status');
  box.innerHTML = `<div class="paper">
    <p><b>Năm thứ ${d.year}</b> · Tháng ${d.month} · Ngày ${d.date}</p>
    <p>Mùa ${c.season} · ${c.temp}°C, ${c.feel[0]}</p>
    <h3>Cơ thể</h3>
    <p>${health()}</p><p>${c.feel[1]}</p>
    <p>HP ${fmt(state.hp)}/${fmt(max)} · Tâm cảnh ${Math.round(state.mind)}/100</p>
    <p>Công ${fmt(getAtk())}${getAtk() < getBaseAtk() ? ` <s>${fmt(getBaseAtk())}</s>` : ''}
      · Thủ ${fmt(getDef())}${getDef() < getBaseDef() ? ` <s>${fmt(getBaseDef())}</s>` : ''}</p>
    <p class="dim">Tuổi ${state.age}, thọ nguyên còn ${Math.max(0, state.lifespan - state.age)} năm.</p>
    <h3>Bệnh &amp; nguyền rủa</h3>
    ${ills.join('') || '<p class="dim">Không có.</p>'}
    <h3>Căn cơ</h3>
    ${charLines().map((l) => `<p>${l}</p>`).join('')}
    <p class="dim foot">Tốc độ tu: ${speed.toLocaleString('vi-VN', { maximumFractionDigits: 1 })}/ngày</p>
    <p class="dim small">${cultivateFactors().map(([n, v]) => `${n} x${+v.toFixed(2)}`).join(' · ')}</p>
  </div>`;
  box.hidden = false;
  box.querySelector('.paper').scrollTop = 0;
  box.onclick = (e) => { if (e.target === box) closeStatus(); };
}
