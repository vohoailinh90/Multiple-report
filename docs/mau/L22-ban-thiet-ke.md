# L22 OKX · bản thiết kế "Khu chợ 5 gian"

> Bản thiết kế mẫu, giữ để xem cách viết và mức chi tiết. Đây là bản **trước khi soi**: chữ, số trang ở chân slide và nền của vài slide đã đổi
> khi dựng. Nội dung đúng là `lessons/L22/slides.json` và deck; đừng lấy chữ hay số liệu từ file này.

**Hình xuyên suốt:** đồng xu vàng của bạn lăn qua một khu chợ năm gian; ở mỗi gian, hỏi xem điều gì có thể lấy mất một miếng của nó.
**Khung nhớ 5 chữ:** SÀN → TÚI → ĐÒN → PHÍ → KHÓA. Khu chợ, túi, đòn, chìa khóa là phép so sánh của người viết (ghi ở slide 2).

14 slide kể cả bìa và nguồn. Toạ độ ghi `[x, y, rộng, cao]`, khung 1920x1080.

## Hệ thống chung

| Màu | Hex | Chỉ dùng cho | Chữ trên nền đó |
|---|---|---|---|
| Vàng xu | #FFD84D | tiền của bạn, và chỉ tiền của bạn | mực |
| SÀN lục lam | #0B7A75 | chương 1 | trắng (5,2:1) |
| TÚI tím | #6D45C4 | chương 2 | trắng (6,4) |
| ĐÒN đỏ mận | #C22560 | chương 3 | trắng (5,6) |
| PHÍ cam | #F58A3C | chương 4 | mực (6,1) |
| KHÓA lam | #1E5FC2 | chương 5 | trắng (6,0) |
| Mực chợ đêm | #0C2B30 | viền, chữ, mũi tên, nền tối; dấu trừ = phần mất | trắng |
| Xám | #D7DEDC | "chưa / không / không biết", luôn kèm viền nét đứt | mực |
| Chữ phụ | #3E565A trên nền sáng; #B9D3D1 trên nền tối | | |

Nền theo chương: SÀN #DDF3EE · TÚI #EAE3FA · ĐÒN #FBE0E8 (slide 7 nền tối) · PHÍ #FFE9D6 · KHÓA #DFEAFB · trung tính #F6F4EC.

- **Đồng xu**: vẽ, không dùng emoji. Elip #FFD84D viền mực 5 + elip trong bằng 72% chỉ viền mực 3. Số tiền viết giữa.
- **Gian hàng**: thân trắng viền mực 5, bóng cứng lệch 8 (mực; trên nền tối dùng #2F5A60). Mái là 5 dải đều nhau xen kẽ màu chương và trắng,
  mỗi dải là chữ nhật + nửa elip bên dưới thò 20px, đều viền mực 4. Chỉ dùng mái ở bìa, slide 2, 8, 12, 14.
- **Khối**: bo góc 20, viền mực 5, bóng 8. Chữ cách viền ít nhất 28 ngang, 20 dọc. Khối cao hơn chữ của nó ít nhất 40.
- **Đầu slide** (3-13): nhãn chương là viên thuốc [96, 28, tự co, 40], nền màu chương, chữ 24 đậm `CHƯƠNG 1 · SÀN`. Tiêu đề [96, 72, 1728, 84] cỡ 72, một dòng (đo bằng Liberation Sans đậm: dài nhất 1.463px).
  Câu phụ [96, 160, 1728, 44] cỡ 30, chữ phụ. Sơ đồ y 230-940. Slide 2 và 14 không có số chương: viên thuốc mực `MỤC LỤC` / `NGUỒN THAM KHẢO`.
- **Chân trang**: đường mực dày 5 từ x 96 đến 516 ở y 1012; đồng xu 40px, tâm x = 116 + 380 × (n−1)/13, tâm y 990 (lăn trên đường); trên nền tối, đường và chữ dùng #B9D3D1.
  Chữ 24 tại [548, 984, 1110, 40]: `n/14 · Nguồn...`. Không đặt gì ở x > 1670 và y > 945.
- Cỡ chữ: ô chính 30-36 đậm, giải thích 28, số lớn 56-88. Mũi tên mực dày 7, chỉ có nơi nêu dưới đây.
- Dấu trừ "mất": elip mực 64px, chữ "−" trắng 48. Dấu ✕ vẽ bằng 2 đường mực dày 7.

---

## 1. Bìa (nền #0C2B30)

- [96, 100, 1000, 40] cỡ 28 đậm #FFD84D: `BÀI L22 · SỐ LIỆU TÍNH ĐẾN 12/11/2026`
- [96, 160, 1150, 190] cỡ 150 đậm trắng: `Đi chợ OKX`
- [96, 370, 1080, 110] cỡ 40 trắng: `Sàn giao dịch tiền mã hóa này vận hành ra sao, và đồng tiền của bạn có thể hụt ở đâu?`
- Đồng xu lớn [1400, 90, 390, 390], chữ giữa hai dòng cỡ 48 mực: `Tiền / của bạn`.
- Mặt đường: chữ nhật kem #F6F4EC [0, 900, 1920, 24].
- Năm gian đứng trên đường, y 580-900: mỗi gian rộng 296, cách nhau 62, x = 96, 454, 812, 1170, 1528. Mái cao 80, thân cao 240.
  Trong thân: hình 110px ở y 680, chữ 44 đậm ở y 815. SÀN 🏪 · TÚI 👛 · ĐÒN (vẽ: tam giác đỏ mận 60px đỡ một thanh mực nghiêng 110px) · PHÍ 🧾 · KHÓA 🔑.
- [96, 960, 1500, 40] cỡ 28 #B9D3D1: `Bài học về cách một sàn vận hành, không phải lời khuyên đầu tư.`
- Không có chân trang, không có mũi tên.

**Ghi chú:** Hãy tưởng tượng bạn cầm một đồng xu đi vào một khu chợ lạ. Bài này dẫn đồng xu đó qua năm gian. Gian Sàn cho biết đây là chợ nào và bán gì. Gian Túi nói tiền của bạn nằm chung hay nằm riêng. Gian Đòn giải thích vì sao một khoản cọc nhỏ có thể mất rất nhanh. Gian Phí tính phần bị trừ mỗi lần mua bán. Gian Khóa nói về cách giữ an toàn. Bài mô tả cách một sàn vận hành, không khuyên bạn mua, bán hay mở tài khoản.

## 2. Mục lục (nền #F6F4EC)

- Tiêu đề: `Mục lục` · Câu phụ: `Nhớ 5 gian: Sàn, Túi, Đòn, Phí, Khóa. Khu chợ là cách so sánh của bài cho dễ nhớ.`
- **Con đường** giữa chợ: chữ nhật mực [0, 555, 1920, 70], vạch giữa nét đứt kem dày 6 ở y 590. Đồng xu 90px ở tâm (240, 590).
- Ba gian phía trên [96 | 710 | 1324, 235, 500, 310]; hai gian phía dưới [403 | 1017, 640, 500, 295]. Mái cao 74.
  Trong thân: số chương trong elip màu chương 60px [+28, +100]; chữ gian 52 đậm [+104, +98]; dòng ý 28 [+28, +184, 330, 80]; hình 110 [+365, +130].

| Gian | Vị trí | Dòng ý | Hình |
|---|---|---|---|
| 1 SÀN | trên trái | OKX là ai, bán những gì | 🏪 |
| 2 TÚI | dưới trái | Tiền để chung hay để riêng | 👛 |
| 3 ĐÒN | trên giữa | Cọc nhỏ, lãi lỗ lớn | đòn bẩy vẽ |
| 4 PHÍ | dưới phải | Mỗi lần mua bán mất bao nhiêu | 🧾 |
| 5 KHÓA | trên phải | Giữ tiền, kiểm tra, tự hỏi | 🔑 |

- Lối ra: chữ 28 đậm [1560, 690, 264, 120]: `Lối ra: câu đố, lưu ý, nguồn`. Không kẻ mũi tên; số 1-5 dẫn mắt.
- Chân: `2/14`

**Ghi chú:** Hãy nhìn con đường ở giữa và đọc theo số từ một đến năm. Hai gian đầu cho biết bạn đang ở đâu và tiền được cất thế nào. Gian thứ ba khó nhất vì có đòn bẩy, tức là dùng khoản cọc nhỏ để giữ một giao dịch lớn hơn. Gian thứ tư nói về phí. Gian thứ năm gom những việc giữ an toàn: chìa khóa cho phần mềm, báo cáo dự trữ, ba câu tự hỏi. Khu chợ chỉ là phép so sánh; trên trang OKX không có năm gian này.

## 3. SÀN · lịch sử (nền #DDF3EE)

- Tiêu đề: `Hai lần đổi tên, hai lần vấp`
- Câu phụ: `OKX là sàn tiền mã hóa tập trung: một công ty đứng giữa cho người mua và người bán.`
- **Đường thời gian đúng tỷ lệ năm**: chữ nhật mực [96, 560, 1728, 36]. Vị trí x = 180 + 124 × (năm − 2013).
- Biển phía trên (cột mực dày 7 từ đáy biển y 430 xuống 560; biển lục lam chữ trắng, cao 170, y 260): năm 44 đậm, chữ 28.
  - [96, 260, 300, 170] cột x 180: `2013` / `Okcoin ra đời*`
  - [530, 260, 300, 170] cột x 676: `2017` / `Tên mới: OKEx`
  - [1146, 260, 300, 170] cột x 1296: `2022` / `Tên mới: OKX`
  - [1518, 260, 306, 170] cột x 1668: `2025` / `Trở lại Mỹ`
- **Hai ổ gà**: khoét đường bằng nửa elip màu nền rộng 90 cao 60 tại x 862 (7/2018) và x 1146 (10/2020), viền dưới mực 5. Từ đáy ổ một đoạn mực thẳng xuống khối trắng:
  - [560, 690, 500, 210] (đoạn nối x 862): `7/2018` 40 đậm / `Quỹ bảo hiểm không đủ bù lỗ: người đang lãi bị thu hồi 17% phần lãi` 28
  - [1100, 690, 500, 210] (đoạn nối x 1146): `10/2020` 40 đậm / `Tạm ngừng rút tiền, đến cuối tháng 11/2020 mới mở lại` 28
- Chữ 28 [96, 690, 420, 210]: `* Wikipedia ghi mốc này "cần dẫn nguồn".`
- Chân: `3/14 · Nguồn: Wikipedia [S1], nguồn ngoài OKX duy nhất của bài`

**Ghi chú:** Đường này vẽ đúng tỷ lệ thời gian. Phía trên là các mốc của sàn, phía dưới là hai lần vấp. Năm 2018, một nhà giao dịch bị buộc thanh lý với khoản lỗ rất lớn, quỹ bảo hiểm không đủ bù nên người đang có lãi chưa thực hiện bị thu hồi mười bảy phần trăm phần lãi. Năm 2020, sàn tạm ngừng rút tiền khi người sáng lập hợp tác với một cuộc điều tra của cảnh sát. Năm 2021, sàn thông báo ngừng phục vụ khách ở Trung Quốc đại lục. Tất cả lấy từ Wikipedia, trang ai cũng sửa được; bài chưa đọc từng nguồn gốc.

## 4. SÀN · sản phẩm (nền #DDF3EE)

- Tiêu đề: `Trước khi bấm mua: bạn cầm gì trong tay?`
- Câu phụ: `OKX chia công cụ giao dịch thành 5 loại. Bài gom chúng thành hai nhánh.`
- **Cây rẽ nhánh.** Gốc: khối lục lam [760, 240, 400, 110] trắng 36 đậm `5 loại giao dịch`. Hai mũi tên gấp khúc từ đáy gốc (960, 350) xuống y 385, sang x 440 và x 1330, xuống 420.
- Nhánh trái, khối trắng [96, 420, 690, 130]: đồng xu 80 [124, 445]; `Đồng tiền mã hóa` 36 đậm; `ví dụ bitcoin (BTC)` 28.
- Nhánh phải, khối trắng [836, 420, 988, 130]: 📄 80 [864, 445]; `Một hợp đồng chạy theo giá` 36 đậm; `gọi chung là phái sinh` 28.
- Lá, y 610-910 cao 300, nối với nhánh bằng đường thẳng (không đầu mũi tên). Nền trắng, dải lục lam cao 70 trên cùng ghi tên 32 đậm trắng, giải thích 28 bên dưới:
  - [96, 610, 330, 300] `Giao ngay` · `Mua bán trực tiếp`
  - [456, 610, 330, 300] `Ký quỹ` · `Đặt tiền cọc để giao dịch`
  - [836, 610, 309, 300] `Vĩnh cửu` · `Không có ngày hết hạn`
  - [1175, 610, 309, 300] `Kỳ hạn` · `Có ngày hết hạn`
  - [1514, 610, 310, 300] `Quyền chọn` · `Mua quyền giao dịch ở giá định trước`
- Chân: `4/14 · Nguồn: [S3][S8]. Hai nhánh là cách gom của người viết. Loại có sẵn tùy khu vực [S5]`

**Ghi chú:** Câu hỏi đầu tiên của người mới nên là: mình sẽ cầm gì. Ở nhánh trái, giao dịch xoay quanh chính đồng tiền mã hóa. Ở nhánh phải, bạn giữ một hợp đồng có lãi lỗ chạy theo giá; giữ hợp đồng bitcoin không giống có bitcoin trong tài khoản. Tên tiếng Anh theo thứ tự là spot, margin, perpetual swap, futures và options. Lời giải nghĩa quyền chọn là kiến thức chung do người viết thêm, tài liệu chỉ liệt kê tên. Bản Hoa Kỳ còn có bot, sao chép giao dịch và vài nhóm khác; khu vực của bạn có thể khác.

## 5. TÚI · tài khoản (nền #EAE3FA)

- Tiêu đề: `Người mới ở bậc 1: chưa có ký quỹ`
- Câu phụ: `Tài khoản hợp nhất: một tài khoản dùng cho cả 5 loại. Ký quỹ là tiền cọc bảo đảm.`
- **Trái: cầu thang 4 bậc**, cùng đáy y 910, mỗi bậc rộng 215, liền nhau, x = 96, 311, 526, 741 (hết ở 956). Nền tím, chữ trắng; tên 30 đậm, chữ 28, riêng ở đây lề trong ngang 18; bậc 1 nền trắng chữ mực.
  - Bậc 1 [96, 730, 215, 180]: `1` / `Đơn giản` / `Không ký quỹ`
  - Bậc 2 [311, 600, 215, 310]: `2` / `Một loại tiền` / `Chung cọc nếu cùng tiền thanh toán`
  - Bậc 3 [526, 470, 215, 440]: `3` / `Đa tiền` / `Chung cọc cả khi khác tiền thanh toán`
  - Bậc 4 [741, 340, 215, 570]: `4` / `Danh mục` / `Thêm bù trừ rủi ro giữa phái sinh cùng chỉ số`
  - Đồng xu 110 đứng trên bậc 1, tâm (203, 672). Chữ 30 đậm [96, 545, 205, 70]: `Mặc định ở đây`
- **Phải: hai túi**. Tiêu đề nhỏ 34 đậm [1020, 240, 804, 48]: `Khi đã ký quỹ, chọn kiểu túi:`
  - Túi CHUNG [1020, 305, 804, 285] trắng, bo 60. 👛 90 [1050, 335]; `Chung (chéo, cross)` 34 đậm [1160, 345]; ba đồng xu 90 đặt sát nhau [1060 | 1160 | 1260, 460], xu giữa mang dấu trừ;
    chữ 28 [1390, 455, 400, 110]: `Một vị thế lỗ có thể ăn sang cọc của vị thế khác`
  - Túi RIÊNG [1020, 625, 804, 285] trắng, bo 60. 👛 90 [1050, 655]; `Riêng (cô lập, isolated)` 34 đậm [1160, 665]; ba ngăn viền mực 5 [1050 | 1160 | 1270, 770, 100, 110], mỗi ngăn một xu 76, ngăn giữa mang dấu trừ;
    chữ 28 [1400, 775, 390, 110]: `Rủi ro đo riêng, tách khỏi túi chung`
- Không có mũi tên giữa thang và túi.
- Chân: `5/14 · Nguồn: [S2]. Hệ quả của túi chung là suy luận của người viết. Vị thế: giao dịch đang mở`

**Ghi chú:** Bên trái là bốn chế độ của tài khoản hợp nhất. Bậc cao hơn không có nghĩa là tốt hơn, chỉ là cho dùng chung cọc rộng hơn và khó hiểu hơn. Bên phải là hai cách để cọc. Túi chung tận dụng vốn, nhưng một giao dịch xấu có thể lấy cọc của giao dịch khác. Túi riêng thì rủi ro được đo tách ra. Muốn đổi chế độ, bạn phải hủy hết lệnh chờ và đóng hết vị thế; vài chế độ có thể đòi làm bài kiểm tra kiến thức. Tài liệu API gọi các chế độ này bằng tên khác, nên hãy so theo tính năng.

## 6. ĐÒN · đòn bẩy (nền #FBE0E8)

- Tiêu đề: `Đòn bẩy 10 lần: giá giảm 10%, cọc gần hết`
- Câu phụ: `Ví dụ của OKX: mua hợp đồng vĩnh cửu 0,1 BTC ở giá 60.000 USDT (đồng tiền số neo theo đô la).`
- **Một ô = 600 USDT, đúng tỷ lệ.** Ô vuông 130, cách 14; cột k ở x = 398 + 144 × (k−1). Nhãn hàng [96, …, 280, 130], 30 đậm + 28.
  - Hàng A y 250: nhãn `Cọc của bạn` / `600 USDT`. Cột 1: ô **vàng** ghi `600`. Bên phải, chữ 32 [572, 265, 1250, 100]: `Chỉ cần đặt cọc 1 ô để giữ một vị thế 10 ô.`
  - Hàng B y 450: nhãn `Vị thế` / `6.000 USDT`. 10 ô đỏ mận, mỗi ô ghi `600` trắng 32.
  - Hàng C y 650: nhãn `Giá giảm 10%` / `còn 5.400 USDT`. Cột 1: ô xám nét đứt có dấu trừ; cột 2-10: 9 ô đỏ mận.
  - Cột 1 thẳng hàng có chủ ý: ô mất **bằng** ô cọc. Khung nét đứt mực 5 bao cột 1 [384, 236, 158, 558].
- Thanh dưới, khối mực [96, 830, 1728, 100]: ⚠️ 60 [124, 850], chữ trắng 32 đậm [210, 830, 1590, 100]: `Thanh lý (sàn tự đóng vị thế) đến sớm hơn, không chờ mất hết cọc.`
- Chân: `6/14 · Nguồn: ví dụ và thanh lý [S3]. Mức giảm 10% là phép tính của người viết, chưa kể phí`

**Ghi chú:** Mỗi ô đáng giá sáu trăm USDT. Bạn chỉ đặt cọc một ô nhưng lãi lỗ tính trên cả mười ô. Giá giảm khoảng mười phần trăm thì vị thế hụt đúng một ô, bằng cả khoản cọc. Chiều ngược lại cũng khuếch đại: ví dụ của OKX, giá lên từ 60.000 đến 61.000 thì lãi 100 USDT, chưa tính phí. Trên thực tế sàn không đợi đến lúc cọc về không; khi vốn thấp hơn mức duy trì, lệnh có thể bị hủy, giảm hoặc thanh lý. Sàn dùng giá đánh dấu, tiếng Anh là mark price, để xét việc này, không phải giá khớp gần nhất.

## 7. ĐÒN · funding (nền #0C2B30, chữ trắng)

- Tiêu đề: `Cứ 8 giờ, một bên trả tiền cho bên kia`
- Câu phụ: `Funding: khoản chuyển giữa bên mua và bên bán, kéo giá hợp đồng về gần giá giao ngay.`
- **Đồng hồ 24 giờ** bên trái: elip kem [140, 310, 560, 560] viền đỏ mận 14, tâm (420, 590). Ba đồng xu 120 trên viền:
  tâm (420, 310) `00:00`, (662, 730) `08:00`, (178, 730) `16:00`, chữ 28 đậm mực. Giữa: `8 giờ` 72 đậm mực + `một lần (giờ UTC)` 28.
  Dưới [96, 890, 650, 44] 28 đậm: `Giờ Việt Nam: 7:00, 15:00, 23:00`
- **Bên phải, hai làn đường.** Ô người: trắng 250x130, hình 64 + chữ 30 đậm. Mũi tên vàng dày 14 giữa hai ô, một xu 64 nằm trên mũi tên.
  - Làn 1, y 300: 📈 `Bên mua` [830, 300] **→** 📉 `Bên bán` [1574, 300]; nhãn trên mũi tên 30 đậm [1100, 250, 454, 44] `Tỷ lệ dương`
  - Làn 2, y 510: 📈 `Bên mua` [830, 510] **←** 📉 `Bên bán` [1574, 510]; nhãn [1100, 460, 454, 44] `Tỷ lệ âm`
- **Ví dụ**, khối trắng [830, 690, 994, 240]: dòng 28 đậm [858, 710] `Bên mua giữ vị thế 1.000 USDT qua ba lần tính:`
  - ba ô kem 180x120 ở y 780, x 858, 1052, 1246: `+0,01%`/`trả 0,1` · `+0,03%`/`trả 0,3` · `−0,02%`/`nhận 0,2`; dấu `=` 48 đậm ở x 1446; ô vàng [1500, 780, 296, 120]: `Trả 0,2 USDT` 36 đậm.
- Chân: `7/14 · Nguồn: [S5], ví dụ [S4]. Giờ Việt Nam do người viết đổi`

**Ghi chú:** Hợp đồng vĩnh cửu không có ngày hết hạn, nên cần một cơ chế kéo giá của nó về gần giá giao ngay. Đó là funding. Tỷ lệ dương thì bên mua trả bên bán, tỷ lệ âm thì ngược lại; OKX nói sàn không thu phí dịch vụ trong khoản chuyển này. Bạn chỉ trả hoặc nhận nếu đang giữ vị thế đúng lúc tính. Tám giờ là mặc định, có hợp đồng tính mỗi một, hai hoặc bốn giờ. Khoản này nhỏ từng lần nhưng cộng dồn: 0,01% mỗi tám giờ thành 0,03% giá trị vị thế mỗi ngày.

## 8. PHÍ (nền #FFE9D6)

- Tiêu đề: `Mua rồi bán 1.000 USD: mất 7 USD phí`
- Câu phụ: `Giao ngay, bậc Thường, khớp ngay cả hai lượt, giá đứng yên. Phí của bản OKX Hoa Kỳ.`
- **Con đường qua hai trạm phí**, y 240-540, năm vật cách nhau 100, 4 mũi tên mực ở y 390:
  - Xu 200 [96, 290] `1.000 USD` (30 đậm) → gian mái cam [396, 250, 340, 280]: 🧾 80, `Lượt mua`, `−3,5 USD` 48 đậm
  - → Xu 200 [836, 290] `Đang giữ` → gian mái cam [1136, 250, 340, 280]: 🧾 80, `Lượt bán`, `−3,5 USD`
  - → khối mực [1576, 290, 248, 200]: `−7 USD` 56 đậm trắng, `tổng phí` 28
- **Dưới trái**, khối trắng [96, 590, 810, 340]: `Hai cách đặt lệnh, hai mức phí` 32 đậm; hai hàng cao 100, y 670 và 790: `Khớp ngay (taker)` + `0,35%` 48 đậm; `Đặt lệnh chờ (maker)` + `0,20%` 48 đậm.
- **Dưới phải**, khối trắng [936, 590, 888, 340]: `Lên bậc thì phí khớp ngay giảm` 32 đậm; thanh ngang cam cao 54 từ x 1130, đúng tỷ lệ (0,35% = 480px): y 670 `Thường` 480 `0,35%` · y 750 `VIP 1` 274 `0,20%` · y 830 `VIP 6` 96 `0,07%`. Nhãn bậc x 964, số đặt sau thanh 14px.
- Chân: `8/14 · Nguồn: bảng phí OKX Hoa Kỳ [S7]. 3,5 và 7 USD do người viết tính`

**Ghi chú:** Giả sử giá không đổi. Bạn mua một nghìn đô la, khớp ngay, mất ba phẩy năm đô la phí. Bán lại, mất thêm chừng đó. Tổng bảy đô la dù giá đứng yên. Nếu đặt lệnh nằm chờ, tức là làm maker, một lượt mất hai đô la. Tất cả con số trên là phí giao ngay chuẩn của bản Hoa Kỳ; bài không đọc được phí quốc tế và không biết mức áp dụng cho bạn. Hãy mở trang phí của khu vực mình trước khi tin con số nào. Với hợp đồng vĩnh cửu, funding là khoản riêng cộng thêm.

## 9. KHÓA · API (nền #DFEAFB)

- Tiêu đề: `Đưa bot chìa khóa, giữ lại răng rút tiền`
- Câu phụ: `API là cửa cho phần mềm (bot) vào tài khoản. Khóa API có 3 quyền, bạn chọn từng quyền.`
- **Chìa khóa khổng lồ**: vòng elip lam [110, 300, 360, 360] viền mực 5, lỗ kem 220 giữa [180, 370], 🤖 150 trong lỗ [215, 405]. Thân lam [450, 440, 840, 80], dừng ở x 1290 để thấy rõ chỗ thiếu răng.
  - Răng 1 lam [620, 516, 300, 210]: `Xem` 40 đậm trắng / `Read` 28
  - Răng 2 lam [960, 516, 300, 210]: `Đặt lệnh` 40 / `Trade` 28
  - Răng 3 **rời khỏi thân** [1330, 570, 300, 190], xám nét đứt: `Rút tiền` 40 mực / `Withdraw` 28.
  - Trên thân, chữ 34 đậm: [620, 340, 640, 60] `Đủ cho bot đặt lệnh`, gạch ngoặc mực dày 6 ở y 410 từ x 620 đến 1260; [1330, 440, 494, 100] `Không đưa cho bot`
- Hai ô trắng y 800-930: [96, 800, 849, 130] 🔒 70 + `Cụm mật khẩu của khóa: mất là không khôi phục được`; [975, 800, 849, 130] 🧪 70 + `Có chế độ thử (demo), dùng khóa riêng, chưa động tới tiền thật`. Chữ 30.
- Chân: `9/14 · Nguồn: [S8]. Không cấp quyền rút là suy luận của người viết`

**Ghi chú:** Bot là phần mềm tự đặt lệnh thay bạn. Để nó làm việc, bạn tạo một khóa API. Khóa này có ba quyền: xem thông tin, giao dịch và rút tiền. Bot chỉ cần xem và đặt lệnh, nên bài khuyên không cấp quyền rút. Vẫn cần cẩn thận, vì quyền giao dịch gồm cả chuyển quỹ và đổi cài đặt. OKX chỉ lưu bản mã hóa một chiều của cụm mật khẩu, nên bạn làm mất thì sàn không đọc lại được. Trong chế độ thử, một số chức năng như nạp và rút không dùng được. Hãy thử ở đó trước.

## 10. KHÓA · Proof of Reserves (nền #F6F4EC)

- Tiêu đề: `Kho có đủ tiền? OKX tự chụp, tự công bố`
- Câu phụ: `Proof of Reserves (bằng chứng dự trữ): so tài sản sàn giữ với số dư của khách.`
- **Cột đúng tỷ lệ**, khối trắng [96, 230, 1040, 700]. Trục đáy y 840, 100% = 400px nên vạch 100% ở y 440. Cột lam rộng 150, x 340, 540, 740, 940:
  BTC cao 432 `108%` · ETH 404 `101%` · USDT 424 `106%` · USDC 400 `100%`. Số 36 đậm trên đỉnh, chừa 12px; tên 30 đậm ở y 855.
  Vạch 100% nét đứt mực 6 từ x 124 đến 1108, vẽ đè lên cột. Nhãn trái 28 [124, 460, 190, 120]: `100% = vừa đủ trả khách`.
- **Phải**, khối lam [1176, 230, 648, 200]: 📸 110 [1204, 275]; trắng 32 đậm [1340, 250, 456, 160]: `Ảnh chụp một thời điểm, do chính OKX công bố`
- Dưới, 32 đậm [1176, 460, 648, 44]: `Tấm ảnh không cho thấy:`; ba ô xám nét đứt [1176, 520 | 660 | 800, 648, 115], ✕ vẽ 44 bên trái, chữ 30: `Tên đơn vị kiểm toán độc lập` · `Giấy phép hoạt động` · `Lúc nào cũng rút được tiền`
- Chân: `10/14 · Nguồn: [S6], báo cáo thứ 49. Ba điều không cho thấy: nhận xét của người viết`

**Ghi chú:** Vạch đứt là mức một trăm phần trăm, nghĩa là tài sản vừa bằng số dư của khách. Trong báo cáo thứ 49, cả bốn đồng lớn đều ở mức đó hoặc cao hơn. Báo cáo ghi tổng cộng 33,87 tỷ đô la trên 21 tài sản. Người dùng có thể tự kiểm xem số dư của mình có nằm trong phép tính. Nhưng đây là ảnh chụp tại một thời điểm, do chính OKX phát hành. Phần tài sản ở bên lưu ký thứ ba phải hỏi bên đó. Trong phần chữ đọc được, bài không thấy tên đơn vị kiểm toán độc lập.

## 11. KHÓA · cách dùng (nền #DFEAFB)

- Tiêu đề: `Trước khi nạp tiền thật: qua 3 cổng`
- Câu phụ: `Gợi ý thận trọng của người viết, không phải lời khuyên đầu tư.`
- **Cây quyết định.** Ba cổng trắng [96 | 536 | 976, 250, 340, 310], mỗi cổng có thanh chắn sọc mực-trắng cao 26 trên mép; `Cổng 1/2/3` 32 đậm lam, hình 70, câu hỏi 32 đậm:
  - 1 🌐 `OKX được phép phục vụ nơi bạn sống?` · 2 🧾 `Bạn tính được phí và funding?` · 3 🧪 `Bạn đã thử bằng demo?`
  - Đích [1416, 250, 408, 310], nền lam: xu 100 giữa trên; trắng 36 đậm `Mới xét đến tiền thật`; 28 `chế độ đơn giản, chưa ký quỹ`
- Ba mũi tên ngang y 405 trong khe 100px, chữ `Rồi` 28 đậm phía trên. Ba mũi tên dọc từ đáy cổng y 560 đến 710, chữ `Chưa` 28 đậm bên phải.
- Ô xám nét đứt [96 | 536 | 976, 710, 340, 210], chữ 30: `Dừng. Bài chưa xác minh cấp phép ở Việt Nam` · `Mở trang phí của khu vực bạn` · `Thử trên demo trước`
- Dưới đích, ô trắng [1416, 710, 408, 210], chữ 30: `Vẫn có thể mất toàn bộ vốn`; **không** nối mũi tên. Kèm ⚠️ 60.
- Chân: `11/14 · Dựa trên [S2][S4][S5][S7][S8]; ba cổng do người viết gom từ 6 bước của bài`

**Ghi chú:** Hãy đi từ trái sang phải. Gặp một câu trả lời "chưa" thì dừng ở đó và làm việc ghi bên dưới. Cổng đầu tiên quan trọng nhất: bài chưa xác minh OKX có được cấp phép hay phục vụ người ở Việt Nam hay không, nên bạn phải tự kiểm tra. Cổng thứ hai buộc bạn tính tổng chi phí, gồm phí giao dịch và funding nếu giữ hợp đồng qua mốc tính. Cổng thứ ba là thử bằng demo. Nếu định dùng hợp đồng, hãy đọc thêm thông số của nó. Qua cả ba cổng vẫn không có nghĩa là an toàn hay nên đầu tư.

## 12. KHÓA · câu đố (nền #F6F4EC)

- Tiêu đề: `Đố bạn: mỗi gian nhắc điều gì?`
- Câu phụ: `Nhìn hình, trả lời thành tiếng, rồi lật lại slide ghi ở chân gian để kiểm tra.`
- **Năm gian cạnh nhau** [96 | 449 | 802 | 1155 | 1508, 240, 316, 620], mái cao 90 màu chương. Tên gian 40 đậm y 350; hình trong khung [+38, 415, 240, 170]; câu hỏi 30 đậm [+28, 605, 260, 170]; viên thuốc màu chương [+48, 790, 220, 48] 28 đậm.

| Gian | Hình vẽ lại từ slide gốc | Câu hỏi | Chân |
|---|---|---|---|
| SÀN | xu 100 và 📄 100 cạnh nhau | Hai thứ này khác nhau thế nào? | Xem slide 4 |
| TÚI | 3 xu 70 sát nhau, xu giữa có dấu trừ | Túi này là chung hay riêng? | Xem slide 5 |
| ĐÒN | 1 ô vàng 40 trên, 10 ô đỏ mận 40 xếp 2 hàng 5 dưới | Giá giảm bao nhiêu thì cọc gần hết? | Xem slide 6 |
| PHÍ | hai 🧾 80 | Mua rồi bán 1.000 USD, phí bao nhiêu? | Xem slide 8 |
| KHÓA | chìa khóa nhỏ 2 răng lam + 1 răng nét đứt | Răng bị thiếu là quyền gì? | Xem slide 9 |

- Dưới [96, 885, 1540, 44] 28 đậm: `Câu thưởng: 8 giờ một lần, ai trả tiền cho ai? Xem slide 7`
- Chân: `12/14 · Câu hỏi ôn từ các slide trước`

**Ghi chú:** Hãy tự trả lời trước khi đọc tiếp phần này. Gian Sàn: một bên là đồng tiền mã hóa, một bên là hợp đồng chạy theo giá. Gian Túi: đó là túi chung, nên một vị thế lỗ có thể ăn sang cọc của vị thế khác. Gian Đòn: với đòn bẩy mười lần, khoảng mười phần trăm, và thanh lý đến sớm hơn. Gian Phí: bảy đô la, theo bảng phí bản Hoa Kỳ, bậc Thường, khớp ngay hai lượt. Gian Khóa: quyền rút tiền. Câu thưởng: tỷ lệ dương thì bên mua trả bên bán, tỷ lệ âm thì ngược lại.

## 13. KHÓA · lưu ý (nền #0C2B30, chữ trắng)

- Tiêu đề: `Bài này soi được đến đâu?`
- Câu phụ: `Trong vòng sáng là thứ bài đã đọc. Ngoài vòng sáng là thứ bạn phải tự kiểm tra.`
- **Vòng sáng đèn pin**: elip #F6F4EC [96, 240, 700, 690], tâm (446, 585). 🔍 100 [396, 285]. Chữ mực căn giữa, rộng 500:
  `7 nguồn` 64 đậm / `của chính OKX` 30 (y 400) · `1 nguồn ngoài` 64 đậm / `là Wikipedia` 30 (y 555) · `Số liệu tính đến 12/11/2026` 30 đậm, hai dòng (y 725)
- **Vùng tối**: bốn ô nền #1C4248 viền nét đứt #B9D3D1 4, chữ trắng 30, lưới 2x2 [866 | 1360, 240 | 470, 464, 200]:
  `Phí bản quốc tế và cho Việt Nam: chưa đọc được` · `Cấp phép ở Việt Nam: chưa xác minh` · `Đánh giá độc lập về OKX: chưa đọc được` · `Vụ việc với tư pháp Mỹ năm 2025: chưa đọc được bản gốc`
- **Cảnh báo**, khối trắng [866, 710, 958, 220]: ⚠️ 100 [900, 770]; mực 40 đậm [1030, 735]: `Không phải lời khuyên đầu tư`; 30 [1030, 800, 760, 100]: `Giao dịch tiền mã hóa, nhất là có đòn bẩy, có thể làm mất toàn bộ vốn.`
- Chân: `13/14 · Nguồn: [S1][S2][S6][S7]`

**Ghi chú:** Slide này nói thẳng giới hạn của bài. Bảy trong tám nguồn là trang của chính OKX, nguồn ngoài duy nhất là Wikipedia. Phí trong bài là của bản Hoa Kỳ. Bài chưa xác minh tình trạng cấp phép ở Việt Nam. Kết quả tìm kiếm có nhắc một vụ việc giữa OKX và cơ quan tư pháp Hoa Kỳ năm 2025, nhưng trang thông cáo gốc trả về nội dung rỗng nên bài không nêu chi tiết; nếu cân nhắc dùng, bạn nên tự tìm đọc. Phí, sản phẩm và tỷ lệ dự trữ thay đổi theo thời gian. Bài chỉ để học, không phải lời khuyên tài chính hay đầu tư.

## 14. Nguồn (nền #F6F4EC)

- Tiêu đề: `Nguồn: bảy của OKX, một ở ngoài` · Câu phụ: `Bấm vào tên để mở. Số liệu tính đến 12/11/2026.`
- Trái: gian lớn, mái mực-trắng cao 60, thân trắng [96, 235, 1130, 695]: `Trang của chính OKX` 34 đậm [130, 315]. Bảy dòng liên kết, y từ 375, bước 76, cỡ 28 lam #1E5FC2 gạch chân:
  - [S2] What is a unified account? → https://www.okx.com/en-us/learn/what-is-a-unified-account
  - [S3] What is a perpetual contract? → https://www.okx.com/en-us/learn/what-is-perpetual-swap
  - [S4] What is a funding rate? → https://www.okx.com/en-us/learn/what-is-funding-rate
  - [S5] Perpetual futures funding fee mechanism → https://www.okx.com/en-us/help/perps-funding-fee-mechanism
  - [S6] Proof of Reserves → https://www.okx.com/en-us/proof-of-reserves
  - [S7] Trading fee, bản Hoa Kỳ → https://www.okx.com/en-us/fees
  - [S8] API Guide v5 → https://www.okx.com/docs-v5/en/
- Phải: gian nhỏ cùng kiểu [1276, 235, 548, 330]: `Nguồn ngoài OKX` 34 đậm; `[S1] Wikipedia, OKX` → https://en.wikipedia.org/wiki/OKX ; 28: `Trang ai cũng sửa được`
- Đồng xu 200 [1450, 650], mặt xu ghi `Tự kiểm tra` 30 đậm hai dòng. Chân: `14/14`

---

## Đối chiếu mục `##` với slide

| Mục | Slide | Chương |
|---|---|---|
| Tóm tắt | 2 | Mục lục |
| OKX là gì và lịch sử | 3 | Sàn |
| Sản phẩm giao dịch trên OKX | 4 | Sàn |
| Tài khoản hợp nhất và các chế độ ký quỹ | 5 | Túi |
| Hợp đồng vĩnh cửu và funding | 6, 7 | Đòn |
| Phí giao dịch | 8 | Phí |
| API và giao dịch tự động | 9 | Khóa |
| Minh bạch, dự trữ và rủi ro | 10 (rủi ro nằm ở 3, 6, 7, 8) | Khóa |
| Cách dùng OKX có kỷ luật | 11 | Khóa |
| Điều cần nhớ | 12 | Khóa |
| Lưu ý | 13 | Khóa |
| Nguồn tham khảo | 14 | Nguồn tham khảo |

**Đã bỏ khỏi slide** (phần lớn còn trong bài; mục có dấu * còn trong ghi chú): công thức funding, premium; giá khớp gần nhất và giá chỉ số, giá đánh dấu*;
các loại lệnh; REST/WebSocket, giới hạn tốc độ, chữ ký 30 giây; cây Merkle, zk-STARK; tổng 33,87 tỷ*; bậc VIP 2-5; token OKB, X Layer;
giấy phép Dubai, Hồng Kông, Pháp; Trung Quốc 2021*; định giá 25 tỷ; TradFi, Earn, Loan, bot, sao chép giao dịch*; giá trị 416 triệu USD và 2.500 BTC.

## Việc phiên chính cần biết

1. **Vướng cổng kiểm:** `lessons/L22.expected.json` đòi 22-28 slide và mỗi mục ít nhất 1 slide không kể mục lục. Bản này có 13 mục trong `slides.json` (không kể bìa),
   và "Tóm tắt" chỉ có slide mục lục. Muốn thay deck chính thức thì chủ repo hoặc phiên điều phối phải quyết đổi chuẩn; nếu chỉ là mẫu thì để riêng ngoài `lessons/L22/`.
   `min_layouts` 8 và luật tên layout cũng chưa tính tới kiểu sơ đồ vẽ tay này.
2. **Lỗi deck cũ:** slide 4 ghi ngừng rút tiền "gần ba tuần"; `lesson.md` ghi từ tháng 10 đến cuối tháng 11/2020. Bản này theo `lesson.md`.
3. **Lời giải nghĩa thêm ngoài bài** (kiến thức chung, để phản biện soi): "sàn tập trung", "ký quỹ là tiền cọc", "quyền chọn", "USDT neo theo đô la", "API là cửa cho phần mềm".
   Phép tính thêm: 6.000 giảm 10% còn 5.400; đổi giờ UTC sang giờ Việt Nam.
4. Đã đo bề rộng tiêu đề, câu phụ, chân trang theo Arial: đều vừa một dòng. Chưa đo chữ trong khối; chỗ hẹp nhất là cột thang ở slide 5 và lá cây ở slide 4.
