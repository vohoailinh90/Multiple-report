---
id: P01
title: Mạch điện, sơ đồ và đồng hồ đo
topic: ky-thuat
date: 2026-12-31
---
# Mạch điện, sơ đồ và đồng hồ đo

## Tóm tắt

Một ngọn đèn không sáng. Thay hết mọi thứ, hay có cách tìm đúng chỗ hỏng?

Minh làm máy tưới cây cho bà. Trên máy có một đèn báo nhỏ. Sáng nay đèn tắt ngấm. Minh thay pin, đèn vẫn tắt. Minh thay đèn, vẫn tắt.

Ông thợ điện đầu ngõ nhìn đống đồ đã tháo ra, rồi nói: "Đừng thay bừa. Làm ba việc thôi: **vẽ, đoán, đo**."

- **Vẽ:** vẽ đường điện đi ra giấy.
- **Đoán:** nói trước mỗi chỗ phải có bao nhiêu vôn.
- **Đo:** đo thử. Chỗ nào khác với điều đã đoán, lỗi nằm quanh chỗ đó.

Muốn đoán được, phải biết điện chạy ra sao. Vì vậy ông cho Minh tập trước trên một mạch rất dễ: một viên pin 9 V và hai điện trở giống nhau. Cuối bài, Minh quay lại sửa đèn báo.

Bạn không cần lắp gì cũng hiểu được bài này. Minh, bà và ông thợ là chuyện do bài đặt ra.

## Điện chạy theo vòng kín

Điện chỉ chạy khi có một đường đi khép kín, từ cực dương của pin, qua các linh kiện, rồi về cực âm [S2].

Hãy tưởng tượng một ống nước uốn thành vòng, có máy bơm đẩy nước chạy quanh. Nước ra khỏi máy bơm, đi hết vòng, rồi trở lại máy bơm. Cắt vòng ở bất cứ đâu, cả vòng ngừng chảy.

Mạch điện cũng vậy. **Pin là máy bơm. Dây dẫn là ống. Điện là nước.** Đường khép kín ấy gọi là mạch kín.

Mạch hay hỏng theo hai kiểu:

- **Hở mạch:** vòng bị đứt một chỗ. Điện không chạy, đèn không sáng. Thường là do dây lỏng hoặc đứt [S2].
- **Ngắn mạch:** dây nối thẳng cực dương với cực âm, không qua linh kiện nào. Không có gì cản, dòng điện tăng vọt. Dây có thể cháy, pin có thể hỏng [S2].

Hở mạch chỉ làm máy không chạy. Ngắn mạch mới nguy hiểm. Thấy thứ gì nóng lên bất thường, **ngắt nguồn trước**, rồi mới tìm lỗi.

## Điện áp: hai điểm chênh nhau

**Điện áp** cho biết điện ở hai điểm chênh nhau bao nhiêu. Đơn vị là vôn (V).

Trong vòng nước, máy bơm tạo ra độ chênh giữa hai đầu ống. Chênh càng nhiều, nước bị đẩy càng mạnh. Pin làm đúng việc ấy với điện. Điện đi từ chỗ có điện áp cao tới chỗ có điện áp thấp [S2].

Pin 9 V nghĩa là: cực dương cao hơn cực âm 9 V. Con số ấy luôn nói về **hai điểm**. Hỏi "chỗ này bao nhiêu vôn?" cũng giống hỏi "chỗ này cao bao nhiêu mét?". Phải biết đo từ đâu.

Đo độ cao, người ta lấy mặt biển làm mốc 0. Trong mạch, người ta cũng chọn một điểm làm mốc 0 V. Điểm ấy tên là **GND**, đọc là "đất" [S9]. Mạch chạy pin thường lấy cực âm của pin làm GND.

Vậy câu "chỗ này 5 V" là nói tắt của "chỗ này cao hơn GND 5 V".

Tên là "đất" nhưng nó không nhất thiết nối xuống đất thật. Máy tưới của Minh chạy pin, có GND, mà chẳng có dây nào cắm xuống vườn.

## Dòng điện và điện trở

**Dòng điện** là lượng điện chảy qua một chỗ trong mỗi giây. Đơn vị là ampe (A) [S1]. Mạch nhỏ thường dùng miliampe: 1 A bằng 1.000 mA.

Trong ống nước, đó là lượng nước chảy qua mỗi giây. Điện áp là sức đẩy, còn dòng điện là lượng chảy.

**Điện trở** là mức cản dòng điện. Đơn vị là ôm (Ω) [S1]. Nó giống một đoạn ống hẹp. Cùng một sức đẩy, ống càng hẹp thì nước chảy càng ít.

Từ "điện trở" còn chỉ một linh kiện: một thanh nhỏ hai chân, chuyên để cản bớt dòng điện. Minh có hai con như thế, mỗi con 1.500 Ω. Người ta viết gọn là 1,5 kΩ. Chữ `k` nghĩa là nghìn.

| | Trong vòng nước | Trong mạch điện | Đơn vị |
|---|---|---|---|
| Sức đẩy | Độ chênh do máy bơm tạo ra | Điện áp | Vôn (V) |
| Lượng chảy | Nước qua mỗi giây | Dòng điện | Ampe (A) |
| Mức cản | Đoạn ống hẹp | Điện trở | Ôm (Ω) |

## Tính trước dòng điện

Biết điện áp và điện trở, ta tính được dòng điện bằng một phép chia [S1]:

**dòng điện = điện áp : điện trở**

Phép chia này tên là định luật Ôm. Nó nói đúng điều ta thấy ở vòng nước. Đẩy mạnh gấp đôi thì chảy gấp đôi. Cản gấp đôi thì chảy còn một nửa.

Thử với pin 9 V và một điện trở 1.500 Ω: 9 : 1.500 = 0,006 A, tức **6 mA**.

**Cản quá ít thì sao?** Thay bằng con 10 Ω: 9 : 10 = 0,9 A, tức 900 mA. Đó là số tính trên giấy, gấp 150 lần lúc trước. Điện trở loại nhỏ sẽ nóng rực rồi cháy [S6].

Ngắn mạch là trường hợp tệ nhất: gần như không có gì cản. Vì vậy đèn nhỏ hay chip đều cần một thứ cản bớt dòng.

## Hai điện trở nối thành một hàng

Mạch tập của Minh có pin 9 V và hai điện trở 1.500 Ω. Chúng nối thành một hàng: điện qua con thứ nhất rồi mới tới con thứ hai.

Hãy nhìn vòng nước có hai đoạn ống hẹp. Chỉ có một đường, nên nước qua đoạn này bao nhiêu thì qua đoạn kia bấy nhiêu. Còn sức đẩy của máy bơm phải chia cho hai đoạn [S5].

Mạch điện cũng vậy: **dòng điện ở đâu cũng bằng nhau, điện áp thì chia ra.**

Minh đoán hai con số:

- **Dòng điện:** hai con cản cộng lại là 3.000 Ω. Vậy 9 : 3.000 = 0,003 A, tức **3 mA**.
- **Điện áp:** hai con giống nhau nên chia đôi 9 V, mỗi con 4,5 V.

Lấy cực âm làm mốc 0 V, điểm ở giữa hai điện trở phải là **4,5 V**. Minh viết con số ấy ra giấy.

## Đọc sơ đồ mạch

Sơ đồ mạch là bản đồ đường điện. Nó cho biết cái gì nối với cái gì, chứ không vẽ hình dáng thật.

Giống bản đồ tàu điện: ga nào nối với ga nào là đúng, còn khoảng cách thì không cần đúng.

Đây là sơ đồ mạch tập của Minh, ghi sẵn điện áp đoán được ở ba điểm màu:

![Sơ đồ mạch tập: pin 9 V, R1 và R2 nối tiếp, ba điểm 9 V, 4,5 V và 0 V](images/so-do-mach-tap.png)

Mỗi linh kiện có một **ký hiệu**. Bài này chỉ cần bốn cái [S3]:

| Linh kiện | Ký hiệu | Chữ hay dùng |
|---|---|---|
| Pin | Vạch dài và vạch ngắn; vạch dài là cực dương | BT |
| Điện trở | Hình chữ nhật, hoặc đường gấp khúc | R |
| Đèn báo (loại LED) | Tam giác chạm một vạch, có hai mũi tên nhỏ | D hoặc LED |
| Đất | Vài vạch ngang ngắn dần | GND |

Cạnh ký hiệu có **tên** và **trị số**. "R1, 1,5k" nghĩa là điện trở số 1, trị số 1.500 Ω.

**Đọc theo ba bước:**

1. Tìm nguồn: đâu là cực dương, đâu là GND.
2. Lấy ngón tay đi từ cực dương, qua từng linh kiện, về GND.
3. Ghi điện áp đoán được ở mỗi điểm.

Ở mạch tập, ngón tay Minh đi: pin → R1 → điểm giữa → R2 → GND. Dọc đường có ba con số: 9 V, 4,5 V, 0 V. Vậy là xong hai việc **vẽ** và **đoán**.

## Đo điện áp

Muốn đo điện áp, chạm hai que đo vào hai điểm, khi mạch đang có điện.

**Đồng hồ đo** (multimeter) có một núm xoay để chọn việc, và hai que. Que đen cắm vào lỗ ghi **COM**. Que đỏ cắm vào lỗ có chữ **V** [S4].

![Đồng hồ đo có núm xoay và hai que](images/dong-ho.jpg)

*Mỗi loại đồng hồ bố trí một kiểu. Ảnh: André Karwath, CC BY-SA 2.5 [S17].*

Minh làm bốn bước:

1. Vặn núm về mức **20 V**, tức đo được tối đa 20 V. Chọn chữ V có vạch thẳng, loại dành cho pin.
2. Chạm que đen vào cực âm của pin. Đó là mốc 0 V.
3. Chạm que đỏ vào cực dương của pin. Đồng hồ hiện 9,2 V.
4. Dời que đỏ sang điểm giữa hai điện trở. Đồng hồ hiện 4,6 V.

**Đoán 4,5 V, sao lại ra 4,6 V?** Vì viên pin này thật ra là 9,2 V, một nửa của nó là 4,6 V. Pin ghi 9 V có thể từ 7,2 tới 9,6 V, tùy loại [S10]. Vậy là Minh đoán đúng.

Nếu ra 0 V hoặc 9 V thì khác hẳn. Đó là dấu hiệu có lỗi, và mục sau sẽ dùng tới nó.

Chạm ngược hai que có sao không? Không. Đồng hồ chỉ hiện thêm dấu trừ [S4]. Nếu màn hình chỉ hiện số 1 hoặc OL, điện áp đang vượt mức đã chọn. Vặn lên mức cao hơn [S4].

## Tìm chỗ hỏng

Giờ Minh quay lại đèn báo.

**Vẽ.** Mạch đèn là một vòng:

![Sơ đồ mạch đèn báo: pin 9 V, dây đỏ, điện trở 1 kΩ, đèn báo, về cực âm; ba điểm đo A, B, C](images/so-do-mach-den.png)

Đèn báo là loại LED. Nó chỉ sáng khi lắp đúng chiều. Khi sáng, hai đầu đèn chênh nhau gần như cố định. Đèn đỏ của Minh chênh khoảng 2 V [S8]. Điện trở đứng trước để cản bớt dòng, kẻo đèn cháy.

**Đoán.** Mốc 0 V là cực âm của pin. Khi mạch tốt:

- **A**, ngay cực dương: 9 V.
- **B**, cuối sợi dây đỏ: cũng 9 V, vì dây gần như không cản gì.
- **C**, giữa điện trở và đèn: khoảng 2 V, đúng bằng phần của đèn.

**Đo.** Que đen giữ ở cực âm. Que đỏ đi lần lượt A, B, C.

A hiện khoảng 9 V. Pin tốt. B hiện **0 V**. Sai! Điện có ở A mà không tới B, giữa chúng chỉ có dây đỏ.

**Kiểm lại sợi dây.** Minh **rút pin**, vặn núm về mức có hình loa kêu, rồi chạm hai que vào hai đầu dây. Dây lành thì đồng hồ kêu "bíp". Dây đứt thì im lặng [S4]. Lần này nó im lặng: dây đứt ngầm trong vỏ nhựa.

Minh thay một sợi dây. Đèn sáng. Pin cũ và đèn cũ hóa ra vẫn còn tốt.

**Nếu đứt ở chỗ khác thì sao?** Hãy bịt kín vòng nước ở một chỗ. Từ máy bơm tới chỗ bịt vẫn đủ sức đẩy. Qua khỏi đó thì hết. Mạch điện cũng thế. **Trước chỗ đứt vẫn đủ 9 V, sau chỗ đứt là 0 V:**

| Đứt ở đâu | A | B | C |
|---|---|---|---|
| Không đứt, đèn sáng | 9 V | 9 V | Khoảng 2 V |
| Dây đỏ | 9 V | **0 V** | 0 V |
| Điện trở | 9 V | 9 V | **0 V** |
| Đèn | 9 V | 9 V | **9 V** |

Cứ đi từ cực dương, tìm chỗ điện áp rơi từ 9 V xuống 0 V. Chỗ đứt nằm ngay đó.

Hàng cuối hơi lạ: đứt đèn thì sao C lại lên 9 V? Vì điện đang đứng yên. Không có dòng chảy thì điện trở không lấy mất vôn nào, nên C vẫn bằng B.

## Ba cách đặt đồng hồ

Đồng hồ còn đo được điện trở và dòng điện. Mỗi phép đặt đồng hồ một kiểu:

| Muốn biết | Mạch | Đặt đồng hồ |
|---|---|---|
| Điện áp | Đang có điện | Chạm hai điểm |
| Điện trở, dây có đứt không | **Đã ngắt nguồn** | Chạm hai đầu |
| Dòng điện | Mở ra một chỗ | **Chen vào giữa** |

Vì sao đo dòng phải chen vào giữa? Muốn đếm xe qua cầu, ta phải đứng trên cầu.

**Lỗi nguy hiểm nhất của người mới.** Khi đo dòng, đồng hồ giống một sợi dây, gần như không cản gì. Để nguyên núm ở đó mà chạm hai que vào hai cực của pin là **ngắn mạch**. Đồng hồ có một sợi dây bảo vệ bên trong, gọi là cầu chì. Lúc ấy nó có thể đứt [S4].

Vì vậy ông thợ bắt Minh tập một thói quen: **đo dòng xong, trả núm và que đỏ về V ngay**. Các bước đo chi tiết nằm ở phần `Đọc thêm`.

## Điều cần nhớ

- **Điện đi một vòng.** Vòng đứt là hở mạch, đèn tắt. Nối tắt hai cực là ngắn mạch, nguy hiểm.
- **Điện áp** là độ chênh giữa hai điểm. GND là mốc 0 V.
- **Dòng điện** là lượng chảy qua. **Điện trở** là mức cản.
- **Dòng điện = điện áp : điện trở.**
- **Tìm chỗ đứt:** đi từ cực dương, tìm chỗ điện áp rơi về 0 V.

Nếu chỉ nhớ một câu, hãy nhớ: **vẽ trước, đoán trước, rồi mới đo**.

## Tự kiểm tra

1. Pin 6 V nối với một điện trở 3.000 Ω. Dòng điện là bao nhiêu?
2. Pin 6 V, hai điện trở giống nhau nối thành một hàng. Điểm giữa là bao nhiêu vôn?
3. Muốn đo điện trở, có cần nối pin không?
4. Núm đang ở mức 200 mA. Chạm hai que vào hai cực pin thì sao?
5. Mạch đèn của Minh đo được A = 9 V, B = 9 V, C = 0 V. Đứt ở đâu?

**Đáp án:**

1. 6 : 3.000 = 0,002 A, tức 2 mA.
2. 3 V, vì hai con chia đều.
3. Không. Phải ngắt nguồn, tốt nhất là rút hẳn điện trở ra.
4. Ngắn mạch. Cầu chì của đồng hồ có thể đứt.
5. Ở điện trở. Điện tới B mà không qua được C.

## Đọc thêm

Phần này dành cho người muốn đi sâu hoặc muốn lắp thử. Bỏ qua vẫn hiểu bài, nhưng hãy đọc mục Lưu ý trước khi cắm điện.

**Nối tiếp và song song.** Nối thành một hàng có tên là nối tiếp. Cách kia là song song: nhiều nhánh, chung hai đầu. Nhánh nào cũng nhận đủ điện áp, còn dòng điện chia ra các nhánh [S5]. Đèn trong nhà mắc song song. Vì thế tắt đèn bếp, đèn phòng khách vẫn sáng.

**Dây cắt nhau thì sao?** Có chấm tròn là nối với nhau. Không có chấm là chỉ đi ngang qua nhau [S3].

**Cùng tên là nối nhau.** Hai chỗ cùng ghi GND thì nối với nhau, dù không vẽ dây. Hai chỗ cùng ghi 5V cũng vậy [S3]. Nhờ thế, sơ đồ đỡ rối.

**Lắp thử trên bo cắm.** Bo cắm (breadboard) là tấm nhựa nhiều lỗ. Cắm chân linh kiện vào là nối được mạch, không cần hàn.

![Bo cắm 400 lỗ](images/bo-cam.jpg)

*Ảnh: oomlout, CC BY-SA 2.0 [S16].*

Bí mật nằm ở dưới lỗ. Cứ năm lỗ nằm thành một hàng ngắn, bên dưới có một thanh kim loại chung. Cắm hai chân vào cùng một hàng là chúng đã nối với nhau [S7].

- **Rãnh giữa** chia bo thành hai nửa. Hai bên rãnh không nối nhau [S7].
- **Hai hàng dài ở mép**, có dấu + và −, dùng để chia nguồn đi khắp bo [S7].

Minh lắp mạch tập, tất cả ở cùng một nửa bo:

| Linh kiện | Chân thứ nhất | Chân thứ hai |
|---|---|---|
| Dây vàng | Cực dương của pin | Hàng số 10 |
| R1 | Hàng số 10 | Hàng số 20 |
| R2 | Hàng số 20 | Hàng số 30 |
| Dây đen | Hàng số 30 | Cực âm của pin |

Hàng số 20 chính là điểm giữa trên sơ đồ.

**Lỗi hay gặp nhất:** cắm cả hai chân của một linh kiện vào cùng một hàng. Thanh kim loại nối tắt hai chân, và điện đi vòng qua linh kiện ấy.

Lắp xong, Minh dò lại từng dây theo sơ đồ. Nối pin **sau cùng**.

**Đo điện trở: ngắt nguồn trước.** Rút pin, rút hẳn điện trở ra khỏi bo. Để trong mạch, các linh kiện khác làm số đo sai [S4]. Vặn núm về mức 2 kΩ rồi chạm hai que vào hai chân. Đồng hồ hiện 1,47 kΩ, tức 1.470 Ω.

Thân ghi 1.500 Ω, sao lại lệch? Nhiều điện trở được phép lệch 5% [S4]. Con này vẫn tốt.

**Đo dòng điện: đồng hồ phải chen vào giữa đường.** Muốn đếm xe qua cầu, ta phải đứng trên cầu. Minh làm với mạch tập:

1. Rút pin. Vặn núm về mức **200 mA**, chữ A có vạch thẳng. Que đỏ cắm vào lỗ có chữ **mA**.
2. Rút đầu dây vàng khỏi hàng 10. Mạch hở ở đó.
3. Que đỏ chạm đầu dây vàng, que đen chạm hàng 10. Đồng hồ lấp vào chỗ hở.
4. Nối pin lại. Đồng hồ hiện 3,1 mA, sát với 3 mA đã đoán.

**Công suất: điện trở nóng tới đâu.** Mức tỏa nhiệt gọi là công suất, đơn vị là oát (W): công suất = điện áp × dòng điện [S6]. Loại điện trở nhỏ phổ biến chịu được 0,25 W [S8]. Con 1.500 Ω nối thẳng pin 9 V tỏa 9 × 0,006 = 0,054 W, chỉ hơi ấm. Con 10 Ω tỏa 9 × 0,9 = 8,1 W, gấp hơn 30 lần mức chịu được.

**Hai bệnh nữa của mạch đèn.** Đèn bị chập, tức hai chân nối tắt bên trong, thì C cũng về 0 V, giống như đứt điện trở. Rút điện trở ra đo ôm là phân biệt được. Đèn lắp ngược thì C lên gần 9 V, giống như đứt đèn. Xoay đèn lại là biết.

**Electron chạy ngược.** Bài vẽ dòng điện đi từ cực dương sang cực âm. Đó là chiều quy ước, có từ thời Benjamin Franklin. Trong dây kim loại, các hạt electron thật ra chạy theo chiều ngược lại. Cả ngành điện vẫn dùng chiều quy ước, và tính toán không đổi [S2].

**Vì sao cộng lại luôn đủ 9 V.** Đi hết một vòng, các phần điện áp cộng lại đúng bằng nguồn. Mạch tập: 4,5 + 4,5 = 9. Mạch đèn: 7 V trên điện trở và 2 V trên đèn. Tên của quy tắc này là định luật Kirchhoff về điện áp [S11].

**Tính điện trở song song.** Hai con giống nhau mắc song song thì mức cản còn một nửa. Hai con khác nhau thì lấy tích chia cho tổng [S5]. Ví dụ 1.500 Ω song song 1.500 Ω là 750 Ω.

**Một chiều và xoay chiều.** Pin cho dòng một chiều (DC): điện chỉ chạy một hướng. Ổ điện trong nhà cho dòng xoay chiều (AC): điện đổi hướng liên tục [S12]. Ở Việt Nam là 220 V, 50 Hz [S13], tức đổi qua đổi lại 50 vòng mỗi giây. Hầu hết đồ điện tử bên trong chạy điện một chiều. Cục sạc làm việc chuyển đổi ấy.

**Đồng hồ có làm sai mạch không?** Khi đo điện áp, đồng hồ cũng lấy một chút dòng điện. Đồng hồ số cản rất lớn nên mạch của Minh hầu như không đổi [S14]. Với mạch có điện trở rất lớn, số đo có thể thấp hơn thật.

**Đồng hồ tự chọn nấc.** Một số đồng hồ chỉ có một mức V, không có 2 V hay 20 V. Máy tự tìm mức hợp [S4].

**Chữ viết gọn.** `k` là nghìn, `M` là triệu, `m` là phần nghìn. Vậy 4k7 hay 4,7k đều là 4.700 Ω. Đừng nhầm `m` với `M`.

**Một chỗ đứt trên bo cắm lớn.** Ở một số bo dài, hàng nguồn ở mép bị ngắt giữa chừng [S7]. Nửa trên có điện mà nửa dưới không. Đo thông mạch là biết.

## Lưu ý

- **Chỉ tập với pin hoặc nguồn thấp áp**, như pin 9 V hay cổng USB 5 V.
- **Không đo và không mở thứ gì đang cắm vào ổ điện.** Điện 220 V có thể giết người. Dòng xoay chiều chỉ 30 mA qua ngực hơn một giây đã có thể làm tim loạn nhịp [S15].
- Không nối thẳng hai cực pin với nhau, kể cả để thử. Không để pin 9 V chung hộp với đinh ốc, chìa khóa.
- Thấy nóng, khói hay mùi khét: ngắt nguồn trước, tìm lỗi sau.
- Đo dòng xong, trả núm về V. Nếu đồng hồ có lỗ mA riêng, trả cả que đỏ về lỗ V.

Các số đo của Minh là ví dụ, tính từ một viên pin 9,2 V. Mạch của bạn sẽ hơi khác.

## Nguồn tham khảo

- [S1] [SparkFun, Voltage, Current, Resistance, and Ohm's Law](https://learn.sparkfun.com/tutorials/voltage-current-resistance-and-ohms-law)
- [S2] [SparkFun, What is a Circuit?](https://learn.sparkfun.com/tutorials/what-is-a-circuit)
- [S3] [SparkFun, How to Read a Schematic](https://learn.sparkfun.com/tutorials/how-to-read-a-schematic)
- [S4] [SparkFun, How to Use a Multimeter](https://learn.sparkfun.com/tutorials/how-to-use-a-multimeter)
- [S5] [SparkFun, Series and Parallel Circuits](https://learn.sparkfun.com/tutorials/series-and-parallel-circuits)
- [S6] [SparkFun, Electric Power](https://learn.sparkfun.com/tutorials/electric-power)
- [S7] [SparkFun, How to Use a Breadboard](https://learn.sparkfun.com/tutorials/how-to-use-a-breadboard)
- [S8] [SparkFun, Resistors](https://learn.sparkfun.com/tutorials/resistors)
- [S9] [Wikipedia, Ground (electricity)](https://en.wikipedia.org/wiki/Ground_%28electricity%29)
- [S10] [Wikipedia, Nine-volt battery](https://en.wikipedia.org/wiki/Nine-volt_battery)
- [S11] [SparkFun, Light-Emitting Diodes (LEDs)](https://learn.sparkfun.com/tutorials/light-emitting-diodes-leds)
- [S12] [SparkFun, Alternating Current (AC) vs. Direct Current (DC)](https://learn.sparkfun.com/tutorials/alternating-current-ac-vs-direct-current-dc)
- [S13] [Wikipedia, Mains electricity by country](https://en.wikipedia.org/wiki/Mains_electricity_by_country)
- [S14] [Wikipedia, Multimeter](https://en.wikipedia.org/wiki/Multimeter)
- [S15] [Wikipedia, Electrical injury](https://en.wikipedia.org/wiki/Electrical_injury)
- [S16] [Ảnh bo cắm 400 lỗ, oomlout, CC BY-SA 2.0, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:400_points_breadboard.jpg)
- [S17] [Ảnh đồng hồ đo, André Karwath, CC BY-SA 2.5, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Digital_Multimeter_Aka.jpg)
