---
id: P05
title: Đi-ốt, LED và Zener: cho điện đi một chiều thì dùng vào đâu
topic: ky-thuat
date: 2027-01-02
---
# Đi-ốt, LED và Zener: cho điện đi một chiều thì dùng vào đâu

## Tóm tắt

Minh đấu lại dây nguồn cho máy tưới cây của bà. Trời nhá nhem, dây đỏ cắm nhầm vào chỗ dây đen.

Minh bật công tắc. Máy im re. "Thôi, cháy rồi," Minh toát mồ hôi.

Ông thợ điện đầu ngõ ghé xem, đổi lại hai sợi dây. Máy chạy ngay, như chưa có gì xảy ra.

Ông chỉ vào một cục đen nhỏ nằm ngay cửa vào của máy, một đầu có **vạch trắng**: "Cảm ơn con này đi. Cháu cắm ngược, nó **đóng cửa** lại. Điện không vào được thì lấy gì mà cháy."

Con ấy tên là **đi-ốt**. Nó là cánh cửa chỉ cho điện đi một chiều. Nghe đơn giản, mà cánh cửa ấy làm được ba việc:

1. **Chặn cắm ngược:** đấu nhầm dây, máy vẫn an toàn.
2. **Nắn điện:** biến điện chạy tới chạy lui thành điện chạy một chiều.
3. **Mở lối vòng:** ngắt máy bơm thì vôn không vọt lên.

Nó còn có hai người họ hàng:

- **LED**, cánh cửa biết sáng.
- **Zener**, cánh cửa có chốt: đẩy ngược đủ mạnh thì chốt bật, cửa mở.

Minh và ông thợ là chuyện do bài đặt ra.

## Bên trong có gì

Đi-ốt thường là hai lớp silicon ép sát nhau, mỗi lớp pha một kiểu [S1].

Chỗ hai lớp giáp nhau làm việc như một cánh cửa. Hãy nhớ vòng nước quen thuộc: điện là nước, dây là ống, nguồn là cái bơm. Đi-ốt là một **cánh cửa lò xo chắn trong ống** [S2].

- **Đẩy xuôi:** nước ép cửa mở ra, chảy qua.
- **Đẩy ngược:** nước ép cửa sập lại, không qua được.

![Cánh cửa lò xo trong ống nước: đẩy xuôi thì cửa mở, nước qua; đẩy ngược thì cửa sập, nước dừng](images/canh-cua.png)

**Nhìn con đi-ốt thật thì biết chiều nào?** Tìm cái vạch. Điện đi **về phía vạch**, ra khỏi đầu có vạch [S3]. Trên bản vẽ cũng thế: mũi tam giác chỉ chiều điện đi, gạch đứng là cánh cửa.

## Mở cửa cũng tốn sức

Cửa có lò xo, nên phải đẩy đủ mạnh nó mới mở. Qua được cửa, nước yếu đi một chút.

Đi-ốt thường cần khoảng **0,7 V** mới mở hẳn [S1]. Đẩy 0,3 V thì gần như không có gì qua. Nhích lên quanh 0,7 V, dòng điện tăng vọt.

Cho 5 V vào, đầu kia chỉ còn khoảng 4,3 V.

Phần hụt ấy thành nhiệt. Dòng càng lớn, đi-ốt càng nóng. Con số nhỏ này sắp quyết định ta mua con nào.

## Chặn cắm ngược

Việc thứ nhất: đặt đi-ốt ngay cửa vào của máy. Cắm đúng thì cửa mở, cắm ngược thì cửa sập.

Mọi dòng điện của máy tưới đều phải qua cánh cửa này. Nặng nhất là máy bơm: **2 A**.

"Sao bác không lấy con thường cho rẻ?" Minh hỏi. Ông thợ chọn loại tên là **Schottky**, lò xo của nó mềm hơn. Hãy so hai con cùng cỡ 3 A, lúc bơm đang chạy:

| Loại | Hụt ở 2 A | Nhiệt tỏa ra | Bơm còn |
|---|---|---|---|
| Đi-ốt thường | Khoảng 0,8 V [S4] | 1,6 W, rất nóng | 11,2 V |
| Schottky | Khoảng 0,5 V [S5] | 1 W, nóng vừa | 11,5 V |

Một con đi-ốt bé bằng hạt lạc mà tỏa 1,6 W thì có thể bỏng tay. Schottky đỡ phí hơn một phần ba.

![Cắm đúng: cửa mở, máy chạy. Cắm ngược: cửa sập, máy im nhưng không hỏng](images/cam-nguoc.png)

**Vì sao là loại 3 A, không phải 1 A?** Bơm đã ăn 2 A, con 1 A không kham nổi. Con 3 A chạy lâu dài còn dư. Lúc bơm khởi động, dòng vọt cao hơn nhiều trong chốc lát. Con này chịu được cú vọt ngắn ấy [S5].

## Nắn điện

Việc thứ hai: điện ổ cắm chạy tới chạy lui, còn bo mạch cần điện chạy một chiều. Đi-ốt nắn lại. Việc này gọi là **nắn điện** [S6].

Cục nguồn đời cũ có biến áp, đổi 220 V thành 12 V. Điện ra vẫn chạy tới chạy lui, 50 nhịp mỗi giây. Giờ ta nắn nó, qua ba bước:

- **Một cánh cửa:** chỉ cho nửa nhịp "tới" đi qua. Nửa nhịp "lui" bị chặn, bỏ phí một nửa.
- **Bốn cánh cửa:** chiều nào cũng có hai cửa mở. Chúng dẫn điện ra cùng một phía. Nửa "lui" được lật lên thành "tới" [S6].
- **Thêm con tụ** của bài P03: điện vẫn nhấp nhô 100 lần mỗi giây. Tụ chứa lúc cao, trả lúc thấp, lấp các chỗ trũng.

![Ba bước nắn điện: một đi-ốt còn nửa nhịp, bốn đi-ốt lật nửa nhịp kia lên, thêm tụ thì gần phẳng](images/nan-dien.png)

**Qua hai cửa nên hụt hai lần.** Tổng cộng khoảng 1,4 V [S6].

**Vì sao con tụ là 1.000 µF?** Giữa hai lần nhô, tụ phải nuôi bo mạch một mình. Con 100 µF quá nhỏ: vôn tụt sâu, bo mạch tắt. Con 1.000 µF chỉ tụt chưa tới 2 V. To hơn nữa thì đắt, chiếm chỗ, và lúc cắm điện hút rất mạnh. Cách tính, và vì sao phải chọn tụ chịu 25 V, nằm ở `Đọc thêm`.

## Mở lối vòng

Việc thứ ba: cứu công tắc khỏi cú vọt của cuộn dây.

Bài P04 đã kể cái tật của cuộn dây. Đang có dòng mà ngắt phụt thì vôn vọt lên. Một phép đo với nguồn 24 V cho thấy cú vọt khoảng 300 V [S7].

Máy bơm có cuộn dây bên trong. Ông thợ mắc một đi-ốt ngang hai đầu máy bơm, **vạch quay về phía dương**.

- **Bơm đang chạy:** nguồn đẩy vào đầu có vạch, tức là đẩy ngược. Cửa sập, như không có nó.
- **Vừa ngắt:** cuộn dây còn đà, đẩy điện đi tiếp. Lần này là chiều xuôi, cửa mở. Dòng chạy vòng qua máy bơm và đi-ốt, yếu dần rồi tắt.

Cũng phép đo ấy, có thêm đi-ốt thì cú vọt ở hai đầu cuộn dây chỉ còn khoảng 1,4 V [S7].

![Bơm chạy thì cửa sập; vừa ngắt thì cửa mở, dòng chạy vòng qua máy bơm và đi-ốt](images/loi-vong.png)

"Lỡ lắp ngược thì sao bác?" Cửa mở toang, điện đi tắt từ dương xuống âm, không qua bơm. Đó là **chập điện**: đi-ốt cháy, có khi cháy cả công tắc.

## LED: cánh cửa biết sáng

LED cũng là đi-ốt. Điện đi qua cửa thì phát ra ánh sáng [S8].

Hãy hình dung một bậc thềm. Nguồn đẩy điện **lên** mặt bậc. Qua cửa, điện **bước xuống**, và nhả ra một chút ánh sáng [S8].

**Vì sao có đỏ, có xanh?** Vì bậc cao thấp khác nhau. Bậc thấp cho ánh sáng đỏ, bậc cao cho ánh sáng xanh dương. Độ cao của bậc tùy **chất làm ra LED**, không tùy màu vỏ nhựa [S8].

Muốn bước xuống từ bậc cao thì trước đó phải đẩy điện lên cao hơn:

| Màu | Cần khoảng [S8] |
|---|---|
| Đỏ | 2 V |
| Xanh dương, trắng | 3 V |

![Nguồn đẩy điện lên mặt bậc, điện bước xuống và nhả ánh sáng: bậc thấp cho màu đỏ, bậc cao cho màu xanh dương](images/bac-sang.png)

**Còn LED trắng?** Đó thường là LED xanh dương phủ một lớp bột vàng. Xanh dương trộn với vàng, mắt ta thấy trắng [S8].

**Vì sao LED luôn đi với một điện trở?** Cửa đã mở thì nhích thêm chút vôn là dòng tăng vọt. LED không tự ghìm được, nên phải có người ghìm giúp. Minh lấy nguồn 5 V, LED đỏ ăn 2 V, còn 3 V để cho điện trở, như ở bài P02. Con **330 Ω** giữ dòng ở 9 mA. Cản nhỏ hơn mười lần thì LED hỏng. Cản lớn hơn mười lần thì đèn mờ.

LED mới mua có hai chân. **Chân dài là đầu cộng** [S9]. Lắp ngược ở mạch 5 V có điện trở thì nó thường chỉ không sáng.

## Zener: cánh cửa có chốt

Đi-ốt thường bị đẩy ngược quá mạnh thì cửa gãy, tức là hỏng. Zener thì khác: cửa có **chốt**, bật ra ở một mức vôn định trước [S10]. Miễn có điện trở ghìm dòng, cửa không hỏng. Hết bị đẩy thì nó đóng lại.

Bị đẩy ngược dưới mức ấy, cửa đóng. Quá mức ấy, chốt bật, điện xả bớt qua cửa. Vôn vì thế **đứng lại quanh mức ấy**.

Máy tưới có một sợi dây dài đi ra cảm biến độ ẩm ngoài vườn. Con chip nghe sợi dây ấy, và chỉ chịu được khoảng 5,5 V [S11]. Lỡ dây cảm biến chạm vào dây 12 V thì chip hỏng.

Ông thợ gắn hai con ở trước chân chip:

- **Điện trở 1 kΩ**, đoạn ống hẹp, nằm trên đường vào.
- **Zener 5,1 V**, cửa xả, nối từ chân chip xuống 0 V, **vạch quay về phía chân chip**. Lắp thế để điện đẩy ngược vào cái chốt.

Bình thường tín hiệu từ 0 tới 5 V, chốt gần như đóng. Lỡ chạm 12 V, chốt bật. Zener giữ chân chip quanh 5 V. Phần thừa 7 V nằm lại trên điện trở.

![Dây cảm biến lỡ chạm 12 V: điện trở 1 kΩ giữ lại 7 V, Zener xả bớt, chân chip chỉ thấy khoảng 5 V](images/zener.png)

**Vì sao là 5,1 V?**

| Zener | Chuyện gì xảy ra |
|---|---|
| 3,3 V | Chốt bật quá sớm, cắt cụt cả tín hiệu thường |
| 5,1 V | **Vừa đủ:** tín hiệu thường qua gần nguyên vẹn, cú 12 V bị chặn |
| 12 V | Chốt bật quá muộn, chip đã lãnh đủ 12 V |

**Vì sao phải có 1 kΩ?** Không có nó thì không ai ghìm dòng, Zener cháy trước, rồi tới chip. Có nó, dòng chỉ khoảng 7 mA.

## Chọn một con đi-ốt

Cầm một con đi-ốt lên, hỏi ba điều.

![Nhiều loại đi-ốt thật: khối bốn đi-ốt có bốn chân, đi-ốt thủy tinh nhỏ, hai đi-ốt nhựa có vạch, đi-ốt công suất bắt ốc](images/nhieu-loai-di-ot.jpg)

*Từ trái sang: khối ghép sẵn bốn đi-ốt để nắn điện, đi-ốt thủy tinh, hai đi-ốt nhựa có vạch, đi-ốt lớn bắt ốc. Ảnh: Honina, CC BY-SA 3.0 [S12].*

**1. Chịu bao nhiêu ampe?** Lấy số lớn hơn dòng chạy lâu dài. Bơm ăn 2 A thì chọn 3 A.

**2. Chặn được bao nhiêu vôn?** Đó là sức đẩy ngược lớn nhất cửa còn chịu được. Quá mức ấy, đi-ốt thường hỏng [S2]. Ở đường 12 V, ông thợ lấy con chặn được **40 V** [S5]. Nguồn có lúc vọt lên, phải chừa chỗ.

**3. Đóng cửa nhanh không?** Đổi chiều thì cửa cần một chút thời gian mới sập kín. Nắn điện ổ cắm thì con nào cũng kịp. Nhưng có mạch đóng mở cả trăm nghìn lần mỗi giây, đi-ốt thường đóng không kịp. Phải dùng loại đóng nhanh, hay gặp nhất là Schottky [S13].

Vậy sao không dùng Schottky khắp nơi? Vì cửa của nó kém kín hơn: rò nhiều hơn, và thường chặn được ít vôn hơn [S13].

## Khi đi-ốt hỏng

Đi-ốt hỏng theo hai kiểu: **cửa kẹt mở** (chập) hoặc **cửa bịt kín** (đứt).

Thử bằng đồng hồ. Tắt máy, rút nguồn, chờ tụ cạn. Nhấc một chân đi-ốt ra khỏi mạch. Vặn đồng hồ sang **nấc đi-ốt**, rồi đo hai chiều:

| Đo xuôi | Đo ngược | Kết luận |
|---|---|---|
| 0,5 tới 0,8 V | OL (không qua) | Con thường, còn tốt [S14] |
| Khoảng 0,2 tới 0,4 V | OL | Schottky, còn tốt |
| Gần 0 | Gần 0 | Chập |
| OL | OL | Đứt [S14] |

Hai chiều cùng hiện một số thấp thì cũng là hỏng [S14]. Đo LED thì nó có thể sáng mờ. Riêng LED xanh, trắng có khi hiện OL cả hai chiều dù còn tốt.

## Điều cần nhớ

- Đi-ốt là **cánh cửa lò xo một chiều**. Điện đi về phía có vạch.
- Mở cửa tốn sức: hụt khoảng 0,7 V, Schottky ít hơn.
- **Chặn cắm ngược:** đặt ở cửa vào.
- **Nắn điện:** bốn cửa lật nửa nhịp lui, tụ lấp chỗ trũng.
- **Mở lối vòng:** mắc ngang máy bơm, vạch về phía dương.
- **LED** biết sáng, màu do chất làm ra nó, luôn cần điện trở.
- **Zener** có chốt, giữ vôn không vượt một mức. Vạch về phía chân chip, và cũng luôn cần điện trở.

Minh dán một mẩu băng đỏ vào đầu dây dương. Nếu chỉ nhớ một câu, hãy nhớ: **đi-ốt là cửa một chiều, và vạch là đầu điện đi ra**.

## Tự kiểm tra

1. Cắm ngược nguồn, máy có đi-ốt ở cửa vào. Chuyện gì xảy ra?
2. Vì sao nắn điện cần tới bốn đi-ốt, một con không đủ sao?
3. Đi-ốt ngang máy bơm: vạch quay về đâu? Lắp ngược thì sao?
4. LED đỏ nối thẳng vào 5 V, không có điện trở. Sao lại hỏng?
5. Đo hai chiều đều gần 0. Đi-ốt còn tốt không?

**Đáp án:**

1. Cửa sập, điện không vào. Máy im nhưng không hỏng; đấu lại là chạy.
2. Một con bỏ phí nửa nhịp. Bốn con dùng được cả hai nửa.
3. Về phía dương. Lắp ngược thì chập điện ngay khi bật.
4. Cửa đã mở, không có gì ghìm dòng. Dòng tăng vọt, LED cháy.
5. Không. Cửa kẹt mở, tức là chập.

## Đọc thêm

Phần này dành cho người muốn đi sâu hoặc cần tra cứu. Bỏ qua vẫn hiểu bài, nhưng hãy đọc mục Lưu ý trước khi cắm điện.

**Tên kỹ thuật.** Đầu điện đi vào là **a-nốt** (anode), đầu có vạch là **ca-tốt** (cathode) [S1]. Nắn điện còn gọi là **chỉnh lưu** (rectification). Lối vòng cho cuộn dây là **đi-ốt dập xung** (flyback diode) [S7]. Bốn đi-ốt ghép lại để nắn điện gọi là **cầu nắn** (bridge rectifier). Phần vôn hụt ở cửa là **sụt áp**, tờ thông số ghi VF. Mức vôn ngược lớn nhất ghi VRRM.

**Dòng vọt lúc khởi động.** Tờ thông số có hai con số: dòng chịu lâu dài, và dòng vọt rất ngắn. Con Schottky 3 A của ông thợ chịu được cú vọt tới 80 A, nhưng chỉ trong chừng 8 phần nghìn giây [S5]. Bơm thường khởi động lâu hơn thế, nên đừng coi 80 A là mức cho cả lúc khởi động. Dòng vọt của bơm phải thấp hơn nhiều.

**0,7 V có phải con số cứng không?** Không. Dòng tăng dần rất nhanh, không có điểm mở đột ngột. Cùng một con đi-ốt thường cỡ 3 A, ở 0,1 A nó hụt gần 0,7 V, ở 10 A nó hụt khoảng 1 V [S4]. Nóng lên thì nó hụt ít đi.

**Cửa đóng có kín hẳn không?** Không. Luôn có một **dòng rò** rất nhỏ. Con thường cỡ 3 A rò tối đa 0,005 mA ở 25 °C [S4]. Con Schottky cùng cỡ rò tới 2 mA, và tới 20 mA khi nóng 100 °C [S5]. Các số này đo ở mức vôn ngược lớn nhất.

**Vì sao biến áp 12 V nắn ra lại hơn 15 V?** 12 V là mức trung bình theo kiểu riêng của điện chạy tới chạy lui. Đỉnh nhịp cao hơn: 12 × 1,41 = 17 V. Trừ hai cửa 1,4 V, còn khoảng 15,5 V. Điện lưới mạnh lên một chút thì đỉnh còn cao hơn 16 V. Con tụ loại 16 V có thể phồng, xì, nên lấy loại 25 V. Sau nó vẫn cần mạch hạ áp của bài P04 để có 5 V.

**Bên trong cánh cửa.** Hai lớp silicon của đi-ốt pha khác nhau, giống hai lớp kề nhau của transistor ở bài L19. Chỗ giáp tự thành một hàng rào. Đẩy xuôi thì hàng rào thấp xuống, điện qua. Đẩy ngược thì hàng rào dày thêm, điện dừng [S2].

**Tính vôn tụt của tụ.** Giả sử bo mạch ăn 0,2 A. Vôn tụt = dòng × thời gian : điện dung. Với 1.000 µF: 0,2 × 0,01 : 0,001 = 2 V. Đây là mức nhiều nhất. Thực tế tụt ít hơn, vì nhịp sau lên lại sớm và nạp thêm cho tụ. Bảng dưới đã tính cả chuyện ấy. Bơm 12 V thì không nối thẳng vào mức hơn 15 V này; nó cần nguồn 12 V ổn định.

| Con tụ | Lúc thấp nhất còn |
|---|---|
| 100 µF | Khoảng 4,5 V: thiếu |
| 1.000 µF | Khoảng 13,9 V: đủ |
| 10.000 µF | Khoảng 15,4 V: thừa |

Mạch hạ áp cần đầu vào chừng 7 V trở lên mới giữ được 5 V.

**Cú vọt của bơm 12 V.** Lúc ngắt, dòng ban đầu qua đi-ốt đúng bằng dòng bơm đang chạy, 2 A. Đi-ốt phải chịu được mức ấy. Lối vòng cũng làm dòng tắt chậm hơn một chút. Với máy bơm thì không sao.

**Đi-ốt ở cửa vào có phải cách duy nhất không?** Không. Bo ăn dòng lớn hay dùng một transistor MOSFET để đỡ phí hơn. Bài P06 sẽ nói.

**LED và tuổi thọ.** LED thường mờ dần chứ không tắt phụt [S8]. Chiều ngược, nó chỉ chịu được khoảng 5 V [S8], nên đừng dùng LED để nắn điện. Mắc nhiều LED song song chung một điện trở thì con sáng con tối. Mỗi con nên có điện trở riêng.

**Giải Nobel cho LED xanh dương.** LED đỏ có từ thập niên 1960. Loại xanh dương sáng mạnh phải chờ tới đầu thập niên 1990. Ba nhà khoa học làm ra nó nhận giải Nobel Vật lí năm 2014, vì nhờ nó mới có đèn LED trắng [S15].

**Zener nóng bao nhiêu?** Dòng = (12 − 5,1) : 1.000 = 0,0069 A. Zener tỏa 5,1 × 0,0069 = 0,035 W, trong khi loại 1N4733A chịu được hơn 1 W [S16]. Điện trở tỏa 0,048 W, loại 1/4 W là đủ. Zener 5,1 V có sai số 5%, và hãng đo mức ấy ở 49 mA [S16]. Ở dòng nhỏ, vôn thật thấp hơn một chút, và chốt đã hơi hé trước khi tới 5 V. Nó hợp với tín hiệu chậm như độ ẩm đất; cần đo chính xác thì dùng mạch khác.

**Zener có làm nguồn 5 V được không?** Chỉ cho mạch ăn rất ít. Phần thừa luôn bị đốt thành nhiệt. Muốn nuôi cả bo mạch thì dùng mạch hạ áp.

**TVS: cửa xả cho cú đánh lớn.** TVS gần giống Zener, nhưng nuốt được cú vọt rất mạnh trong chớp mắt [S17]. Nó hay đứng ở cửa vào và cổng cắm. Bài P06 sẽ nói cách chọn.

**Cửa chạy ngược: ánh sáng thành điện.** Chiếu sáng vào chỗ giáp của hai lớp silicon thì có dòng điện. **Đi-ốt thu sáng** (photodiode) dùng điều này trong mắt nhận của điều khiển tivi. Tấm **pin mặt trời** là một đi-ốt thu sáng rất rộng [S18].

**Bảng tra nhanh.**

| Mã | Loại | Chịu dòng | Chặn vôn |
|---|---|---|---|
| 1N4007 | Thường | 1 A | 1.000 V [S3] |
| 1N5400 | Thường | 3 A | 50 V [S4] |
| 1N5822 | Schottky | 3 A | 40 V [S5] |
| 1N4733A | Zener 5,1 V | Theo công suất | Chốt bật ở 5,1 V [S16] |

**Đi-ốt dán trên bo** cũng có vạch, nghĩa như nhau: đầu ca-tốt. LED dán thì mỗi hãng đánh dấu một kiểu, phải xem tờ thông số hoặc đo thử.

## Lưu ý

- Chỉ tập với pin hoặc nguồn thấp áp, như cổng USB 5 V.
- Không tự nắn điện ổ cắm. Đỉnh của điện 220 V là khoảng 310 V. Con tụ phía sau còn giữ mức ấy sau khi rút phích.
- Không mở đèn LED đang cắm điện, không mở cục nguồn.
- Đi-ốt và điện trở công suất có thể nóng bỏng tay.
- Đừng nhìn thẳng vào LED công suất lớn. LED hồng ngoại và cực tím có thể hại mắt dù trông không chói.
- Kiểm lại vạch trước khi cấp điện. Đi-ốt ngang máy bơm mà lắp ngược là chập.

Các trị số trong bài là ví dụ tự tính, chưa lắp thành máy thật. Khi làm thật, đọc datasheet, tức tờ thông số của hãng, cho đúng linh kiện bạn cầm trên tay.

## Nguồn tham khảo

- [S1] [SparkFun, Diodes](https://learn.sparkfun.com/tutorials/diodes)
- [S2] [Wikipedia, Diode](https://en.wikipedia.org/wiki/Diode)
- [S3] [Vishay, 1N4001 to 1N4007 Datasheet](https://www.vishay.com/docs/88503/1n4001.pdf)
- [S4] [Vishay, 1N5400 to 1N5408 Datasheet](https://www.vishay.com/docs/88516/1n5400.pdf)
- [S5] [Vishay, 1N5820 to 1N5822 Schottky Datasheet](https://www.vishay.com/docs/88526/1n5820.pdf)
- [S6] [Wikipedia, Rectifier](https://en.wikipedia.org/wiki/Rectifier)
- [S7] [Wikipedia, Flyback diode](https://en.wikipedia.org/wiki/Flyback_diode)
- [S8] [Wikipedia, Light-emitting diode](https://en.wikipedia.org/wiki/Light-emitting_diode)
- [S9] [SparkFun, Light-Emitting Diodes (LEDs)](https://learn.sparkfun.com/tutorials/light-emitting-diodes-leds)
- [S10] [Wikipedia, Zener diode](https://en.wikipedia.org/wiki/Zener_diode)
- [S11] [Atmel (Microchip), ATmega328P Datasheet](https://ww1.microchip.com/downloads/en/DeviceDoc/Atmel-7810-Automotive-Microcontrollers-ATmega328P_Datasheet.pdf)
- [S12] [Ảnh nhiều loại đi-ốt, Honina, CC BY-SA 3.0, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Dioden.JPG)
- [S13] [Wikipedia, Schottky diode](https://en.wikipedia.org/wiki/Schottky_diode)
- [S14] [Fluke, How to Test Diodes](https://www.fluke.com/en-us/learn/blog/digital-multimeters/how-to-test-diodes)
- [S15] [Nobel Prize, The Nobel Prize in Physics 2014](https://www.nobelprize.org/prizes/physics/2014/press-release/)
- [S16] [Vishay, 1N4728A to 1N4761A Zener Datasheet](https://www.vishay.com/docs/85816/1n4728a.pdf)
- [S17] [Wikipedia, Transient-voltage-suppression diode](https://en.wikipedia.org/wiki/Transient-voltage-suppression_diode)
- [S18] [Wikipedia, Photodiode](https://en.wikipedia.org/wiki/Photodiode)
