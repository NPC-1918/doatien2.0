// HỆ THỐNG: aura (hào quang) theo CHỦNG TỘC và CẢNH GIỚI.
// Cảnh giới càng cao thì aura càng nhiều lớp, càng rộng, nhịp thở càng nhanh; màu đổi qua 5 bậc.
// Dùng: applyAura(el, race, realm) để gắn aura lên một phần tử (ảnh nhân vật, model chiến trường...),
//       auraBadge(race, realm) để dựng sẵn một huy hiệu aura kèm tên.
import { REALMS } from './data-realms.js';

const BANDS = 5; // số bậc aura, chia đều trên số cảnh giới của game

// colors[bậc] = [màu lõi, màu quầng ngoài]
export const AURA_RACE = {
  nhan: {
    name: 'Linh Quang', anim: 'aura-soft',
    colors: [['#d9f1ff', '#7fd1ff'], ['#aee3ff', '#4aa8ff'], ['#fff0b0', '#ffc94a'], ['#ffe27a', '#ff9f1a'], ['#ffffff', '#ffd86b']],
    names: ['Linh Khí Mờ', 'Linh Quang Hộ Thể', 'Kim Quang Phổ Chiếu', 'Tiên Quang Quán Thể', 'Đạo Vận Thiên Thành'],
  },
  yeu: {
    name: 'Yêu Khí', anim: 'aura-flicker',
    colors: [['#d4f7c4', '#6fd36b'], ['#b5f08a', '#3fae3a'], ['#ffe08a', '#f58a1f'], ['#ffb27a', '#e8441a'], ['#ffd0a0', '#ff2d2d']],
    names: ['Yêu Khí Mờ', 'Yêu Vụ Lượn Quanh', 'Huyết Diễm Yêu Quang', 'Hung Uy Trấn Sơn', 'Thái Cổ Yêu Hoàng Uy'],
  },
  ma: {
    name: 'Ma Khí', anim: 'aura-swirl',
    colors: [['#e1c8ff', '#9a5cff'], ['#c79bff', '#6a1fd1'], ['#ff9ad0', '#b3107a'], ['#ff7a7a', '#a30018'], ['#ff4d6d', '#1a0020']],
    names: ['Ma Khí Vấn Vít', 'Hắc Vụ Bao Phủ', 'Huyết Ma Cuồng Diễm', 'Thiên Ma Quán Thể', 'Hỗn Độn Ma Tôn Uy'],
  },
};

// Thông số aura của một tộc ở một cảnh giới (realm là chỉ số 0, 1, 2...)
export function getAura(race = 'nhan', realm = 0) {
  const r = AURA_RACE[race] || AURA_RACE.nhan;
  const band = Math.min(BANDS - 1, Math.floor((realm * BANDS) / Math.max(1, REALMS.length)));
  const [inner, outer] = r.colors[band];
  return {
    race: AURA_RACE[race] ? race : 'nhan', band, inner, outer,
    name: r.names[band],
    layers: Math.min(4, 1 + band),          // số lớp quầng sáng
    size: 10 + band * 9,                    // độ rộng quầng ngoài (px)
    pulse: 3.4 - band * 0.45,               // chu kỳ nhấp nháy (giây), cao thì nhanh
  };
}

function ensureStyle() {
  if (typeof document === 'undefined' || document.getElementById('aura-style')) return;
  const st = document.createElement('style');
  st.id = 'aura-style';
  st.textContent = `
@keyframes aura-soft{0%,100%{filter:brightness(1)}50%{filter:brightness(1.3)}}
@keyframes aura-flicker{0%,100%{filter:brightness(1)}20%{filter:brightness(1.4)}45%{filter:brightness(.85)}70%{filter:brightness(1.25)}}
@keyframes aura-swirl{0%,100%{filter:hue-rotate(0deg) brightness(1)}50%{filter:hue-rotate(-25deg) brightness(1.2)}}
@media (prefers-reduced-motion:reduce){[data-aura]{animation:none!important}}`;
  document.head.append(st);
}

// Gắn aura lên phần tử el (dùng box-shadow nhiều lớp + animation theo tộc). Trả về thông số aura.
export function applyAura(el, race = 'nhan', realm = 0) {
  ensureStyle();
  const a = getAura(race, realm);
  const shadows = [];
  for (let i = 1; i <= a.layers; i++) {
    const blur = Math.round(((a.size * i) / a.layers) * 1.6);
    const spread = Math.round(i * 1.5 * (1 + a.band * 0.3));
    const color = i === 1 ? a.inner + 'cc' : a.outer + (i % 2 ? '88' : '55');
    shadows.push(`0 0 ${blur}px ${spread}px ${color}`);
  }
  el.dataset.aura = a.race;
  el.style.boxShadow = shadows.join(',');
  el.style.animation = `${AURA_RACE[a.race].anim} ${a.pulse.toFixed(2)}s ease-in-out infinite`;
  el.title = `${AURA_RACE[a.race].name} · ${a.name}`;
  return a;
}

// Huy hiệu aura: quả cầu phát sáng + tên aura + cảnh giới
export function auraBadge(race = 'nhan', realm = 0) {
  const a = getAura(race, realm);
  const wrap = document.createElement('div');
  wrap.style.cssText = 'display:flex;align-items:center;gap:12px;padding:6px 10px';
  const orb = document.createElement('div');
  orb.style.cssText = `width:34px;height:34px;border-radius:50%;flex:none;background:radial-gradient(circle,${a.inner} 0%,${a.outer} 70%,transparent 100%)`;
  applyAura(orb, race, realm);
  const txt = document.createElement('div');
  txt.style.cssText = 'font-size:12px;line-height:1.35';
  txt.textContent = `${AURA_RACE[a.race].name} · ${a.name}`;
  const sub = document.createElement('div');
  sub.style.cssText = 'opacity:.7;font-size:11px';
  sub.textContent = REALMS[realm]?.name || '';
  txt.append(sub);
  wrap.append(orb, txt);
  return wrap;
}
