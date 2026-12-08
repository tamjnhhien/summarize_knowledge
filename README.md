# Thư viện khóa học DevOps

Sổ tay tiếng Việt tóm tắt các khóa học DevOps, dựng từ phụ đề `.vtt` của khóa gốc. Mỗi khóa có sân tập tương tác, giải thích từ dễ đến sâu, lệnh kèm giải thích từng dòng, đính chính so với phụ đề, bảng tra lệnh, thuật ngữ và trắc nghiệm. Tiến độ học lưu trên trình duyệt.

Trang web: https://tamjnhhien.github.io/summarize_knowledge/

## Cấu trúc

```
src/
  content/courses/*.json   nội dung từng khóa (một file một khóa)
  content.config.ts        schema: build báo lỗi nếu nội dung thiếu mục hoặc sai cấu trúc
  data/library.ts          lộ trình, tài liệu liên quan, khóa còn ở dạng cũ
  pages/index.astro        Thư viện (trang chủ)
  pages/[course].astro     khung chung cho mọi trang khóa học
  pages/tim-kiem.astro     tìm kiếm xuyên khóa
  components/course/       thẻ chủ đề
  components/labs/         sân tập riêng từng khóa (Docker, Git…)
public/legacy/             khóa chưa chuyển sang khung mới (Linux, Go, Shell, 12-Factor)
scripts/                   script chuyển trang HTML cũ sang JSON
```

## Chạy trên máy

```bash
npm install
npm run dev      # http://localhost:4321/summarize_knowledge/
npm run build    # ra thư mục dist/
```

## Thêm khóa mới

Xem [docs/them-khoa-hoc.md](docs/them-khoa-hoc.md).

## Xuất bản

Push lên `main` thì GitHub Actions tự build và xuất bản lên GitHub Pages. Pull request chỉ build để kiểm tra.
