# Giáo án: từ một linh kiện đến bo mạch, rồi đến chip AI

Bản chờ duyệt, 2026-12-31. Agent `pcb-curriculum-expert` soạn. Chưa có bài nào được viết theo giáo án này.

> **Mã bài.** `P` là linh kiện, `K` là ghép và điều khiển, `G` là GPU và chip AI, `E` là mở rộng.
> `scripts/claims.py` đã nhận bốn tiền tố này từ ngày 2026-12-31. Bài chip chưa có mã.

## 1. Bức tranh chung

Bạn muốn ba việc: hiểu từng chi tiết trên bo mạch, hiểu chúng phối hợp ra sao, rồi hiểu chip AI và CUDA. Giáo án đi đúng ba việc ấy.

| Chặng | Học xong làm được gì | Bài lõi |
|---|---|---|
| **1. Linh kiện** | Cầm một linh kiện, nói được nó làm gì, chọn trị số, đo thử | P01–P10, cùng bài transistor và bài chip |
| **2. Ghép và điều khiển** | Nhìn một bo, chỉ ra đường nguồn, đường tín hiệu, ai ra lệnh cho ai | K01–K05 |
| **3. Chip AI và CUDA** | Kể được một phép tính đi từ dòng chữ Python xuống tới van trong GPU | G01–G05 |

- **Phần lõi: 20 bài mới,** cộng bài transistor (L19 làm lại) và bài chip. Tổng 22 bài.
- **Phần mở rộng: 6 bài,** đọc khi cần. Không bài lõi nào phải chờ chúng.
- **L20 và L21 giữ nguyên,** làm bài đọc kèm của chặng 3.

**Một bo mạch lớn dần qua các bài.** Đó là bo tưới cây của Minh trong bài transistor. Lúc đầu chỉ có một đèn LED. Cuối chặng 2, bo biết đo đất khô, bật bơm, và tự ngắt khi bơm kẹt.
Sang chặng 3, một câu hỏi mới: *muốn nhìn ảnh lá mà biết cây bệnh thì bo này làm nổi không?* Không nổi. Từ đó ta đi tìm GPU.

**Có đường tắt đến CUDA.** Chặng 3 gần như không cần chặng 2. Đường ngắn nhất: bài transistor → bài chip → G01 → G02 → G03 → G04, đọc kèm L21 (trước G01) và L20 (trước G02).

## 2. Bài nào cần học trước bài nào

```mermaid
flowchart TD
  P01[P01 Mạch điện và đồng hồ đo] --> P02[P02 Điện trở]
  P01 --> P03[P03 Tụ điện]
  P02 --> P03
  P03 --> P04[P04 Cuộn cảm, biến áp]
  L19 --> P04
  L19[L19 Transistor] --> P05[P05 Đi-ốt, LED]
  P03 --> P05
  L19 --> CHIP[CHIP Con chip]
  P05 --> P06[P06 Đầu nối, cầu chì, chống sốc điện]
  P04 --> P07[P07 IC nguồn]
  P05 --> P07
  P03 --> P08[P08 Cảm biến, op-amp, ADC]
  L19 --> P08
  CHIP --> P09[P09 Vi điều khiển]
  P08 --> P09
  P06 --> P10[P10 Tấm PCB]
  P07 --> P10
  CHIP --> P10
  P10 --> K01[K01 Đường nguồn trên bo]
  P09 --> K01
  P09 --> K02[K02 Các chip nói chuyện]
  P10 --> K02
  K02 --> K03[K03 Chương trình ra lệnh]
  K03 --> K04[K04 Điều khiển có phản hồi]
  K01 --> K05[K05 Đọc và dò lỗi cả bo]
  K04 --> K05
  CHIP --> G01[G01 AI tính gì, máy nào tính]
  L21[L21 Bộ nhớ] --> G01
  G01 --> G02[G02 Bên trong GPU]
  L20[L20 Chiplet] --> G02
  G02 --> G03[G03 CUDA]
  G03 --> G04[G04 Từ PyTorch xuống GPU]
  G04 --> G05[G05 Card và máy chủ GPU]
  K01 --> G05
```

Sơ đồ chỉ vẽ mũi tên gần nhất. Bảng dưới ghi đủ. Không có vòng lặp nào.

| Bài | Phải học trước |
|---|---|
| L19 | Không (có trang ôn điện riêng); đọc P01 trước thì dễ hơn |
| CHIP | L19 |
| P01 | Không |
| P02 | P01 |
| P03 | P01, P02 |
| P04 | P01, P02, P03, L19 (chương 4: van đóng cắt, cú vọt lúc tắt) |
| P05 | P01, P02, P03, L19 (chương 2: hàng rào P–N) |
| P06 | P02, P05, L19 |
| P07 | P02, P03, P04, P05, L19 |
| P08 | P02, P03, L19 |
| P09 | P02, P08, CHIP |
| P10 | P03, P04, P06, P07, CHIP |
| K01 | P03, P06, P07, P09, P10 |
| K02 | P02, P09, P10; từ L19 chỉ cần phần van kéo xuống đất |
| K03 | P08, P09, K02 |
| K04 | P05, P08, K03, L19 |
| K05 | K01, K02, K03, K04 |
| G01 | CHIP, L21 |
| G02 | G01, L20 |
| G03 | G02 |
| G04 | G03 |
| G05 | G02, G04, K01, L20 |
| E01 | P05, P06, L19 |
| E02 | P03, P09 |
| E03 | P06, P07 |
| E04 | K04 |
| E05 | K02 |
| E06 | G04 |

## 3. Bảng mọi bài

Số trang là ước lượng. Tên bài là tên nháp.

| Mã tạm | Bài | Câu hỏi chính | Trang |
|---|---|---|---|
| **Nền và linh kiện** | | | |
| P01 | Mạch điện, sơ đồ và đồng hồ đo | Đọc một hình mạch và đo thử bằng cách nào? | 26 |
| P02 | Điện trở | Vì sao phải cố ý cản dòng điện? | 28 |
| P03 | Tụ điện | Hai tấm kim loại không chạm nhau thì có ích gì? | 36 |
| P04 | Cuộn cảm và biến áp | Một cuộn dây làm được gì mà dây thẳng không làm được? | 34 |
| L19 | Transistor (đang chờ duyệt) | Tín hiệu nhỏ điều khiển dòng lớn thế nào? | 92 |
| P05 | Đi-ốt, LED, Zener | Cho điện đi một chiều thì dùng vào đâu? | 38 |
| CHIP | Chip, từ một van đến hàng tỉ van | Van ghép lại sao biết tính, biết nhớ? | 67 |
| P06 | Cửa vào của bo: đầu nối, cầu chì, chống sốc điện | Cắm ngược, chập, tĩnh điện: ai đỡ cho bo? | 30 |
| P07 | IC nguồn | 12 V thành 5 V mà không phí điện bằng cách nào? | 36 |
| P08 | Cảm biến, op-amp và ADC | Đất khô biến thành con số ra sao? | 42 |
| P09 | Vi điều khiển | Cả một máy tính trong một con chip gồm những gì? | 40 |
| P10 | Tấm PCB | Tấm bảng xanh có gì ở bên trong? | 36 |
| **Ghép và điều khiển** | | | |
| K01 | Đường nguồn trên bo | Điện đi từ giắc cắm đến từng chip ra sao? | 26 |
| K02 | Các chip nói chuyện với nhau | Hai con chip trao đổi con số bằng cách nào? | 36 |
| K03 | Chương trình ra lệnh | Dòng lệnh làm chân chip đổi điện áp ra sao? | 30 |
| K04 | Điều khiển có phản hồi | Bo làm sao biết việc đã xong hay đang hỏng? | 32 |
| K05 | Đọc và dò lỗi cả bo | Trước một bo lạ hoặc bo chết, bắt đầu từ đâu? | 36 |
| **Chip AI và CUDA** | | | |
| G01 | AI tính gì, máy nào tính | Vì sao AI cần chip riêng? | 28 |
| G02 | Bên trong GPU | Hàng nghìn bộ tính làm việc cùng lúc thế nào? | 34 |
| G03 | CUDA | CUDA là phần mềm, là ngôn ngữ, hay là chip? | 34 |
| G04 | Từ PyTorch xuống GPU | Một dòng Python chạy xuống GPU qua mấy tầng? | 32 |
| G05 | Card và máy chủ GPU | Quanh con chip AI có những linh kiện gì? | 34 |
| **Mở rộng** | | | |
| E01 | Relay, opto, đóng cắt cách ly | Làm sao điều khiển mà hai mạch không chạm nhau? | 30 |
| E02 | Thạch anh và IC đo thời gian | Chip lấy nhịp từ đâu, có đúng giờ không? | 24 |
| E03 | Pin lithium và mạch sạc | Pin sạc thế nào để không cháy? | 32 |
| E04 | Động cơ và mạch lái | DC, bước, servo, không chổi than khác nhau ra sao? | 36 |
| E05 | Không dây trên bo | Bo gửi tin qua không khí thế nào? | 28 |
| E06 | Thực hành CUDA | Viết một kernel, đo, rồi làm nó nhanh hơn | 28 |

Bài mới của phần lõi: P 346 + K 160 + G 162 = **668 trang**. Phần mở rộng: 178 trang. Chưa kể L19 (92) và bài chip (67). Đây là việc lớn, nên mục 9 chia nhỏ theo đợt.

### Vì sao gộp như vậy

- **Relay, opto** sang mở rộng: bài transistor đã dạy đóng relay, và bo tưới cây dùng MOSFET nên không cần relay.
- **Thạch anh** sang mở rộng: P09 dành hai trang là đủ để hiểu nhịp.
- **Op-amp đi cùng cảm biến và ADC:** ba thứ là một dây chuyền, từ tín hiệu yếu đến con số. Dạy rời thì không thấy vì sao cần op-amp.
- **LED và Zener nằm trong bài đi-ốt:** cùng một cấu tạo, khác cách dùng.
- **Biến áp đi cùng cuộn cảm:** biến áp là các cuộn dây chung một lõi.
- **Đầu nối, cầu chì, chống tĩnh điện thành một bài:** cả ba đứng ở cửa vào và cùng một việc là bảo vệ.
- **Tấm PCB có bài riêng:** nó không chỉ là cái bảng để hàn. Nó cũng là dây dẫn, là đường tản nhiệt.

## 4. Khuôn chung của mỗi bài

**Bài linh kiện (P, E).** Mười hai mục, theo thứ tự này:

1. Một câu chuyện cần đến nó
2. Nó làm gì, nói trong một câu
3. Bên trong có gì, vì sao hoạt động (**mặt cắt**)
4. Vật liệu
5. Phân loại, ký hiệu
6. Hình dáng, cỡ vỏ, cách đọc chữ in trên thân
7. Các ô cần đọc trong datasheet
8. Mạch mẫu **có trị số**, chạy từng bước
9. Chọn thế nào
10. Đặt ở đâu trên PCB
11. Hỏng thế nào, đo thử thế nào
12. An toàn

**Bài hệ thống (K, G05).** Bài toán → sơ đồ khối → đường nguồn → đường tín hiệu → ai ra lệnh cho ai, theo thời gian → một mạch thật chạy từng bước → lỗi hay gặp, cách tìm.

**Bài G01–G04** thay "đường nguồn" bằng "đường dữ liệu". Luôn tách ba thứ: phần cứng, nền tảng phần mềm, thư viện và khung AI.

**Mọi bài:** đúng `docs/viet-de-hieu.md`. Mỗi bài có 8–12 trang ★ để đọc nhanh, trang chốt, tự kiểm tra có đáp án.

## 5. Bo tưới cây: sợi chỉ xuyên suốt

Các trị số dưới đây là **ví dụ tự đặt**, chọn cho khớp với các mạch trong bài transistor. Khi viết bài phải kiểm lại với datasheet, và bài phải nói rõ là chưa lắp thật.

```mermaid
flowchart LR
  A[Nguồn 12 V] --> B[Giắc, cầu chì, chống cắm ngược, chống vọt áp]
  B --> C[IC hạ áp 12 V xuống 5 V]
  C --> D[IC ổn áp 5 V xuống 3,3 V]
  C --> M[Vi điều khiển 5 V]
  D --> T[Cảm biến nhiệt 3,3 V]
  T <-->|I2C, qua mạch đổi mức| M
  H[Cảm biến ẩm đất] -->|điện áp| M
  M -->|xung| Q[MOSFET]
  B -->|12 V| P[Bơm 12 V, 2 A]
  P --> Q
  Q --> R[Điện trở đo dòng 0,05 Ω]
  R --> GND[Đất, GND]
  R --> O[Op-amp nhân 10]
  O -->|điện áp| M
```

| Khối | Linh kiện dự kiến | Bài giải thích |
|---|---|---|
| Cửa vào | Giắc, cầu chì, đi-ốt chống vọt áp, MOSFET kênh P chống cắm ngược | P06 |
| 12 V → 5 V | LM2596, cuộn cảm, đi-ốt Schottky, tụ | P07 (dùng P03, P04, P05) |
| 5 V → 3,3 V | LM1117-3.3 | P07 |
| Bộ não | Vi điều khiển 5 V, kiểu trên bo Arduino UNO | P09 |
| Nhiệt độ | TMP102, chỉ chịu 1,4–3,6 V nên cần đổi mức | P08, K02 |
| Bơm 2 A | FQP30N06L, đi-ốt dập vọt áp | L19, K04 |
| Đo dòng bơm | 0,05 Ω và op-amp LM358 | P02, P08 |

**Phép thử nhanh** (tự tính): bơm chạy 2 A qua 0,05 Ω thì có 0,1 V. Nhân 10 thành 1 V. Bơm kẹt, dòng lên 5 A thì thành 2,5 V. Vi điều khiển thấy con số nhảy lên, biết bơm kẹt và ngắt.

**Hai giới hạn phải nhớ** (tự tính): lúc kẹt 5 A, điện trở đo dòng nóng 1,25 W nên phải là loại 2 W trở lên. LM358 chạy nguồn 5 V chỉ đưa ra được khoảng 3,5 V, nên mạch này đo đúng đến khoảng 7 A; ngưỡng báo kẹt phải đặt thấp hơn mức đó.

### Bo lớn dần thế nào

| Sau bài | Bo có thêm |
|---|---|
| P01 | Bản vẽ khối và một mạch thử trên bo cắm |
| P02 | Điện trở hạn dòng, điện trở đo dòng |
| P03, P04 | Hiểu vì sao cạnh mỗi chip có một tụ, cạnh IC nguồn có cuộn cảm |
| L19, P05 | Đèn báo; MOSFET mở bơm, có đi-ốt dập vọt áp |
| CHIP | Biết bên trong bộ não có gì |
| P06, P07 | Cửa vào an toàn, hai đường 5 V và 3,3 V |
| P08, P09 | Đo được đất, có bộ não |
| P10 | Tất cả nằm trên một tấm PCB |
| K01–K04 | Có điện đúng thứ tự, nói chuyện được, chạy chương trình, tự ngắt khi kẹt |
| K05 | Bo hoàn chỉnh, có bảng dò lỗi |
| G01 | Câu hỏi nhận bệnh qua ảnh lá: bo không đủ sức, phải nhờ GPU |

## 6. Mốc kiểm tra

Làm bằng giấy hoặc bằng linh kiện thật đều được. Chưa qua mốc thì quay lại bài được ghi.

| Mốc | Sau bài | Làm được việc này | Nếu chưa được, xem lại |
|---|---|---|---|
| 1 | P05 | Nhìn hình mạch đèn LED và mạch bơm; nói từng linh kiện để làm gì, bỏ đi thì sao | P02, P05, L19 |
| 2 | P10 | Nhìn ảnh một bo thật; khoanh cửa vào, khối nguồn, bộ não, cảm biến | P06–P10 |
| 3 | K05 | Bo không chạy: viết năm phép đo đầu tiên, theo thứ tự, kèm con số chờ đợi | K01–K04 |
| 4 | G05 | Kể một phép nhân ma trận đi từ dòng Python tới bộ tính và trở về; chỉ đúng CUDA ở tầng nào | G02–G04 |

## 7. Chi tiết từng bài

Mỗi bài ghi: **Mục chính** (điểm riêng, ngoài khuôn chung ở mục 4), **Mạch mẫu**, **Không nói**, **Nguồn khởi đầu**. "Học trước" xem bảng ở mục 2.

### Chặng 1: linh kiện

#### P01. Mạch điện, sơ đồ và đồng hồ đo (26 trang)

- **Trả lời:** điện áp, dòng, điện trở, công suất là gì? Đọc sơ đồ, dùng đồng hồ ra sao?
- **Mục chính:** điện áp là chênh lệch giữa hai điểm; mạch kín; đất (GND) là điểm mốc; nối tiếp và song song; ký hiệu và cách đọc sơ đồ; bo cắm thử; đo vôn, ôm, thông mạch, dòng; điện một chiều và xoay chiều; công suất thành nhiệt.
- **Mạch mẫu:** pin 9 V với hai điện trở 1 kΩ nối tiếp. Dự đoán 4,5 V ở giữa, rồi đo.
- **An toàn:** chỉ pin và nguồn thấp áp; không đo điện lưới; không để đồng hồ ở nấc đo dòng khi đo điện áp.
- **Không nói:** cách chọn điện trở (P02). Bài transistor vẫn giữ ba trang ôn của nó để đọc riêng được.
- **Nguồn khởi đầu:** [SparkFun, Voltage, Current, Resistance](https://learn.sparkfun.com/tutorials/voltage-current-resistance-and-ohms-law), [How to Read a Schematic](https://learn.sparkfun.com/tutorials/how-to-read-a-schematic), [How to Use a Multimeter](https://learn.sparkfun.com/tutorials/how-to-use-a-multimeter).

#### P02. Điện trở (28 trang)

- **Trả lời:** cố ý cản dòng để làm gì? Chọn trị số và công suất ra sao?
- **Mục chính:** màng than, màng kim loại, dây quấn, loại dán (mặt cắt); vạch màu và mã in; sai số, công suất, trôi theo nhiệt; bốn việc: hạn dòng, chia áp, kéo lên/kéo xuống, đo dòng; biến trở; loại đổi theo nhiệt và theo ánh sáng (nhận mặt); điện trở 0 Ω.
- **Mạch mẫu:** đèn LED 2 V ở 5 V với 330 Ω: khoảng 9 mA. Mạch đo dòng 0,05 Ω của bơm: 2 A sinh ra 0,2 W, nhưng bơm kẹt 5 A thì 1,25 W. Loại 1/4 W sẽ cháy; chọn loại 2 W trở lên.
- **Hỏng, an toàn:** cháy đen, đứt, trị số tăng; điện trở công suất rất nóng.
- **Không nói:** dùng làm cảm biến (P08); kéo lên trong I2C (K02).
- **Nguồn khởi đầu:** SparkFun [Resistors](https://learn.sparkfun.com/tutorials/resistors), [Voltage Dividers](https://learn.sparkfun.com/tutorials/voltage-dividers), [Pull-up Resistors](https://learn.sparkfun.com/tutorials/pull-up-resistors).

#### P03. Tụ điện (36 trang)

- **Trả lời:** vì sao tụ chặn điện một chiều mà cho tín hiệu thay đổi đi qua? Vì sao cạnh mỗi chip có một con?
- **Mục chính:** hai bản cực và lớp cách điện (mặt cắt gốm nhiều lớp, nhôm hóa, tantalum, màng, siêu tụ); nạp và xả qua điện trở; năm việc: dự trữ, lọc, tách nguồn cho chip, chặn một chiều, định thời; phân cực; điện trở ngầm bên trong (ESR); tụ gốm mất bớt điện dung khi đặt điện áp; tuổi thọ tụ hóa.
- **Mạch mẫu:** 10 kΩ với 100 nF: thời hằng 1 ms, vẽ đường nạp từng mốc. Cặp tụ to và tụ nhỏ cạnh chip.
- **An toàn:** tụ hóa lắp ngược có thể phồng, nổ. **Tụ có thể còn giữ điện sau khi ngắt nguồn: nguồn cắm điện lưới, đèn flash máy ảnh, lò vi sóng. Không mở, không chạm.**
- **Không nói:** mỗi chip trên bo cần bao nhiêu tụ (K01); tụ trong ô DRAM (L21).
- **Nguồn khởi đầu:** [SparkFun, Capacitors](https://learn.sparkfun.com/tutorials/capacitors), [Wikipedia, Decoupling capacitor](https://en.wikipedia.org/wiki/Decoupling_capacitor). Cần thêm nguồn về mất điện dung theo điện áp và tuổi thọ.

#### P04. Cuộn cảm và biến áp (34 trang)

- **Trả lời:** vì sao dòng qua cuộn dây không đổi đột ngột? Biến áp đổi điện áp thế nào mà hai bên không chạm nhau?
- **Mục chính:** từ trường giữ năng lượng; soi gương với tụ (tụ giữ điện áp, cuộn giữ dòng); lõi không khí, ferit, sắt (mặt cắt); lõi no từ; điện trở dây; hạt chống nhiễu (ferrite bead); biến áp: số vòng và điện áp, cách ly; vì sao biến áp cần dòng thay đổi; vì sao cục sạc nay nhỏ.
- **Mạch mẫu:** cuộn cảm trong mạch hạ áp của bo: mở van thì dòng tăng dần, khóa van thì dòng giảm dần. Vẽ dòng răng cưa.
- **An toàn:** ngắt dòng qua cuộn dây sinh điện áp vọt; phía sơ cấp của bộ nguồn là điện lưới, chỉ xem hình.
- **Không nói:** cả mạch nguồn xung (P07); động cơ (E04).
- **Nguồn khởi đầu:** Wikipedia [Inductor](https://en.wikipedia.org/wiki/Inductor), [Transformer](https://en.wikipedia.org/wiki/Transformer).

#### L19. Transistor (92 trang)

Theo dàn ý riêng `L19-dan-y.md`, đang chờ bạn duyệt. Giáo án này không đổi gì ở đó. Ba phần được các bài sau dùng lại nhiều nhất: hàng rào P–N (chương 2), van làm công tắc (chương 4), cổng đảo và NAND (chương 6).

#### P05. Đi-ốt, LED, Zener (38 trang)

- **Trả lời:** cửa một chiều dùng vào đâu? Vì sao LED phát sáng? Vì sao có loại cố ý cho đi ngược?
- **Mục chính:** nhắc hàng rào P–N trong một trang; sụt áp; thời gian "đóng cửa"; loại thường, Schottky, Zener, chống vọt áp (TVS), LED, đi-ốt thu sáng; cầu chỉnh lưu; ba màu LED và ánh sáng trắng; đọc vạch cực âm.
- **Mạch mẫu:** chỉnh lưu từ nguồn xoay chiều thấp áp với tụ lọc; đi-ốt dập vọt áp cạnh bơm; Zener giữ điện áp chuẩn.
- **Hỏng, đo thử:** chập hoặc đứt; đo bằng nấc đi-ốt, hai chiều.
- **Không nói:** cách pha chất (L19); chọn TVS cho cửa vào (P06); bộ nguồn (P07).
- **Nguồn khởi đầu:** SparkFun [Diodes](https://learn.sparkfun.com/tutorials/diodes), [LEDs](https://learn.sparkfun.com/tutorials/light-emitting-diodes-leds). Cần datasheet Schottky và Zener.

#### CHIP. Chip, từ một van đến hàng tỉ van (67 trang)

Dàn ý riêng: [`chip-dan-y.md`](chip-dan-y.md).

#### P06. Cửa vào của bo: đầu nối, cầu chì, chống sốc điện (30 trang)

- **Trả lời:** cắm ngược, chập, chạm tay ngày hanh: phần nào hy sinh, phần nào sống?
- **Mục chính:** đầu nối: dòng chịu được, chống cắm ngược, số lần cắm; cầu chì: dây chảy (mặt cắt), loại nhanh và chậm, loại tự hồi; chống cắm ngược bằng đi-ốt hay MOSFET; đi-ốt chống vọt áp; tĩnh điện và cách cầm bo; thứ tự các lớp bảo vệ.
- **Mạch mẫu:** cửa vào 12 V của bo. Diễn lại ba tai nạn: cắm ngược, chập phía sau, vọt áp.
- **An toàn:** không thay cầu chì bằng loại to hơn hay dây đồng; cầu chì bảo vệ dây và chống cháy, không bảo vệ người khỏi điện giật.
- **Không nói:** sạc pin (E03); cách ly (E01).
- **Nguồn khởi đầu:** [SparkFun, Connector Basics](https://learn.sparkfun.com/tutorials/connector-basics), Wikipedia [Fuse](https://en.wikipedia.org/wiki/Fuse_%28electrical%29), [Electrostatic discharge](https://en.wikipedia.org/wiki/Electrostatic_discharge), [TI TPD2E001](https://www.ti.com/lit/ds/symlink/tpd2e001.pdf).

#### P07. IC nguồn (36 trang)

- **Trả lời:** hạ 12 V xuống 5 V: khi nào chấp nhận nóng, khi nào phải đóng cắt?
- **Mục chính:** ổn áp tuyến tính: mở hé và nóng; mạch hạ áp đóng cắt: transistor, đi-ốt, cuộn cảm, tụ cùng làm việc; mạch tăng áp; IC tự so và tự sửa điện áp ra; khoảng chênh tối thiểu; gợn điện áp; tự ngắt khi quá nóng, quá dòng; chọn loại nào.
- **Mạch mẫu:** cấp 5 V, 0,2 A từ 12 V. Loại tuyến tính tỏa 1,4 W. Loại đóng cắt, nếu hiệu suất 80%, chỉ tỏa 0,25 W (tự tính).
- **Hỏng, an toàn:** thiếu tụ hoặc sai tụ thì điện áp dao động; IC nóng tự ngắt rồi chạy lại. Chỉ làm với nguồn thấp áp đã cách ly.
- **Không nói:** chia nguồn cho cả bo (K01); sạc pin (E03); nguồn cho GPU (G05).
- **Nguồn khởi đầu:** [TI LM2596](https://www.ti.com/lit/ds/symlink/lm2596.pdf), [TI LM1117](https://www.ti.com/lit/ds/symlink/lm1117.pdf), [TI, tính mạch hạ áp](https://www.ti.com/lit/an/slva477b/slva477b.pdf), [Wikipedia, Buck converter](https://en.wikipedia.org/wiki/Buck_converter).

#### P08. Cảm biến, op-amp và ADC (42 trang)

- **Trả lời:** từ đất khô, trời nóng, bơm kẹt đến con số trong chip, đi qua mấy bước?
- **Mục chính:** bốn chặng: vật thật → điện yếu → làm mạnh và lọc → con số. Cảm biến đổi điện trở, đổi điện áp, đổi điện dung, và loại trả thẳng con số. Op-amp: hai quy tắc, so sánh, đệm, nhân lên; giới hạn sát nguồn (LM358 ở 5 V chỉ ra được khoảng 3,5 V). ADC: thước đo có 1.024 vạch nghĩa là gì; lấy mẫu nhanh chậm; nhiễu; hiệu chuẩn.
- **Mạch mẫu:** đo dòng bơm bằng LM358 nhân 10. Với ADC 10 bit ở 5 V, 1 V thành con số khoảng 205 (tự tính).
- **Hỏng, đo thử:** dây đứt cho con số "đẹp mà sai"; que đo ẩm loại hở kim loại bị ăn mòn.
- **Không nói:** transistor khuếch đại (L19); đường I2C (K02); xử lý kết quả (K04).
- **Nguồn khởi đầu:** [TI LM358](https://www.ti.com/lit/ds/symlink/lm358.pdf), [TI TMP102](https://www.ti.com/lit/ds/symlink/tmp102.pdf), Wikipedia [Sensor](https://en.wikipedia.org/wiki/Sensor), [Operational amplifier](https://en.wikipedia.org/wiki/Operational_amplifier), [SparkFun, ADC](https://learn.sparkfun.com/tutorials/analog-to-digital-conversion).

#### P09. Vi điều khiển (40 trang)

- **Trả lời:** vì sao một con chip là đủ để điều khiển? Khác CPU trong máy tính chỗ nào?
- **Mục chính:** sơ đồ khối: lõi, bộ nhớ chương trình, RAM, chân vào ra, bộ định thời, ADC, cổng giao tiếp; bên trong một chân; chân chịu được bao nhiêu dòng; nhịp đồng hồ (thạch anh, hai trang); khởi động lại; chó canh (watchdog); nạp chương trình, bootloader; chế độ ngủ; nhận mặt các họ và cách chọn.
- **Mạch mẫu:** mạch tối thiểu để chip sống: nguồn, tụ, chân khởi động lại, chân nạp, một đèn LED.
- **Hỏng:** cắm tải thẳng vào chân; điện áp vào chân cao hơn nguồn; quên tụ.
- **Không nói:** vòng lấy lệnh–làm–ghi (CHIP, chỉ nhắc một trang); viết chương trình (K03); I2C, SPI (K02).
- **Nguồn khởi đầu:** [Wikipedia, Microcontroller](https://en.wikipedia.org/wiki/Microcontroller), [SparkFun, What is an Arduino](https://learn.sparkfun.com/tutorials/what-is-an-arduino), [TI MSP430G2553](https://www.ti.com/lit/ds/symlink/msp430g2553.pdf) (một datasheet mở được, chỉ để tập cách đọc; thông số của bo phải lấy từ datasheet của đúng con chip trên bo).

#### P10. Tấm PCB (36 trang)

- **Trả lời:** tấm bảng xanh gồm những lớp nào? Bản vẽ thành tấm bảng thật ra sao?
- **Mục chính:** sợi thủy tinh, đồng, lớp phủ xanh, chữ in (mặt cắt); lỗ xuyên và lỗ nối lớp; hai lớp và bốn lớp; bề ngang đường đồng; mặt đất; tản nhiệt bằng đồng; từ sơ đồ đến bố trí đến file đặt làm; hàn tay và hàn lò; linh kiện cắm và dán; kiểm lỗi trước khi đặt.
- **Mạch mẫu:** đặt chỗ các khối của bo tưới cây: cửa vào ở mép, vòng dòng lớn thật ngắn, tụ sát chip, cảm biến xa chỗ nóng.
- **Hỏng, an toàn:** mối hàn nứt, chập do thiếc, đồng bong. Khi hàn: thông gió, rửa tay, coi chừng bỏng.
- **Không nói:** nhiễu ở tần số rất cao; tấm nền trong gói chip (L20).
- **Nguồn khởi đầu:** [SparkFun, PCB Basics](https://learn.sparkfun.com/tutorials/pcb-basics), [Electronics Assembly](https://learn.sparkfun.com/tutorials/electronics-assembly), [Wikipedia, Printed circuit board](https://en.wikipedia.org/wiki/Printed_circuit_board).

### Chặng 2: ghép và điều khiển

#### K01. Đường nguồn trên bo (26 trang)

- **Trả lời:** ai cấp điện cho ai? Vì sao bơm vừa bật thì chip khởi động lại?
- **Mục chính:** cây nguồn; cộng dòng từng nhánh; đường điện quay về đất; tụ tách nguồn đặt sát chip; dòng vọt lúc khởi động; nhánh nào lên điện trước; điểm đo thử.
- **Chạy từng bước:** cắm 12 V → qua cửa vào → 5 V lên → 3,3 V lên → chip thôi giữ khởi động lại → chương trình chạy.
- **Lỗi mẫu:** bơm kéo 12 V sụt xuống, 5 V sụt theo, chip khởi động lại. Cách đo và ba cách sửa.
- **Không nói:** bên trong IC nguồn (P07).
- **Nguồn khởi đầu:** [Wikipedia, Decoupling capacitor](https://en.wikipedia.org/wiki/Decoupling_capacitor), datasheet của P07. Cần tài liệu của hãng về bố trí mặt đất.

#### K02. Các chip nói chuyện với nhau (36 trang)

- **Trả lời:** 0 và 1 đi trên dây ra sao? Vì sao có UART, I2C, SPI mà không chỉ một loại?
- **Mục chính:** mức cao, mức thấp; 5 V gặp 3,3 V; chân chỉ biết kéo xuống và điện trở kéo lên; UART: hai bên hẹn trước tốc độ; I2C: hai dây, gọi theo địa chỉ; SPI: có dây nhịp, dây chọn từng chip; bảng chọn; nhận mặt USB, CAN, PCIe.
- **Chạy từng bước:** vi điều khiển đọc nhiệt độ từ TMP102 qua I2C: gọi tên, đáp lời, gửi hai byte, chào.
- **Lỗi mẫu:** thiếu điện trở kéo lên, quên nối chung đất, sai địa chỉ.
- **Không nói:** sóng không dây (E05); PCIe chi tiết (G05).
- **Nguồn khởi đầu:** SparkFun [Serial](https://learn.sparkfun.com/tutorials/serial-communication), [I2C](https://learn.sparkfun.com/tutorials/i2c), [SPI](https://learn.sparkfun.com/tutorials/serial-peripheral-interface-spi), [Logic Levels](https://learn.sparkfun.com/tutorials/logic-levels), [TI TMP102](https://www.ti.com/lit/ds/symlink/tmp102.pdf).

#### K03. Chương trình ra lệnh (30 trang)

- **Trả lời:** dòng chữ `bật bơm` biến thành 5 V ở chân chip bằng cách nào?
- **Mục chính:** từ chữ thành số; ô nhớ đặc biệt nối thẳng ra chân; vòng lặp chính; chờ mà không đứng yên; bộ định thời; ngắt (có việc gấp thì gọi); nhiều việc cùng lúc; máy trạng thái *chờ, đo, tưới, báo lỗi*; chó canh.
- **Chạy từng bước:** một lần tưới, theo trục thời gian, có cột "chương trình làm gì" và cột "chân chip ra sao".
- **Lỗi mẫu:** chờ quá lâu nên bỏ lỡ nút dừng; nút bấm nảy thành nhiều lần.
- **Không nói:** dạy trọn một ngôn ngữ lập trình; hệ điều hành thời gian thực chỉ nhắc một trang.
- **Nguồn khởi đầu:** Wikipedia [Interrupt](https://en.wikipedia.org/wiki/Interrupt), [Bootloader](https://en.wikipedia.org/wiki/Bootloader). Cần tài liệu Arduino chính thức.

#### K04. Điều khiển có phản hồi (32 trang)

- **Trả lời:** ra lệnh rồi, làm sao biết việc đã xảy ra?
- **Mục chính:** đo, so, quyết, làm, đo lại; hai ngưỡng để khỏi bật tắt liên tục; PWM chỉnh sức bơm; tăng tốc từ từ; phát hiện kẹt, khô nước, đứt dây; khi hỏng thì về trạng thái an toàn; giữ một giá trị bằng PID ở mức ý tưởng.
- **Chạy từng bước:** đất khô → mở bơm → đo dòng → bơm kẹt → ngắt → báo đèn.
- **Lỗi mẫu:** bơm chạy mãi vì chương trình treo. Lớp nào ở phần cứng phải chặn được?
- **Không nói:** mạch MOSFET và cầu H (L19); các loại động cơ (E04).
- **Nguồn khởi đầu:** [SparkFun, PWM](https://learn.sparkfun.com/tutorials/pulse-width-modulation), [TI DRV8871](https://www.ti.com/lit/ds/symlink/drv8871.pdf). Cần nguồn về hai ngưỡng và PID.

#### K05. Đọc và dò lỗi cả bo (36 trang)

- **Trả lời:** gặp một bo lạ thì nhìn từ đâu? Bo chết thì đo gì trước?
- **Mục chính:** đọc sơ đồ trọn bo tưới cây; đi theo đường nguồn, đường tín hiệu, đường lệnh; nhận khối trên ảnh bo thật; sáu bước dò lỗi: nhìn, ngửi, đo chập, đo nguồn, đo nhịp và khởi động lại, đo tín hiệu; chia đôi để tìm; lần cấp điện đầu tiên với nguồn giới hạn dòng.
- **Chạy từng bước:** ba ca bệnh: không lên đèn, lên rồi tắt, chạy nhưng đo sai.
- **An toàn:** chỉ bo thấp áp. Bo nguồn cắm điện lưới, bo có pin phồng: dừng, không tự mở.
- **Không nói:** thay chip bi hàn; sửa điện thoại, sửa nguồn máy tính.
- **Nguồn khởi đầu:** các nguồn của P01–K04. Cần thiết kế mở có giấy phép để lấy sơ đồ và ảnh bo thật.

### Chặng 3: chip AI và CUDA

Phần này đổi nhanh. Mỗi con số trong bài phải ghi tháng năm. Trang NVIDIA không mở được từ phiên này (xem mục 10).

#### G01. AI tính gì, máy nào tính (28 trang)

- **Trả lời:** AI thật ra làm phép tính gì? Vì sao CPU làm được mà vẫn cần GPU?
- **Mục chính:** một nơ-ron là nhân rồi cộng; cả lớp là phép nhân ma trận; các ô tính được cùng lúc; học và dùng khác nhau; CPU: ít người giỏi mọi việc, GPU: rất nhiều người cùng làm một kiểu việc; TPU, NPU: chip chuyên hơn nữa; số ngắn hơn (16 bit, 8 bit) để nhanh và gọn; bộ nhớ là điểm nghẽn.
- **Ví dụ mẫu:** nhân hai ma trận 2×2 bằng tay: 8 phép nhân. Lên 1.000×1.000 là 1 tỉ phép nhân (tự tính). Mô hình 7 tỉ tham số, mỗi số 16 bit, nặng 14 GB; vi điều khiển kiểu Arduino UNO trên bo chỉ có 2 kB RAM (kiểm lại với datasheet).
- **Không nói:** cách huấn luyện mô hình; toán của mạng nơ-ron ngoài nhân và cộng; HBM (L20, L21).
- **Nguồn khởi đầu:** Wikipedia [GPU](https://en.wikipedia.org/wiki/Graphics_processing_unit), [Neural processing unit](https://en.wikipedia.org/wiki/Neural_processing_unit), [Tensor Processing Unit](https://en.wikipedia.org/wiki/Tensor_Processing_Unit), [Matrix multiplication](https://en.wikipedia.org/wiki/Matrix_multiplication), [Transformer](https://en.wikipedia.org/wiki/Transformer_%28deep_learning%29).

#### G02. Bên trong GPU (34 trang)

- **Trả lời:** GPU chia việc cho hàng nghìn bộ tính thế nào? Khi nào chúng ngồi chơi?
- **Mục chính:** từ con chip xuống: nhiều cụm tính (NVIDIA gọi là SM), mỗi cụm nhiều bộ tính; 32 luồng đi cùng nhịp (warp); rẽ nhánh khác nhau thì phải chờ; ba tầng nhớ: riêng, chung trong cụm, chung cả GPU; đổi việc trong lúc chờ bộ nhớ; bộ nhân ma trận chuyên dụng; hai giới hạn: thiếu sức tính hay thiếu đường dữ liệu.
- **Ví dụ mẫu:** cộng hai dãy một triệu số, chia thành nhóm 32. Rồi ví dụ có "nếu… thì…" để thấy phải chờ.
- **Không nói:** cách ghép mảnh chip và HBM (L20); vẽ đồ họa 3D chỉ một trang lịch sử.
- **Nguồn khởi đầu:** Wikipedia [SIMT](https://en.wikipedia.org/wiki/Single_instruction,_multiple_threads), [Hopper](https://en.wikipedia.org/wiki/Hopper_%28microarchitecture%29), [Blackwell](https://en.wikipedia.org/wiki/Blackwell_%28microarchitecture%29).

#### G03. CUDA (34 trang)

- **Trả lời:** CUDA là gì, nằm ở đâu, và người lập trình nghĩ thế nào khi dùng nó?
- **Mục chính:** CUDA không phải con chip, cũng không chỉ là một ngôn ngữ: đó là nền tảng và mô hình lập trình của NVIDIA; các tầng và chỗ đứng của trình điều khiển; kernel là đoạn chương trình chạy trên GPU; chia việc: lưới → khối → luồng; khối khớp với cụm tính thế nào; bốn bước: chép dữ liệu sang, CPU gọi, GPU chạy, chép về; từ mã nguồn đến mã máy; "lõi CUDA" không giống lõi CPU; đường khác: ROCm của AMD, OpenCL.
- **Ví dụ mẫu:** kernel cộng hai dãy số, chừng mười dòng, giải thích từng dòng. Đi theo luồng số 5.
- **Không nói:** cài đặt từng bước, tối ưu (E06); PyTorch (G04).
- **Nguồn khởi đầu:** Wikipedia [CUDA](https://en.wikipedia.org/wiki/CUDA), [SIMT](https://en.wikipedia.org/wiki/Single_instruction,_multiple_threads), [ROCm](https://en.wikipedia.org/wiki/ROCm). Cần tài liệu CUDA của NVIDIA.

Các tầng, từ trên xuống. Đây là hình chính của G03 và G04:

| Tầng | Ví dụ | Là gì |
|---|---|---|
| Ứng dụng | Phần mềm nhận bệnh lá | Phần mềm |
| Khung AI | PyTorch | Phần mềm, không thuộc CUDA |
| Thư viện tính sẵn | cuBLAS (nhân ma trận) | Phần mềm, thuộc nền tảng CUDA |
| Lớp gọi mức cao | Runtime API | Phần mềm, thuộc nền tảng CUDA |
| Lớp gọi mức thấp | Driver API | Phần mềm, thuộc nền tảng CUDA; Runtime API đứng trên nó (đối chiếu lại với tài liệu NVIDIA) |
| Trình điều khiển | Driver NVIDIA | Phần mềm nói chuyện với GPU, trong hệ điều hành |
| Phần cứng | Con GPU và bộ nhớ của nó | Vật thật |

Trình biên dịch `nvcc` đứng bên cạnh, dùng lúc viết chương trình. Người viết có thể vào ở tầng nào cũng được: dùng PyTorch thì không phải tự viết CUDA.

#### G04. Từ PyTorch xuống GPU (32 trang)

- **Trả lời:** viết `C = A @ B` rồi, điều gì xảy ra ở mỗi tầng?
- **Mục chính:** dữ liệu đang ở RAM hay ở bộ nhớ GPU; khung AI chọn thư viện; thư viện gọi kernel; hàng đợi: CPU gửi việc rồi đi tiếp; vì sao đo giờ dễ sai; vì sao chép qua lại làm chậm; học thêm bước tính ngược và sửa số; hết bộ nhớ thì làm gì; chia cho nhiều GPU.
- **Ví dụ mẫu:** đi theo một phép nhân ma trận từ Python xuống bộ tính rồi trở về, theo trục thời gian.
- **Không nói:** dạy PyTorch; kiến trúc của các mô hình AI.
- **Nguồn khởi đầu:** Wikipedia [PyTorch](https://en.wikipedia.org/wiki/PyTorch), [CUDA](https://en.wikipedia.org/wiki/CUDA). Cần tài liệu PyTorch.

#### G05. Card và máy chủ GPU (34 trang)

- **Trả lời:** quanh con chip AI có gì? Có phải vẫn là các linh kiện đã học?
- **Mục chính:** card GPU là một PCB nhiều lớp; đường nguồn: nhiều mạch hạ áp chạy so le; đường dữ liệu: PCIe tới CPU, NVLink giữa các GPU; tản nhiệt; ai ra lệnh cho ai lúc khởi động; từ một card tới một tủ máy; mạng nối các tủ; tiền điện và làm mát.
- **Đối chiếu:** đặt cạnh bo tưới cây. Cùng có cửa vào, hạ áp, tụ sát chip, đo dòng, đo nhiệt. Khác ở cỡ dòng điện: chip ăn 500 W ở 1 V cần 500 A (ví dụ tự đặt).
- **An toàn:** không mở bộ nguồn máy tính.
- **Không nói:** chiplet, HBM (L20); chọn mua card.
- **Nguồn khởi đầu:** Wikipedia [NVLink](https://en.wikipedia.org/wiki/NVLink), [PCI Express](https://en.wikipedia.org/wiki/PCI_Express). **Cần nguồn** cho mạch nguồn của card, số pha, số lớp PCB và công suất.

### Mở rộng

| Bài | Mục chính | Không nói |
|---|---|---|
| E01 Relay, opto, đóng cắt cách ly | Relay, relay bán dẫn, opto, triac; tiếp điểm và tia lửa; khoảng cách an toàn; vì sao phải cách ly. **Phần điện lưới chỉ để hiểu, không có mạch để lắp** | Mạch lái relay (L19) |
| E02 Thạch anh và IC đo thời gian | Tinh thể rung (mặt cắt), tụ hai bên, sai số phần triệu ra số giây mỗi ngày, đồng hồ có pin nuôi, IC 555 | Nhịp bên trong chip (CHIP) |
| E03 Pin lithium và mạch sạc | Bên trong pin, dung lượng, sạc hai giai đoạn, mạch bảo vệ, tính thời gian chạy. **Pin có thể cháy: chỉ dùng pin và mạch sạc có bảo vệ, không tự ghép pin** | IC nguồn chung (P07) |
| E04 Động cơ và mạch lái | DC, bước, servo, không chổi than; IC lái; chọn loại | Cầu H cơ bản (L19) |
| E05 Không dây trên bo | Ăng-ten, Wi-Fi, Bluetooth, LoRa; tầm xa và điện năng; module có sẵn | UART, SPI (K02) |
| E06 Thực hành CUDA | Cài đặt, viết kernel, đo đúng, ba lỗi làm chậm, thử không cần mua card | Lý thuyết (G02, G03) |

Nguồn đã mở được: [Relay](https://en.wikipedia.org/wiki/Relay), [Crystal oscillator](https://en.wikipedia.org/wiki/Crystal_oscillator), [onsemi 4N35](https://www.onsemi.com/pdf/datasheet/4n35-d.pdf), [SparkFun, Battery Technologies](https://learn.sparkfun.com/tutorials/battery-technologies). E04, E05, E06 còn cần nguồn.

## 8. Chủ đề nào thuộc bài nào

Mỗi chủ đề có **một** bài làm chủ. Bài khác nhắc tối đa một trang rồi dẫn link.

| Chủ đề | Bài làm chủ | Bài chỉ nhắc |
|---|---|---|
| Vôn, ampe, ôm, oát; đọc sơ đồ | P01 | L19 (trang ôn riêng) |
| Chất pha, hàng rào P–N | L19 | P05, CHIP |
| Đi-ốt dập vọt áp: vì sao cần | L19 | P04, P05, K04 |
| Các loại đi-ốt | P05 | L19, P06 |
| Van làm công tắc, cầu H | L19 | K04, E04 |
| Relay: cách lái / cấu tạo | L19 / E01 | K04 |
| Ổn áp tuyến tính: nguyên lý mở hé / IC hoàn chỉnh | L19 / P07 | K01 |
| Cổng đảo, NAND | L19 | CHIP |
| Phép cộng, nhớ một bit, vòng lệnh | CHIP | P09, G02 |
| Cát → wafer → in mạch | CHIP | L19, L20 |
| Vỏ chip, dây nối, bi hàn | CHIP | P10, L20 |
| Chiplet, 2.5D, 3D, UCIe | L20 | CHIP, G02 |
| HBM: cấu tạo / các thế hệ | L20 / L21 | G01, G02, G05 |
| RAM, SSD, HDD, CXL | L21 | CHIP, P09, G01 |
| Tụ tách nguồn: vì sao / đặt trên bo | P03 / K01 | P09, P10 |
| Mạch hạ áp đóng cắt | P07 | P04, K01, G05 |
| Bảo vệ cửa vào, tĩnh điện | P06 | L19, CHIP, P10 |
| Op-amp, ADC | P08 | P09, K04 |
| Nhịp đồng hồ: ý nghĩa / linh kiện tạo nhịp | CHIP / E02 | P09 (2 trang, ngoại lệ) |
| Chân vào ra, bộ định thời | P09 | K02, K03 |
| UART, I2C, SPI, đổi mức | K02 | P08, P09 |
| PWM: vì sao mát / dùng trong điều khiển | L19 / K04 | K03 |
| Phép nhân ma trận, CPU so với GPU | G01 | CHIP |
| Cụm tính, warp, các tầng nhớ của GPU | G02 | G03 |
| CUDA, kernel, lưới, khối, luồng | G03 | G04, E06 |
| PyTorch và các tầng phần mềm | G04 | G03 |
| PCIe: làm đường nối SSD / nối GPU | L21 / G05 | K02 |

**Hai ngoại lệ cần bạn biết:** P09 nói về nhịp hai trang, vì bài thạch anh nằm ở phần mở rộng. Bài transistor có ba trang ôn điện trùng với P01, để ai chỉ đọc bài ấy vẫn hiểu.

## 9. Lịch theo đợt

Không ghi ngày. Mỗi đợt một hoặc hai bài, bạn đọc và góp ý xong mới sang đợt sau. Góp ý của đợt trước sửa luôn khuôn của đợt sau.

| Đợt | Bài | Vì sao đặt ở đây | Mốc |
|---|---|---|---|
| 0 | Duyệt dàn ý L19, dàn ý chip và giáo án này | Chưa duyệt thì chưa viết | |
| 1 | P01, rồi L19 | P01 là nền ngắn, đọc trước cho L19 dễ; L19 được nhiều bài cần nhất và là bài thử khuôn "bách khoa toàn thư" | |
| 2 | P02, P03 | Hai linh kiện nhiều nhất trên bo; chốt khuôn bài linh kiện | |
| 3 | P04, P05 | Đủ để hiểu mạch nguồn | **Mốc 1** |
| 4 | CHIP | Một bài lớn, đứng riêng; phải xong trước P09 | |
| 5 | P06, P07 | Cửa vào và khối nguồn của bo | |
| 6 | P08, P09 | Đo được, có bộ não | |
| 7 | P10 | Đặt tất cả lên một tấm | **Mốc 2** |
| 8 | K01, K02 | Đường nguồn, đường tín hiệu | |
| 9 | K03, K04 | Đường lệnh | |
| 10 | K05 | Bài tổng kết hai chặng đầu | **Mốc 3** |
| 11 | G01, G02 | Vì sao cần GPU, bên trong GPU | |
| 12 | G03, G04 | CUDA và các tầng phần mềm | |
| 13 | G05 | Nối hai nửa giáo án | **Mốc 4** |
| 14 trở đi | E01–E06 theo ý bạn | Mỗi đợt một bài | |

- **Mỗi bài qua sáu cổng:** spec và khuôn kiểm → bản nháp → `document-expert` mới đọc thử → pull request, DeepSeek phản biện → làm deck → một `document-expert` mới khác chấm lại bản cuối.
- **Muốn đến CUDA sớm:** sau đợt 1, làm CHIP và G01–G04 rồi quay lại P02. G05 vẫn phải chờ K01.
- **Hai bài cùng đợt** có thể viết song song, trừ khi bài này cần bài kia. P09 cần P08, P05 không cần P04. K04 cần K03, G02 cần G01, G04 cần G03, P03 cần P02: các cặp ấy viết lần lượt.

## 10. Rủi ro và nguồn còn thiếu

| Rủi ro | Cách giảm |
|---|---|
| **Quá dài.** Phần lõi mới đã 668 trang | Trang ★ trong mỗi bài; dừng ở mỗi mốc mà vẫn dùng được |
| **Khuôn hiện tại không vừa.** `viet-de-hieu.md` đặt 22–30 slide, 2.300–4.500 chữ | Cần bạn cho ngoại lệ (quyết định 3) |
| **Bách khoa toàn thư dễ thành danh sách** | Mỗi bài giữ một câu chuyện; bảng tra dồn về cuối |
| **Mạch chỉ kiểm bằng tính toán,** chưa ai lắp | Ghi rõ trong bài; chỉ dùng điện áp thấp; nếu bạn lắp thì sửa theo kết quả đo |
| **GPU, CUDA đổi nhanh** | Bài chính nói cách máy chạy. Số liệu đời máy để một trang có ghi tháng năm |
| **Trang NVIDIA và PyTorch bị mạng của phiên này chặn** | Giáo án tạm dùng Wikipedia. **Chưa mở được mạng thì chưa viết G02–G04** |
| **Datasheet vi điều khiển của Arduino UNO** (hãng Microchip) bị chặn, theo ghi chú khi làm L19 | Như trên, hoặc đổi sang chip có datasheet mở được |
| **Nguồn thứ cấp nhiều** (Wikipedia, SparkFun) | Mỗi bài cần ít nhất một datasheet hoặc tài liệu của hãng cho phần thông số |
| **Hình:** ảnh bo thật, mặt cắt linh kiện | Tìm trên Wikimedia Commons, kiểm giấy phép; không có thì tự vẽ |

### Đã kiểm về CUDA

Mở ngày 2026-12-31, Wikipedia tiếng Anh. Cần đối chiếu lại với tài liệu NVIDIA.

- **CUDA là nền tảng tính toán song song và giao diện lập trình (API)** độc quyền của NVIDIA, ra mắt chính thức năm 2007. Ngoài trình điều khiển và các kernel chạy trên GPU, nền tảng này còn gồm trình biên dịch, thư viện và công cụ. Nguồn: [CUDA](https://en.wikipedia.org/wiki/CUDA).
- **Có hai lớp gọi:** Driver API ở mức thấp và Runtime API ở mức cao hơn. cuBLAS là một trong các thư viện đi kèm. Cùng nguồn.
- **Bốn bước chạy:** chép dữ liệu sang bộ nhớ GPU, CPU khởi động kernel, GPU chạy song song, chép kết quả về. Cùng nguồn.
- **Warp gồm 32 luồng** đi cùng nhịp. Bên AMD tên là wavefront, nguồn ghi 64 luồng. Nguồn: [SIMT](https://en.wikipedia.org/wiki/Single_instruction,_multiple_threads).
- **PyTorch là thư viện học sâu mã nguồn mở.** Nó dùng được GPU NVIDIA có CUDA và cũng hỗ trợ nền tảng khác như ROCm. Nguồn: [PyTorch](https://en.wikipedia.org/wiki/PyTorch). Tôi suy ra: PyTorch đứng trên CUDA, không phải một phần của CUDA.
- **Chỗ dễ nhầm:** tên "driver" chỉ hai thứ, là trình điều khiển GPU và lớp Driver API. Vị trí trong bảng ở G03 là cách vẽ của tôi cho dễ hiểu; phải kiểm với tài liệu NVIDIA.

## 11. Bài đã có, nên sửa gì (chưa sửa)

- **L20:** thêm link sang bài chip ở mục "Nền tảng", khi bài chip xong. Mục HBM giữ nguyên.
- **L21:** thêm link sang bài chip ở chỗ nói ô SRAM, DRAM, NAND. Phần HBM trùng L20 thì có thể rút còn số liệu các thế hệ.
- Hai bài này viết trước `viet-de-hieu.md`, câu dài và nhiều thuật ngữ. Nên cho `document-expert` đọc thử trước đợt 11, vì G01 và G02 cần chúng.

## 12. Bạn cần quyết

1. **Duyệt phần lõi 20 bài mới?** *Đề nghị: duyệt khung, nhưng chỉ chốt chi tiết đến mốc 1. Sau đó xem lại.*
2. **Thứ tự:** linh kiện trước, hay rẽ sớm sang CUDA sau đợt 1? *Đề nghị: linh kiện trước, đúng thứ tự bạn nêu.*
3. **Độ dài mỗi bài:** cho phép 26–42 trang thay vì 22–30? *Đề nghị: có, kèm 8–12 trang ★.*
4. **Chỉ đọc, hay sẽ lắp thật?** *Đề nghị: bài đọc được mà không cần lắp; có danh sách linh kiện cho ai muốn lắp.*
5. **Bộ não của bo:** loại 5 V kiểu Arduino UNO, hay ESP32 (3,3 V, có Wi-Fi)? *Đề nghị: loại 5 V, vì khớp mọi mạch trong bài transistor. Dùng 3,3 V thì phải đổi MOSFET và tính lại.*
6. **Mã bài:** mở tiền tố mới `P`, `K`, `G`, `E`, hay dùng tiếp số `L`? *Đề nghị: mở tiền tố mới (đã mở ngày 2026-12-31, khi bắt đầu viết P01).*
7. **Mở mạng** cho `docs.nvidia.com`, `developer.nvidia.com`, `pytorch.org` trước đợt 11, và trang datasheet của Microchip trước đợt 6? *Đề nghị: có.*
8. **P08 gộp cảm biến, op-amp, ADC** vào một bài 42 trang. Muốn op-amp có bách khoa toàn thư riêng thì tách thành hai. *Đề nghị: gộp trước, nếu bản nháp quá 50 trang thì tách.*
