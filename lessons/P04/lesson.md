---
id: P04
title: Cuộn cảm và biến áp: cuộn dây làm được gì mà dây thẳng không làm được
topic: ky-thuat
date: 2027-01-02
---
# Cuộn cảm và biến áp: cuộn dây làm được gì mà dây thẳng không làm được

## Tóm tắt

Minh lau bụi cho máy tưới cây của bà. Giữa bo mạch có một cục đen, quấn kín dây đồng.

Minh lấy đồng hồ đo hai đầu cục ấy. Gần như **0 Ω**.

"Thế thì nó chỉ là một đoạn dây," Minh nghĩ. "Quấn lại làm gì cho chật chỗ? Mình thay bằng dây thẳng cho gọn."

Ông thợ điện đầu ngõ giữ tay Minh lại: "Thay đi, rồi phần 5 V của máy có thể ăn đủ **12 V**. Con chip cháy đấy."

Minh ngạc nhiên. Cùng một sợi dây đồng, sao quấn lại thì khác?

Cục ấy tên là **cuộn cảm**. Dây đồng quấn thành cuộn làm được ba việc:

1. **Làm êm:** giữ cho dòng điện chảy đều.
2. **Chặn rung:** cho điện đi đều qua, giữ điện rung lại.
3. **Đổi vôn:** việc này cần hai cuộn chung một lõi, gọi là **biến áp**. 220 V thành 12 V mà hai dây không chạm nhau.

Cuộn dây cũng có một **tật**: ngắt điện đột ngột thì vôn vọt lên rất cao.

Hai việc đầu và cái tật đều từ một thứ mà ra: cuộn dây **không chịu cho dòng điện đổi đột ngột**. Việc thứ ba nhờ nam châm.

Minh và ông thợ là chuyện do bài đặt ra.

## Bên trong có gì

Cuộn cảm là một sợi dây có bọc lớp cách điện, quấn thành nhiều vòng [S1].

Có điện chạy qua, dây nào cũng thành một nam châm yếu. Quấn nhiều vòng thì các vòng góp sức, nam châm mạnh lên. Thêm một cái **lõi** sắt hay gốm từ ở giữa, nó còn mạnh hơn nhiều lần [S1].

Dựng nam châm lên thì tốn sức. Nam châm cất sức ấy. Dòng điện yếu đi thì nó trả lại [S1].

Nhớ lại vòng nước ở bài P01: điện là nước, dây là ống, nguồn là cái bơm. Cuộn cảm giống một **bánh xe rất nặng nằm giữa ống** [S3]. Nước muốn qua thì phải đẩy nó quay.

- **Mới đẩy:** bánh xe ì ra, nước qua rất ít.
- **Đẩy mãi:** bánh xe quay nhanh dần, nước chảy mạnh dần.
- **Thôi đẩy:** bánh xe còn đà, nó kéo nước đi tiếp.

![Bánh xe nặng nằm giữa ống: mới đẩy thì ì, đẩy mãi thì quay nhanh, thôi đẩy vẫn còn đà](images/banh-xe.png)

Bánh xe càng nặng, dòng nước càng khó đổi. Độ "nặng" ấy của cuộn dây đo bằng **henry (H)** [S1]. Một henry lớn lắm, nên ta hay gặp **µH**, đọc là micrôhenry: một phần triệu henry.

## Dòng điện không đổi đột ngột

Qua cuộn cảm, dòng điện chỉ tăng dần hoặc giảm dần, không nhảy bậc.

Vì sao Minh đo được gần 0 Ω? Đồng hồ đẩy đều một chiều. Chỉ một thoáng là bánh xe quay đều rồi, nước qua thoải mái. Cuộn dây chỉ khác dây thẳng **lúc dòng điện đang đổi**. Đồng hồ không cho thấy lúc ấy.

Đặt cạnh con tụ của bài P03, hai thứ như người đứng trước gương. Tụ điện giữ cho **vôn** êm. Cuộn cảm giữ cho **dòng điện** êm.

## Làm êm dòng điện

Việc thứ nhất: cuộn cảm biến dòng điện giật cục thành dòng chảy đều.

Máy bơm của bà chạy 12 V, con chip chạy 5 V. Trên bo có một **mạch hạ áp** đổi 12 V thành 5 V. Trong mạch ấy có một cái van điện. Nó chỉ biết mở hẳn hoặc khóa hẳn, 150 nghìn lần mỗi giây [S4].

Van mở thì phía sau nhận 12 V, van khóa thì 0 V, trung bình ra 5 V. Nhưng con chip cần 5 V đều, không chịu được kiểu giật cục ấy.

Vì thế mới có cục dây. Nó nằm ngay sau van:

- **Van mở:** nguồn 12 V đẩy, bánh xe quay nhanh dần. Dòng điện **lên dốc**.
- **Van khóa:** bánh xe còn đà, kéo dòng đi tiếp. Dòng điện **xuống dốc**.

Chưa kịp xuống hết thì van lại mở. Dòng điện thành hình răng cưa, lên xuống quanh **0,2 A**, mức cả phần 5 V đang ăn. Con tụ bên cạnh san nốt phần răng cưa. Dòng đều thì vôn cũng đều: 5 V.

![Van mở thì dòng lên dốc, van khóa thì dòng xuống dốc; dòng đi lên xuống quanh 0,2 A](images/rang-cua.png)

Giờ thay cuộn dây bằng dây thẳng. Van vừa mở, 12 V ập thẳng vào phần 5 V. Đó là điều ông thợ sợ.

**Vì sao cuộn trên bo là 100 µH?** Bánh xe nhẹ quá thì dòng giật, nặng quá thì cồng kềnh:

| Cuộn dây | Dòng lên xuống | Nhận xét |
|---|---|---|
| 10 µH | Từ 0 tới gần 0,9 A | Nhẹ quá: giật mạnh, có lúc hết dòng |
| 100 µH | Từ 0,1 tới 0,3 A | **Vừa đủ** |
| 1.000 µH | Từ 0,19 tới 0,21 A | Êm, nhưng nhiều vòng dây: to và đắt |

![Ba cuộn 10, 100 và 1.000 µH: dòng giật mạnh, lên xuống vừa phải, gần như phẳng](images/ba-cuon.png)

## Ngắt phụt thì vọt

Trước khi sang việc thứ hai, phải biết cái tật của nó. Đang có dòng mà ngắt phụt một cái, cuộn dây sinh ra vôn rất cao.

Bạn có bao giờ khóa vòi nước thật nhanh và nghe đường ống kêu "cộp" không? Nước đang chạy mà bị chặn đứng, nó dồn lại và đập vào ống [S7].

Cuộn dây cũng vậy. Bánh xe đang quay thì không dừng ngay được. Bị bịt đường, nó vẫn đẩy. Vôn ở chỗ ngắt tăng cho tới khi điện tìm được lối thoát, có khi phóng thành tia lửa [S6].

Trong một phép đo, nguồn chỉ **24 V**, lúc ngắt vôn vọt tới khoảng **300 V** [S6]. Cú ấy có thể làm hỏng công tắc điện.

Máy bơm của bà có cuộn dây bên trong, nên cũng có tật này. Cách chữa là **mở cho nó một lối vòng**. Người ta mắc một con **đi-ốt** ngang hai đầu máy bơm. Đi-ốt là cửa một chiều, bài P05 sẽ nói kỹ.

- **Lúc bơm chạy:** cửa đóng, như không có gì.
- **Lúc ngắt:** cửa mở. Dòng điện chạy vòng qua máy bơm và đi-ốt, yếu dần rồi tắt.

![Không có lối vòng, vôn vọt từ 24 V lên 300 V; có đi-ốt, dòng chạy vòng rồi tắt dần](images/cu-vot.png)

Mạch hạ áp cũng có một lối vòng như thế. Nhờ vậy lúc van khóa, dòng vẫn đi tiếp được.

## Chặn điện rung

Việc thứ hai: điện đi đều thì cho qua, điện rung nhanh thì giữ lại.

Nhìn lại bánh xe nặng. Nước đẩy đều, nó quay đều. Nước giật tới giật lui thật nhanh, nó chưa kịp quay sang bên này đã bị kéo về bên kia. Rốt cuộc nó gần như đứng yên, và cái rung không sang được.

![Đẩy đều thì bánh xe quay, nước qua; giật tới giật lui thì bánh xe đứng ì, cái rung bị giữ lại](images/chan-rung.png)

Tụ điện thì ngược lại. Hai con soi gương nhau là vì thế:

| | Tụ điện | Cuộn cảm |
|---|---|---|
| Điện đi đều | Chặn lại | Cho qua |
| Điện rung | Cho qua | Chặn lại |

**Dùng vào đâu?** Bạn hãy tìm trên dây cáp máy in, dây sạc máy tính cũ. Nhiều sợi có một cục phình tròn gần đầu cắm.

![Một ống gốm từ màu đen lồng ngoài dây cáp](images/hat-tren-cap.jpg)

*Cục phình sau khi bóc vỏ nhựa. Bên trong là một ống gốm từ lồng quanh dây. Ảnh: Omegatron, CC BY-SA 3.0 [S12].*

Sợi dây dài giống cái ăng-ten. Nó có thể bắt hoặc phát ra điện rung rất nhanh, làm phiền máy khác [S5]. Ống gốm từ biến phần rung nhanh thành một chút xíu nhiệt [S5].

## Hai cuộn dây không chạm nhau

Việc thứ ba: đặt hai cuộn dây trên cùng một lõi, điện "nhảy" từ cuộn này sang cuộn kia và đổi được số vôn.

Mạch hạ áp đổi vôn bằng van, biến áp đổi vôn bằng nam châm. Ta tạm cất bánh xe đi.

Đưa một thanh nam châm vào gần cuộn dây: cuộn dây có điện. Giữ yên: hết điện. Rút ra: lại có điện. **Nam châm phải thay đổi thì cuộn dây mới có điện** [S9].

Giờ thay thanh nam châm bằng một cuộn dây khác. Điện ổ cắm chạy tới chạy lui liên tục, 50 nhịp mỗi giây. Cuộn thứ nhất thành nam châm lúc mạnh lúc yếu. Cuộn thứ hai nằm cạnh, thế là có điện [S2].

Hai cuộn dây ấy cùng một cái lõi gọi là **biến áp**.

**Vì sao ra đúng 12 V?** Vôn chia theo số vòng dây [S2]. Lấy ví dụ cuộn thứ nhất có 1.100 vòng, cắm 220 V. Mỗi vòng ứng với 0,2 V. Muốn 12 V, cuộn thứ hai cần 12 : 0,2 = **60 vòng**.

![Biến áp: 1.100 vòng bên 220 V, 60 vòng bên 12 V, chung một lõi sắt, hai dây không chạm nhau](images/bien-ap.png)

Điện ra vẫn chạy tới chạy lui như ổ cắm, chỉ là vôn thấp hơn. Máy bơm và con chip cần điện chạy một chiều, nên phải **nắn** lại đã.

Biến áp có cho không điện không? Không. Vôn xuống bao nhiêu lần thì dòng lấy ra được tăng bấy nhiêu lần.

**Cắm pin vào biến áp thì sao?** Pin đẩy đều một chiều. Nam châm đứng yên, cuộn bên kia không có gì.

Hai dây không chạm nhau còn một cái lợi lớn: **an toàn hơn**. Không có sợi dây nào dẫn điện ổ cắm sang phía bạn cầm [S10].

## Vì sao cục sạc nay nhỏ

Cục sạc nay nhỏ vì nó đổi nam châm nhanh hơn ổ cắm hàng nghìn lần.

Cục nguồn đời cũ to và nặng như hòn gạch. Cục sạc điện thoại bây giờ nằm gọn trong lòng bàn tay. Cả hai đều có biến áp.

Hãy hình dung việc múc nước từ bể này sang bể kia. Mỗi giây chỉ múc được 50 lượt thì phải dùng **xô to**. Múc được 100 nghìn lượt thì một cái **chén** cũng đủ.

Cái lõi của biến áp là cái xô. Biến áp cũ chạy theo nhịp ổ cắm, 50 lượt mỗi giây. Cục sạc mới có van đóng mở hàng chục tới hàng trăm nghìn lượt mỗi giây [S11]. Mỗi lượt chỉ chuyển một chút, nên lõi nhỏ là đủ.

![Cùng một lượng nước: 50 lượt xô to hoặc 100 nghìn lượt chén nhỏ](images/xo-va-chen.png)

## Chọn một cuộn cảm

Lỡ cuộn trên bo bị cháy, Minh phải mua cuộn khác. Cầm một cuộn lên, hỏi ba điều.

![Nhiều loại cuộn cảm thật: dây quấn trên vòng gốm từ, trên thanh gốm từ, và loại bọc kín](images/nhieu-loai-cuon.jpg)

*Cuộn cảm thật. Phần màu đen là lõi gốm từ. Ảnh: Miguel, CC BY-SA 3.0 [S13].*

**1. Bao nhiêu micrôhenry?** Tùy việc. Mạch hạ áp của máy tưới cần 100. Nhiều cuộn in mã ba chữ số: `101` nghĩa là 100 µH [S14].

**2. Chịu được bao nhiêu ampe?** Dòng lớn quá thì lõi quá sức, bánh xe bỗng nhẹ tênh. Cuộn dây khi đó gần như một đoạn dây thẳng, dòng điện tăng vọt [S4].

Lúc chạy êm, dòng cao nhất chỉ 0,3 A. Ông thợ vẫn khuyên lấy loại **3 A**: lúc mới cắm điện, mấy con tụ còn rỗng nên hút rất mạnh, gấp nhiều lần lúc chạy êm. Mua thật thì xem thêm mức lõi quá sức, ở phần Đọc thêm.

**3. Cản bao nhiêu ôm?** Dây đồng dài thì vẫn cản một chút, và chỗ cản thì nóng. Cản càng ít, dây càng mát và càng ít hụt vôn. Loại khoảng **0,1 Ω** chỉ làm hụt 0,02 V.

Cuộn cảm **không có đầu cộng, đầu trừ**. Ở mạch này, lắp xuôi hay ngược đều chạy.

## Khi cuộn dây hỏng

Cuộn cảm bền hơn tụ hóa, vì bên trong không có chất lỏng để khô. Nó thường hỏng vì nóng: dòng quá lớn, lớp cách điện sém đen, có mùi khét.

**Đo ra 0 Ω đã chắc là tốt chưa?** Chưa. Vài vòng dây chập vào nhau thì vẫn ra gần 0 Ω. Số đo ấy chỉ nói rằng dây chưa đứt. Nhớ ngắt nguồn trước khi đo ôm, như ở bài P01.

Còn tiếng "ù" của cục biến áp? Lõi sắt co giãn rất nhẹ theo từng nhịp điện [S2]. Ù nhỏ là chuyện thường. Ù to dần kèm mùi khét thì rút điện.

## Điều cần nhớ

- Cuộn cảm là **bánh xe nặng nằm giữa ống**: dòng điện qua nó không đổi đột ngột được.
- **Làm êm:** van giật cục 12 V, cuộn dây giữ cho dòng chảy đều.
- **Chặn rung:** điện đi đều thì qua, điện rung nhanh bị giữ lại.
- **Đổi vôn:** hai cuộn chung một lõi, vôn chia theo số vòng, hai dây không chạm nhau.
- **Một tật:** ngắt phụt thì vôn vọt. Phải có lối vòng.
- Dòng lớn quá thì lõi quá sức, cuộn dây gần như thành dây thẳng.

Minh để yên cục dây đồng trên bo mạch. Nếu chỉ nhớ một câu, hãy nhớ: **tụ giữ vôn, cuộn dây giữ dòng**.

## Tự kiểm tra

1. Đo hai đầu cuộn cảm gần 0 Ω. Vì sao vẫn không thay bằng dây thẳng được?
2. Cuộn thứ nhất 1.100 vòng cắm 220 V. Cuộn thứ hai 30 vòng cho bao nhiêu vôn?
3. Cắm pin 9 V vào biến áp. Bên kia có điện đều không?
4. Vì sao cần con đi-ốt ngang máy bơm?
5. Cuộn cảm ghi 0,5 A. Cho chạy 3 A thì sao?

**Đáp án:**

1. Đồng hồ đẩy đều. Cuộn dây chỉ khác dây thẳng lúc dòng điện đang đổi.
2. 6 V. Mỗi vòng 0,2 V, nhân 30.
3. Không. Pin đẩy đều, nam châm đứng yên.
4. Để dòng điện có lối vòng lúc ngắt, vôn không vọt lên.
5. Lõi quá sức và dây nóng. Cuộn dây gần như thành dây thẳng.

## Đọc thêm

Phần này dành cho người muốn đi sâu hoặc cần tra cứu. Bỏ qua vẫn hiểu bài, nhưng hãy đọc mục Lưu ý trước khi cắm điện.

**Tên kỹ thuật.** "Độ nặng" đo bằng henry có tên là **độ tự cảm** (inductance). Vùng ảnh hưởng quanh nam châm là **từ trường** (magnetic field), nơi cuộn dây cất năng lượng [S1]. Lõi quá sức gọi là **no từ** (saturation): thêm dòng mà nam châm không mạnh thêm. Gốm từ tên là **ferit** (ferrite). Ống gốm từ trên dây cáp là **hạt chống nhiễu** (ferrite bead). Hai bên không có dây dẫn nối nhau gọi là **cách ly** (isolation) [S10]. Cái van trong mạch hạ áp là một con transistor. Mức cản của sợi đồng là **điện trở dây**, datasheet ghi DCR.

**Van mở bao lâu?** Cứ 12 phần thời gian thì mở 5 phần: 12 V × 5/12 = 5 V.

**Tính độ dốc.** Dòng đổi = vôn trên cuộn dây × thời gian : độ tự cảm [S4]. Một nhịp dài 1 : 150.000 = 6,7 phần triệu giây. Ta bỏ qua phần hụt ở van và đi-ốt.

| Lúc | Vôn trên cuộn | Kéo dài | Dòng đổi, cuộn 100 µH |
|---|---|---|---|
| Van mở | 12 − 5 = 7 V | 2,8 phần triệu giây | Lên 0,19 A |
| Van khóa | 5 V | 3,9 phần triệu giây | Xuống 0,19 A |

Trung bình 0,2 A, nên dòng đi từ khoảng 0,1 tới 0,3 A.

**Vì sao là 0,2 A?** Bài P03 tính 0,05 A cho riêng bo mạch. Ở đây tính lúc bận nhất, thêm đèn, loa và cảm biến. Khi máy rảnh, chỉ ăn 0,05 A, dòng qua cuộn 100 µH sẽ chạm 0 ở cuối mỗi nhịp. Mạch vẫn chạy được. Kiểu ấy gọi là chế độ dòng gián đoạn [S4].

**Cuộn 10 µH.** Dòng cũng chạm 0 rồi nghỉ. Cân bằng lượng điện mỗi nhịp thì đỉnh khoảng 0,88 A. Mạch tự rút ngắn thời gian mở van để giữ 5 V.

**Hãng khuyên chọn thế nào?** Một hướng dẫn của hãng TI gợi ý mức lên xuống bằng 20% tới 40% dòng tải lớn nhất [S15]. Bài này chọn rộng hơn, vì tải rất nhẹ so với sức của chip. Khi làm thật, hãy theo bảng chọn trong datasheet [S4].

**Năng lượng trong cuộn dây.** Bằng một nửa của độ tự cảm nhân với dòng, rồi nhân với dòng lần nữa [S1]. Cuộn 100 µH có 0,3 A chứa 0,0000045 jun. Rất nhỏ, nhưng bị ép ra trong chớp mắt thì vôn vẫn vọt cao.

**Chặn rung mạnh tới đâu?** Với điện rung, cuộn 100 µH cản khác nhau tùy nhịp. Ở 50 nhịp mỗi giây, nó chỉ cản khoảng 0,03 Ω. Ở 1 triệu nhịp, nó cản khoảng 630 Ω. Cách tính: 2 × 3,14 × số nhịp × độ tự cảm.

**Sao ống gốm từ trên dây cáp không cần quấn vòng?** Dây chỉ chạy thẳng qua ống. Với điện rung cực nhanh, thế đã đủ [S8].

**Hạt chống nhiễu dán trên bo.** Loại này bé như tụ gốm. Hãng ghi mức cản ở 100 triệu nhịp mỗi giây, ví dụ 600 Ω [S8]. Với điện một chiều nó gần như không cản. Nó không thay được cuộn 100 µH của mạch hạ áp: nhịp 150 nghìn còn quá chậm với nó.

**Các loại lõi.**

| Lõi | Làm bằng | Hay dùng khi |
|---|---|---|
| Không khí | Không có lõi | Mạch sóng vô tuyến, cần không bao giờ no |
| Ferit | Gốm từ | Nhịp nhanh: nguồn đóng cắt, chống nhiễu [S2] |
| Bột sắt | Bột sắt ép | Nguồn đóng cắt [S2] |
| Lá thép | Nhiều lá thép mỏng ghép lại | Biến áp 50 nhịp mỗi giây [S2] |

**Vì sao ghép nhiều lá thép mỏng?** Nam châm thay đổi làm chính khối sắt cũng có điện chạy quẩn bên trong, gọi là dòng xoáy. Nó chỉ làm nóng. Cắt thành lá mỏng có lớp cách điện thì dòng xoáy yếu hẳn đi [S2].

**Biến áp không tạo thêm điện.** Lấy ra 12 V, 1 A thì bên ổ cắm góp khoảng 220 V, 0,055 A. Hai bên đều khoảng 12 W, chưa kể phần hao nóng.

**Vì sao lấy cuộn 3 A?** Chip này cho ra được tới 3 A. Có lúc dòng lên khoảng 4,5 A, có con còn cao hơn, rồi nó mới tự ghìm lại [S4]. Tờ thông số của cuộn cảm thường ghi hai mức ampe. **Mức dây nóng** phải lớn hơn dòng chạy lâu dài: máy tưới chỉ ăn 0,2 A, nên 3 A là dư nhiều. **Mức lõi bắt đầu no** phải lớn hơn lúc dòng vọt cao nhất: nên chọn cuộn ghi từ 4,5 A trở lên ở mức này.

**Tính vôn hụt trên dây.** Lấy dòng nhân số ôm. Ở 0,2 A, loại 0,1 Ω hụt 0,02 V, loại dây mảnh 2 Ω hụt 0,4 V.

**Hai kiểu hỏng khác.** Dây đứt thì đồng hồ báo không thông. Ferit là gốm, rơi là mẻ; vỡ rồi thì số µH giảm.

**Cuộn sơ cấp, cuộn thứ cấp.** Cuộn nối với nguồn là **cuộn sơ cấp** (primary). Cuộn cho điện ra là **cuộn thứ cấp** (secondary). Thứ cấp nhiều vòng hơn thì vôn tăng, ít vòng hơn thì vôn giảm [S2].

**Cắm điện một chiều vào biến áp thì nguy hiểm gì?** Cuộn sơ cấp không còn gì giữ dòng lại, ngoài chút điện trở dây. Dòng tăng mạnh, dây nóng và có thể cháy. Lúc cắm và lúc rút, bên kia nháy một cái vì nam châm có thay đổi.

**Không phải biến áp nào cũng cách ly.** Biến áp tự ngẫu dùng chung một cuộn dây cho cả hai bên, nên không cách ly [S10].

**Bên trong cục sạc.** Điện 220 V được nắn thành một chiều, nạp vào tụ. Van băm nó thành nhịp rất nhanh, đưa qua biến áp nhỏ, rồi nắn lại thành 5 V [S11]. Con tụ phía ổ cắm được nạp tới đỉnh của điện 220 V, khoảng 310 V (220 × 1,41), và có thể giữ mức nguy hiểm đó rất lâu sau khi rút phích [S11].

**Sạc không dây** cũng là hai cuộn dây không chạm nhau. Một cuộn nằm trong đế, một cuộn nằm trong máy [S16].

**Đặt cuộn cảm ở đâu trên bo?** Sát chip hạ áp và đi-ốt, dây nối ngắn và rộng [S4]. Cuộn có lõi hở tỏa từ trường ra xung quanh, nên tránh đặt cạnh dây tín hiệu yếu như dây cảm biến.

## Lưu ý

- Chỉ tập với pin hoặc nguồn thấp áp, như cổng USB 5 V.
- Không mở cục sạc, cục nguồn. Phía ổ cắm có điện 220 V, và tụ bên trong còn giữ điện sau khi rút phích.
- Không tự quấn hay tự đấu biến áp điện lưới. Lớp cách điện hỏng là 220 V có thể sang phía bạn cầm.
- Ngắt máy bơm, rơ-le hay động cơ thì phải có lối vòng cho dòng điện. Đừng chạm tay vào hai đầu dây lúc ngắt.
- Cuộn dây trong mạch nguồn có thể nóng bỏng tay.

Các trị số trong bài là ví dụ tự tính, chưa lắp thành máy thật. Khi làm thật, đọc datasheet, tức tờ thông số của hãng, cho đúng linh kiện bạn cầm trên tay.

## Nguồn tham khảo

- [S1] [Wikipedia, Inductor](https://en.wikipedia.org/wiki/Inductor)
- [S2] [Wikipedia, Transformer](https://en.wikipedia.org/wiki/Transformer)
- [S3] [Wikipedia, Hydraulic analogy](https://en.wikipedia.org/wiki/Hydraulic_analogy)
- [S4] [Texas Instruments, LM2596 Datasheet](https://www.ti.com/lit/ds/symlink/lm2596.pdf)
- [S5] [Wikipedia, Ferrite bead](https://en.wikipedia.org/wiki/Ferrite_bead)
- [S6] [Wikipedia, Flyback diode](https://en.wikipedia.org/wiki/Flyback_diode)
- [S7] [Wikipedia, Water hammer](https://en.wikipedia.org/wiki/Water_hammer)
- [S8] [Murata, Chip ferrite beads](https://article.murata.com/en-us/article/basics-of-noise-countermeasures-lesson-4)
- [S9] [OpenStax, Physics: Electromagnetic Induction](https://openstax.org/books/physics/pages/20-3-electromagnetic-induction)
- [S10] [Wikipedia, Galvanic isolation](https://en.wikipedia.org/wiki/Galvanic_isolation)
- [S11] [Wikipedia, Switched-mode power supply](https://en.wikipedia.org/wiki/Switched-mode_power_supply)
- [S12] [Ảnh ống ferit trên dây cáp, Omegatron, CC BY-SA 3.0, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Ferrite_bead_no_shell.jpg)
- [S13] [Ảnh nhiều loại cuộn cảm, Miguel, CC BY-SA 3.0, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Electronic_component_inductors.jpg)
- [S14] [DigiKey, TDK Inductors/Coils FAQ: Part Markings](https://forum.digikey.com/t/tdk-inductors-coils-faq-part-markings/4332)
- [S15] [Texas Instruments, Basic Calculation of a Buck Converter's Power Stage](https://www.ti.com/lit/an/slva477b/slva477b.pdf)
- [S16] [Wikipedia, Inductive charging](https://en.wikipedia.org/wiki/Inductive_charging)
