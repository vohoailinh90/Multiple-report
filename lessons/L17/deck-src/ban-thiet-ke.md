# L17: bản thiết kế deck sơ đồ khối (18 trang kể cả bìa)

**Hình xuyên suốt:** một cốc nung trên ngọn lửa. Chiều cao cốc = 100% khối lượng urea ban đầu, lớp màu = chất rắn còn lại (đúng tỷ lệ), phần trống = đã thành khí. Lửa to dần theo nhiệt độ. Nét liền = số đọc từ hình, nét đứt = ước tính của bài. Cốc nhỏ ở chân trang vơi dần theo số trang (chỉ là vạch tiến độ).

**Màu chất (trùng L18):** urea tròn hồng `#D016B2`; biuret hai tròn xanh lá `#177A17`; cyanuric acid lục giác tím `#7B1FA2`; ammelide lục giác đỏ một nhánh `#E60000`; khí xám `#6B727B`; nước `#1F6FE0`. Chữ màu chất trên nền tối dùng bản sáng `LU LB LC LA`. Total recovery navy `#24407A`.
**Màu vùng rủi ro:** chú ý `#FFE08A`, nguy hiểm `#F2643A`, giảm dần `#FFB86B`, an toàn `#A9DCE8`.
**Màu chương:** 1 `#0B6E77`, 2 `#9A4A0C`, 3 `#5E6412`, 4 `#3F5561`. Nền tối `#0C2B30`.

## Ý từng trang

1. Bìa: sáu cốc từ 133 đến 450°C vơi dần, lửa to dần
2. Mục lục: bốn chương là bốn lớp trong cốc (contents)
3. Ảnh cụm SCR thật; urea rẽ hai đường tốt và xấu (figure)
4. Sơ đồ họ hàng bốn chất, công thức vẽ lại bằng khối (connection-diagram)
5. Biểu đồ vẽ lại, năm đường, chín điểm đo (lookup-table)
6. 133°C: khối rắn chảy thành cốc đầy 100% (one-big-number)
7. 160–170°C: hai cốc nét đứt giữa hai cốc số đo (lookup-table)
8. 190°C: cốc bốn lớp, hai phản ứng, cột biuret lên rồi xuống (flow)
9. 225–250°C: hai cốc, ở giữa biuret vỡ ra và 3 HNCO ghép lại (two-column-comparison)
10. 275–325°C: mỗi lục giác là khoảng 1%, chín hình tím bay đi (one-big-number)
11. 350–450°C: ba cốc gần trống với kính lúp (timeline)
12. Năm điểm ngoặt: bốn hàng cột nhỏ và dải sáng 400–450°C (numbered-rows)
13. Thang nhiệt độ đúng tỷ lệ, cột cặn bền, bốn bước tạo cặn trên thành (layers)
14. Mặt cắt ống xả với bốn chỗ can thiệp (card-grid)
15. Tự kiểm tra: hình, câu hỏi, đáp án (numbered-rows)
16. Mặt cắt thành mixer ~250°C và biển chỉ đường phun hay chờ (one-highlighted-sentence)
17. Nét liền, nét đứt; cốc thí nghiệm khác ống xả thật (two-column-comparison)
18. Nguồn, bảy liên kết bấm được; S1 không có URL (references)

## Đối chiếu mục của bài

Bối cảnh 2, 3 · Bốn chất 4 · Cách đọc 5 · Từng mốc 6–11 · Điểm ngoặt 12 · Bản đồ rủi ro 13 · Ứng dụng 14 · Tóm tắt và câu hỏi 15, 16 · Lưu ý 17 · Nguồn 18

## Đã rút khỏi slide, còn trong ghi chú

- Bảng số của từng vùng (`vung-*.png`) và các `body`; số nằm ngay trong cốc. Ảnh thật Hino giữ lại, các png tự vẽ được vẽ lại bằng khối.
- Trang 4: tác giả từng hình cấu trúc. Trang 13: vì sao xếp vùng, thành phần cặn đổi theo nhiệt độ khí. Trang 14: giảm lượng phun khi nhiệt độ thấp, chữ regeneration.

## Sửa so với slides.json cũ

- Bỏ câu hỏi thảo luận thứ tư (regeneration nóng bao nhiêu, bao lâu) vì `lesson.md` chỉ có ba câu. Bỏ khỏi ghi chú "tải nhẹ, chạy thành phố, dừng lâu", "chất mềm", "khó tan", "bài kinh điển", "CC BY" của S4: bài không có.
- Trang 6: "bốn chất còn lại bằng 0" sửa thành ba chất. Trang 8 thêm [S3], trang 17 thêm [S4] theo bài.
- Trang 13: vùng 190–325°C ghi "đạt ~22–24%" vì ở 190°C cyanuric acid mới ~2,5% và ở 325°C là ~15%.
