# P04: bản thiết kế (bìa + 32 slide)

**Hình xuyên suốt:** bánh xe nặng đặt giữa ống nước của P01 = cuộn cảm. Mới đẩy thì ì, đẩy mãi thì quay, thôi đẩy còn đà. Chương 4 (biến áp) tạm cất bánh xe, dùng nam châm. Ống nhỏ có bánh xe chạy theo tiến độ ở chân trang.
**Khung nhớ:** ba việc và một tật, dải viên ở góc phải trên: LÀM ÊM `#FFD23F`, CHẶN RUNG `#9FE3DC`, ĐỔI VÔN `#BFD7FF`, TẬT: VỌT `#FF8E85`.
**Khung phụ (chương 5):** BAO NHIÊU µH `#FFD23F`, BAO NHIÊU AMPE `#FF8E85`, BAO NHIÊU ÔM `#F5A742`.

**Màu khái niệm, như P01 đến P03:** điện áp tím `#6B3FC9`; dòng điện xanh dương `#1F5FE0`; điện trở cam `#F5A742`; 12 V, 220 V và nguy hiểm đỏ `#D42A20`; 0 V và đúng xanh lục `#0A7F57`; nước `#8CD3FF`; tụ điện hồng sen `#F27DB5`. Mới: cuộn dây màu đồng `#D9702B` (lõi và chữ `#93420B`).
**Màu chương:** Bên trong `#8A5A00`, Làm êm và cú vọt `#8F3A0E`, Chặn rung `#14606B`, Biến áp `#2D4A9E`, Chọn và hỏng `#5B2A4E`, Ôn và đi sâu `#4A3FA0`. Nền tối `#12303A`.

**Hàm mới trong `prelude.js`:** `WH` bánh xe, `CO` cuộn dây trên lõi, `CL` ký hiệu cuộn cảm, `TR` biến áp, `NM` nam châm, `SC` cục sạc, `BM` máy bơm, `VA` van chắn ống, `DI` đi-ốt, `MI` nhân vật (Minh, ông thợ).

| Trang | Ý | Hình |
|---|---|---|
| 1 | Cùng sợi dây, sao quấn lại thì khác? | bánh xe trong ống thẳng hàng với ký hiệu cuộn cảm |
| 2 | Mục lục | sáu chương trên ống có bánh xe |
| 3 | Minh định thay bằng dây thẳng | truyện tranh ba khung |
| 4 | Ba việc và một tật | bốn ô quanh một cuộn dây |
| 5 | Quấn lại thành nam châm | dây thẳng, quấn nhiều vòng, thêm lõi |
| 6 | Bánh xe nặng giữa ống | ba hàng: mới đẩy, đẩy mãi, thôi đẩy |
| 7 | Henry | bánh xe nhẹ và nặng; ba khối H, mH, µH |
| 8 | Đo ra gần 0 Ω | lúc dòng đổi và lúc dòng đều |
| 9 | Tụ giữ vôn, cuộn dây giữ dòng | màng và bánh xe như trước gương |
| 10 | Mạch hạ áp đóng mở | van và đồ thị 12 V, 0 V |
| 11 | Cuộn cảm nối liền | hai mạch: van mở, van khóa |
| 12 | Răng cưa quanh 0,2 A | đồ thị 0,1 đến 0,3 A |
| 13 | Vì sao 100 µH | ba đồ thị cùng thang |
| 14 | Thay bằng dây thẳng | hai hàng mạch: 5 V và 12 V |
| 15 | Khóa vòi nhanh | hai ống: đang chảy, khóa phụt |
| 16 | 24 V lên 300 V | hai cột đúng tỷ lệ |
| 17 | Lối vòng qua đi-ốt | mạch máy bơm trước và sau khi ngắt |
| 18 | Đều thì qua, rung thì giữ | hai ống |
| 19 | Cục phình trên dây cáp | ảnh thật và hai hình giải thích |
| 20 | Nam châm phải thay đổi | đưa vào, giữ yên, rút ra |
| 21 | 220 V thành 12 V | biến áp lớn, số vòng hai bên |
| 22 | Không cho không điện | hai hình chữ nhật, cao là vôn, rộng là ampe |
| 23 | Hai dây không chạm | hai phía cách nhau một khe trắng |
| 24 | Cục sạc nhỏ | xô to, chén nhỏ |
| 25 | Ba câu hỏi | ảnh thật và ba thẻ màu |
| 26 | Lõi quá sức | ba bước, bánh xe nhạt dần rồi mất |
| 27 | Vì sao 3 A và 0,1 Ω | cột ampe; thanh vôn hụt |
| 28 | Khi hỏng | cuộn cháy; hai chỗ dễ nhầm |
| 29 | Cả bài | một ống có bánh xe và bốn ô |
| 30 | Tự kiểm tra | năm câu trái, đáp án phải |
| 31 | Tra cứu | bốn loại lõi; tên kỹ thuật |
| 32 | An toàn | được tập và không làm |
| 33 | Nguồn | 16 liên kết bấm được |

`bullets` trong `slides.json` là chữ trong hình và câu chốt; câu phụ dưới tiêu đề không chép vào, như P02 và P03.

**Rút khỏi slide, còn trong ghi chú hoặc mục Đọc thêm của bài:** cách tính răng cưa, sạc không dây, lý do đầy đủ của mạch hạ áp, cách đọc mã in trên cuộn cảm.
