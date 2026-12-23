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

## Phần “Học theo từng slide” (`slides/*.md`)

`00.md`–`10.md` ứng với các PDF, `p1.md`–`p9.md` ứng với các pptx (bảng `DECKS`, `PPTX` trong `build.py`).

```
x 1 2 13          slide cố ý bỏ qua (bìa, mục lục lặp lại, "Câu hỏi?")
@ id-bai          bài sẽ nhận các slide phía dưới
# 5-6 Tiêu đề     số slide ("5", "5-6", "5,7-8") rồi tới lời giảng
```

Khi build, dòng `CHƯA GIẢNG deck NN: [...]` nghĩa là còn slide chưa có lời giảng; `GIẢNG LẶP` là slide xuất hiện hai lần. Không có hai dòng này tức là mọi slide đã được giảng hoặc khai báo bỏ qua.
Ảnh nằm ở `slides-img/<deck>/<số slide>.webp`; với pptx chỉ có hình nhúng trong slide (`<số>.webp`, `<số>-2.webp`).
