# Thêm một khóa học

1. Tạo `src/content/courses/<id>.json`. `<id>` thành đường dẫn trang, ví dụ `kubernetes` → `/kubernetes/`.
2. Điền theo schema trong `src/content.config.ts`. Các phần chính:
   - Thông tin khóa: `order`, `station` (id ga trong `src/data/library.ts`), `shortName`, `fullName`, `instructors`, `source`, `lessons`, `level`, `category`, `summary`, `tags`, `reviewed` (tháng kiểm tra lại nội dung, dạng `2026-12`).
   - `theme`: màu nhấn `[sáng, tối]` cho `accent`, `strip`, `pale`.
   - `hero`, `why` (HTML, có thể `null`), `chapters`, `topics`, `next`, `cheatsheet`, `quiz`.
   - Mỗi chủ đề: `remember`, `easy`, `analogy`, `events`, `mistakes`, `terms`, `senior` là bắt buộc; `table`, `code`, `fixes`, `related`, `tryIt`, `lab` là tùy chọn.
   - Trong chuỗi, viết `lệnh` trong dấu backtick để hiển thị thành mã.
3. Sân tập riêng (nếu có): tạo component trong `src/components/labs/`, đặt `id="san-tap"` cho section, rồi khai báo trong bảng `playgrounds` ở `src/pages/[course].astro` và ghi tên vào trường `playground` của khóa.
4. `npm run build`. Nếu schema báo lỗi, build dừng và chỉ ra chủ đề sai.
5. Nếu khóa từng có trang cũ trong `public/legacy/`, xóa file cũ và mục tương ứng trong `legacyCourses`.

## Chuyển trang HTML cũ sang JSON

```bash
node scripts/extract-legacy.cjs trang-cu.html /tmp/khoa.json
node scripts/convert-legacy.cjs /tmp/khoa.json src/content/courses/<id>.json '<JSON thông tin khóa>'
```
