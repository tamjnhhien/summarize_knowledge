/** Tiến độ học lưu trên trình duyệt: { [khóa]: { [chủ đề]: true } } */
const KEY = 'sk-progress';
type Store = Record<string, Record<string, boolean>>;

export function load(): Store {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}') as Store;
  } catch {
    return {};
  }
}

export function save(s: Store) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* trình duyệt chặn lưu trữ: tiến độ chỉ giữ trong phiên này */
  }
}

export function isDone(course: string, topic: string) {
  return !!load()[course]?.[topic];
}

export function toggle(course: string, topic: string): boolean {
  const s = load();
  const c = (s[course] ||= {});
  if (c[topic]) delete c[topic];
  else c[topic] = true;
  save(s);
  return !!c[topic];
}

export function countDone(course: string, ids?: string[]) {
  const c = load()[course] || {};
  return (ids ? ids.filter((i) => c[i]) : Object.keys(c)).length;
}

/** Bỏ dấu tiếng Việt để tìm kiếm không dấu. */
export const norm = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
