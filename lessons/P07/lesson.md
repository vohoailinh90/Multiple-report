---
id: P07
title: IC nguồn: 12 vôn thành 5 vôn mà ít phí điện
topic: ky-thuat
date: 2027-01-02
---
# IC nguồn: 12 vôn thành 5 vôn mà ít phí điện

## Tóm tắt

Minh tự ráp một hộp tưới cây thứ hai. Cục nguồn cho 12 V, bo mạch cần 5 V. Minh mua một con chip ba chân, gắn vào giữa. Bo sáng đèn ngay.

Mười phút sau, Minh sờ thử con chip, rồi rụt tay lại. Bỏng rát.

Ông thợ điện đầu ngõ mở máy tưới của bà ra. Cũng 12 V vào, cũng 5 V ra, cũng nuôi một bo mạch y như thế. Vậy mà chỗ ấy chỉ hơi ấm.

"Cùng một việc, sao của cháu nóng thế hả bác?"

"Vì con của cháu đang **nướng** điện. Nó nướng mất còn nhiều hơn phần bo ăn."

Con chip chuyên giữ cho vôn ra đứng yên gọi là **IC nguồn**. Hãy tưởng tượng trong nó có một **người canh vòi nước**: mắt nhìn đồng hồ phía sau vòi, tay giữ vòi. Nước vào mạnh, nước ra phải vừa. Người ấy có hai cách:

1. **Mở hé:** bóp vòi lại cho nước yếu đi. Dễ làm, nhưng nóng.
2. **Đóng mở thật nhanh:** mở toang rồi khóa chặt, liên tục. Mát, nhưng cần người phụ.

Con chip của Minh dùng cách một. Máy của bà dùng cách hai.

Minh và ông thợ là chuyện do bài đặt ra.

![Người canh vòi nước nhìn đồng hồ 5 V: bên trái mở hé và nóng, bên phải đóng mở liên tục và mát](images/hai-cach.png)

## Cách một: mở hé

Người canh giữ vòi mở hé suốt ngày, vừa đủ để phía sau luôn là 5 V.

Con chip của Minh tên là **7805**. Hai số cuối cho biết vôn ra: 05 là 5 V [S1]. Nó có ba chân: điện vào, 0 V, điện ra.

![Con chip 7805: chân trái điện vào, chân giữa 0 V, chân phải điện ra, sau lưng có miếng kim loại](images/chip-7805.png)

Bên trong có một con transistor làm cái vòi (bài L19). Nguồn mạnh lên, người canh khép bớt lại. Nguồn yếu đi, người canh mở thêm ra.

Trước vòi là 12 V, sau vòi là 5 V. Còn 7 V nữa đi đâu? Nó mất ngay tại chỗ hé. Nước chen qua khe hẹp thì cọ xát. Điện chen qua chỗ hé thì sinh **nhiệt** [S1].

Kiểu chip này tên là **ổn áp tuyến tính**.

## Nóng tới đâu

Nhiệt bằng số vôn bị mất nhân với dòng điện.

Lúc bận nhất, bo ăn **0,2 A** (bài P04). Ta tính:

- Bo nhận được: 5 V × 0,2 A = **1 W**.
- Con chip nướng mất: 7 V × 0,2 A = **1,4 W**.

Phần điện được dùng thật gọi là **hiệu suất**. Ở đây lấy vào 2,4 W mà dùng được 1 W, tức khoảng 42%.

1,4 W nghe nhỏ, nhưng dồn vào một con chip bằng móng tay:

| Bo ăn | Chip nướng | Trong lõi nóng hơn phòng |
|---|---|---|
| 0,01 A | 0,07 W | Vài °C, chẳng thấy gì |
| 0,2 A | 1,4 W | Khoảng 76 °C, **bỏng tay** |
| 0,35 A | 2,45 W | Khoảng 132 °C, chip **tự ngắt** |

*Số ước tính cho con 7805 to như trong hình, để trần, không gắn nhôm [S3]. Chưa kể phần chip tự ăn, chưa tới 0,1 W.*

Phòng 30 °C thì con chip của Minh nóng hơn 100 °C ở trong lõi.

**Mua con 7805 xịn hơn có đỡ không?** Không. Vẫn phải bỏ đi 7 V. Gắn tấm nhôm thì chip mát hơn, nhưng điện vẫn phí y như cũ. Muốn hết phí thì phải đổi cách.

## Cách hai: đóng mở thật nhanh

Hãy để ý: vòi chỉ nóng lúc **mở hé**.

- **Mở toang:** nước qua thoải mái, gần như không cọ xát.
- **Khóa chặt:** không có nước qua, lấy gì mà cọ xát.

Thế thì đừng bao giờ mở hé. Chỉ mở toang hoặc khóa chặt, đổi qua đổi lại. Cứ 12 phần thời gian thì mở 5 phần. Trung bình ra đúng 5 V.

![Van mở 5 phần, khóa 7 phần, lặp lại: trung bình ra 5 V](images/dong-mo.png)

Đó là **mạch hạ áp** ta đã gặp ở bài P04. Con chip trong máy của bà tên là **LM2596**. Nó đóng mở 150 nghìn lần mỗi giây [S4].

Đỡ phí bao nhiêu? Ta tính với hiệu suất 80%. Hãng đo số ấy lúc tải nặng, 3 A [S4], máy này có thể lệch ít nhiều.

| | Mở hé (7805) | Đóng mở (LM2596) |
|---|---|---|
| Bo nhận được | 1 W | 1 W |
| Nướng thành nhiệt | 1,4 W | **0,25 W** |
| Dòng lấy từ cục nguồn | 0,2 A | **Khoảng 0,1 A** |

**Lấy vào khoảng 0,1 A mà cho ra 0,2 A. Có phải nó sinh thêm điện không?** Không. Vôn giảm xuống thì dòng tăng lên, giống biến áp ở bài P04. Nhân vôn với dòng: vào 1,25 W, ra 1 W. Vẫn mất một ít. (Số đủ của dòng vào là 0,104 A; 0,1 A là đã làm tròn.)

## Van và ba người phụ

Cách hai có một cái khó: nước ra giật cục. Bo mạch lại cần 5 V đều. Cái vòi đóng mở ấy, từ đây gọi là **van**, nằm sẵn trong con chip. Nó cần thêm **ba người phụ** đứng ngoài:

1. **Bánh xe nặng:** cuộn cảm (bài P04). Nó có đà, giữ cho dòng chảy êm.
2. **Cửa vòng:** đi-ốt, cánh cửa lò xo một chiều của bài P05, nay đặt ở lối vòng. Van khóa thì cửa này mở, cho dòng đi tiếp.
3. **Bình chứa:** tụ điện (bài P03). Nó san nốt phần còn gợn.

![Van mở: nước từ nguồn đẩy bánh xe và vào bình. Van khóa: bánh xe còn đà, kéo nước qua cửa vòng](images/bon-nguoi-phu.png)

Xem họ làm việc trong một nhịp:

- **Van mở:** nguồn 12 V đẩy. Nước làm bánh xe quay nhanh dần, chảy vào bình.
- **Van khóa:** nguồn nghỉ. Bánh xe còn đà, nó **tự kéo nước** qua cửa vòng, đưa tiếp vào bình.

Nhờ nửa sau ấy mà dòng ra nhiều hơn dòng vào: nguồn nghỉ, nước vẫn chảy.

**Vì sao chọn những con này?**

| Người phụ | Trị số | Vì sao | Bỏ đi thì sao |
|---|---|---|---|
| Bánh xe: cuộn cảm | 100 µH, 3 A | Vừa đủ nặng để dòng chảy êm | Thay bằng dây thì dòng vọt, chip nóng |
| Cửa vòng: đi-ốt | 1N5822, 3 A | Đóng mở kịp, ít hụt vôn | Van khóa là vôn vọt, hỏng chip |
| Bình chứa: tụ điện | 820 µF, 16 V, ESR thấp | Đủ lớn để san gợn; cũng là mức lớn nhất hãng cho [S4] | Vôn ra giật cục |

"ESR thấp" nghĩa là bên trong tụ ít cản điện. Loại này làm riêng cho mạch đóng mở.

![Ba mạch nguồn bán sẵn: thấy rõ chip, cuộn cảm, đi-ốt và các tụ lon](images/mach-ban-san.jpg)

*Mạch nguồn bán sẵn. Tấm trên cùng dùng LM2596: cục đen vuông to nhất là cuộn cảm, miếng đen ghi SS34 là đi-ốt, hai lon bạc là tụ. Trị số trên tấm này khác với bảng trên. Ảnh: Matthew Berardi, CC BY-SA 4.0 [S5].*

## Giữ đúng 5 vôn

Cục nguồn không phải lúc nào cũng đúng 12 V. Bo mạch lúc ăn nhiều, lúc ăn ít. Sao vôn ra vẫn là 5 V?

Nhờ người canh. Từ đầu ra có một sợi **dây đo ngược** nối về con chip. Con chip lấy vôn ấy so với một **mốc** cố định bên trong, rồi tự sửa:

- Vôn ra vừa chớm tụt: mở **lâu hơn** một chút.
- Vôn ra vừa chớm cao: mở **ngắn hơn** một chút.

Vòng đo rồi sửa ấy gọi là **phản hồi**.

![Vòng canh: đo vôn ra, so với mốc, sửa thời gian mở van, rồi lại đo](images/nguoi-canh.png)

Số nhịp mỗi giây gần như không đổi. Chỉ thời gian mở trong mỗi nhịp thay đổi:

| Vôn vào | Mở bao lâu trong một nhịp |
|---|---|
| 10 V | Một nửa |
| 12 V | 5 phần trong 12 |
| 20 V | Một phần tư |

Con 7805 cũng có người canh như thế. Khác ở chỗ nó sửa **độ hé**, còn LM2596 sửa **thời gian mở**.

Bo bất ngờ ăn mạnh thì sao? Người canh cần một thoáng mới kịp sửa. Trong thoáng ấy, bình chứa gánh thay.

## Phải dư bao nhiêu vôn

Người canh chỉ biết làm nước **yếu đi**. Nên phía trước phải cao hơn phía sau một khoảng. Thiếu khoảng ấy, mở hết cỡ vẫn không đủ. Khoảng ấy gọi là **khoảng chênh tối thiểu**.

Trên bo có con cảm biến nhiệt chỉ chịu tới 3,6 V [S6]. Cắm vào 5 V là có thể hỏng. Phải làm thêm một đường **3,3 V**, lấy từ đường 5 V. Như vậy chỉ dư 5 − 3,3 = **1,7 V**.

| Kiểu chip | Cần dư | Có 1,7 V thì sao |
|---|---|---|
| Kiểu cũ, cùng họ với 7805 | Khoảng 2 V khi ăn nặng [S3] | Sát quá, **không chắc** đủ |
| LM1117 | Khoảng 1,2 V [S7] | **Đủ** |

Ông thợ chọn **LM1117**.

"Con này cũng mở hé mà bác. Không sợ nóng à?" Minh hỏi.

Không. Cảm biến ăn rất ít. Cứ tính rộng cả đường ấy là 0,01 A, kể cả phần chip tự ăn thì nhiệt cũng chưa tới 0,07 W [S7]. Dùng cách hai ở đây lại phải thêm cuộn cảm, đi-ốt, tốn tiền mà chẳng lợi gì.

Mạch đóng mở cũng cần dư vôn. Con LM2596 loại 5 V cần vào từ 7 V trở lên [S4]. Con 7805 thì nên từ 7,5 V [S3].

## Đẩy vôn lên cao hơn

Đèn pin một viên pin chỉ có 1,5 V. Bóng LED trắng cần khoảng 3,4 V [S8]. Sao nó vẫn sáng?

Nhớ cái tật của cuộn dây ở bài P04: ngắt phụt thì vôn vọt lên. Lần này người ta **cố ý** dùng cái tật ấy:

- **Lấy đà:** van mở, nước chạy vòng qua bánh xe. Bánh xe quay nhanh dần.
- **Bật lên:** van khóa phụt. Nước đang chạy bị chặn, nó dồn lên cao hơn, đẩy qua cửa một chiều vào bình chứa.

Cửa một chiều giữ nước lại trong bình. Làm thật nhanh, thật nhiều lần, bình luôn ở mức cao.

![Lấy đà rồi bật lên: nước vọt qua cửa một chiều vào bình chứa ở cao hơn](images/tang-ap.png)

Mạch này tên là **mạch tăng áp**. Nó vẫn dùng van, bánh xe, cửa, bình chứa, chỉ đổi chỗ đứng. Người ta có một loại máy bơm nước chạy đúng kiểu ấy, không cần điện [S9].

**Có được thêm điện không?** Không. Vôn lên hơn gấp đôi thì dòng lấy từ pin cũng hơn gấp đôi. Viên pin cạn nhanh hơn.

## Chọn cách nào

Đứng trước một chỗ cần đổi vôn, hỏi ba câu:

1. **Vôn ra cao hơn vôn vào?** Dùng mạch tăng áp.
2. **Mở hé thì nóng bao nhiêu?** Lấy số vôn phải bỏ nhân với dòng. Dưới khoảng **0,5 W** thì cứ mở hé cho gọn. Trên mức ấy thì đóng mở.
3. **Nếu mở hé, có đủ khoảng dư không?** Chọn con chip cần ít hơn số vôn đang dư.

Mốc 0,5 W do bài này chọn: con 7805 to, để trần, khi ấy nóng hơn phòng khoảng 27 °C. Chip nhỏ dán trên bo thoát nhiệt kém hơn nhiều, nên phải lấy mốc thấp hơn.

| Việc | Nhiệt nếu mở hé | Chọn |
|---|---|---|
| 12 V xuống 5 V, ăn 0,2 A | 1,4 W | **Đóng mở** |
| 12 V xuống 5 V, ăn 0,01 A | 0,07 W | Mở hé |
| 5 V xuống 3,3 V, ăn 0,01 A | 0,017 W | Mở hé, LM1117 |
| 1,5 V lên 3,4 V | Không làm được | Tăng áp |

Máy của bà dùng **cả hai**: đóng mở trước để bỏ bớt 7 V cho mát, mở hé sau để ra 3,3 V.

Mở hé còn một điểm hay: nó êm. Van đóng mở liên tục thì điện ra luôn còn hơi gợn. Chỗ cần thật êm như cảm biến, loa thì mở hé hợp hơn [S12].

## Khi đường 5 vôn hỏng

Cả hai loại chip đều biết tự cứu. Nóng quá hoặc dòng lớn quá, nó **tự ngắt** hoặc ghìm lại [S3][S4]. Vì thế có một triệu chứng rất hay gặp: máy **chạy vài phút rồi tắt, để nguội lại chạy**. Gặp vậy thì tìm chỗ quá nóng, đừng bật đi bật lại.

Còn lại, lấy đồng hồ đo vôn ở hai chỗ, trước và sau IC nguồn:

| Trước | Sau | Nghĩ tới |
|---|---|---|
| 0 V | 0 V | Điện chưa tới: xem cửa vào (bài P06) |
| 12 V | 5 V | Khối nguồn tốt, tìm chỗ khác |
| 12 V | Gần 0 V | Phía sau bị chập, hoặc chip đã ngắt hay hỏng |
| 12 V | **Gần 12 V** | Van chập, đứt dây đo ngược, hoặc ốc vặn để quá cao. **Rút điện ngay** |

Dòng cuối đáng sợ nhất. Van chập thì coi như một đoạn dây: 12 V đi thẳng vào những con chip chỉ chịu 5 V.

## Điều cần nhớ

- IC nguồn là **người canh vòi**: nhìn vôn ra, sửa vòi, giữ cho nó đứng yên.
- **Mở hé:** phần vôn thừa thành nhiệt. Gọn, êm, hợp khi bỏ ít vôn hoặc ăn ít dòng.
- **Đóng mở:** không bao giờ mở hé nên mát. Cần thêm ba người phụ: bánh xe, cửa vòng, bình chứa.
- Mở hé cần **dư vôn**. Dư ít thì chọn chip cần ít.
- Muốn vôn **cao hơn**: lấy đà rồi bật lên.
- Không mạch nào sinh thêm điện.

Minh tháo con chip ba chân ra, lắp một tấm mạch LM2596. Lần này sờ vào chỉ hơi ấm. Nếu chỉ nhớ một câu, hãy nhớ: **nhiệt bằng số vôn phải bỏ nhân với dòng; nhiều quá thì đừng mở hé**.

## Tự kiểm tra

1. Con 7805 hạ 9 V xuống 5 V, bo ăn 0,1 A. Nó nướng mất bao nhiêu oát?
2. Gắn tấm nhôm vào 7805 thì có bớt phí điện không?
3. Van khóa rồi, sao nước vẫn chảy vào bình?
4. Có pin 6 V, muốn ra 5 V. Dùng 7805 được không?
5. Đo thấy trước 12 V, sau cũng 12 V. Làm gì?

**Đáp án:**

1. (9 − 5) × 0,1 = 0,4 W. Để trần được.
2. Không. Chip mát hơn, nhưng phần phí vẫn thế.
3. Bánh xe còn đà, kéo nước qua cửa vòng.
4. Không. Chỉ dư 1 V, mà nó cần khoảng 2 V. LM2596 cũng không được, phải tìm chip cần ít dư hơn.
5. Rút điện ngay. Rất có thể van đã chập.

## Đọc thêm

Phần này dành cho người muốn đi sâu hoặc cần tra cứu. Bỏ qua vẫn hiểu bài, nhưng hãy đọc mục Lưu ý trước khi cắm điện.

**Tên kỹ thuật.**

| Trong bài | Tên gọi | Tiếng Anh |
|---|---|---|
| Mở hé | Ổn áp tuyến tính | linear regulator |
| Đóng mở để giảm vôn | Mạch hạ áp | buck converter |
| Lấy đà rồi bật lên | Mạch tăng áp | boost converter |
| Khoảng chênh tối thiểu | Sụt áp tối thiểu | dropout voltage |
| Dây đo ngược về chip | Phản hồi | feedback |
| Phần thời gian van mở | Tỷ lệ mở | duty cycle |

Loại mở hé cần ít khoảng dư gọi là **LDO** (low-dropout regulator). Nhiều con LDO đời mới còn cần ít hơn LM1117.

**Tính nhiệt độ của lõi.** Nhiệt độ lõi = nhiệt độ phòng + số oát × số °C cho mỗi oát. Với 7805 để trần, chú thích dưới bảng giới hạn của tờ thông số ghi 54 °C cho mỗi oát [S3]. 1,4 × 54 = 76 °C. Phòng 30 °C thì lõi khoảng 106 °C. Lõi chạm 150 °C thì chip tự ngắt [S3]. Con số 54 đổi theo cách gắn: hàn lên bo có nhiều đồng, bắt nhôm, có gió thì thấp hơn. Bảng bên dưới của tờ ấy ghi 23,9 cho cách gắn thử của hãng. Vì vậy đây chỉ là ước lượng. Ngược lại, chip nhỏ vỏ SOT-223 có thể tới 174 °C mỗi oát [S3]: chỉ 0,5 W đã nóng hơn phòng gần 90 °C.

**Con chip cũng ăn một ít cho mình.** 7805 ăn nhiều nhất khoảng 8 mA lúc còn mát [S3]. Ở 12 V là chưa tới 0,1 W. Bài đã bỏ qua. Tính cả vào thì hiệu suất còn khoảng 40%.

**Trần của cách mở hé.** Dòng vào gần bằng dòng ra, nên hiệu suất không thể vượt vôn ra chia vôn vào. 12 V xuống 5 V: tối đa 42%. 5 V xuống 3,3 V: tối đa 66%.

**LM2596 mất 0,25 W ở đâu?** Ở cái van, vì nó là transistor đời cũ, mở hết cỡ vẫn hụt khoảng 0,8 tới 1,2 V tùy dòng. Ở đi-ốt. Ở phần con chip tự ăn, khoảng 5 mA [S4]. Chip đời mới dùng MOSFET làm van và thay luôn đi-ốt bằng một MOSFET nữa. Nhiều mạch như thế đạt trên 90% [S10].

**Tải rất nhẹ thì sao?** Phần con chip tự ăn vẫn còn đó. Bo ăn 0,005 A thì chỉ nhận 0,025 W, trong khi LM2596 tự ăn đã 0,06 W. Một con LDO loại tự ăn rất ít, cỡ vài phần triệu ampe [S1], lúc ấy lại phí ít hơn.

**Thời gian mở, tính kỹ hơn.** Giả sử van hụt 1 V, đi-ốt hụt 0,4 V. Muốn ra đủ 5 V, van phải mở khoảng 47% thời gian thay vì 42%. Con chip tự làm việc này, ta không phải chỉnh.

**Điện ra còn gợn bao nhiêu?** Dòng qua cuộn lên xuống 0,2 A (bài P04). Cách tính độ dốc của dòng có trong hướng dẫn của hãng [S2]. Tụ nào cũng có một chút điện trở bên trong, gọi là **ESR**. Nếu ESR là 0,1 Ω thì vôn ra gợn khoảng 0,2 × 0,1 = 0,02 V. Chip 5 V không để ý mức ấy.

**Chọn tụ phía ra.** Với LM2596, hãng khuyên phần lớn trường hợp dùng tụ hóa loại ESR thấp, 82 tới 820 µF, và dặn **không dùng lớn hơn 820 µF** [S4]. Bài P03 lấy 1.000 µF khi chưa tính tới con chip này. Nay có LM2596 thì lấy 820 µF. Tụ này chịu 16 V, như bài P03 đã chọn; hãng đòi ít nhất 1,5 lần vôn ra, tức 7,5 V [S4]. Nguồn hụt 5 phần nghìn giây, bo ăn 0,05 A, thì vôn còn khoảng 4,7 V, máy vẫn chạy. Lúc ăn 0,2 A thì tụt khoảng 1,2 V, khi ấy tụ không gánh nổi. ESR cao thì gợn nhiều. ESR thấp quá thì người canh có thể sửa quá tay, vôn ra dao động [S4].

**Chọn tụ phía vào: 470 µF, chịu 25 V.** Van đóng mở làm dòng vào giật cục, tụ này san bớt; thiếu nó chip chạy lỗi. Tụ phải chịu vôn cao hơn nguồn. Hãng khuyên khoảng 1,5 lần [S4], tức 18 V, nên lấy cỡ bán sẵn kế tiếp là 25 V. Cú vọt lúc cắm thì đã có van xả của bài P06 chặn. Đặt sát chân chip, dây ngắn.

**7805 cũng nên có tụ nhỏ.** Thường là 0,22 µF sát chân vào và 0,1 µF ở chân ra [S3].

**LM1117 kén tụ.** Nó cần tụ tantalum từ 10 µF ở đầu ra, với ESR từ 0,3 tới 22 Ω [S7]. Gắn tụ gốm, ESR gần bằng 0, có thể làm nó dao động. Loại LDO mới thường chịu được tụ gốm. Cứ đọc tờ thông số của đúng con đang cầm.

**Sao không cho LM1117 hạ thẳng từ 12 V?** Được, hãng cho dùng tới 15 V; vượt 20 V là có thể hỏng [S7]. Nhưng phải bỏ 8,7 V thay vì 1,7 V, nóng gấp năm lần.

**Loại chỉnh được.** Có loại LM2596 cho tự chọn vôn ra bằng hai điện trở. Mốc bên trong là 1,23 V. Vôn ra = 1,23 × (1 + R2 : R1) [S4]. Với R1 = 1 kΩ, R2 = 3,09 kΩ thì ra khoảng 5 V. Tấm mạch bán sẵn thường thay R2 bằng một ốc vặn.

**Vì sao phải 150 nghìn nhịp?** Nhịp càng nhanh thì mỗi nhịp chuyển càng ít, cuộn cảm và tụ càng nhỏ được. Nhưng mỗi lần đóng mở cũng mất một chút, nên nhanh quá thì lại phí [S10]. Mạch hạ áp ngày nay thường chạy từ 100 nghìn tới vài triệu nhịp mỗi giây [S10].

**Sao lấy chip 3 A cho máy ăn 0,2 A?** Vì dễ mua, rẻ, và khỏe hơn hẳn mức cần. Một con nhỏ hơn cũng làm được. Cuộn cảm và đi-ốt cũng phải khỏe theo chip. Với cuộn cảm, 3 A là mức dây nóng; mức lõi bắt đầu no nên từ 4,5 A (bài P04). Lúc chập, chip cho dòng lên khoảng 4,5 A rồi mới ghìm; tùy con, mức ấy có thể từ 3,4 tới 7,5 A [S4].

**Tính mạch tăng áp.** LED ăn 0,02 A ở 3,4 V là 0,068 W. Nếu hiệu suất là 80% (con số giả định), pin 1,5 V phải cấp 0,068 : 0,8 : 1,5 = khoảng 0,057 A. Phần thời gian van mở, khi chưa kể hao hụt, là 1 − vôn vào : vôn ra [S11].

**Van của mạch tăng áp chập thì sao?** Nó nối thẳng nguồn xuống 0 V qua cuộn cảm: chập mạch. Còn khi van chỉ nằm yên không chạy, điện vẫn đi qua cuộn và cửa một chiều tới tải. Nên tắt mạch tăng áp không chắc là tắt hẳn điện ra.

**Đặt trên bo.** Chip, tụ phía vào, đi-ốt và cuộn cảm đứng sát nhau, dây ngắn và rộng [S4]. Sợi dây đo ngược về chip thì đi xa cuộn cảm, để khỏi bắt nhiễu.

**Cục sạc điện thoại** cũng dùng cách đóng mở, thêm biến áp để cách ly với điện 220 V [S12]. Mạch trong bài này **không** cách ly.

## Lưu ý

- Chỉ tập với cục nguồn cắm tường từ 12 V trở xuống, hoặc pin nhỏ.
- Không mở cục sạc, cục nguồn 220 V. Mạch trong bài không dùng được cho điện ổ cắm.
- Lắp xong, **đo vôn ra trước** khi nối vào bo. Tấm mạch có ốc vặn thì vặn cho ra đúng 5 V, rồi mới nối.
- Chip và tấm nhôm có thể bỏng tay. Rút điện, chờ nguội rồi mới sờ.
- Miếng kim loại sau lưng chip có nối điện: ở 7805 là 0 V [S3], ở LM1117 là đầu ra [S7]. Đừng để nó chạm chỗ khác, đừng bắt hai con chung một tấm nhôm.
- Thứ tự chân mỗi loại một khác. 7805 là vào, 0 V, ra. LM1117 là 0 V, ra, vào [S7]. Đừng lắp con này theo sơ đồ con kia.
- Khi đo, đừng để que chạm hai chân cạnh nhau. Chập chân vào với chân ra là 12 V sang thẳng đường 5 V.
- Tụ hóa lắp đúng cực. Cắm ngược nguồn cũng làm hỏng IC nguồn, nên vẫn cần cửa vào của bài P06.
- Tự ngắt là lớp đỡ cuối cùng. Đừng để chip chạy hằng ngày ở mức đó.

Các trị số trong bài là ví dụ tự tính, chưa lắp thành máy thật. Khi làm thật, đọc datasheet, tức tờ thông số của hãng, cho đúng linh kiện bạn cầm trên tay.

## Nguồn tham khảo

- [S1] [Wikipedia, Linear regulator](https://en.wikipedia.org/wiki/Linear_regulator)
- [S2] [Texas Instruments, Basic Calculation of a Buck Converter's Power Stage](https://www.ti.com/lit/an/slva477b/slva477b.pdf)
- [S3] [Texas Instruments, LM340 and LM7805 Datasheet](https://www.ti.com/lit/ds/symlink/lm340.pdf)
- [S4] [Texas Instruments, LM2596 Datasheet](https://www.ti.com/lit/ds/symlink/lm2596.pdf)
- [S5] [Ảnh ba mạch nguồn bán sẵn, Matthew Berardi, CC BY-SA 4.0, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:LM2596_buck_converter_module,_MP1584_buck_converter_module,_and_SDB628_boost_converter_module.jpg)
- [S6] [Texas Instruments, TMP102 Datasheet](https://www.ti.com/lit/ds/symlink/tmp102.pdf)
- [S7] [Texas Instruments, LM1117 Datasheet](https://www.ti.com/lit/ds/symlink/lm1117.pdf)
- [S8] [Wikipedia, Flashlight](https://en.wikipedia.org/wiki/Flashlight)
- [S9] [Wikipedia, Hydraulic ram](https://en.wikipedia.org/wiki/Hydraulic_ram)
- [S10] [Wikipedia, Buck converter](https://en.wikipedia.org/wiki/Buck_converter)
- [S11] [Texas Instruments, Basic Calculation of a Boost Converter's Power Stage](https://www.ti.com/lit/an/slva372c/slva372c.pdf)
- [S12] [Wikipedia, Switched-mode power supply](https://en.wikipedia.org/wiki/Switched-mode_power_supply)
