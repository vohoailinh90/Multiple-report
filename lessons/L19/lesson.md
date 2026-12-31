---
id: L19
title: Transistor cho người mới: vật liệu, kích thước, công dụng, cách điều khiển và hư hỏng
topic: ky-thuat
date: 2026-12-31
---
# Transistor cho người mới: vật liệu, kích thước, công dụng, cách điều khiển và hư hỏng

## Tóm tắt

Một linh kiện nhỏ bằng hạt đậu làm sao bật được cả cái máy bơm?

Minh làm máy tưới rau tự động cho bà. Minh có một bo mạch nhỏ biết hẹn giờ và một máy bơm mini chạy pin 6 V. Đến giờ tưới, bo mạch phát tín hiệu "bật".

Minh nối thẳng máy bơm vào bo mạch. Máy bơm không quay. Bo mạch giống người ra lệnh: nó biết lúc nào cần bơm, nhưng không đủ sức kéo máy bơm.

Ông thợ điện đầu ngõ đưa cho Minh một thứ có ba chân, thân nhựa đen. "Đặt nó ở giữa. Bo mạch chỉ cần **ra hiệu**. Điện của pin sẽ kéo máy bơm."

Thứ đó là **transistor**. Nó làm việc như một cái van nước: vặn tay van rất nhẹ, mà dòng nước lớn chảy hay dừng.

Cả bài đi theo cái van ấy. Ta sẽ xem nó dùng ở đâu, làm bằng gì, to cỡ nào, mở ra sao, và vì sao nó hỏng.

Minh, bà và ông thợ là chuyện do bài đặt ra. Các con số về máy bơm và đèn của Minh cũng là ví dụ.

## Cái van ba chân

Transistor có ba chân: một chân điều khiển, một chân cho dòng điện vào, một chân cho dòng điện ra.

Hãy nhìn vòi nước trong vườn. Nước vào một đầu ống và ra đầu kia. Tay van ở giữa quyết định nước chảy nhiều hay ít. Transistor cũng vậy, chỉ khác là thứ chảy qua là điện [S4].

| Trên cái van | Trên transistor | Việc của nó |
|---|---|---|
| Tay van | Chân **điều khiển** | Nhận tín hiệu nhỏ |
| Đầu ống nước vào | Chân **vào** | Đón dòng điện lớn |
| Đầu ống nước ra | Chân **ra** | Cho dòng điện lớn đi tiếp |

Tín hiệu nhỏ ở chân điều khiển quyết định dòng lớn chạy qua hai chân kia [S1].

Bài nói theo cái van nước: **van mở là điện chạy, van khóa là điện dừng**.

Bài dùng hai từ quen thuộc của môn Vật lí:

- **Dòng điện** giống lượng nước chảy qua ống. Đơn vị là ampe (A). 1 A bằng 1.000 mA.
- **Điện áp** giống sức đẩy của nước. Đơn vị là vôn (V) [S4].

**Transistor có tự sinh ra điện không?** Không. Cái van không tạo ra nước. Điện kéo máy bơm vẫn đến từ pin. Transistor chỉ cho dòng điện ấy đi qua hay không.

## Dùng để làm gì

Transistor làm hai việc: bật tắt, và làm cho tín hiệu mạnh lên [S1].

**Bật tắt.** Van chỉ có hai nấc: khóa hẳn hoặc mở hẳn. Máy tưới của Minh dùng cách này. Đèn, động cơ, máy bơm nhỏ trong nhiều đồ điện cũng được bật tắt như thế.

**Làm tín hiệu mạnh lên.** Lần này tay van được xoay liên tục, lúc nhiều lúc ít. Dòng lớn đổi theo đúng nhịp ấy. Nhờ vậy, tín hiệu rất yếu từ micro mạnh lên, đủ làm loa kêu to [S4].

**Nhiều cái van ghép lại thì biết tính toán.** Mỗi van có hai trạng thái, tắt và bật. Máy tính ghi chúng là 0 và 1. Ghép rất nhiều van, ta có con chip trong điện thoại và máy tính [S1].

Một con chip mạnh năm 2023 có thể chứa tới 92 tỉ transistor [S1].

## Làm bằng gì

Phần làm việc của transistor là một mẩu **bán dẫn**, thường là silicon [S1].

Dây đồng luôn cho điện chạy qua. Nhựa thì chặn điện lại. Chất bán dẫn nằm ở giữa: ta có thể làm cho nó lúc dẫn điện, lúc không. Cái van cần đúng tính chất ấy.

Silicon là nguyên tố có trong cát. Trong môn Hóa, nó còn có tên là silic. Người ta phải làm cho nó rất tinh khiết rồi mới dùng [S1].

**Thêm một chút "gia vị".** Silicon tinh khiết dẫn điện kém. Người ta pha vào một lượng cực nhỏ chất khác để chỉnh khả năng dẫn điện [S5].

**Xếp như bánh mì kẹp.** Con transistor ông thợ đưa có ba lớp silicon, mỗi lớp pha một kiểu. Lớp giữa rất mỏng và nối với chân điều khiển [S2]. Bình thường, lớp giữa chặn dòng điện. Có tín hiệu, nó để dòng điện đi qua. Vậy lớp giữa chính là lá van.

**Còn phần ta nhìn thấy?**

- Vỏ nhựa đen giữ và che mẩu bán dẫn bên trong.
- Ba chân kim loại dẫn điện ra ngoài.
- Con lớn có thêm tấm kim loại để tỏa nhiệt [S13].

## To nhỏ ra sao

Transistor rời dài từ vài milimét tới vài xentimét. Transistor trong chip thì nhỏ tới mức mắt không thấy.

| Transistor | Bề ngang thân | Dòng điện tối đa |
|---|---|---|
| Loại dán trên bo mạch | Khoảng 3 mm | 200 mA [S7] |
| Loại nhỏ cắm chân | Khoảng 5 mm | 200 mA [S6] |
| Loại có tấm kim loại | Khoảng 10 mm | 32 A [S8] |

Mỗi dòng là số của một con cụ thể, không phải của mọi con cùng cỡ. Điều cần nhớ: **con lớn thường chịu được dòng lớn hơn**.

**Vì sao phải to?** Vì nhiệt. Dòng điện chạy qua làm transistor nóng lên. Con lớn có tấm kim loại, bắt được vào miếng nhôm tản nhiệt, nên thoát nhiệt nhanh hơn [S13]. Không gắn miếng tản nhiệt, con này chịu được ít hơn 32 A nhiều [S8].

**Còn trong chip?** Bộ phận chính của mỗi transistor chỉ dài vài chục nanomét [S3]. Nó nhỏ đến mức phải xếp khoảng 20.000 cái nối nhau mới dài 1 mm.

**Con trong tay mình chịu được bao nhiêu?** Đọc mã in trên thân, rồi tìm **datasheet** của mã đó. Datasheet là tờ thông số do hãng làm ra công bố.

## Cách điều khiển

Muốn mở van, ta cho một dòng điện nhỏ chảy vào chân điều khiển.

Minh thử trước với một bóng đèn nhỏ. Con transistor thuộc loại **NPN**, mã 2N3904. Mạch có hai đường điện:

- **Đường lớn:** cực dương của pin → đèn → chân vào → chân ra → cực âm của pin.
- **Đường ra hiệu:** bo mạch → điện trở → chân điều khiển.

Đèn của Minh có sẵn điện trở bảo vệ. Cực âm của bo mạch cũng nối về cực âm của pin.

Bây giờ xem cái van chạy:

- **Bo mạch đưa ra 0 V.** Chưa ai chạm vào tay van. Van khóa, đèn tắt.
- **Bo mạch đưa ra 5 V.** Một dòng điện nhỏ chảy vào chân điều khiển. Van mở, đèn sáng [S4].

**Nhỏ và lớn hơn nhau bao nhiêu?** Thường khoảng 100 lần. Ví dụ, 1 mA vào chân điều khiển có thể mở đường cho 100 mA chạy qua van. Con số này thay đổi theo từng con [S4].

**Vì sao phải có điện trở?** Điện trở cản bớt dòng điện vào chân điều khiển. Thiếu nó, dòng vào quá lớn, transistor có thể cháy [S4]. Minh dùng loại 1.000 Ω.

## Khi cần dòng lớn: MOSFET

Van nhỏ gặp dòng lớn thì cháy. Minh học điều đó như sau.

Đèn đã sáng. Minh vui quá, tháo đèn ra và lắp máy bơm vào đúng chỗ ấy. Bơm chỉ quay ì ạch. Con transistor nóng rẫy, có mùi khét, rồi hỏng.

Máy bơm của Minh cần 400 mA. Con 2N3904 chỉ chịu được tối đa 200 mA [S6].

Ông thợ đưa cho Minh con khác, to hơn, chịu được dòng lớn hơn nhiều. Đó là một **MOSFET**, mã FQP30N06L. Nó vẫn có ba chân: điều khiển, vào, ra.

**Khác nhau ở cách mở.** Con cũ cần một dòng điện nhỏ chảy vào chân điều khiển. Ở MOSFET, chân này được ngăn với bên trong bằng một lớp cách điện rất mỏng [S3]. Gần như không có dòng nào chảy qua lớp ấy. Chỉ cần đặt điện áp lên là van mở.

**Mở hé và mở rộng.** Điện áp thấp thì van chỉ hé. Bo mạch của Minh đưa ra 5 V, đủ để van này mở rộng [S8].

Minh lắp con mới, để nguyên điện trở ở chân điều khiển. Ông thợ dặn thêm một **đi-ốt** cạnh máy bơm, để chặn cú vọt điện áp lúc tắt máy. Bơm chạy êm.

MOSFET là loại transistor được dùng nhiều nhất [S1].

## Những hư hỏng thường gặp

Khi hỏng, cái van thường kẹt mở hoặc kẹt khóa [S10]:

- **Kẹt mở** (bị chập): điện chạy qua mãi. Máy bơm không chịu tắt.
- **Kẹt khóa** (bị đứt): điện không qua được nữa. Máy bơm không chạy.

Vì sao nó hỏng? Thường vì bốn chuyện: quá tải, điện áp vọt, tĩnh điện và nối sai.

**1. Quá tải nên quá nóng.** Đây là chuyện của Minh. Dòng quá lớn làm bên trong nóng lên, rồi mẩu bán dẫn hỏng.

- Dấu hiệu: rất nóng, mùi khét, vỏ nứt.
- Cách tránh: chọn con chịu được dòng lớn hơn hẳn mức cần dùng. Gắn miếng tản nhiệt nếu nó nóng.

**2. Điện áp vọt lên khi tắt động cơ.** Máy bơm có cuộn dây bên trong. Khi ngắt điện đột ngột, cuộn dây sinh ra một cú vọt điện áp. Trong một phép đo, nguồn chỉ 24 V mà cú vọt lên tới khoảng 300 V [S11]. Transistor có thể bị đánh thủng.

- Dấu hiệu: chạy tốt vài lần, rồi hỏng lúc tắt.
- Cách tránh: mắc một đi-ốt song song với động cơ, đúng chiều. Linh kiện này chỉ cho điện đi một chiều. Nó mở lối cho cú vọt chạy vòng rồi tắt dần [S11]. Đó là thứ ông thợ dặn lắp thêm.

**3. Tĩnh điện chọc thủng MOSFET.** Trời hanh, cởi áo len nghe lách tách. Đó là tĩnh điện. Lớp cách điện ở chân điều khiển rất mỏng. Với một số MOSFET, 50 V đã đủ làm hỏng nó [S10].

- Dấu hiệu: con mới tinh mà đã không điều khiển được.
- Cách tránh: chạm tay vào vật kim loại nối đất trước khi cầm. Cầm ở thân, đừng sờ vào chân.

**4. Nối sai.** Hai lỗi hay gặp là nhầm chân và quên điện trở. Hai con trông giống hệt nhau vẫn có thể xếp chân ngược nhau [S12].

- Dấu hiệu: không chạy, chạy yếu, hoặc nóng ngay khi cắm điện.
- Cách tránh: mở datasheet của đúng mã đó, xem hình ba chân, rồi mới cắm.

## Thử xem transistor còn tốt không

Một phép đo đơn giản cho biết con NPN đã bị chập hay chưa.

Minh lấy con 2N3904 bị cháy ra thử. Bạn cũng có thể làm theo ba bước:

1. Ngắt điện, tháo transistor ra khỏi mạch. Đo ngay trên bo mạch dễ ra kết quả sai.
2. Vặn đồng hồ đo điện sang nấc đi-ốt.
3. Chạm hai que vào **chân vào** và **chân ra**, rồi đổi chỗ hai que.

Con còn tốt không cho điện qua chiều nào. Đồng hồ thường hiện "OL", nghĩa là điện không qua được.

Đồng hồ của Minh hiện gần 0. Điện chạy thẳng qua dù chưa ai mở van. Con này đã chập, phải bỏ đi.

Phép đo này chỉ tìm ra con bị chập. Muốn kiểm kỹ hơn, xem bảng ở phần `Đọc thêm`.

## Điều cần nhớ

- **Là gì:** cái van cho dòng điện, có ba chân: điều khiển, vào, ra.
- **Công dụng:** bật tắt, và làm tín hiệu mạnh lên.
- **Vật liệu:** silicon pha một chút chất khác.
- **Kích thước:** từ vài chục nanomét trong chip tới vài xentimét. Con to thường chịu dòng lớn hơn.
- **Điều khiển:** NPN mở bằng dòng điện nhỏ. MOSFET mở bằng điện áp.
- **Hư hỏng:** quá nóng, điện áp vọt, tĩnh điện, nối sai.

Nếu chỉ nhớ một câu, hãy nhớ câu này: **transistor là cái van, tín hiệu nhỏ điều khiển dòng điện lớn**.

## Tự kiểm tra

1. Pin hết điện, transistor còn tốt. Máy bơm có chạy không?
2. Một động cơ cần 1 A. Dùng 2N3904 được không?
3. Vì sao phải có điện trở trước chân điều khiển?
4. Máy bơm cứ chạy mãi dù bo mạch đã ra lệnh tắt. Transistor có thể bị gì?
5. Vì sao phải mắc đi-ốt cạnh động cơ?

**Đáp án:**

1. Không. Transistor là cái van, nó không sinh ra điện.
2. Không. Nó chỉ chịu tối đa 200 mA, tức 0,2 A [S6].
3. Để dòng vào chân điều khiển không quá lớn [S4].
4. Có thể nó đã kẹt mở, tức là bị chập.
5. Để cú vọt điện áp lúc tắt không đánh thủng transistor [S11].

## Đọc thêm

Phần này dành cho người muốn đi sâu. Bỏ qua vẫn hiểu bài, nhưng nhớ đọc mục Lưu ý ngay sau nó trước khi cắm điện.

**Mở và đóng.** Với công tắc trong môn Vật lí, cách nói ngược với cái van: đóng công tắc, đèn mới sáng.

**Tên tiếng Anh của ba chân.** Datasheet dùng các tên này:

| Việc | NPN | MOSFET |
|---|---|---|
| Điều khiển | Base | Gate |
| Vào | Collector | Drain |
| Ra | Emitter | Source |

**Chiều dòng điện.** Bài dùng chiều quy ước: đi từ cực dương sang cực âm. Electron thật ra chạy theo chiều ngược lại.

**Hai kiểu "gia vị".** Pha phốt pho thì silicon có thêm electron tự do, gọi là loại N. Pha bo thì silicon có chỗ thiếu electron, gọi là loại P [S2]. Khi pha ít, cứ khoảng 100 triệu nguyên tử mới có một nguyên tử lạ [S5]. Con NPN xếp theo thứ tự N, P, N.

**Khuếch đại.** Đó là tên gọi của việc làm tín hiệu mạnh lên mà vẫn giữ nguyên dạng. Phần mạnh thêm lấy từ nguồn điện, không phải do transistor sinh ra.

**Hai mức nhiệt trong datasheet.** Bên trong con 2N3904 không được nóng quá 150 °C [S6]. Con số 32 A của FQP30N06L chỉ đúng khi vỏ được giữ mát ở 25 °C [S8].

**Họ hàng nhà transistor.** NPN và PNP thuộc họ **BJT**. PNP mở ngược với NPN: kéo Base xuống thấp thì nó mới mở [S4]. MOSFET thuộc họ khác, tên là FET.

**Tên vỏ và mã trong bảng kích thước.** Loại dán là vỏ SOT-23, mã MMBT3904 [S7]. Loại cắm chân là vỏ TO-92, mã 2N3904 [S6]. Loại có tấm kim loại là vỏ TO-220, mã FQP30N06L [S8].

**Thứ tự chân.** Nhìn vào mặt phẳng của vỏ TO-92, loại 2N thường xếp Emitter, Base, Collector. Nhiều loại BC lại xếp Collector, Base, Emitter [S12].

**Đèn LED.** Bóng đèn của Minh là đèn LED có sẵn điện trở bảo vệ. LED rời thì phải mắc thêm điện trở, nếu không dễ cháy.

**Tính điện trở ở Base.** Base cao hơn Emitter khoảng 0,6 V thì NPN bắt đầu mở [S4]. Bo mạch đưa ra 5 V. Điện trở chịu phần điện áp còn lại: 5 − 0,6 = 4,4 V. Chia cho 1.000 Ω, dòng vào Base là 4,4 mA. Chừng ấy đủ cho đèn LED, nhưng quá ít cho máy bơm. Con số khoảng 100 lần chỉ đúng khi dòng còn nhỏ. Ở 100 mA, datasheet của 2N3904 chỉ bảo đảm ít nhất 30 lần [S6]; ở 400 mA thì đã vượt sức nó. Vì thế máy bơm quay ì ạch, và transistor nóng lên vì chỉ mở một phần.

**Kiểm tra NPN đầy đủ.** Ở nấc đi-ốt, NPN trông giống hai đi-ốt ghép lại [S4].

| Que đỏ | Que đen | Con còn tốt |
|---|---|---|
| Base | Collector | Khoảng 0,6–0,7 V |
| Base | Emitter | Khoảng 0,6–0,7 V |
| Collector | Emitter | OL |
| Emitter | Collector | OL |

Một trong hai dòng đầu hiện OL thì con đó đã đứt bên trong. Bảng này không dùng cho MOSFET.

**Ký hiệu trên sơ đồ mạch.**

| Loại | Mũi tên | Dòng lớn đi từ | Mở khi |
|---|---|---|---|
| NPN | Ở Emitter, chỉ ra ngoài | Collector sang Emitter | Base cao hơn Emitter khoảng 0,6 V [S4] |
| PNP | Ở Emitter, chỉ vào trong | Emitter sang Collector | Base thấp hơn Emitter khoảng 0,6 V [S4] |
| MOSFET kênh N | Chỉ vào trong | Drain sang Source | Gate cao hơn Source quá mức ngưỡng [S3] |
| MOSFET kênh P | Chỉ ra ngoài | Source sang Drain | Gate thấp hơn Source quá mức ngưỡng [S3] |

**Đặt van phía trên hay phía dưới.** Mạch của Minh đặt van giữa máy bơm và cực âm. Cách này gọi là low-side. Đặt van giữa cực dương và máy bơm thì gọi là high-side, hay dùng loại P. Có một cái bẫy: bo mạch 5 V không tự tắt được PNP nối nguồn 12 V. Base khi ấy luôn thấp hơn Emitter, nên van cứ mở [S4].

**Vì sao MOSFET ít nóng.** Khi mở, nó giống một điện trở rất nhỏ [S9]. Với FQP30N06L ở 5 V, điện trở ấy tối đa 0,045 Ω [S8]. Dòng 0,4 A đi qua chỉ sinh ra khoảng 0,007 W (0,4 × 0,4 × 0,045).

**Gate cần bao nhiêu vôn.** FQP30N06L bắt đầu hé ở khoảng 1 đến 2,5 V, và datasheet ghi điện trở khi mở ở mức 5 V [S8]. Bo mạch 3,3 V thì phải xem lại, có thể cần mã khác.

**Gate cũng có giới hạn.** FQP30N06L chỉ cho phép tối đa 20 V giữa Gate và Source [S8]. Vượt mức có thể làm thủng lớp cách điện [S9]. Người ta cũng hay mắc một điện trở từ Gate về Source để van đóng hẳn khi dây tín hiệu bị hở.

**JFET.** Đây là loại mở sẵn. Đặt điện áp ngược vào Gate thì nó khép lại dần [S14].

**CMOS.** Chip số ghép từng cặp MOSFET kênh N và kênh P. Một con mở thì con kia khóa [S15]. Nhờ vậy chip gần như chỉ tốn điện lúc chuyển trạng thái [S3].

**Vật liệu khác.** Transistor đầu tiên, năm 1947, dùng germani chứ không phải silicon [S1]. Germani dễ bị nóng dồn hơn silicon: càng nóng thì dòng càng tăng, và lại càng nóng thêm [S2].

**Hỏng vì già.** Nóng lên rồi nguội đi nhiều lần có thể làm nứt mối hàn. Hơi ẩm có thể làm gỉ chân và phần bên trong [S10]. Đôi khi transistor còn tốt, chỉ có mối hàn bị nứt.

**Xem ảnh thật.** Một con vỏ TO-92 [S16], bốn cỡ vỏ đặt cạnh nhau [S17], con FQP30N06L [S18], hai con loại dán lớn bên que diêm [S19].

## Lưu ý

- Chỉ tập với pin hoặc nguồn điện áp thấp, như 5 V hay 12 V.
- Đừng mở đồ đang cắm điện nhà. Điện 220 V có thể gây chết người. Bên trong một số thiết bị vẫn còn điện sau khi rút phích.
- Thấy nóng, khói hay mùi khét thì ngắt nguồn trước, xem xét sau.
- Đừng nối thẳng động cơ vào chân tín hiệu như Minh lúc đầu. Bo mạch có thể hỏng.
- Tấm kim loại của transistor lớn thường nối với mạch điện bên trong. Đừng để nó chạm vào kim loại khác. Nếu miếng tản nhiệt chạm vào chỗ khác hoặc dùng chung cho nhiều con, hãy lót miếng cách điện ở giữa [S13].
- Khi làm thật: **đọc datasheet trước, cắm điện sau**. Mạch của Minh chỉ là ví dụ để hiểu.

## Nguồn tham khảo

- [S1] [Wikipedia, Transistor](https://en.wikipedia.org/wiki/Transistor)
- [S2] [Wikipedia, Bipolar junction transistor](https://en.wikipedia.org/wiki/Bipolar_junction_transistor)
- [S3] [Wikipedia, MOSFET](https://en.wikipedia.org/wiki/MOSFET)
- [S4] [SparkFun Electronics, Transistors (tutorial)](https://learn.sparkfun.com/tutorials/transistors)
- [S5] [Wikipedia, Doping (semiconductor)](https://en.wikipedia.org/wiki/Doping_%28semiconductor%29)
- [S6] [onsemi, 2N3903, 2N3904: General Purpose Transistors, datasheet](https://www.onsemi.com/pdf/datasheet/2n3903-d.pdf)
- [S7] [onsemi, MMBT3904L: General Purpose Transistor, datasheet](https://www.onsemi.com/pdf/datasheet/mmbt3904lt1-d.pdf)
- [S8] [Fairchild/ON Semiconductor, FQP30N06L N-Channel MOSFET, datasheet, 2013](https://www.onsemi.com/pdf/datasheet/fqp30n06l-d.pdf)
- [S9] [Wikipedia, Power MOSFET](https://en.wikipedia.org/wiki/Power_MOSFET)
- [S10] [Wikipedia, Failure of electronic components](https://en.wikipedia.org/wiki/Failure_of_electronic_components)
- [S11] [Wikipedia, Flyback diode](https://en.wikipedia.org/wiki/Flyback_diode)
- [S12] [Wikipedia, TO-92](https://en.wikipedia.org/wiki/TO-92)
- [S13] [Wikipedia, TO-220](https://en.wikipedia.org/wiki/TO-220)
- [S14] [Wikipedia, JFET](https://en.wikipedia.org/wiki/JFET)
- [S15] [Wikipedia, CMOS](https://en.wikipedia.org/wiki/CMOS)
- [S16] [Suyash Dwivedi, BC547 Transistor - 01.jpg, 2025, CC BY-SA 4.0, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:BC547_Transistor_-_01.jpg)
- [S17] [Mister rf, Transistorer (cropped).jpg, 2021, CC BY-SA 3.0, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Transistorer_%28cropped%29.jpg)
- [S18] [Axel Richter, Mosfet (ảnh FQP30N06L vỏ TO-220), Unsplash License](https://unsplash.com/photos/w03bBxjXWvk)
- [S19] [CyrilB, D2PAK.JPG, 2006, CC BY-SA 3.0 hoặc GFDL, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:D2PAK.JPG)
