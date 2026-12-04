// DỮ LIỆU: thời tiết. days = [ít nhất, nhiều nhất] số ngày kéo dài; w = độ hay gặp.
// atk / def / exp = hệ số nhân (1 = bình thường); dmg = % máu tối đa mất mỗi ngày.
export const WEATHERS = [
  { id: 'quang',  w: 5, icon: '☀️', name: 'Trời Quang',   days: [5, 12],  desc: 'Linh khí ổn định, không bị ảnh hưởng.' },
  { id: 'han',    w: 2, icon: '❄️', name: 'Hàn Sương',    days: [6, 15],  atk: 0.85, def: 0.9,  desc: 'Khí lạnh làm kinh mạch trì trệ.' },
  { id: 'doc',    w: 2, icon: '☠️', name: 'Chướng Khí',   days: [5, 12],  exp: 0.85, dmg: 0.02, desc: 'Độc khí ăn mòn thân thể.' },
  { id: 'loi',    w: 1, icon: '⛈️', name: 'Lôi Bạo',      days: [3, 8],   def: 0.75, dmg: 0.015, desc: 'Sấm sét giáng loạn, khó phòng thủ.' },
  { id: 'viem',   w: 2, icon: '🔥', name: 'Viêm Nhiệt',   days: [7, 18],  atk: 0.9,  exp: 0.85, desc: 'Hỏa khí bốc cao, tâm khó tĩnh.' },
  { id: 'huyet',  w: 1, icon: '🌑', name: 'Huyết Nguyệt', days: [3, 7],   atk: 0.8,  def: 0.8,  exp: 0.8, desc: 'Ma khí lan tràn, mọi mặt suy yếu.' },
];
