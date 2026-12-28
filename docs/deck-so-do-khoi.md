# Quy trình dựng deck sơ đồ khối

Cách dựng mọi deck mới và mọi deck dựng lại (chủ repo duyệt, 2026-12-25, sau khi chê deck toàn thẻ và gạch đầu dòng là đơn điệu, khó nhớ).

- Deck mẫu: [L22](https://moda.app/canvas/d7142979-4a3f-4121-9b6a-f4380c207ab4) (`lessons/L22/L22_OKX trong giao dịch.pptx`) và
  [Founder skill](https://moda.app/canvas/c3bc8d30-983f-4054-aace-dcc730195d1b).
- Bản thiết kế mẫu: [`mau/L22-ban-thiet-ke.md`](mau/L22-ban-thiet-ke.md).
- Quy tắc thiết kế và thông số (khung, cỡ chữ, màu, viền, chỗ trống cho logo): `.claude/agents/ppt-design.md`. Không chép lại ở đây.
- Luật chung của mọi deck (mục lục, nhãn chương, nguồn bấm được): `CLAUDE.md` và [`deck-style.md`](deck-style.md).

## Ai làm gì

| Vai | Làm | Không làm |
|---|---|---|
| Phiên chính | dựng trên Moda, xuất, sửa, commit; quyết định nhận hay bỏ góp ý | giao Moda cho agent |
| Agent `ppt-design` | viết bản thiết kế; soi ảnh slide đã dựng | gọi Moda, sửa bài học |
| Agent `document-expert` | chấm bản cuối bằng ảnh từng slide | sửa file |

Chủ repo yêu cầu gọi hai agent này cho mỗi deck, nên phiên chính gọi luôn, không cần hỏi lại. Nếu phiên không gọi được agent, phiên chính tự làm phần
việc đó theo đúng file agent và nói rõ trong báo cáo là agent chưa chạy.

## Các bước

1. **Thiết kế.** Gọi `ppt-design` việc 1 với id bài và đường dẫn file kết quả trong thư mục tạm. Phiên chính đọc lại: số liệu có trong `lesson.md`
   không, mỗi slide có một sơ đồ đúng hình dạng của ý không.
2. **Khớp dàn ý.** `slides.json` phải có đúng số slide trừ bìa, và chữ trong gạch khớp chữ sẽ vẽ. Lệch thì sửa `slides.json` qua pull request trước khi
   dựng. `layout` là kiểu gần nhất với sơ đồ; `tone` là nền thật. Số slide theo `expected.json` của bài; bài đã có chuẩn mà muốn hạ thì hỏi chủ repo.
   Bài mới thì chốt số slide ngay trong spec. `python3 scripts/deckgen/check_lesson.py . <id>` phải OK (cảnh báo "without explainer/profile-card" là bình
   thường với phong cách này).
3. **Dựng trên Moda** (`moda_bootstrap`, `load_skill("moda-deck")`, `load_skill("markup")`). Một canvas, đủ số trang, không brand kit. Mỗi trang một lệnh
   `canvas_apply_markup` viết riêng cho trang đó: `scripts/deckgen/gen.py` chưa vẽ được phong cách này.
   Ba chuỗi chữ mà `tests/test_decks_toc.py` tìm trên mỗi slide:
   - nhãn `CHƯƠNG k · <tên chương>`, viết hoa hay thường **đúng như** `chapter` trong `slides.json`;
   - chân trang `<id> · NN/TT`, hai chữ số (`L22 · 05/14`);
   - `Mục lục` ở trang 2.
4. **Xuất và hoàn thiện.** `export` dạng PPTX, tải về `lessons/<id>/<id>.pptx`, rồi:

   ```bash
   python3 scripts/finish_deck.py <id> --cover-note "<lời giảng cho bìa>" --render <thư mục tạm>
   ```

   Script đổi mọi font về Arial, gắn ghi chú từ `slides.json`, kiểm số trang, font và liên kết nguồn, đổi tên file thành
   `<id>_<tên bài>.pptx` (thay deck cũ), rồi xuất PDF cùng tên, ảnh từng trang và `sheet.png`. Gửi chủ repo đúng file PDF ấy.
   Lần đầu cần `pip install python-pptx`.
5. **Soi.** Gọi `ppt-design` việc 2 trên ảnh đó, và một `document-expert` mới để chấm (cách giao việc và ngưỡng `ĐẠT`:
   [`viet-de-hieu.md`](viet-de-hieu.md)). Kiểm từng góp ý với bài học rồi mới sửa. Sửa trên canvas, xuất lại, chạy lại
   bước 4, tự mở `sheet.png` xem. PPTX rộng chữ hơn canvas khoảng 10%, nên chỉ ảnh từ PPTX mới cho biết chữ có tràn không.
6. **Giao.** `python3 scripts/decks.py record <id> --canvas <URL>`, `python3 scripts/decks.py index`, chạy test, commit và push theo `CLAUDE.md`.
   Báo điểm của hai agent đúng như họ chấm, và nói rõ nếu đã sửa sau khi chấm mà chưa chấm lại.

## Mẹo Moda

- `canvas_edit` với `update(id, {text, fontSize, x, y, width, height, fill})` sửa một ô có sẵn; màu chữ là `color`, màu đường là `stroke`; `\n` là xuống dòng.
- `canvas_apply_markup` vẽ thêm lên trang, không thay nội dung cũ. Markup chỉ có `<background fill="..."/>` thì đổi nền mà không vẽ thêm gì.
- Đổi một slide sang nền tối: đổi cả tiêu đề, câu phụ, chân trang, đường tiến độ và mũi tên nằm trực tiếp trên nền.
- Dùng `export` với `fresh=true` sau khi sửa, nếu không có thể nhận bản cũ.
- Xem ảnh kích thước nhỏ trước (`sheet.png`), rồi mở riêng trang nào nghi có lỗi.
