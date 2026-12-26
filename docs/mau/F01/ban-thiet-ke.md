# F01, deck mẫu 12 trang

**Hình xuyên suốt: sợi chỉ lời nói.** Một sợi chỉ đỏ chạy từ miệng người kể tới tai người nghe; cả bài hỏi sợi chỉ ấy đi đâu, thắt ở đâu, đo bằng gì. Đây là hình gợi nhớ, không phải tư liệu.

## Màu
- Sợi chỉ `#E5484D`, chỉ dùng cho chỉ và nút trên chỉ. Nền kem `#FBF4E8`, nền tối `#2A0F1A`.
- Khung nhớ: quan sát/lắng nghe `#9CD3EC`, giả thuyết `#F7C65B`, kiểm chứng `#9BDDAE`.
- Người: Freud burgundy `#7B1E3A`, Breuer `#E9A93A`, Charcot `#4A5560`.
- Chương: 1 `#0B6E69`, 2 `#2A4FA3`, 3 `#6B3A8E`, 4 `#3B7228`, 5 `#97530A`.

## Trang (T tối, S sáng)
1. T Bìa: người nằm kể, sợi chỉ qua ba nhãn, ống chỉ trên ghế bành ôm ảnh Freud.
2. S Mục lục: năm ống chỉ trên một sợi.
3. S Hai bờ và khoảng trống: hai câu hỏi khác nhau.
4. T Dòng thời gian đúng tỷ lệ 1880-1939; trang tên sách, ảnh Clark.
5. S Dây phơi ảnh: Charcot, Breuer, Freud, và khung người bệnh.
6. S Xoắn ốc thôi miên đụng tường, đổi sang sợi chỉ thả tự do; tranh Brouillet.
7. T Nút thắt chìm dưới mặt đất: năm bước, đóng dấu "Mô hình giả định".
8. S Bậc thang bốn người, sợi chỉ mảnh dần; Library of Congress là kính lúp.
9. S Điện thoại rẽ nhánh: ba giả thuyết, một nhánh cụt "suy quá mức".
10. T Bốn cây thước, mỗi thước dừng ở điều chưa đo được.
11. S Tự kiểm tra: năm hình gợi lại các trang 3, 6, 7, 8, 10.
12. T Chín nguồn trên một sợi chỉ, bấm được.

## Mục của spec theo chương
1: Tóm tắt, Bối cảnh, Các bước ngoặt. 2: Charcot-Breuer-Freud, Từ thôi miên. 3: Cơ chế, Ca Anna O. 4: Ba tình huống, Khoa học hôm nay. 5: Hiểu lầm, Điều cần nhớ, Tự kiểm tra, Lưu ý.

## Bỏ khỏi mẫu
Tình huống Nam và Lan, số liệu S9 (33 nghiên cứu, 2.173 người), suy luận vòng tròn về chống cự, trang hiểu lầm và điều cần nhớ, ghi chú người nói.

## Ảnh
`bai-giang-charcot.jpg` là tranh Brouillet (`TRANH`), `clark-1909.jpg` là ảnh nhóm ở Đại học Clark (`CLARK`). Mã Moda của bảy ảnh ở `scripts/deckgen/file_ids.json`.

## Trạng thái
Chủ repo duyệt phong cách này ngày 2026-12-26 cho đợt làm lại Freud–Adler–Jung. Canvas mẫu: https://moda.app/canvas/faa0d7f9-9ee8-4c0b-9d7b-c6b89795a6cd
`document-expert` chấm 8/10 trước khi sửa câu chữ; chưa chấm lại sau khi sửa.

Rút ra cho bài đầy đủ: chú thích ảnh và chân trang tăng cỡ (>= 24 px); nút thắt và xoắn ốc vẽ mượt hơn; đặt `[Sn]` cạnh từng mốc khi một trang có nhiều nguồn; mỗi bài một hình xuyên suốt riêng, không chép sợi chỉ sang bài khác.
Chữ trong mẫu chưa qua đối chiếu nguồn đầy đủ: lấy sự kiện từ `lesson.md`, không lấy từ mẫu.

## Xem trước mẫu
`preview.js` tìm ảnh trong `lessons/F01/images/`, nên chép ảnh sang đó trong một bản sao của repo (không commit), rồi chạy từ gốc repo:

```bash
W=$(mktemp -d) && git archive HEAD scripts docs/mau/F01 | tar -x -C "$W" && mkdir -p "$W/lessons/F01" && cp -r docs/mau/F01/images "$W/lessons/F01/" && (cd "$W" && node scripts/deckgen/blocks/preview.js F01 docs/mau/F01) && echo "$W/docs/mau/F01/img"
```
