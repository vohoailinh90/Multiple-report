---
id: P02
title: Điện trở: vì sao phải cố ý cản dòng điện
topic: ky-thuat
date: 2027-01-01
---
# Điện trở: vì sao phải cố ý cản dòng điện

## Tóm tắt

Có một linh kiện chỉ biết cản đường. Bỏ nó đi cho gọn, được không?

Minh lắp thêm một đèn báo cho máy tưới cây của bà. Trên bản vẽ, cạnh đèn có một thanh nhỏ hai chân. Ông thợ điện đầu ngõ từng dặn phải có nó. Nhưng Minh nghĩ: "Nó chỉ cản điện. Bỏ đi, đèn càng sáng." Minh nối thẳng đèn vào cổng USB. Đèn lóe lên một cái rồi tắt hẳn.

Ông thợ nhìn con đèn cháy, rồi bảo: "Thanh ấy làm được bốn việc. Máy của cháu rồi sẽ cần đủ cả bốn."

Thanh nhỏ ấy là **điện trở**. Bốn việc của nó là:

1. **Giữ đèn:** không cho điện chảy quá nhiều.
2. **Chia điện áp:** lấy ra một phần nhỏ hơn.
3. **Giữ nút:** để máy không tự chạy khi chẳng ai bấm.
4. **Đo dòng:** cho biết máy bơm đang chạy khỏe hay bị kẹt.

Ta bắt đầu từ việc giữ đèn. Nhờ nó, ta học luôn cách chọn một con cho đúng. Chỉ có hai câu phải hỏi: **cản bao nhiêu** và **chịu nóng được bao nhiêu**.

Minh và ông thợ là chuyện do bài đặt ra.

## Vì sao đèn cháy

Việc thứ nhất của điện trở là giữ đèn, vì đèn không biết tự giữ mình.

Nhớ lại vòng nước ở bài P01. Nguồn điện giống cái bơm đẩy nước, dây dẫn là ống, điện là nước. Điện trở là một **đoạn ống hẹp**.

Đèn báo là loại **LED**. Lúc đã sáng, chỉ cần đẩy mạnh hơn một chút là dòng điện tăng vọt. Nối thẳng vào nguồn, nó ăn quá nhiều điện rồi tự hỏng [S2].

Ta đặt một đoạn ống hẹp vào cùng đường với đèn. Đoạn hẹp để bao nhiêu nước qua thì đèn nhận bấy nhiêu.

**Đặt trước hay sau đèn?** Đặt đâu cũng được. Cả vòng chỉ có một đường, nên dòng điện chỗ nào cũng bằng nhau.

Vậy điện trở cản đường là cố ý. Nó làm hao một ít điện để giữ cho thứ khác sống.

## Tính số ôm cần dùng

Muốn biết cần cản bao nhiêu, chỉ cần một phép trừ và một phép chia.

Mức cản đo bằng **ôm (Ω)**. Minh có ba con số:

- Nguồn: cổng USB, 5 V.
- Đèn LED đỏ, khi sáng dùng khoảng 2 V.
- Dòng điện muốn có: 10 mA, tức 0,01 A. Loại đèn nhỏ thường chịu tối đa khoảng 20 mA [S1], nên 10 mA là mức an toàn.

**Bước 1, phép trừ.** Đèn dùng 2 V, phần còn lại điện trở phải nhận: 5 − 2 = **3 V**.

**Bước 2, phép chia.** Ở bài P01: dòng điện = điện áp : điện trở. Đổi chỗ lại: điện trở = điện áp : dòng điện. Vậy 3 : 0,01 = **300 Ω**.

**Bước 3, lấy con có sẵn.** Hộp của Minh không có con 300 Ω, chỉ có 270 và 330. Minh lấy **330 Ω**. Khi phân vân, chọn con lớn hơn: cản nhiều hơn thì dòng nhỏ đi, đèn an toàn hơn.

**Thử lại:** 3 : 330 = 0,009 A, tức khoảng **9 mA**. Minh thay đèn mới. Lần này đèn sáng êm.

![Mạch đèn: nguồn 5 V, điện trở 330 Ω nhận 3 V, đèn LED nhận 2 V, dòng 9 mA](images/mach-den-330.png)

## Bên trong có gì

Bên trong loại điện trở hay gặp nhất là một con đường dài và hẹp, quấn vòng quanh một lõi sứ.

Người ta phủ lên lõi sứ một lớp than hoặc kim loại rất mỏng, rồi cắt một rãnh xoắn vòng quanh [S5]. Điện không đi thẳng được nữa. Nó phải chạy vòng vèo theo dải xoắn.

![Hai lõi sứ có dải than xoắn: ít vòng thì cản ít, nhiều vòng thì cản nhiều](images/dai-xoan.png)

Càng nhiều vòng, đường càng dài và hẹp, nên càng cản nhiều [S1]. Nhờ vậy hai con cùng cỡ có thể cản khác nhau hàng nghìn lần.

Điện trở không có chiều: cắm xuôi hay ngược đều như nhau.

## Đọc vạch màu

Thân điện trở quá nhỏ để in số, nên người ta vẽ **vạch màu**. Mỗi màu là một chữ số.

![Ba con điện trở thật, thân màu xanh có năm vạch màu](images/ba-dien-tro.jpg)

*Điện trở thật. Ba con này có năm vạch, còn loại bốn vạch đọc dễ hơn. Ảnh: Afrank99, CC BY-SA 2.5 [S15].*

Con của Minh có bốn vạch: **cam, cam, nâu, vàng kim**. Đọc lần lượt [S1]:

| Vạch | Màu | Nghĩa |
|---|---|---|
| Thứ nhất | Cam | Số 3 |
| Thứ hai | Cam | Số 3 |
| Thứ ba | Nâu | Thêm 1 số 0 |
| Thứ tư | Vàng kim | Lệch tối đa 5% |

Ghép lại: 3, 3, thêm một số 0, thành **330 Ω**.

**Bắt đầu từ đầu nào?** Ở loại bốn vạch, vạch cuối thường là vàng kim hoặc bạc, và hay đứng tách ra một chút [S1]. Để nó nằm bên phải rồi đọc từ trái sang.

**Lệch 5% là sao?** Không con nào đúng tuyệt đối. Mức lệch cho phép gọi là **sai số**. Con 330 Ω loại 5% có thể từ khoảng 314 đến 347 Ω. Với đèn báo, chừng ấy không ảnh hưởng gì.

Không cần học thuộc bảng màu. Bảng đủ nằm ở phần `Đọc thêm`. Nghi ngờ thì lấy đồng hồ ra đo.

## Điện trở nóng tới đâu

Điện chạy qua điện trở thì điện trở nóng lên. Vì vậy câu hỏi thứ hai là: nó chịu nóng được bao nhiêu?

Xoa hai bàn tay vào nhau, tay nóng lên. Xoa càng mạnh, càng nhanh, càng nóng. Điện cũng thế: đẩy càng mạnh, chảy càng nhiều thì càng nóng.

Mức tỏa nhiệt gọi là **công suất**, đo bằng **oát (W)**. Cách tính [S1]:

**công suất = điện áp trên điện trở × dòng điện**

Con 330 Ω của Minh nhận 3 V, có 0,009 A chạy qua: 3 × 0,009 = **0,027 W**.

Loại nhỏ hay gặp chịu được **0,25 W** [S1]. Gấp hơn 9 lần mức cần. Sờ vào gần như không thấy ấm.

**Con to chịu nóng giỏi hơn.** Thân to thì tỏa nhiệt tốt hơn. Con 0,25 W dài khoảng 6 mm, con 0,5 W dài khoảng 9 mm [S1]. Cỡ thân cho biết **sức chịu nóng**, không cho biết mức cản.

Vậy là đủ hai câu hỏi để chọn một con: bao nhiêu **ôm**, và bao nhiêu **oát**. Luôn chọn con có số oát cao hơn hẳn số vừa tính.

## Chia điện áp

Giữ đèn là việc thứ nhất. Việc thứ hai là chia điện áp: hai điện trở đứng nối nhau có thể chia một điện áp lớn thành phần nhỏ hơn.

Vườn rộng ra, Minh đổi sang máy bơm lớn và nguồn 12 V. Tấm mạch điều khiển máy, gọi là **bo mạch**, cần biết nguồn ấy còn khỏe không. Nó đo qua một **chân đo**. Chân ấy chỉ chịu được tối đa 5 V. Đưa thẳng 12 V vào là hỏng.

Ông thợ đặt hai điện trở nối thành một hàng: **20 kΩ** rồi **10 kΩ**. Chữ `k` nghĩa là nghìn. Nước qua hai đoạn ống hẹp thì sức đẩy phải chia ra. Đoạn nào cản nhiều hơn thì nhận phần nhiều hơn.

- Tổng cộng có 3 phần: con đầu 2 phần, con sau 1 phần.
- Mỗi phần: 12 : 3 = 4 V.
- Con sau nhận 1 phần, tức **4 V**.

Chân đo nối vào điểm giữa hai con. Nó thấy 4 V, vừa sức chịu. Nguồn tụt còn 9 V thì mỗi phần còn 3 V, chân đo thấy 3 V. Cách này tên là **chia áp** [S3].

**Vì sao là 20 và 10?** Muốn lấy 4 V trong 12 V, tức 1 phần trong 3, thì con trên phải cản gấp đôi con dưới.

**Vì sao hàng nghìn ôm?** Cặp 20 Ω và 10 Ω cũng ra 4 V. Nhưng chúng cản quá ít: dòng lên tới 12 : 30 = 0,4 A, tức 400 mA, và điện trở cháy. Thêm chữ `k`, dòng nhỏ đi một nghìn lần, còn 0,4 mA. Hao rất ít, không nóng.

Vậy cặp 10 kΩ và 5 kΩ cũng dùng được: vẫn gấp đôi, vẫn hàng nghìn ôm.

![Hai điện trở 20 kΩ và 10 kΩ chia 12 V, điểm giữa 4 V](images/chia-ap.png)

**Chỉ dùng để đo, đừng dùng để nuôi máy.** Con 20 kΩ chỉ cho một dòng rất nhỏ đi qua, không đủ để bơm quay [S3]. Máy bơm phải lấy điện thẳng từ nguồn.

## Giữ cho nút bấm khỏi lơ lửng

Việc thứ ba: giữ cho một sợi dây luôn có câu trả lời rõ ràng.

Máy tưới có nút "tưới ngay". Bo mạch có nhiều chân kim loại nhỏ để nối dây. Một chân được dùng để biết nút ấy có được bấm hay không. Ta gọi nó là **chân nghe**, tên kỹ thuật là chân vào (input pin). Khi bấm, nút nối chân nghe xuống 0 V. Bo mạch hiểu: có người bấm.

Còn khi **không** bấm? Chân nghe không nối với gì cả. Nó lơ lửng, lúc báo cao lúc báo thấp [S4]. Nửa đêm không ai bấm, máy vẫn có thể tự tưới.

Hãy nghĩ tới cánh cửa có lò xo. Không ai đẩy, lò xo kéo cửa về chỗ cũ. Có người đẩy, cửa mở dễ dàng, vì lò xo kéo rất nhẹ.

Một con **10 kΩ** làm cái lò xo ấy. Không ai bấm, gần như không có dòng chạy qua nó, nên nó không giữ lại vôn nào: chân nghe thấy đủ 5 V. Có người bấm, nút nối thẳng xuống 0 V, mạnh hơn hẳn.

![Trái: không bấm, điện trở 10 kΩ kéo chân nghe lên 5 V. Phải: bấm, nút nối chân nghe xuống 0 V](images/nut-bam.png)

Nó được gọi là **điện trở kéo lên**. Lúc bấm, chỉ có một dòng điện rất nhỏ chạy qua nó.

**Thay nó bằng sợi dây được không?** Không. Bấm nút lúc ấy là nối thẳng 5 V xuống 0 V. Dòng điện tăng vọt, gọi là ngắn mạch [S4].

## Đo dòng của máy bơm

Việc thứ tư: một con điện trở cực nhỏ cho biết máy bơm đang khỏe hay bị kẹt.

Máy bơm mới của Minh chạy bình thường 2 A. Khi rác kẹt vào cánh, máy bơm ráng sức, dòng lên tới 5 A. Làm sao bo mạch biết?

Cho dòng của máy bơm chảy qua một con điện trở chỉ **0,05 Ω**. Nó cản rất ít, nên máy bơm gần như không bị ảnh hưởng. Hai đầu nó có một chút điện áp, và dòng càng lớn thì điện áp ấy càng cao [S14].

Điện áp = dòng điện × điện trở:

| Máy bơm | Dòng điện | Điện áp đo được | Nhiệt tỏa ra |
|---|---|---|---|
| Chạy tốt | 2 A | 0,1 V | 0,2 W |
| Bị kẹt | 5 A | 0,25 V | **1,25 W** |

Bo mạch thấy số vôn nhảy từ 0,1 lên 0,25 thì biết máy bơm kẹt, và tắt nó đi.

**Lần này Minh suýt quên câu hỏi thứ hai.** Minh lắp loại 0,25 W. Hôm rác kẹt, nó phải tỏa 0,25 V × 5 A = 1,25 W, gấp 5 lần sức chịu. Nó bốc khói. Nó cản ít, nhưng dòng qua nó rất lớn nên vẫn nóng.

Phải tính cho **lúc tệ nhất**, không phải lúc bình thường. Ông thợ đưa con khác, cũng 0,05 Ω nhưng chịu được **2 W**. Hãng có làm sẵn loại này để đo dòng [S6].

## Khi điện trở hỏng

Điện trở ít khi tự hỏng. Thường nó cháy vì phải chịu quá nhiều nhiệt [S7].

**Dấu hiệu:** thân cháy đen, vạch màu sạm đi, mùi khét. Có con nhìn bề ngoài vẫn lành.

Lớp dẫn điện bên trong có thể đứt hẳn, hoặc mức cản không còn đúng như vạch màu.

**Đo thử, ba bước:**

1. Ngắt nguồn. Nhấc điện trở ra khỏi mạch, ít nhất một chân.
2. Vặn đồng hồ sang nấc ôm, chọn mức cao hơn trị số cần đo, như 2 kΩ. Chạm hai que vào hai chân.
3. So với vạch màu. Con 330 Ω loại 5% còn tốt thì đồng hồ hiện khoảng 314 đến 347 Ω. Nếu hiện "OL" (quá lớn, không đo được), vặn lên mức cao nhất. Vẫn "OL" là đã đứt.

**Đừng vội thay con mới.** Điện trở cháy thường là **nạn nhân**. Một thứ khác hỏng trước, làm dòng điện tăng vọt qua nó [S7]. Ở máy của Minh, rác kẹt làm dòng tăng vọt, mà con 0,25 W lại quá yếu. Lắp lại con 0,25 W mà không gỡ rác thì nó lại cháy.

## Điều cần nhớ

- Điện trở là **đoạn ống hẹp**, cố ý cản dòng điện.
- **Giữ đèn:** 330 Ω cho đèn LED đỏ ở 5 V.
- **Chia điện áp:** con cản nhiều hơn nhận phần nhiều hơn.
- **Giữ nút:** 10 kΩ kéo nhẹ chân nghe lên 5 V.
- **Đo dòng:** con rất nhỏ, 0,05 Ω. Dòng lớn thì điện áp hai đầu cao.
- Cháy thì tìm thủ phạm trước, thay sau.

Nếu chỉ nhớ một câu, hãy nhớ: **chọn điện trở phải hỏi hai điều, bao nhiêu ôm và bao nhiêu oát**.

## Tự kiểm tra

1. Nguồn 5 V, đèn dùng 2 V, muốn có 5 mA. Cần bao nhiêu ôm?
2. Vạch nâu, đen, cam, vàng kim là bao nhiêu? Nâu là 1, đen là 0, cam là 3.
3. Hai điện trở giống nhau nối thành một hàng, nguồn 5 V. Điểm giữa là bao nhiêu vôn?
4. Một điện trở nhận 5 V, có 0,1 A chạy qua. Loại 0,25 W có chịu nổi không?
5. Vì sao chân nghe nút bấm cần điện trở kéo lên?

**Đáp án:**

1. 5 − 2 = 3 V. 3 : 0,005 = 600 Ω. Không có sẵn thì lấy con lớn hơn, như 680 Ω.
2. 1, 0, thêm ba số 0: 10.000 Ω, tức 10 kΩ.
3. 2,5 V.
4. Không. 5 × 0,1 = 0,5 W, gấp đôi sức chịu.
5. Để lúc không bấm, chân nghe có 5 V rõ ràng chứ không lơ lửng.

## Đọc thêm

Phần này dành cho người muốn đi sâu hoặc cần tra cứu. Bỏ qua vẫn hiểu bài, nhưng hãy đọc mục Lưu ý trước khi cắm điện.

**Bảng màu** [S8].

| Màu | Chữ số | Số 0 thêm vào |
|---|---|---|
| Đen | 0 | Không thêm |
| Nâu | 1 | 1 |
| Đỏ | 2 | 2 |
| Cam | 3 | 3 |
| Vàng | 4 | 4 |
| Xanh lá | 5 | 5 |
| Xanh dương | 6 | 6 |
| Tím | 7 | 7 |
| Xám | 8 | 8 |
| Trắng | 9 | 9 |

Vạch sai số hay gặp: vàng kim 5%, bạc 10%, nâu 1%, đỏ 2%. Loại chính xác hơn có xanh lá 0,5%, xanh dương 0,25%, tím 0,1%. Ở vạch số 0 thêm vào, vàng kim nghĩa là nhân với 0,1, còn bạc là nhân với 0,01.

**Loại năm vạch.** Ba vạch đầu là ba chữ số, vạch thứ tư là số 0 thêm vào, vạch cuối là sai số [S1]. Con 330 Ω loại 1% có vạch cam, cam, đen, đen, nâu.

**Loại dán trên bo mạch.** Đó là hình chữ nhật đen bé xíu, in số thay vì vạch. Số cuối là số chữ số 0 thêm vào [S1]. In `331` là 330 Ω, in `103` là 10 kΩ. In `0` là gần như không cản: nó là chiếc cầu nối hai đường mạch [S10].

**Vì sao không có con 300 Ω trong hộp?** Hãng làm theo dãy trị số chuẩn. Hộp của Minh theo dãy E12, có 12 nấc: 10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82, rồi lặp lại với nhiều số 0 hơn. Dãy E24 dày hơn và có số 30, nên 300 Ω vẫn có bán [S9]. Cần số không có sẵn thì nối hai con thành một hàng, mức cản cộng lại.

**Làm bằng gì.** Hay gặp nhất là màng than và màng kim loại. Loại dây quấn dành cho chỗ nóng.

| Loại | Bên trong | Hay dùng khi |
|---|---|---|
| Màng than | Lớp than mỏng trên lõi sứ | Mạch thường, sai số hay gặp là 5% [S7] |
| Màng kim loại | Lớp kim loại mỏng trên lõi sứ | Cần chính xác, có loại 1% [S5] |
| Dây quấn | Dây kim loại quấn quanh lõi | Chịu nóng nhiều [S1] |
| Dải kim loại | Một thanh kim loại đặc | Đo dòng, trị số rất nhỏ [S6] |

**Dòng qua điện trở kéo lên.** Lúc bấm nút: 5 : 10.000 = 0,0005 A, tức 0,5 mA.

**Cách tính công suất thứ hai.** Chỉ biết dòng điện thì dùng: công suất = dòng điện × dòng điện × điện trở. Máy bơm kẹt: 5 × 5 × 0,05 = 1,25 W. Dòng tăng 2,5 lần mà nhiệt tăng hơn 6 lần.

**Nóng quanh năm thì sao?** Số oát in trong **datasheet**, tức tờ thông số của hãng, chỉ đúng tới một nhiệt độ nhất định. Với con màng kim loại trong nguồn [S5], đó là 70 °C. Chỗ đặt nóng hơn thì phải dùng ít hơn số ghi.

**Điện trở xoay được.** Tên của nó là biến trở: một điện trở có con chạy ở giữa. Xoay núm là đổi chỗ con chạy, tức đổi tỉ lệ chia áp [S3]. Nút chỉnh âm lượng là nơi hay gặp nó [S11].

**Loại đổi theo nhiệt và ánh sáng.** Nhiệt điện trở loại NTC cản ít đi khi nóng lên [S12]. Quang trở cản ít đi khi sáng lên [S13].

**Kéo xuống.** Cũng có thể nối điện trở từ chân nghe xuống GND, còn nút nối lên 5 V. Khi ấy không bấm là 0 V, bấm là 5 V [S4]. Nhiều bo mạch có sẵn điện trở kéo lên bên trong, chỉ cần bật bằng chương trình [S4].

**Vì sao chia áp không nuôi được máy.** Dòng của máy bơm phải chui qua con đầu. Con 20 kΩ nối vào 12 V cho qua chưa tới 1 mA. Thay bằng con cản ít hơn thì con ấy lại nóng, có thể cháy [S3].

**Chia áp nóng tới đâu?** Với cặp 20 Ω và 10 Ω, con 20 Ω nhận 8 V nên tỏa 8 × 0,4 = 3,2 W, gấp gần 13 lần sức chịu của loại 0,25 W. Với cặp 20 kΩ và 10 kΩ, con đầu chỉ tỏa 8 × 0,0004 = 0,0032 W. Chọn lớn quá cũng dở: chân đo lấy bớt một chút dòng là số đo đã lệch.

**Vì sao chia áp sợ tải.** Thứ gì nối vào điểm giữa cũng lấy bớt dòng. Giả sử nối thêm một con 10 kΩ từ điểm giữa xuống GND. Nó nằm song song với con sau, nên hai con chỉ còn cản 5 kΩ. Điểm giữa tụt từ 4 V xuống 2,4 V.

**Chia áp chỉ hạ được, không nâng được.** Nó hạ được điện áp, như đưa tín hiệu 5 V xuống 3,3 V, chứ không nâng lên được [S3].

**Đồng hồ hiện 0,330?** Có máy tính theo kΩ: 0,330 kΩ là 330 Ω.

**Đo trong mạch hay sai.** Các linh kiện khác tạo thêm đường cho điện đi, nên đồng hồ thường hiện số nhỏ hơn thật. Vì thế phải nhấc ít nhất một chân.

**Đặt ở đâu trên bo mạch.** Con nào nóng thì để chỗ thoáng, xa tụ điện và cảm biến nhiệt. Con đo dòng đặt ngay trên đường của máy bơm. Dây đo lấy sát hai đầu con ấy, để không đo nhầm cả đoạn dây.

## Lưu ý

- Chỉ tập với pin hoặc nguồn thấp áp, như cổng USB 5 V.
- **Không dùng điện trở để hạ điện 220 V** cho đèn hay mạch tự làm. Điện ổ cắm có thể giết người.
- Điện trở công suất lớn có thể nóng tới mức gây bỏng. Ngắt nguồn, chờ nguội rồi mới chạm.
- Quá tải nặng có thể làm cháy bo mạch hoặc đồ ở gần [S7]. Thấy khói thì ngắt nguồn ngay.
- Nguồn 12 V cho máy bơm phải có cầu chì. Ngắn mạch ở đó mạnh hơn cổng USB nhiều.

Các trị số trong bài là ví dụ tự tính, chưa lắp thành máy thật. Khi làm thật, đọc datasheet của đúng linh kiện bạn cầm trên tay.

## Nguồn tham khảo

- [S1] [SparkFun, Resistors](https://learn.sparkfun.com/tutorials/resistors)
- [S2] [SparkFun, Light-Emitting Diodes (LEDs)](https://learn.sparkfun.com/tutorials/light-emitting-diodes-leds)
- [S3] [SparkFun, Voltage Dividers](https://learn.sparkfun.com/tutorials/voltage-dividers)
- [S4] [SparkFun, Pull-up Resistors](https://learn.sparkfun.com/tutorials/pull-up-resistors)
- [S5] [Vishay, MBB/SMA 0207 Professional Metal Film Leaded Resistors, datasheet](https://www.vishay.com/docs/28766/mbxsma.pdf)
- [S6] [Vishay, WSL Power Metal Strip Resistors, datasheet](https://www.vishay.com/docs/30100/wsl.pdf)
- [S7] [Wikipedia, Resistor](https://en.wikipedia.org/wiki/Resistor)
- [S8] [Wikipedia, Electronic color code](https://en.wikipedia.org/wiki/Electronic_color_code)
- [S9] [Wikipedia, E series of preferred numbers](https://en.wikipedia.org/wiki/E_series_of_preferred_numbers)
- [S10] [Wikipedia, Zero-ohm link](https://en.wikipedia.org/wiki/Zero-ohm_link)
- [S11] [Wikipedia, Potentiometer](https://en.wikipedia.org/wiki/Potentiometer)
- [S12] [Wikipedia, Thermistor](https://en.wikipedia.org/wiki/Thermistor)
- [S13] [Wikipedia, Photoresistor](https://en.wikipedia.org/wiki/Photoresistor)
- [S14] [Wikipedia, Shunt (electrical)](https://en.wikipedia.org/wiki/Shunt_%28electrical%29)
- [S15] [Ảnh ba con điện trở, Afrank99, CC BY-SA 2.5, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:3_Resistors.jpg)
