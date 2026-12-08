/** Thoát ký tự HTML. */
export const esc = (s: string) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** Thoát HTML rồi đổi `đoạn trong backtick` thành <code>. */
export const md = (s: string) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');

/** Đường dẫn trong trang, có tiền tố base (/summarize_knowledge/). */
export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;

/** Số thứ tự 2 chữ số. */
export const pad = (n: number) => String(n).padStart(2, '0');
