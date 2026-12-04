// ĐIỂM VÀO: ghép các file lại. Muốn thêm tính năng:
// 1) tạo file systems-xxx.js  2) import ở đây  3) thêm nút vào tabMenu().
import { state, newState, setState } from './core-state.js';
import { save, load, hasSave, wipe } from './core-save.js';
import { say, clearStory, choices, renderHud, renderTabs, setBg, clearStage, askName } from './core-ui.js';
import { TAB_SCENE } from './data-assets.js';
import { chooseChar, ensureChar } from './systems-char.js';
import { cultivate, breakthrough } from './systems-cultivate.js';
import { explore, hunt } from './systems-explore.js';
import { arts } from './systems-arts.js';
import { sect } from './systems-sect.js';
import { bag } from './systems-bag.js';
import { statusButton, closeStatus, weatherNews } from './systems-status.js';
import { closeBattle } from './systems-battle.js';

const TABS = [
  { id: 'tuluyen', seal: '修', label: 'Tu luyện' },
  { id: 'tuido', seal: '囊', label: 'Túi đồ' },
  { id: 'lichluyen', seal: '戰', label: 'Lịch luyện' },
  { id: 'lucnghe', seal: '藝', label: 'Lục nghệ' },
  { id: 'tongmon', seal: '宗', label: 'Tông môn' },
];
let tab = 'tuluyen';

// Vẽ lại tab hiện tại (mọi hành động xong đều gọi hàm này)
function home() {
  clearStage();
  closeBattle();
  closeStatus();
  setBg(TAB_SCENE[tab]);
  ensureChar();
  weatherNews();
  statusButton(true);
  renderHud();
  renderTabs(TABS, tab, (id) => { tab = id; home(); });
  if (state.ascended) return endScreen('Bạn vượt qua thiên kiếp cuối cùng, phi thăng tiên giới. Đại đạo viên mãn!');
  if (state.age >= state.lifespan) return endScreen('Thọ nguyên cạn kiệt, bạn tọa hóa trong tiếng gió núi.');
  save(state);
  tabMenu();
}

function tabMenu() {
  if (tab === 'tuluyen') choices([
    { label: '🧘 Tu luyện (7 ngày)', fn: () => cultivate(7, home) },
    { label: '🏔️ Bế quan (30 ngày)', fn: () => cultivate(30, home) },
    { label: '🕯️ Bế tử quan (1 năm)', fn: () => cultivate(365, home) },
    { label: '⚡ Đột phá', fn: () => breakthrough(home) },
    { label: '🗑️ Làm lại từ đầu', fn: askReset },
  ]);
  else if (tab === 'tuido') bag(home);
  else if (tab === 'lichluyen') choices([
    { label: '🗺️ Thám hiểm (2 ngày)', fn: () => explore(home) },
    { label: '🐺 Săn yêu thú (3 ngày)', fn: () => hunt(home) },
  ]);
  else if (tab === 'lucnghe') arts(home);
  else sect(home);
}

function endScreen(text) {
  statusButton(false);
  say(text, 'title');
  say(`Bạn đã sống ${state.age} năm, đạt cảnh giới ${state.realm + 1}/5.`);
  wipe();
  choices([{ label: '🔁 Tu tiên lại từ đầu', fn: startScreen }]);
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
  setState(newState(name.slice(0, 20), gender));
  tab = 'tuluyen';
  clearStory();
  renderHud();
  chooseChar(() => {
    clearStory();
    say(`Đạo hữu ${state.name}, con đường tu tiên bắt đầu từ đây.`, 'title');
    home();
  });
}

function startScreen() {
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
