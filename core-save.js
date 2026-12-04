// LÕI: lưu và tải game bằng localStorage của trình duyệt.
import { newState, setState } from './core-state.js';

const KEY = 'tutien-save-v2';

export function save(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* bỏ qua */ }
}

export function hasSave() {
  try { return !!localStorage.getItem(KEY); } catch (e) { return false; }
}

export function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return false;
    const saved = JSON.parse(raw);
    const base = newState();
    setState({ ...base, ...saved, pills: { ...base.pills, ...saved.pills },
      tal: { ...base.tal, ...saved.tal }, art: { ...base.art, ...saved.art }, pets: saved.pets || [] });
    return true;
  } catch (e) { return false; }
}

export function wipe() {
  try { localStorage.removeItem(KEY); } catch (e) { /* bỏ qua */ }
}
