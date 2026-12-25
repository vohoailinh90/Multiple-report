# L19: bản thiết kế sơ đồ khối

**Hình xuyên suốt:** cái van trên đường ống. Tay van cam nhỏ (Base/Gate) điều khiển dòng lớn đi từ ống xanh dương (Collector/Drain) sang ống xanh lục (Emitter/Source). Van nhỏ chạy theo tiến độ ở chân trang.

**Màu chân (chỉ dùng cho chân):** cam `#F47B20`, xanh dương `#1F5FE0` (cũng là dòng chính), xanh lục `#0A7F57`.
**Màu chương:** LÀM QUEN `#FFD23F` (vàng cũng là màu nhấn "bật"), BJT `#6B3FC9`, FET `#C2185B`, SO SÁNH `#55606B`, THỰC HÀNH `#7A4F35`. Nền tối và mực `#0C2B30`, trạng thái tắt `#CFD8DA`.

| Trang | Ý | Hình | Rút khỏi slide (đưa vào ghi chú) |
|---|---|---|---|
| 1 | Bìa | van lớn, ba khối nhớ | |
| 2 | Mục lục | ống góp năm nhánh van | |
| 3 | Vặn nhẹ, dòng lớn đổi theo | van có tên chân; sóng nhỏ thành sóng lớn, xung nhỏ thành xung lớn | |
| 4 | Hai họ | cây rẽ nhánh sáu ký hiệu | loại suy giảm |
| 5 | Vỏ không cho biết chân | ba ảnh có nhãn chỉ vào, hai linh kiện với chân tô màu | tản nhiệt nối điện |
| 6 | NPN | ảnh, ký hiệu, cột VBE có vạch 0,6 V, van mở/đóng | |
| 7 | Dòng NPN | mạch, 1 ô cam so với 100 ô xanh đúng tỷ lệ | diode bảo vệ relay |
| 8 | PNP | soi gương NPN, cột 12 V và 5 V đúng tỷ lệ | |
| 9 | MOSFET N | khe oxit; ống Drain–Source rộng dần theo VGS | dòng nạp xả, lớp đảo |
| 10 | Low-side | hai mạch tắt/bật, số 1-2-3 chỉ vào linh kiện | RDS(on) khi bật |
| 11 | MOSFET P | mạch high-side, thang độ cao điện áp Gate | |
| 12 | Cấu trúc | hai lát cắt, hạt bị kéo lên thành cầu | |
| 13 | JFET | ống bị lớp nghèo bóp ba nấc | công dụng JFET |
| 14 | BJT và MOSFET | bảng hai bên một trục, mỗi ô một hình nhỏ | giải thích tổn hao |
| 15 | Bốn ký hiệu | ma trận 2x2: cột N lên, cột P xuống | |
| 16 | Đo kiểm | đồng hồ, que đo, hai diode, bảng kết quả | |
| 17 | Ứng dụng | 1 van, 2 van, 4 van, bo ECU | Darlington, bám Emitter, vi xử lý |
| 18 | Tự kiểm tra | bảng nhớ bên trái, năm câu hỏi kèm số trang | đáp án |
| 19 | Nguồn | 10 nguồn kiến thức, 8 ảnh, 18 liên kết | |

Đối chiếu mục `##`: 3 (là gì), 4 (phân loại), 5 (hình dạng), 6-7 (NPN), 8 (PNP), 9-10 (MOSFET N), 11-12 (MOSFET P), 13 (JFET), 14 (so sánh), 15 (bảng ký hiệu), 16 (đo), 17 (ứng dụng), 18 (cheat sheet), 19 (nguồn).
