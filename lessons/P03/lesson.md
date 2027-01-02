---
id: P03
title: Tụ điện: hai tấm kim loại không chạm nhau thì có ích gì
topic: ky-thuat
date: 2027-01-02
---
# Tụ điện: hai tấm kim loại không chạm nhau thì có ích gì

## Tóm tắt

Máy tưới cây của bà mắc một tật lạ. Cứ máy bơm vừa quay là màn hình tắt phụt. Một giây sau, máy khởi động lại từ đầu, quên sạch giờ tưới.

Minh kiểm tra từng dây. Dây nào cũng chắc. Minh thay bo mạch mới, vẫn thế.

Ông thợ điện đầu ngõ không thay gì cả. Ông gắn thêm hai con nhỏ xíu: một con hình lon, một con bé như hạt gạo. Máy bơm quay, màn hình vẫn sáng.

"Bên trong con này chỉ có hai tấm kim loại, không chạm vào nhau," ông nói.

Minh ngạc nhiên: "Không chạm nhau thì điện đi qua sao được?"

Con ấy tên là **tụ điện**. Nó làm được bốn việc:

1. **Gánh lúc nguồn tụt:** giữ cho bo mạch khỏi tắt.
2. **Nuôi chip:** đưa điện tới chip thật nhanh.
3. **Hẹn giờ:** làm chậm lại một chút xíu, để nút bấm không báo sai.
4. **Chặn điện đứng yên:** chỉ truyền phần rung động sang.

Cả bốn việc đều từ một thứ mà ra: tụ biết **chứa** điện rồi **trả** lại.

Minh và ông thợ là chuyện do bài đặt ra.

## Bên trong có gì

Tụ điện là hai tấm kim loại nằm sát nhau, ở giữa có một lớp không dẫn điện [S1].

Nhớ lại vòng nước ở bài P01: điện là nước, dây là ống, nguồn là cái bơm. Tụ điện giống một **màng cao su chắn ngang ống** [S2].

- Đẩy nước vào một bên, màng căng ra và giữ nước ở đó. Nước bên kia bị dồn đi.
- Thôi đẩy và có đường cho nước chảy về, màng co lại. Nó đẩy nước trở ra.
- Không giọt nào chui qua được màng.

![Màng cao su chắn ngang ống: lúc đẩy thì màng căng ra chứa nước; thôi đẩy và có đường về thì màng co lại trả nước](images/mang-cao-su.png)

Tụ điện cũng thế, và đây là lời đáp cho Minh: **điện không chui qua lớp ngăn** [S1][S2].

- **Đang nạp:** nguồn dồn điện vào một tấm, tấm kia bị dồn bớt đi. Nhìn từ ngoài, dây ở hai bên đều có dòng điện.
- **Đã đầy:** dòng ở cả hai dây đều dừng.
- **Đẩy rồi kéo mãi:** tụ nạp rồi xả liên tục, nên dây hai bên luôn có dòng chạy tới chạy lui.

![Ba lúc của con tụ: đang nạp thì hai bên dây đều có dòng, đã đầy thì dòng dừng, đẩy rồi kéo mãi thì dòng chạy tới chạy lui. Dấu cộng là chỗ thừa điện, dấu trừ là chỗ thiếu. Không có gì chui qua lớp giữa](images/ba-luc-cua-tu.png)

Trong hình, dấu cộng là chỗ thừa điện, dấu trừ là chỗ thiếu điện.

Người ta nói điện "đi qua tụ", nhưng đó chỉ là cách nói. Cần thì tụ trả điện lại cho mạch, cũng bằng đường dây bên ngoài.

Tấm càng rộng, nằm càng sát nhau, tụ chứa càng nhiều [S1]. Sức chứa ấy gọi là điện dung, đo bằng **fara (F)**. Một fara lớn lắm, nên ta hay gặp các đơn vị nhỏ hơn:

- **µF**, đọc là micrôfara: một phần triệu fara.
- **nF**, đọc là nanôfara: một phần tỉ fara. 1.000 nF bằng 1 µF.

## Nạp và xả

Tụ đầy rất nhanh lúc đầu, rồi chậm dần.

Màng cao su lúc còn chùng thì dễ đẩy. Càng căng, nó càng đẩy ngược lại, nước vào càng chậm. Căng bằng sức bơm thì nước dừng hẳn.

Ta thử với cặp linh kiện sẽ gặp lại ở nút bấm. Nguồn 5 V, một điện trở **10 kΩ** (10 nghìn ôm), rồi tới một con tụ **100 nF**. Điện trở là đoạn ống hẹp của bài P02. Ống càng hẹp, tụ càng lâu đầy.

Với hai con này, tụ cần **1 phần nghìn giây** để đầy khoảng 63% [S4]. Khoảng ấy gọi là **thời hằng**. Cách tính nằm ở `Đọc thêm`.

![Đường nạp: điện áp trên tụ tăng nhanh lúc đầu, rồi chậm dần tới 5 V](images/duong-nap.png)

Lúc xả cũng vậy: tụt nhanh trước, chậm dần về sau. Cách nhớ gọn: **chờ năm lần thời hằng, coi như đầy, hoặc coi như cạn**.

## Gánh lúc nguồn tụt

Việc thứ nhất: nguồn tụt trong chớp mắt thì tụ gánh thay.

Máy bơm lúc bắt đầu quay cần rất nhiều điện. Nó kéo nguồn 12 V của cả máy tụt xuống. Phần 5 V nuôi bo mạch cũng hụt theo, giả sử trong **5 phần nghìn giây**.

Chip trên bo này cần ít nhất 4,5 V để chạy đúng [S7]. Hụt dưới mức ấy, nó có thể chạy sai. Hụt sâu nữa, nó khởi động lại. Tật lạ của máy tưới là từ đây.

Ông thợ gắn tụ vào đường 5 V, đầu kia nối xuống 0 V. Lần này màng cao su nằm ở một **nhánh rẽ** bên cạnh ống chính. Nước vẫn chảy thẳng tới bo mạch.

Nguồn khỏe, tụ nằm chờ, luôn đầy 5 V. Nguồn hụt, tụ trả điện cho bo mạch.

**Vì sao ông chọn 1.000 µF?** Bo mạch ăn 0,05 A. Trong 5 phần nghìn giây ấy, tụ lớn gấp mười thì vôn tụt ít đi mười lần:

| Con tụ | Tụt mất | Còn lại | Bo mạch |
|---|---|---|---|
| 100 µF | 2,5 V | 2,5 V | Tắt |
| 1.000 µF | 0,25 V | 4,75 V | **Vẫn chạy** |

![Nguồn hụt 5 phần nghìn giây: tụ 100 µF để vôn tụt dưới 4,5 V, tụ 1.000 µF giữ ở 4,75 V](images/nguon-hut.png)

**Sao không lấy thật to, 10.000 µF?** Cũng chạy, nhưng nó lớn và chiếm chỗ. Lúc cắm điện, nó còn hút một dòng rất mạnh để nạp đầy. Vừa đủ, dư một chút là tốt nhất.

## Nuôi con chip

Việc thứ hai: con tụ bé như hạt gạo đứng sát chip, đưa điện cho nó trong tích tắc.

Bên trong chip có rất nhiều công tắc tí hon. Mỗi lần chúng cùng bật, chip đòi thêm một ngụm điện. Ngụm ấy rất nhỏ nhưng rất gấp: chỉ vài chục **phần tỉ giây**.

Nguồn ở xa, dây dài, điện tới không kịp [S3]. Vôn ở chân chip tụt xuống, chip có thể tính sai.

Con tụ đứng ngay cạnh thì kịp. Nó đưa ngụm điện ấy trước. Sau đó nguồn từ từ nạp lại cho nó.

**Vì sao là 100 nF?** Vì nó vừa đủ cho một ngụm. Con 1 nF nhỏ quá, một ngụm làm nó tụt mất 2 V. Con 100 nF chỉ tụt mất 0,02 V. Cạnh mỗi chip, người ta quen đặt con 100 nF, cũng viết là 0,1 µF [S1].

**Sao không dùng luôn con 1.000 µF?** Con to trả điện chậm hơn. Con 100 nF trả nhanh nhưng mau cạn. Con to gánh được **lâu**, con nhỏ đưa điện **nhanh**. Ông thợ gắn cả hai là vì thế.

![Con 1.000 µF ở chỗ điện vào bo gánh được lâu, con 100 nF sát chân chip đưa điện nhanh](images/cap-tu.png)

Con nhỏ phải đứng sát chân chip, càng gần càng tốt [S3].

## Hẹn giờ cho nút bấm

Việc thứ ba: tụ đầy từ từ, nên nó đếm được những khoảng rất ngắn. Nó không giữ giờ tưới đâu, chip lo việc đó.

Bài P02 có nút "tưới ngay". Bo mạch nghe nút ấy qua một cái chân, gọi là **chân nghe**. Chưa bấm, con 10 kΩ giữ chân ấy ở 5 V. Bấm, nút nối chân ấy thẳng xuống 0 V.

Nhưng hai lá kim loại trong nút **nảy** như quả bóng trước khi nằm yên [S10]. Chúng chạm, hở, chạm, hở, rất nhanh. Minh bấm một lần, bo mạch tưởng bấm ba lần.

Ông thợ gắn thêm con tụ thứ ba, từ chân nghe xuống 0 V:

- **Nút chạm:** tụ đang đầy, cạn ngay.
- **Nút nảy hở:** tụ đầy lại rất chậm, vì điện phải qua ống hẹp 10 kΩ.
- **Nút chạm lại:** tụ chưa kịp đầy đã cạn.

Suốt lúc nút nảy, chân nghe vẫn gần 0 V. Bo mạch chỉ đếm một lần.

![Không có tụ, một lần bấm thành ba lần. Có tụ 100 nF, chân nghe xuống thấp một lần duy nhất](images/loc-nay.png)

**Vì sao con thứ ba cũng 100 nF?** Con 10 kΩ đã có sẵn. Đi với nó, con 100 nF đầy chậm hơn hẳn một lần nảy, giả sử mỗi lần hở 0,1 phần nghìn giây. Con 1 nF đầy quá nhanh, không lọc được. Con to quá cũng dở: nhả tay rồi mà máy vẫn tưởng đang bấm.

## Chặn điện đứng yên

Việc thứ tư: tụ chặn phần điện đứng yên, chỉ truyền phần rung động sang.

Ta đã biết: tụ đầy thì dòng dừng, đẩy rồi kéo mãi thì dòng chạy tới chạy lui. Màng cao su cho thấy rõ hai chuyện ấy:

- **Đẩy đều một chiều:** màng căng hết cỡ rồi dừng. Từ đó, nước ở cả hai bên đều đứng yên.
- **Đẩy rồi kéo liên tục:** màng rung qua rung lại. Nước bên kia cũng rung theo.

Không giọt nước nào chui qua màng. Điện cũng thế: tụ chặn điện đẩy đều một phía, gọi là điện một chiều, và chỉ truyền **cái rung** sang [S1].

![Đẩy đều thì màng căng hết rồi dừng, hai bên đều đứng yên. Đẩy kéo liên tục thì bên kia rung theo](images/chan-dung-yen.png)

**Dùng vào đâu?** Minh muốn máy kêu "bíp" khi tưới xong. Tiếng bíp là điện áp lên xuống liên tục, từ 1 V tới 4 V. Chính giữa là 2,5 V, **đứng yên**. Quanh mức ấy, điện **rung** lên xuống.

Loa chỉ kêu nhờ phần rung. Phần đứng yên không thành tiếng, chỉ làm loa nóng lên. Đặt con tụ thứ tư ngay trước loa, chắn ngang đường đi: 2,5 V bị giữ lại, tiếng bíp vẫn qua.

## Chọn một con tụ

Cầm một con tụ lên, hỏi ba điều.

![Nhiều loại tụ thật: các lon xanh và đen là tụ hóa, các đĩa là tụ gốm](images/nhieu-loai-tu.jpg)

*Tụ điện thật. Lon xanh lớn ghi 4700 µF, 35 V. Đĩa cam lớn là tụ gốm, ghi 103. Ảnh: Eric Schrader, CC BY-SA 2.0 [S18].*

**1. Bao nhiêu micrôfara?** Tùy việc, như ta vừa tính. Con to in hẳn số. Con hình đĩa in mã ba chữ số: `104` nghĩa là 100 nF. Con bé như hạt gạo thường không in gì [S9]: đọc nhãn trên túi, đừng đoán.

**2. Chịu được bao nhiêu vôn?** Mỗi con có mức vôn tối đa. Vượt mức ấy, tụ thường hỏng [S1]. Cho đường 5 V, ông thợ lấy loại **16 V**. Vì sao dư nhiều thế? Vì nguồn có lúc vọt lên cao hơn 5 V, và phần dư rẻ hơn một bo mạch cháy.

**3. Có chiều hay không?** Điều này tùy loại tụ:

| | Tụ gốm | Tụ hóa |
|---|---|---|
| Hình dáng | Đĩa nhỏ, hạt gạo | Cái lon |
| Chứa được | Ít, thường dưới 10 µF | Nhiều, tới hàng nghìn µF |
| Tốc độ | Nhanh | Chậm hơn |
| Chiều | Không | **Có đầu cộng, đầu trừ** |
| Ở máy tưới | 100 nF cạnh chip | 1.000 µF gánh nguồn |

Cả hai đều cố nhét thật nhiều kim loại vào chỗ hẹp. Tụ gốm hạt gạo **xếp chồng** nhiều lớp; loại hình đĩa thường chỉ có một lớp. Tụ hóa **cuộn tròn** hai lá nhôm dài [S8][S9].

![Mặt cắt: tụ gốm là nhiều lớp kim loại xếp xen kẽ với gốm, tụ hóa là hai lá nhôm cuộn tròn](images/mat-cat.png)

## Lắp đúng chiều

Tụ hóa lắp ngược có thể phồng lên, xì hơi, thậm chí nổ.

Lớp ngăn bên trong tụ hóa rất mỏng. Nó chỉ bền khi điện đẩy đúng chiều. Lắp ngược, lớp ấy hỏng dần, dòng điện lọt qua, tụ nóng và sinh hơi [S5][S8].

**Nhìn đâu biết chiều?** Có hai dấu:

- Trên thân có một **vạch dài với dấu trừ**. Chân bên đó là đầu trừ, nối xuống 0 V.
- Lúc còn mới, chân dài hơn thường là đầu cộng [S1].

![Tụ hóa: vạch có dấu trừ nằm bên đầu trừ, chân dài là đầu cộng](images/chieu-tu-hoa.png)

Trên đỉnh lon thường có vài đường khía. Đó là **chỗ xì hơi**: nếu bên trong căng quá, nó mở ra ở đó thay vì nổ tung [S8]. Vì vậy đừng cúi mặt trên một con tụ vừa cấp điện lần đầu.

Tụ gốm không có chiều. Lắp xuôi hay ngược đều được.

## Khi tụ yếu đi

Tụ hóa già đi, kể cả khi chẳng ai làm gì sai.

Bên trong nó có một chất lỏng dẫn điện. Chất ấy bay hơi dần qua năm tháng. Càng nóng, bay càng nhanh [S8]. Theo một hãng làm tụ, cứ mát hơn 10 °C thì tuổi thọ dài gấp đôi [S5].

Tụ già thì **chứa ít hơn** và **trả chậm hơn**. Trả chậm vì bên trong nó cản điện nhiều hơn [S12].

**Dấu hiệu:** đỉnh lon phồng, có vết rỉ nâu quanh chân. Máy chạy chập chờn, khởi động lại vô cớ. Có con nhìn vẫn đẹp mà đã yếu.

## Rút điện rồi vẫn còn điện

Tụ có thể còn giữ điện rất lâu sau khi ta rút phích cắm [S2].

Màng cao su đã căng thì cứ căng, cho tới khi có đường cho nước ra. Tụ cũng vậy. Ở máy tưới 5 V thì không sao. Nhưng có những thứ trong nhà giữ điện rất cao:

- **Cục nguồn cắm ổ điện:** phần điện còn lại có thể đủ giết người [S11].
- **Đèn flash máy ảnh:** có thể hơn 300 V, kể cả ở máy ảnh dùng một lần [S2].
- **Lò vi sóng:** bên trong có tụ điện áp cao [S13].

**Không mở, không chạm.** Rút phích rồi cũng không. Hãy để thợ có đồ nghề làm.

## Điều cần nhớ

- Tụ điện là **màng cao su chắn ngang ống**: chứa rồi trả, không cho đi xuyên qua.
- **Gánh lúc nguồn tụt:** con to giữ cho máy tưới của bà khỏi tắt mỗi khi máy bơm quay.
- **Nuôi chip:** con nhỏ đứng sát chân chip, vì phải thật nhanh.
- **Hẹn giờ:** tụ đầy từ từ, nên một lần bấm chỉ tính là một lần.
- **Chặn điện đứng yên:** chỉ cái rung được truyền sang.
- Tụ hóa lắp ngược có thể nổ, và yếu dần vì khô.

Máy tưới của bà giờ chạy êm, không quên giờ nữa. Nếu chỉ nhớ một câu, hãy nhớ: **tụ chứa điện rồi trả lại, nên rút phích rồi nó vẫn có thể còn điện**.

## Tự kiểm tra

1. Vì sao máy tưới cần cả con 1.000 µF lẫn con 100 nF?
2. Điện trở 10 kΩ đi với tụ 1 µF. Thời hằng là bao nhiêu?
3. Vì sao tụ chặn được điện một chiều?
4. Tụ hóa có một vạch dài trên thân. Chân bên đó nối vào đâu?
5. Đèn flash đã tháo pin. Mở ra sửa được chưa?

**Đáp án:**

1. Con to gánh được lâu nhưng chậm. Con nhỏ nhanh nhưng mau cạn.
2. Tụ 1 µF lớn gấp mười lần 100 nF, nên lâu gấp mười: 10 phần nghìn giây.
3. Đẩy đều thì màng căng ra rồi dừng. Dòng ở cả hai bên đều hết.
4. Xuống 0 V. Đó là đầu trừ.
5. Chưa. Tụ bên trong có thể còn hơn 300 V.

## Đọc thêm

Phần này dành cho người muốn đi sâu hoặc cần tra cứu. Bỏ qua vẫn hiểu bài, nhưng hãy đọc mục Lưu ý trước khi cắm điện.

**Tính thời hằng.** Nhân số ôm với số fara: 10.000 Ω × 0,0000001 F = 0,001 giây. Mỗi thời hằng, tụ nạp thêm khoảng 63% của phần còn thiếu [S4].

| Đã qua | Tụ đầy được | Điện áp hai đầu tụ |
|---|---|---|
| 1 phần nghìn giây | 63% | 3,2 V |
| 2 phần nghìn giây | 86% | 4,3 V |
| 3 phần nghìn giây | 95% | 4,8 V |
| 4 phần nghìn giây | 98% | 4,9 V |
| 5 phần nghìn giây | 99% | 5 V |

**Tên của con tụ cạnh chip** là **tụ tách nguồn** (decoupling capacitor) [S3].

**Vì sao tụ phải đứng sát chip?** Dây dài không làm điện "đi lâu hơn". Dây nào cũng cưỡng lại sự thay đổi đột ngột của dòng điện [S3], như cuộn cảm ở bài P04. Dây càng dài, dòng tăng càng chậm, nên tụ phải đứng ngay cạnh chân chip.

**Tụ đầy có còn dòng không?** Tụ thật vẫn rò một dòng rất nhỏ. Tụ hóa rò nhiều hơn tụ gốm [S1].

**ESR** là tên của mức cản bên trong con tụ [S12]. Khi rút 1 A qua mức cản 0,5 Ω, vôn tụt ngay 0,5 V. Tụ hóa già thì ESR tăng.

**Nhiều tụ gốm chứa ít hơn số ghi.** Đặt vôn lên là chúng mất bớt điện dung, nhất là loại trị số lớn. Loại ghi C0G thì hầu như không [S6]. Một ví dụ của hãng: con 100 µF loại 6,3 V, mới đặt 1,8 V đã còn khoảng 90 µF. Loại kém hơn còn 60 µF [S6]. Vì vậy đừng tính sát quá, và nên chọn loại chịu vôn dư nhiều.

**Chip chạy sai hay khởi động lại?** Con chip trên bo [S7] cần 4,5 V trở lên khi chạy nhanh nhất, 16 triệu nhịp mỗi giây. Chạy chậm hơn thì nó chịu được vôn thấp hơn. Việc khởi động lại do một mạch canh nguồn bên trong lo, ngưỡng của nó chỉnh được, và phải bật nó lên thì nó mới canh.

**Tính vôn tụt.** Vôn tụt = dòng điện × thời gian : điện dung. Với bo mạch: 0,05 × 0,005 : 0,001 = 0,25 V. Với chip, giả sử một ngụm là 0,1 A trong 20 phần tỉ giây: 0,1 × 0,00000002 : 0,0000001 = 0,02 V. Đây là phép tính lý tưởng, chưa kể ESR và dây dẫn.

**Con 100 nF gánh bo mạch được bao lâu?** Nó cạn 5 V sau 5 × 0,0000001 : 0,05 = 0,00001 giây. Nguồn hụt dài gấp 500 lần thế, nên phải có con to.

**Vì sao máy bơm không hút cạn con 1.000 µF?** Ở đây tụ nằm bên đường 5 V, sau mạch hạ áp. Máy bơm lấy điện ở đường 12 V. Mạch hạ áp là chuyện của bài P07.

**Chọn tụ lọc nảy.** Giả sử mỗi lần nảy hở 0,1 phần nghìn giây, điện trở là 10 kΩ:

| Con tụ | Thời hằng | Kết quả |
|---|---|---|
| 1 nF | 0,01 phần nghìn giây | Đầy ngay, không lọc được |
| 100 nF | 1 phần nghìn giây | Mới lên 0,5 V, vẫn tính là đang bấm |
| 10 µF | 100 phần nghìn giây | Lọc được, nhưng nhả tay rồi máy vẫn chậm |

**Lọc nảy cho kỹ.** Nút nảy hở 0,1 phần nghìn giây thì tụ lên khoảng 5 × 9,5% = 0,48 V. Chip trên bo [S7] coi dưới 1,5 V là thấp, từ 3 V là cao, khi nuôi bằng 5 V. Nút nảy lâu hơn thì cần tụ lớn hơn, hoặc đọc nút nhiều lần bằng chương trình. Người làm kỹ còn thêm một điện trở nhỏ nối tiếp với nút. Nó giữ cho dòng xả của tụ khỏi vọt cao.

**Lớp ngăn** có tên là **điện môi** (dielectric). Tụ hay được gọi tên theo chất làm lớp ngăn.

| Loại | Lớp ngăn | Hay dùng khi |
|---|---|---|
| Tụ gốm nhiều lớp | Gốm, xếp xen kẽ với kim loại [S9] | Cạnh chip, trị số nhỏ |
| Tụ hóa nhôm | Lớp oxit rất mỏng trên lá nhôm [S8] | Chứa nhiều, giá rẻ |
| Tantalum | Lớp oxit trên kim loại tantalum [S14] | Cần gọn mà vẫn chứa nhiều |
| Nhựa, gọi là tụ màng | Màng nhựa [S15] | Xung mạnh, cần trị số ổn định |
| Siêu tụ | Không dùng lớp ngăn như trên, cách chứa khác | Hàng fara, chịu vôn thấp [S16] |

**Phân cực** nghĩa là có đầu cộng, đầu trừ. Tụ hóa nhôm, tantalum và nhiều siêu tụ đều phân cực. Cách đánh dấu không giống nhau: tụ tantalum loại khô thường vạch ở **đầu cộng** [S14]. Hãy đọc datasheet, tức tờ thông số của hãng.

**Tantalum hỏng thì sao?** Nó có thể chập và cháy khi bị quá dòng hoặc quá vôn. Lắp ngược, dù chỉ thoáng qua, cũng có thể làm nó hỏng [S14]. Vì thế người ta chọn loại chịu vôn dư nhiều.

**Mã ba chữ số** trên tụ gốm tính bằng picôfara (pF), một phần nghìn tỉ fara [S9]. Hai số đầu là chữ số, số cuối là số chữ số 0 thêm vào. `104` là 10 thêm bốn số 0: 100.000 pF, tức 100 nF. `103` là 10 nF. Đĩa chỉ ghi một hoặc hai chữ số, như `15`, thì thường là 15 pF.

**Nối hai con tụ.** Nối song song thì điện dung cộng lại: 10 µF với 1 µF là 11 µF. Hai con bằng nhau nối thành một hàng thì còn một nửa [S1]. Điều này ngược với điện trở.

**Tuổi thọ tính ra sao?** Con ghi 2.000 giờ ở 105 °C, chạy ở 65 °C thì mát hơn bốn lần 10 độ. Tuổi thọ nhân đôi bốn lần: 2.000 × 16 = 32.000 giờ, khoảng 3 năm rưỡi chạy liên tục. Đây là ước tính, không phải bảo hành.

**Tụ trong cục nguồn.** Điện ổ cắm sau khi nắn vẫn nhấp nhô. Tụ nạp lúc cao, trả lúc thấp, nên điện ra phẳng hơn [S1]. Nhiều nguồn có điện trở nối ngang tụ để tự xả sau khi tắt [S11]. Điện trở ấy cũng có thể hỏng, nên đừng trông vào nó.

**Chọn tụ cho mạch hạ áp.** Tờ thông số của chip hạ áp LM2596 đòi tụ có ESR thấp ở đầu vào [S17]. Bài P07 sẽ dùng tới.

**Tụ trước loa lớn bao nhiêu?** Loa cản ít, như 8 Ω, nên cần tụ lớn. Với 470 µF, thời hằng là 8 × 0,00047 = 0,0038 giây. Các âm từ khoảng 42 nhịp mỗi giây trở lên đi qua dễ. Con này thường là tụ hóa: đầu cộng quay về phía mạch (2,5 V), đầu trừ quay về phía loa. Đừng nối loa thẳng vào chân chip: nó cần một mạch khuếch đại ở giữa.

**Lọc tín hiệu.** Cũng nhờ thế, tụ nhỏ cho âm cao qua và giữ âm trầm lại. Loa nhiều củ dùng cách này để chia tiếng [S1].

**Xả một con tụ thấp áp.** Với mạch từ 12 V trở xuống, đã ngắt nguồn: nối một điện trở 1 kΩ ngang hai chân tụ. Con 1.000 µF cạn sau khoảng 5 giây. Đo lại bằng đồng hồ cho chắc. Đừng chập bằng tua vít. Cách này **không** dùng cho mạch cắm điện lưới.

## Lưu ý

- Chỉ tập với pin hoặc nguồn thấp áp, như cổng USB 5 V. Tụ lớn như 1.000 µF thì nạp qua một điện trở, ví dụ 100 Ω, đừng cắm thẳng vào cổng USB máy tính.
- Không mở cục nguồn, đèn flash, lò vi sóng, tivi cũ. Tụ trong đó có thể giết người, kể cả khi đã rút điện.
- Kiểm chiều tụ hóa **trước** khi cấp điện. Lần cấp điện đầu tiên, đeo kính và đứng lùi ra.
- Không đặt tụ quá mức vôn ghi trên thân.
- Thấy tụ phồng, rỉ nước hay có mùi lạ thì ngắt nguồn. Không chạm tay vào chất rỉ ra.

Các trị số trong bài là ví dụ tự tính, chưa lắp thành máy thật. Khi làm thật, đọc datasheet của đúng linh kiện bạn cầm trên tay.

## Nguồn tham khảo

- [S1] [SparkFun, Capacitors](https://learn.sparkfun.com/tutorials/capacitors/all)
- [S2] [Wikipedia, Capacitor](https://en.wikipedia.org/wiki/Capacitor)
- [S3] [Wikipedia, Decoupling capacitor](https://en.wikipedia.org/wiki/Decoupling_capacitor)
- [S4] [Wikipedia, RC time constant](https://en.wikipedia.org/wiki/RC_time_constant)
- [S5] [Nichicon, General Descriptions of Aluminum Electrolytic Capacitors](https://www.nichicon.co.jp/english/products/pdf/aluminum.pdf)
- [S6] [Murata, The voltage characteristics of electrostatic capacitance](https://article.murata.com/en-us/article/voltage-characteristics-of-electrostatic-capacitance)
- [S7] [Atmel (Microchip), ATmega328P Datasheet](https://ww1.microchip.com/downloads/en/DeviceDoc/Atmel-7810-Automotive-Microcontrollers-ATmega328P_Datasheet.pdf)
- [S8] [Wikipedia, Aluminum electrolytic capacitor](https://en.wikipedia.org/wiki/Aluminum_electrolytic_capacitor)
- [S9] [Wikipedia, Ceramic capacitor](https://en.wikipedia.org/wiki/Ceramic_capacitor)
- [S10] [Wikipedia, Switch: Contact bounce](https://en.wikipedia.org/wiki/Switch#Contact_bounce)
- [S11] [Wikipedia, Bleeder resistor](https://en.wikipedia.org/wiki/Bleeder_resistor)
- [S12] [Wikipedia, Equivalent series resistance](https://en.wikipedia.org/wiki/Equivalent_series_resistance)
- [S13] [Wikipedia, Microwave oven](https://en.wikipedia.org/wiki/Microwave_oven)
- [S14] [Wikipedia, Tantalum capacitor](https://en.wikipedia.org/wiki/Tantalum_capacitor)
- [S15] [Wikipedia, Film capacitor](https://en.wikipedia.org/wiki/Film_capacitor)
- [S16] [Wikipedia, Supercapacitor](https://en.wikipedia.org/wiki/Supercapacitor)
- [S17] [onsemi, LM2596 Datasheet](https://www.onsemi.com/pdf/datasheet/lm2596-d.pdf)
- [S18] [Ảnh nhiều loại tụ điện, Eric Schrader, CC BY-SA 2.0, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Capacitors_%287189597135%29.jpg)
