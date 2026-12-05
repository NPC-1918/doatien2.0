// ĐIỂM VÀO: ghép các file lại. Muốn thêm tính năng:
// 1) tạo file systems-xxx.js  2) import ở đây  3) thêm nút vào tabMenu().
import { state, newState, setState } from './core-state.js';
import { save, load, hasSave, wipe } from './core-save.js';
import { say, clearStory, choices, renderHud, renderTabs, setBg, clearStage, askName } from './core-ui.js';
import { TAB_SCENE } from './data-assets.js';
import { chooseChar, ensureChar } from './systems-char.js';
import { toggleCultivate, breakthrough, cultivateTick, showCultLine } from './systems-cultivate.js';
import { explore, hunt } from './systems-explore.js';
import { arts } from './systems-arts.js';
import { sect } from './systems-sect.js';
import { market } from './systems-market.js';
import { bag } from './systems-bag.js';
import { statusButton, closeStatus, weatherNews } from './systems-status.js';
import { openCharacter, updatePanelLive } from './systems-panel.js';
import { closeBattle } from './systems-battle.js';

// ---- TỰ ĐỘNG LƯU ----
// playing = true chỉ khi đang chơi thật (đã vào home()). Ở màn hình đầu / màn kết thúc / đang tạo nhân vật
// state còn trống, nếu lưu lúc đó sẽ ghi đè mất save cũ -> nên không lưu.
let playing = false;
function flush() {
  if (!playing) return;
  try { save(state); } catch (e) { console.error('Không lưu được:', e); }
}
addEventListener('pagehide', flush);
addEventListener('beforeunload', flush);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });
setInterval(flush, 20000);

const TABS = [
  { id: 'nhanvat', seal: '人', label: 'Nhân vật' },   // mở bảng thông tin nhân vật
  { id: 'tuluyen', seal: '修', label: 'Tu luyện' },
  { id: 'lichluyen', seal: '戰', label: 'Lịch luyện' },
  { id: 'lucnghe', seal: '藝', label: 'Lục nghệ' },
  { id: 'tongmon', seal: '宗', label: 'Tông môn' },
  { id: 'them', seal: '多', label: 'Thêm' },          // mở hàng tab nhỏ bên dưới
];
// Tab nhỏ của nút "Thêm". Muốn thêm tab nhỏ: thêm một dòng ở đây + một nhánh trong tabMenu()/onSub().
const SUB = [
  { id: 'tuido', seal: '囊', label: 'Túi đồ' },
  { id: 'cho', seal: '市', label: 'Chợ' },
  { id: 'caidat', seal: '設', label: 'Cài đặt' },
];
let tab = 'tuluyen';
let moreOpen = false, panelOpen = false;

function renderNav() {
  const inSub = SUB.some((s) => s.id === tab);
  const active = panelOpen ? 'nhanvat' : moreOpen ? 'them' : inSub ? 'them' : tab;
  renderTabs(TABS, active, onTab, moreOpen ? { items: SUB, active: tab, onPick: onSub } : null);
}
function onTab(id) {
  if (id === 'nhanvat') {
    moreOpen = false; panelOpen = true; renderNav();
    return openCharacter(() => { panelOpen = false; renderNav(); });
  }
  if (id === 'them') { moreOpen = !moreOpen; return renderNav(); }
  tab = id; moreOpen = false; home();
}
function onSub(id) {
  moreOpen = false;
  tab = id; home();
}
// Bấm ra ngoài thanh tab thì đóng hàng tab nhỏ
// (pha capture: chạy trước khi nút bị dựng lại, nếu không target đã rời DOM và hàng tab đóng ngay)
document.addEventListener('click', (e) => {
  if (moreOpen && !e.target.closest('#tabs')) { moreOpen = false; renderNav(); }
}, true);

// Nhịp tu luyện: mỗi giây một lần, chỉ chạy khi đang ở tab Tu luyện
let lastTick = performance.now();
setInterval(() => {
  const now = performance.now(), dt = Math.min(2, (now - lastTick) / 1000);
  lastTick = now;
  if (!playing || tab !== 'tuluyen' || document.hidden) return;
  if (cultivateTick(dt, home)) return;
  weatherNews();
  updatePanelLive();
}, 1000);

// Vẽ lại tab hiện tại (mọi hành động xong đều gọi hàm này)
function home() {
  clearStage();
  closeBattle();
  closeStatus();
  setBg(TAB_SCENE[tab] ?? TAB_SCENE.tongmon);   // tab 'cho' chưa có cảnh riêng thì dùng cảnh tông môn
  ensureChar();
  weatherNews();
  statusButton(true);
  renderHud();
  renderNav();
  if (state.ascended) return endScreen('Bạn vượt qua thiên kiếp cuối cùng, phi thăng tiên giới. Đại đạo viên mãn!');
  if (state.age >= state.lifespan) return endScreen('Thọ nguyên cạn kiệt, bạn tọa hóa trong tiếng gió núi.');
  playing = true;
  save(state);
  tabMenu();
}

function tabMenu() {
  if (tab === 'tuluyen') {
    showCultLine();
    choices([
      { label: state.cultivating ? '⏸️ Dừng tu luyện' : '🧘 Bắt đầu tu luyện', fn: () => toggleCultivate(home) },
      { label: '⚡ Đột phá', fn: () => breakthrough(home) },
    ]);
  }
  else if (tab === 'caidat') choices([
    { label: '💾 Lưu game', fn: () => { save(state); say('Đã lưu.', 'good'); } },
    { label: '☯️ Luân hồi', fn: askReincarnate },
    { label: '🗑️ Làm lại từ đầu', fn: askReset },
  ]);
  else if (tab === 'tuido') bag(home);
  else if (tab === 'cho') market(home);
  else if (tab === 'lichluyen') choices([
    { label: '🗺️ Thám hiểm (2 ngày)', fn: () => explore(home) },
    { label: '🐺 Săn yêu thú (3 ngày)', fn: () => hunt(home) },
  ]);
  else if (tab === 'lucnghe') arts(home);
  else sect(home);
}

function endScreen(text) {
  playing = false;
  statusButton(false);
  say(text, 'title');
  say(`Bạn đã sống ${state.age} năm, đạt cảnh giới ${state.realm + 1}/5.`);
  wipe();
  choices([
    { label: '☯️ Luân hồi (giữ linh căn, roll lại thể chất & thế gia)', fn: reincarnate },
    { label: '🔁 Tu tiên lại từ đầu', fn: startScreen },
  ]);
}

// LUÂN HỒI: làm lại một kiếp mới. Giữ đạo hiệu, linh căn và số kiếp (mỗi kiếp +10% tốc độ tu luyện);
// thể chất, xuất thân (thế gia), chủng tộc và chỉ số được roll lại một lần, không được trắc lại.
function askReincarnate() {
  say('Luân hồi: tu vi, cảnh giới, đồ đạc đều trở về ban đầu. Giữ lại đạo hiệu và linh căn; thể chất, thế gia được roll lại. Mỗi kiếp tốc độ tu luyện +10%.', 'warn');
  choices([{ label: '☯️ Nhập luân hồi', fn: reincarnate }, { label: '↩️ Hủy', fn: home }]);
}

function reincarnate() {
  playing = false;
  const keep = { name: state.name, gender: state.gender, reborn: (state.reborn || 0) + 1, linhcan: state.char?.linhcan };
  setState(newState(keep.name, keep.gender));
  state.reborn = keep.reborn;
  tab = 'tuluyen'; moreOpen = false; panelOpen = false;
  clearStory(); clearStage(); closeBattle(); closeStatus(); statusButton(false);
  renderTabs([], '', () => {});
  renderHud();
  say(`Nhập luân hồi, kiếp thứ ${state.reborn + 1}.`, 'title');
  chooseChar(() => {
    clearStory();
    say(`Đạo hữu ${state.name}, kiếp thứ ${state.reborn + 1} bắt đầu.`, 'title');
    home();
  }, 0, keep.linhcan);
}

function askReset() {
  say('Xóa toàn bộ tiến trình?', 'warn');
  choices([{ label: '✅ Xóa và làm lại', fn: () => { wipe(); startScreen(); } }, { label: '↩️ Hủy', fn: home }]);
}

function newGame() {
  say('Hãy chọn đạo hiệu và thân phận.');
  askName((name) => {
    choices([
      { label: '👨 Nam tu sĩ', fn: () => begin(name, 'nam') },
      { label: '👩 Nữ tu sĩ', fn: () => begin(name, 'nu') },
    ]);
  });
}

function begin(name, gender) {
  playing = false;
  setState(newState(name.slice(0, 20), gender));
  tab = 'tuluyen'; moreOpen = false;
  clearStory();
  renderHud();
  chooseChar(() => {
    clearStory();
    say(`Đạo hữu ${state.name}, con đường tu tiên bắt đầu từ đây.`, 'title');
    home();
  });
}

function startScreen() {
  playing = false;
  clearStory(); clearStage();
  closeBattle(); closeStatus(); statusButton(false);
  setState(newState());
  tab = 'tuluyen';
  setBg('tuluyen');
  renderHud();
  renderTabs([], '', () => {});
  say('TU TIÊN LỘ', 'title');
  say('Một đời người ngắn ngủi, một đường tu tiên dài đằng đẵng. Ngươi chọn con đường nào?');
  const list = [{ label: '🌱 Tu tiên mới', fn: newGame }];
  if (hasSave()) list.unshift({
    label: '📜 Tiếp tục',
    fn: () => { if (load()) { clearStory(); say(`Chào mừng ${state.name} trở lại.`); home(); } },
  });
  choices(list);
}

startScreen();

// Màn hình chờ (man-hinh-cho.js): có save -> TIẾP TỤC, chưa có -> BẮT ĐẦU
if (window.ManHinhCho) {
  window.ManHinhCho.show({
    hasSave: () => { try { return hasSave(); } catch (e) { return false; } },
    onStart: () => newGame(),
    onContinue: () => {
      try {
        if (load()) { clearStory(); say(`Chào mừng ${state.name} trở lại.`); home(); }
      } catch (e) { console.error('Không nạp được save:', e); }
    },
  });
}
