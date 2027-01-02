# P01: bản thiết kế (bìa + 34 slide)

**Hình xuyên suốt:** vòng nước có máy bơm = mạch điện có pin. Vòng mạch nhỏ (pin và đèn) chạy theo tiến độ ở chân trang.
**Khung nhớ:** VẼ `#9FE3DC` → ĐOÁN `#F9BDD8` → ĐO `#FFD23F` (bìa, trang 3, trang 25).

**Màu khái niệm, giữ suốt deck:** điện áp tím `#6B3FC9` (cả điểm có số vôn nằm giữa 0 và 9 V); dòng điện xanh dương `#1F5FE0`; điện trở cam `#F5A742` (chữ `#8F4300`);
9 V, dây đỏ và nguy hiểm đỏ `#D42A20`; 0 V/GND và đúng xanh lục `#0A7F57`; nước `#8CD3FF`. Dây vàng chỉ ở mạch tập, dây đỏ chỉ ở mạch đèn báo.
**Màu chương:** Vòng điện `#0B6B74`, Ba con số `#A81E68`, Vẽ và đoán `#5E6414`, Đo và tìm lỗi `#7A4F35`, Ôn lại `#55606B`, Đi sâu hơn `#5B2A4E`. Nền tối `#12303A`.

**Hàm dùng lại cho các bài P sau (`prelude.js`):** ký hiệu `BT` pin, `RZ` điện trở, `LE` đèn LED, `GN` đất, `ND` nút, `LO` vòng kín có pin, `VT` nhãn vôn, `TP` mạch tập, `DN` mạch đèn báo;
vật thật `BC` bo cắm (trả về toạ độ lỗ), `RT` điện trở, `DY` dây có viền, `PI` pin; `MT` đồng hồ đo (trả về ba lỗ), `QD` dây và que đo; vòng nước `ON` ống, `PU` máy bơm, `HP` đoạn hẹp; `MI` Minh và ông thợ.

| Trang | Ý | Hình |
|---|---|---|
| 1 | Thay hết hay tìm đúng chỗ hỏng? | vòng nước = mạch điện, Minh, ông thợ, ba khối nhớ |
| 2 | Mục lục | sáu chương là sáu nút trên một mạch kín |
| 3 | Vẽ, đoán, đo | Minh bí, ông thợ, ba bước |
| 4 | Điện đi một vòng | hai vòng cạnh nhau, vòng nhỏ bị cắt |
| 5 | Hở mạch, ngắn mạch | vòng đứt; đường tắt đỏ bốc khói |
| 6 | Điện áp là độ chênh | hai cột nước; hai cực pin |
| 7 | GND là mốc 0 | núi trên mặt biển; cột 9 V và 5 V đúng tỷ lệ trên cùng một vạch 0 |
| 8 | Dòng điện, điện trở | ống rộng, ống bị bóp |
| 9 | Ba con số | vòng nước đánh số 1, 2, 3 và bảng |
| 10 | Phép chia | công thức ba khối màu, hai phép thử gấp đôi |
| 11 | Cản quá ít thì cháy | thanh 6 mA và 900 mA đúng tỷ lệ 1:150 |
| 12 | Hai đoạn hẹp | vòng nước hai đoạn hẹp, thanh sức đẩy chia hai |
| 13 | Điểm giữa 4,5 V | bốn bước tính; bậc thang điện áp đúng tỷ lệ |
| 14 | Sơ đồ là bản đồ | mạch lộn xộn → vòng gọn; bản đồ tàu điện |
| 15 | Bốn ký hiệu | bốn ký hiệu vẽ to |
| 16 | Ba bước đọc | bàn tay đi trên sơ đồ |
| 17 | Đồng hồ đo | ảnh thật có ba mũi chỉ; máy chia mức |
| 18 | Đo ra 4,6 V | cùng mạch, dời que đỏ |
| 19 | A, B, C | sơ đồ mạch đèn báo |
| 20 | Dây đỏ đứt | truyện tranh bốn khung |
| 21 | Trước và sau chỗ đứt | ống bịt và dây đứt xếp thẳng hàng |
| 22 | Đọc ba con số | bốn dải mạch có dấu X, ô màu theo số vôn, viền vàng ở điểm cuối còn 9 V |
| 23 | Ba cách đặt đồng hồ | ba mạch nhỏ có đồng hồ |
| 24 | Trả về V | đồng hồ mức mA nối tắt pin; đồng hồ đã trả về V |
| 25 | Cả bài | năm ý trên một mạch kín, giữa là VẼ, ĐOÁN, ĐO |
| 26 | Tự kiểm tra | năm câu trái, đáp án phải |
| 27 | Song song | hai mạch đèn, công tắc bếp hở |
| 28 | Chấm và tên | hai chỗ dây cắt; hai GND nối ngầm |
| 29 | Bo cắm | ảnh thật và hình nhìn xuyên |
| 30 | Lắp mạch tập | bo cắm hàng 8-32, bảng nối, lỗi cùng hàng |
| 31 | Đo điện trở | rút pin, rút điện trở, chạm hai chân |
| 32 | Đo dòng | đồng hồ lấp vào chỗ hở của vòng |
| 33 | Bốn điều đọc thêm | thanh công suất đúng tỷ lệ, electron, một chiều và xoay chiều, 4,5 + 4,5 |
| 34 | An toàn | pin và USB; ổ điện; nối tắt; khói |
| 35 | Nguồn | 17 liên kết bấm được |

**Rút khỏi slide, còn trong ghi chú hoặc bài:** 30 mA qua ngực, pin 7,2-9,6 V, màn hình hiện 1 hoặc OL, đèn bị chập hoặc lắp ngược, hàng nguồn bị ngắt giữa bo, tính điện trở song song, k và M.
