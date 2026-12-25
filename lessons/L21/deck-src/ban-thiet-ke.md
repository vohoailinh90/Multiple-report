# L21: bản thiết kế deck sơ đồ khối (47 trang)

Hình xuyên suốt: một tập hồ sơ vàng (dữ liệu của bạn) đi qua văn phòng của CPU: mặt bàn (RAM), tủ hồ sơ (SSD), nhà kho (HDD, băng từ), tòa tháp cạnh GPU (HBM). Hồ sơ vàng chạy trên thanh chân trang.

| Màu | Mã | Nghĩa |
|---|---|---|
| Xanh ngọc | #0B7A6F, nhạt #7FD6C8 | RAM, cache |
| Xanh dương | #1F5FC4, nhạt #A9C6F7 | SSD; chương 2 |
| Cam | #F58A2B, nhạt #FFC98A | HDD, băng từ; chương 1 |
| Đỏ | #C4244F, nhạt #F7B3C4 | HBM, GDDR; dấu X và cảnh báo |
| Tím | #6B45C6, nhạt #CDBDF5 | CXL, interposer, lưu trữ khác; chương 3 |
| Vàng | #FFD44D | dữ liệu, điểm cần nhìn |
| Xám đá | #46606A | GPU, vật trung tính; chương 4 |

Nền: #0C2B30 (tối), #FDEBD5, #E0EAFC, #ECE6FA, #F5F2EA (sáng, theo chương).

## Từng trang
1 bìa: cả văn phòng · 2 đường đi bốn chặng · 3 bàn trống, tủ và kho còn đồ · 4 kim tự tháp bậc thang · 5 sơ đồ bo mạch · 6 ảnh hai cỡ HDD + hình đúng tỷ lệ · 7 ảnh HDD mở nắp + 4 số · 8 đĩa quay, hai lần chờ, thanh đúng tỷ lệ · 9 track rời và track lợp ngói · 10 nhà kho với thùng 4 TB · 11 ô nhớ giữ hoặc bỏ điện tích · 12 ảnh ba dáng SSD + thanh 22 x 80 · 13 rút ổ khỏi máy chủ · 14 ảnh SSD mở nắp + sơ đồ điều phối · 15 ba bộ đệm ở ba nơi · 16 năm cốc có vạch · 17 thanh tuổi thọ đúng tỷ lệ · 18 dãy trệt và nhà cao tầng · 19 đường một làn có trạm và cao tốc · 20 cột PCIe đúng tỷ lệ + ổ thật · 21 ổ đầy 1/3 mỗi ngày · 22 laptop và dãy ổ máy chủ · 23 lõi NAND, rút ra hay hàn chặt · 24 ảnh USB + nhãn hai bên · 25 phóng to hố laser · 26 cuộn băng + cột dung lượng · 27 hai bia đá · 28 sáu transistor và xô rò · 29 ba ảnh module · 30 rãnh khớp, rãnh lệch · 31 thanh DDR5 + cột giá · 32 điện thoại và card đồ họa · 33 nhà trệt và tòa tháp · 34 mặt cắt tháp, TSV như thang máy · 35 ảnh thật có mũi tên · 36 tháp 12 và 16 lớp + thanh so sánh · 37 kê thêm bàn qua PCIe · 38 bảng bậc thang · 39 công tắc tắt điện · 40 chồng khối theo máy · 41 cây rẽ nhánh theo nhu cầu · 42 hai hiểu lầm 1, 2 · 43 đua tốc độ, hai ổ giống nhau · 44 HBM không vừa khe, Optane niêm phong · 45 tự kiểm tra năm hình + số chưa chắc · 46, 47 nguồn bấm được.

## Rút khỏi slide, chuyển vào ghi chú
Cách tính nửa vòng quay; HAMR, heli; wear leveling; SDUC; giả định bảo hành 5 năm chi tiết; các câu "chỗ dễ nhầm".

## Bỏ hẳn vì không có trong bài
Dung lượng ổ người dùng 1–4 TB; MLC dùng ở trung tâm dữ liệu; PLC "chưa phổ biến"; M.2 "bên trong có thể là SATA"; HDD và băng rẻ nhờ vật liệu từ tính; "HDD rẻ nhất trên mỗi GB"; các câu không nguồn trong ghi chú cũ (ổ 30–32 TB giá 40 USD, chất lượng NAND của USB, đĩa ghi dùng thuốc nhuộm, HBM đắt...).

## Hình
11 ảnh .png tự vẽ được vẽ lại bằng khối (trang 3, 4, 5, 9, 16, 18, 19, 20, 28, 34, 37). 23 ảnh chụp thật giữ nguyên trong `images`.
