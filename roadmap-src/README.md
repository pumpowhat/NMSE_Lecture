# Sửa và build trang

```bash
python3 roadmap-src/build.py   # ghi ra ../index.html
```

Không sửa trực tiếp `index.html`. Nội dung nằm trong `*.md`, giao diện trong `shell.html` và `labs.css`, bài thực hành trong `labs.js`, hình tĩnh trong `visuals.py`.

```
@@ id: ten-bai
sec: agile          (id chặng trong 00-sections.md)
title: ...
week: T14
short: ...
tags: ...
src: Nhãn | S/file.pdf | trang      (S/ = Slides, D/ = Reading Documents)
---
nội dung
???                 câu tự kiểm tra: Q: / A:
%%%                 trắc nghiệm: Q: / - sai / * đúng / = giải thích
```

- `:::lab tên Tiêu đề` … `:::` chèn bài thực hành; `::::tabs` / `== Tab` / `::::` chèn tab.
- Sơ đồ (`graph`, `fsm`): `n id x y w h kiểu | nhãn | mô tả`, `e a>b [dash] [bend=30] [via=x,y;x,y] [at=x,y] | nhãn`, `s id a>b | lời giải thích`.
- `build.py` báo khi thiếu file nguồn, thiếu lab hoặc link hỏng.
