# Dàn ý: Transistor từ gốc đến ứng dụng

Bản chờ duyệt, 2026-12-31. Nội dung kỹ thuật do agent `transistor-expert` soạn, thứ tự trình bày do agent `document-expert` sắp xếp. Chưa viết bài, chưa làm slide.

**Quy mô đề nghị:** một tài liệu, 8 chương, 92 trang. Người cần nắm nhanh chỉ đọc khoảng 12 trang chốt (đánh dấu ★).

## 1. Yêu cầu của bạn nằm ở đâu

| Bạn hỏi | Trả lời ngắn | Chương |
|---|---|---|
| 1. Chỉ có bật/tắt và khuếch đại? | Một việc gốc: tín hiệu nhỏ điều khiển dòng lớn. Hai kiểu dùng: **hết cỡ** (công tắc, cổng logic, PWM) và **mở hé** (khuếch đại, ổn áp, nguồn dòng...). Mỗi kiểu có mạch điều khiển riêng | 1, 4, 5; bảng tổng kết ở 7 |
| 2. Các loại: ký hiệu, mặt cắt, cấu tạo, mạch điều khiển, ứng dụng | Đủ khuôn: NPN, PNP, MOSFET kênh N và P, MOSFET công suất, IGBT. Gọn hơn: Darlington, JFET, SiC, GaN, phototransistor. Nhận biết: MOSFET nghèo (loại mở sẵn), TFT, FinFET, GAA | 3, 7 |
| 3. Giải thích rõ các mạch | Mỗi mạch chạy thử từng bước, có trị số, có cả lúc **vừa tắt** | 4, 5, 6, 8 |
| 4. Pha chất gì vào silicon? | Loại N: phốtpho, asen, antimon. Loại P: chủ yếu là bo. Pha 1 phần 100 triệu đã làm silicon dẫn điện tốt hơn khoảng 30.000 lần (tự tính) | 2 |
| 5. Transistor và chip | Giữ 4 trang nối từ một transistor đến con chip. Phần còn lại thành **bài riêng về chip** | 6; dàn ý bài chip ở mục 6 |
| 6. Sắp xếp logic, dễ hiểu | Chương sau chỉ dùng điều chương trước đã giải thích | Cả tài liệu |

## 2. Vì sao hai bản L19 trước vẫn khó

1. **Bản mới dễ đọc nhưng không giải thích vì sao.** Nó nói "van mở", không nói điều gì bên trong làm van mở.
2. **Phần bạn cần lại nằm trong Đọc thêm:** các loại, ký hiệu, phép tính.
3. **Bản cũ dùng từ trước khi giải thích,** ví dụ "phân cực ngược", "lớp đảo".
4. **Cả hai thiếu một ý nền:** điện áp luôn là chênh lệch giữa hai điểm. Thiếu ý này thì PNP, kênh P và cầu H chỉ còn cách học thuộc.
5. **Mạch được vẽ ra nhưng không được chạy thử.**

Vì vậy tài liệu được dựng lại từ đầu, không vá câu.

## 3. Cách trình bày

- **Hình xuyên suốt:** thanh ba nấc **khóa – mở hé – mở hết**, đặt cùng một góc ở mọi trang có transistor làm việc.
- **Bên trong mỗi họ là một động tác:** NPN *hạ hàng rào*, MOSFET *làm ra một lối đi*, JFET *bóp lối đi có sẵn*.
- **Mỗi loại transistor theo cùng bốn ô:** nhận mặt (hình, ký hiệu) → lúc khóa (mặt cắt) → lúc mở (mặt cắt, từng bước) → đẩy chân điều khiển thế nào.
- **Mỗi mạch theo cùng khuôn:** sơ đồ, từng linh kiện làm gì và bỏ đi thì sao → bốn khung *khóa, vừa mở, đang mở, vừa tắt* → hai câu kiểm tra *đủ đẩy chưa, có nóng không*.
- **Mọi "vì sao" nằm ở phần chính.** Phép tính dài và mạch phụ nằm trong bài chữ, mục Đọc thêm.
- **Mỗi chặng tối đa 6 từ mới;** cuối mỗi chương có một trang chốt.

## 4. Dàn ý từng chương

Mở đầu: bìa và mục lục (2 trang).

### Chương 1. Cái van điều khiển bằng điện (7 trang)

*Transistor là gì? Có phải chỉ bật/tắt và khuếch đại?*

1. Bo mạch ra lệnh được nhưng không kéo nổi máy bơm
2. Cái van ba chân: tín hiệu nhỏ quyết định dòng lớn, van không sinh ra điện
3. ★ Một việc gốc, hai kiểu dùng: hết cỡ và mở hé
4. Ôn nhanh vôn, ampe, ôm, oát
5. Điện áp luôn đo từ điểm này so với điểm kia
6. Cách đọc một hình mạch
7. ★ Chốt chương

→ *Trong transistor không có gì chuyển động. Vậy cái gì chặn dòng điện?*

### Chương 2. Bên trong silicon (7 trang)

*Pha chất gì, bao nhiêu, vì sao một chút xíu đổi hẳn khả năng dẫn điện?*

1. Silicon tinh khiết: electron nào cũng bận
2. Thêm phốtpho: dư một electron, thành loại N
3. Thêm bo: thiếu một electron, thành loại P; "lỗ trống" là gì
4. Một phần 100 triệu, dẫn điện tốt hơn khoảng 30.000 lần
5. Bảng chất pha (bo, phốtpho, asen, antimon...) và hai cách đưa vào: khuếch tán, bắn ion
6. Đặt P cạnh N: hàng rào một chiều, chính là đi-ốt
7. ★ Chốt chương

→ *Có hàng rào rồi, làm sao điều khiển nó?*

### Chương 3. Hai họ chính (16 trang)

**3A. BJT: hạ hàng rào (7 trang)**

1. Nhận mặt NPN
2. Lúc khóa: hàng rào nào giữ điện (mặt cắt)
3. Lúc mở: electron lao qua lớp Base mỏng (mặt cắt, ba khung)
4. Vì sao 1 phần kéo theo khoảng 100 phần
5. Chân Base cần gì: khoảng 0,7 V, dòng liên tục, có điện trở
6. PNP: tấm gương của NPN
7. ★ Chốt

**3B. MOSFET: làm ra một lối đi (9 trang)**

1. Nhận mặt MOSFET kênh N
2. Lúc khóa: giữa hai vùng N là vùng P (mặt cắt)
3. Lúc mở: electron tụ lại thành lối đi (**vẽ lại hình mặt cắt bạn gửi**)
4. Vừa qua ngưỡng mới là mở hé, chưa phải mở hết
5. Chân Gate giữ điện như cái xô nhỏ: bỏ hở thì không tự khóa
6. Kênh P: tấm gương của kênh N
7. MOSFET công suất: xoay dòng chạy dọc, sinh ra đi-ốt thân
8. Một con, hai lối vẽ mũi tên
9. ★ Chốt: BJT cạnh MOSFET

→ *Vì sao có con chạy mát, có con cháy khét?*

### Chương 4. Van làm công tắc (13 trang)

*Mạch bật/tắt chạy thế nào? Vì sao cháy? Vì sao cần đi-ốt?*

1. Van và tải chia nhau 12 V
2. Mở hé thì nóng
3. Từ oát ra độ
4. Bốn con, bốn cách đẩy: NPN, PNP, kênh N, kênh P
5. Mạch 1, bật đèn LED: sơ đồ
6. Mạch 1, chạy thử từng bước
7. Mạch 2, bo 5 V đóng relay 12 V
8. Lúc vừa tắt: vì sao cuộn dây cần đi-ốt
9. Mạch 3, động cơ 2 A bằng MOSFET
10. Chỉnh tốc độ mà không mở hé: PWM
11. Tải nối đất: vì sao bo 5 V không khóa được van
12. Mạch 4, con nhỏ kéo Gate cho con lớn
13. ★ Chốt chương

→ *Có việc bắt buộc phải mở hé: làm tín hiệu mạnh lên.*

### Chương 5. Mở hé có chủ đích (7 trang)

*Tín hiệu yếu mạnh lên thế nào? Mở hé còn làm được gì khác?*

1. Phải mở hé sẵn rồi mới nhấp nhô được
2. Mạch khuếch đại mẫu: từng linh kiện để làm gì
3. Đi theo một nhịp tín hiệu: vào +0,1 V, ra khoảng −0,47 V
4. Vào nhỏ, ra lớn, lật ngược; vào quá lớn thì méo
5. Muốn kéo loa: thêm tầng đẩy dòng
6. Ổn áp: mở hé để giữ điện áp đứng yên
7. ★ Chốt chương

→ *Ghép nhiều van lại thì được gì?*

### Chương 6. Ghép nhiều van: từ cầu H đến con chip (10 trang)

*Bốn van đảo chiều động cơ ra sao? Từ một van đến chip qua mấy bậc?*

1. Cầu H: mở hai van chéo nhau (**vẽ lại hình cầu H bạn gửi, thêm đi-ốt**)
2. Bốn trạng thái: thuận, nghịch, hãm, thả trôi
3. Điều cấm: mở hai van cùng một bên là chập nguồn
4. Khóa trước, chờ một nhịp, rồi mới mở
5. Làm thật thì dùng cầu H đóng gói sẵn
6. Nửa cầu H chính là cổng đảo CMOS
7. Bốn van biết quyết định: cổng NAND
8. Thang ghép: 1 → 2 → 4 → 6 → hàng tỉ van
9. Van trong chip khác van trên bàn chỗ nào; "3 nm" nghĩa là gì
10. ★ Chốt chương

→ *Ngoài các loại đã học, họ transistor còn ai?*

### Chương 7. Cả họ transistor và cách chọn (13 trang)

*Có những loại nào, khác nhau chỗ nào, khi nào dùng?*

1. Ba câu hỏi để xếp loại (cây phân loại)
2. Darlington: hai NPN nối tiếp sức
3. JFET: bóp một lối đi có sẵn
4. Nhóm mở sẵn dùng ở đâu
5. IGBT: MOSFET đổi lớp đáy
6. IGBT đẩy thế nào, trả giá gì
7. SiC: cùng dáng, vật liệu bền hơn
8. GaN: lối đi nằm ở chỗ giáp hai vật liệu
9. Phototransistor: ánh sáng thay dòng Base
10. Trong màn hình và trong chip: TFT, FinFET, GAA
11. Bảng tra: mỗi loại đẩy thế nào, dùng ở đâu
12. Chọn con nào: đi theo năm câu hỏi
13. ★ Chốt: mọi công dụng xếp về hai kiểu dùng

→ *Mở một chiếc ô tô ra xem các van ấy làm việc thật.*

### Chương 8. Dùng thật và tra cứu (14 trang)

*ECU đẩy relay, kim phun, đánh lửa thế nào? Tự làm thì đọc gì, tránh gì?*

1. Khuôn chung của ECU: ắc quy → tải → van → đất
2. Kim phun: kéo mạnh rồi giữ nhẹ
3. Một van, hai kiểu dùng trong một xung phun
4. Cú vọt điện áp: tránh, xả nhanh, hay tận dụng để đánh lửa
5. Đọc datasheet: sáu ô cần tìm
6. Cùng vỏ, khác thứ tự chân; các cỡ vỏ
7. Vì sao transistor hỏng
8. Đo thử con NPN
9. Lưu ý trước khi cắm điện
10. ★ Điều cần nhớ, cả tài liệu trên một trang
11. Tự kiểm tra, đáp án ngay trên trang
12. Tra cứu: bảng ký hiệu mọi loại
13. Tra cứu: tên tiếng Anh của ba vùng làm việc
14. Tra cứu: từ điển nhỏ

Cuối cùng: nguồn tham khảo bấm được (3 trang).

**Tổng:** 2 + 7 + 7 + 16 + 13 + 7 + 10 + 13 + 14 + 3 = **92 trang**.

## 5. Đọc thử một trang

Để bạn xem trước giọng viết. Đây là trang 2 của chương 4:

> **Mở hé thì nóng**
>
> Nhiệt trên van = điện áp van gánh × dòng qua van.
>
> - **Khóa:** van gánh cả 12 V, nhưng không có dòng. Nhiệt gần bằng 0.
> - **Mở hết:** dòng lớn, nhưng van gần như không gánh điện áp. Nhiệt rất ít.
> - **Mở hé:** van gánh 6 V, dòng 1 A. Nhiệt 6 W, đủ làm hỏng van nếu không có tản nhiệt.
>
> *Hình: một ngọn đồi nhiệt, thấp ở hai đầu, phồng ở giữa.*

## 6. Bài riêng về chip (làm sau)

*Chip: từ hạt cát đến hàng tỉ công tắc*

1. Chip là gì, có những loại nào
2. Từ cổng đảo đến phép cộng
3. Bộ nhớ: SRAM, DRAM, flash
4. Từ cát thành tấm silicon
5. In transistor lên silicon
6. Thu nhỏ: FinFET, GAA và chuyện "nm"
7. Nhiệt và điện năng của chip
8. Cắt, đóng gói, thử
9. Ai thiết kế, ai đúc, ai làm máy

## 7. Phải xử lý trước khi viết

- **Lỗi trong hai hình cũ:** cầu H thiếu đi-ốt và cảnh báo chập nguồn; mặt cắt kênh N vẽ electron đi lên từ đế, trong khi chúng chủ yếu đến từ hai vùng N. Ý sau còn phải tìm nguồn xác nhận.
- **2N3904:** datasheet của onsemi ghi "Obsolete". Tôi sẽ kiểm tra và đổi mã nếu cần, rồi tính lại các mạch.
- **Còn thiếu nguồn:** MOSFET nghèo, cách đo thử MOSFET bằng đồng hồ, cổng NAND, đi-ốt Zener. Ý nào không tìm được nguồn thì bỏ.
- **Mạch mới kiểm bằng phép tính** với datasheet, chưa lắp thật. Tài liệu sẽ ghi rõ điều này.
