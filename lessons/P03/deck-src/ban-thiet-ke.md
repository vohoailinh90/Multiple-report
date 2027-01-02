# P03: bản thiết kế (bìa + 33 slide)

**Hình xuyên suốt:** màng cao su hồng sen trong ống nước của P01 = tụ điện. Màng cong là đang chứa, màng thẳng là đã trả hết. Việc 1, 2, 3: màng ở nhánh rẽ; việc 4: màng chắn ngang đường đi. Ống nhỏ có màng chạy theo tiến độ ở chân trang.
**Khung nhớ:** bốn việc, dải viên ở góc phải trên: GÁNH NGUỒN `#FFD23F`, NUÔI CHIP `#D3C4F7`, HẸN GIỜ `#9FE3DC`, CHẶN ĐỨNG YÊN `#BFD7FF`.
**Khung phụ (chương 4):** BAO NHIÊU µF `#F27DB5`, BAO NHIÊU VÔN `#FF8E85`, CÓ CHIỀU KHÔNG `#B7E08A`.

**Màu khái niệm, như P01 và P02:** điện áp tím `#6B3FC9`; dòng điện xanh dương `#1F5FE0`; điện trở cam `#F5A742`; nguồn 5 V, 12 V và nguy hiểm đỏ `#D42A20`; 0 V và đúng xanh lục `#0A7F57`; nước `#8CD3FF`. Mới: tụ điện hồng sen `#F27DB5` (chữ và ký hiệu `#A3195B`). Ba mức khi so trị số: nhỏ quá `#FFD5CE`, vừa đủ `#DDF3E4`, to quá `#FFF1C9`.
**Màu chương:** Bên trong `#8A5A00`, Gánh và nuôi `#8F3A0E`, Hẹn giờ và chặn `#4A3FA0`, Chọn và lắp `#14606B`, Coi chừng `#9B1C14`, Ôn và đi sâu `#5B2A4E`. Nền tối `#12303A`.

**Hàm mới trong `prelude.js`:** `CP` ký hiệu tụ, `MG` màng cao su (có bản cho ống đứng), `LN` tụ hóa, `LR` tụ hóa nằm trên mạch với dải trừ ở phía 0 V, `HG`/`DG` tụ gốm, `MA` máy tưới, `IC` chip, `HE`/`CU`/`WV` đồ thị, `BR` câu chốt, `PN`/`HS` khung và dải tên, `ON` nhận nhiều ống thông nhau.

| Trang | Ý | Hình |
|---|---|---|
| 1 | Không chạm nhau thì điện đi qua sao được? | màng trong ống thẳng hàng với ký hiệu tụ |
| 2 | Mục lục | sáu chương trên ống có màng |
| 3 | Máy bơm quay, màn hình tắt | truyện tranh ba khung |
| 4 | Bốn việc | bốn ô quanh một con tụ |
| 5 | Hai tấm không chạm nhau | mặt cắt lớn; ký hiệu; vật thật |
| 6 | Đẩy thì chứa, thôi thì trả | hai ống, màng cong và màng thẳng |
| 7 | Dòng điện đi qua tụ thế nào | ba lúc: đang nạp, đã đầy, đẩy rồi kéo mãi; dấu ✕ ở lớp giữa |
| 8 | Điện dung, µF, nF | tấm hẹp xa và tấm rộng sát; ba khối nhỏ dần |
| 9 | Thời hằng, vì sao 10 kΩ và 100 nF | phép nhân ba khối; ba thanh đúng tỷ lệ |
| 10 | Nhanh lúc đầu, chậm dần | đường nạp có số, đường xả |
| 11 | Bơm quay kéo bo mạch hụt theo | bốn bước: bơm, cột 12 V, cột 5 V, máy tắt |
| 12 | Tụ ở nhánh rẽ | vòng nước và mạch thật cạnh nhau |
| 13 | Vì sao 1.000 µF | hai đồ thị 2,5 V và 4,75 V; con to quá |
| 14 | Nguồn ở xa không kịp | hai đường dây, có và không có tụ |
| 15 | Vì sao 100 nF | ba hàng, thanh vôn còn lại đúng tỷ lệ |
| 16 | Con to lâu, con nhỏ nhanh | bo mạch thật có cả hai con |
| 17 | Nút nảy, chân nghe | quả bóng nảy; đồ thị đếm ba lần |
| 18 | Con thứ ba nuốt lần nảy | ba mạch: chạm, nảy hở, chạm lại |
| 19 | Vì sao cũng 100 nF | ba hàng có đồ thị trong một lần nảy |
| 20 | Chặn đẩy đều, truyền cái rung | hai ống, màng dừng và màng rung |
| 21 | Giữ 2,5 V, cho "bíp" qua | sóng trước tụ, tụ nối tiếp, sóng quanh 0 V, loa |
| 22 | Ba câu hỏi | ảnh thật và ba thẻ màu |
| 23 | Vì sao 16 V | hai thanh 5 V và 16 V đúng tỷ lệ |
| 24 | Gốm xếp chồng, hóa cuộn tròn | hai mặt cắt |
| 25 | Vạch trừ, chân dài | con tụ hóa to nối 0 V và 5 V |
| 26 | Lắp ngược | bốn bước, nền đỏ dần |
| 27 | Già đi vì khô | hai bình cạn dần; cột 1 và 2; dấu hiệu |
| 28 | Rút phích vẫn còn điện | cục nguồn, đèn flash, lò vi sóng |
| 29 | Cả bài | một ống: ba nhánh rẽ, một chỗ chắn ngang |
| 30 | Tự kiểm tra | năm câu trái, đáp án phải |
| 31 | Tra cứu | mã 104, cách nối, tụ tách nguồn, ESR |
| 32 | Đổi lớp ngăn | tụ màng, tantalum, siêu tụ, tụ gốm hụt điện dung |
| 33 | An toàn | nên và không mở |
| 34 | Nguồn | 18 liên kết bấm được |

`bullets` trong `slides.json` là chữ trong hình và câu chốt; câu phụ dưới tiêu đề không chép vào, như P02.

**Rút khỏi slide, còn trong ghi chú hoặc bài:** phép tính đủ số 0; cách tính vôn tụt; bảng 1 nF, 100 nF, 10 µF có số; số của Murata [S6]; mức cao, thấp của chip; tuổi thọ 2.000 giờ; tụ trong cục nguồn; LM2596 [S17]; tụ 470 µF trước loa và mạch khuếch đại; lọc âm; cách xả tụ thấp áp.
