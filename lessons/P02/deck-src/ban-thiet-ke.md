# P02: bản thiết kế (bìa + 31 slide)

**Hình xuyên suốt:** đoạn ống hẹp (hai khối cam bóp ống) trên vòng nước của P01 = điện trở. Ống hẹp nhỏ chạy theo tiến độ ở chân trang.
**Khung nhớ:** bốn việc, dải viên ở góc phải trên cho biết đang học việc nào: GIỮ ĐÈN `#FFD23F`, CHIA ĐIỆN ÁP `#D3C4F7`, GIỮ NÚT `#9FE3DC`, ĐO DÒNG `#BFD7FF`.
**Khung phụ (chương 2):** BAO NHIÊU ÔM `#F5A742`, BAO NHIÊU OÁT `#FF8E85` (cũng là màu của nhiệt tỏa ra).

**Màu khái niệm, như P01:** điện áp tím `#6B3FC9`; dòng điện xanh dương `#1F5FE0`; điện trở cam `#F5A742` (chữ `#8F4300`); nguồn 5 V, 12 V, 9 V và nguy hiểm đỏ `#D42A20`; 0 V và đúng xanh lục `#0A7F57`; nước `#8CD3FF`.
**Màu chương:** Giữ đèn `#8A5A00`, Chọn đúng con `#8F3A0E`, Ba việc còn lại `#4A3FA0`, Khi nó cháy `#9B1C14`, Ôn lại `#55606B`, Đi sâu hơn `#5B2A4E`. Nền tối `#12303A`.

**Hàm mới trong `prelude.js`, dùng lại được:** `DT` điện trở thật có vạch màu (`C3` 330 Ω, `C10` 10 kΩ, hoặc năm màu), `BM` máy bơm điện (có rác kẹt), `NB` nút bấm, `UB` cổng USB, `BO` bo mạch, `NV` hơi nóng, `V4`/`V2` dải viên khung nhớ.

| Trang | Ý | Hình |
|---|---|---|
| 1 | Bỏ đi cho gọn, được không? | ống hẹp thẳng hàng với điện trở thật, Minh, ông thợ, bốn việc |
| 2 | Mục lục | sáu chương trên một ống nước |
| 3 | Bỏ điện trở, đèn cháy | truyện tranh ba khung |
| 4 | Bốn việc | bốn ô quanh một con điện trở |
| 5 | LED không tự giữ mình | cột điện áp nhích, cột dòng điện vọt; mạch nối thẳng |
| 6 | Đoạn ống hẹp giữ cho đèn | vòng nước và mạch điện cạnh nhau |
| 7 | Trước hay sau đều được | hai mạch, điện trở ở trên và ở dưới |
| 8 | 5 − 2 = 3 V | cột 5 V bằng cột 3 V + 2 V, đúng tỷ lệ |
| 9 | 3 : 0,01 = 300 Ω, lấy 330 Ω | phép chia ba khối; hộp ba ngăn |
| 10 | Thử lại 9 mA | mạch có số; thanh 9 trên 20 mA đúng tỷ lệ |
| 11 | Bên trong | hai lõi sứ, ít vòng và nhiều vòng |
| 12 | Vạch màu | ảnh thật và con bốn vạch |
| 13 | 330 Ω | điện trở to, bốn vạch nối xuống bốn ô |
| 14 | Sai số 5% | trục số, khoảng 314-347 đúng tỷ lệ |
| 15 | Nóng lên, công suất | xoa tay cạnh điện trở; phép nhân ba khối |
| 16 | 0,027 W và 0,25 W | hai thanh đúng tỷ lệ; con 6 mm và 9 mm đúng tỷ lệ |
| 17 | Hai câu hỏi | ống hẹp và điện trở nóng |
| 18 | Chia 12 V còn 4 V | cột ba phần thẳng hàng với mạch |
| 19 | Để đo, không để nuôi máy | 12→4, 9→3; bơm đứng yên |
| 20 | Chân nghe lơ lửng | nút đóng, nút hở; máy tự tưới giữa đêm |
| 21 | Điện trở kéo lên | cửa có lò xo, bảng ghép ba cặp |
| 22 | 5 V, 0 V, ngắn mạch | ba mạch; hình không bấm không có mũi tên dòng |
| 23 | Dòng lớn, số vôn cao | hai dải bơm, bề dày mũi tên và thanh vôn theo tỷ lệ 2 : 5 |
| 24 | Tính cho lúc tệ nhất | thanh oát đúng tỷ lệ, hai vạch giới hạn 0,25 W và 2 W |
| 25 | Đo thử | ba bước, đồng hồ mức 2 kΩ |
| 26 | Nạn nhân, thủ phạm | bốn quân đô-mi-nô |
| 27 | Cả bài | một ống, bốn đoạn hẹp, bốn việc |
| 28 | Tự kiểm tra | năm câu trái, đáp án phải |
| 29 | Bảng màu | dải mười màu, sai số, năm vạch, loại dán |
| 30 | Họ hàng | ba loại đổi được, bốn loại ruột |
| 31 | An toàn | USB; ổ điện 220 V; cầu chì; nóng |
| 32 | Nguồn | 15 liên kết bấm được |

**Rút khỏi slide, còn trong ghi chú hoặc bài:** hai con cùng cỡ cản khác nhau hàng nghìn lần; vạch cuối có thể là bạc; dãy E12/E24 [S9]; 0,5 mA qua điện trở kéo lên; công thức công suất thứ hai; giảm công suất khi nóng (70 °C); kéo xuống; tải làm lệch chia áp; chỗ đặt trên bo mạch.
