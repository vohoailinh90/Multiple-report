# Bản cất tạm của phiên viết A (2026-12-25), không gộp vào main

- `L15-deck-src/`: thiết kế L15 (40 trang), preview 0 lỗi, cổng kiểm OK ở bản chép; CHƯA nhận khoá L15, chưa dựng Moda, document-expert chưa chấm xong.
- L16: nhánh `claude/lesson-L16` (khoá đang giữ), mã vẽ và slides.json đã khớp; canvas mới còn trống:
  https://moda.app/canvas/01331207-f010-4bdd-afc3-a31e0bf7f2b8 (cvs_016C90FW0G9FETZGX33R5ZFWNR). document-expert chưa chấm xong.
- L18: xong, `claude/lesson-L18`, đã finish.

Bước tiếp cho L16 rồi L15: document-expert chấm ảnh preview, sửa mã, `bundle.js` rồi `slim.js` (bỏ hàm thừa, bù đa giác), gửi canvas_edit, xuất, `fin.sh`, soi, record, finish.

Công cụ (đường dẫn trong file trỏ thư mục tạm cũ, sửa lại khi dùng):
- `slim.js <send-dir>`: bù tam giác và lục giác cho Moda ngay trong hàm G của gói gửi, nên mã trong deck-src chưa bù.
  Khi preview.js đổi sang vẽ nội tiếp thì chuyển phần bù vào prelude và bỏ khỏi slim.js, kẻo bù hai lần. L18 đã bù trên canvas, deck-src của L18 cũng chưa bù.
- `patch.js <mã cũ> <mã mới> <kit> <ra>`: sinh bản vá canvas_edit từ khác biệt hai bản mã.
- `cmp.py`: so chữ trong PPTX với mã vẽ. `fin.sh`: tải, so chữ, finish_deck, ghép ảnh.
