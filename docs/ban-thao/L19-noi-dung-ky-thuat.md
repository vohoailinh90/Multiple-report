# Nội dung cho tài liệu mới: Transistor từ gốc đến ứng dụng

Tài liệu làm dàn ý, chưa phải bài viết. Quy ước dùng trong file này:

- **[Nguồn X]**: điều nguồn nói, câu gốc nằm ở phụ lục nguồn cuối file. **[Tính]**: tự tính, có phép tính. **[Ví dụ]**: trị số tự đặt để minh họa. **[Chưa có nguồn]**: kiến thức nghề thông dụng nhưng chưa mở được trang làm bằng chứng.
- Chiều dòng điện là chiều quy ước (dương sang âm). Khi nói electron hay lỗ trống thì nói rõ.
- Giữ ba màu của L19 cũ: điều khiển (Base/Gate) cam, Collector/Drain xanh dương, Emitter/Source xanh lục. Thêm: vùng N xanh nhạt, vùng P hồng nhạt, lớp cách điện vàng, vùng nghèo xám gạch chéo.
- Các mạch dưới đây được kiểm bằng phép tính với datasheet, **chưa lắp thật và chưa mô phỏng**.

---

# A. Trả lời thẳng năm câu hỏi

## A1. Chỉ có hai tác dụng bật/tắt và khuếch đại thôi sao?

**Về cách làm việc thì gần như đúng; về công dụng thì không.** Transistor chỉ làm một việc gốc: *một tín hiệu ở chân điều khiển quyết định dòng điện giữa hai chân kia*. Tùy ta cho nó ở nấc nào, có hai kiểu dùng:

1. **Hai đầu mút:** khóa hẳn hoặc mở hết. Đó là *công tắc*. Van hầu như không nóng, vì khóa thì không có dòng, mở hết thì gần như không còn điện áp trên nó.
2. **Ở lưng chừng:** mở nhiều hay ít tùy tín hiệu. Đó là *điều chỉnh liên tục*. Khuếch đại chỉ là một trong nhiều công dụng của kiểu này. Van nóng, vì vừa có dòng vừa có điện áp.

Mọi công dụng khác là một trong hai kiểu đó, cộng thêm linh kiện quanh nó. SparkFun cũng nêu ba trạng thái của van (mở, khóa, chỉnh lưng chừng) và gọi nó là điện trở chỉnh được [SF].

| Vai trò | Quy về | Mạch điều khiển tương ứng | Đưa vào bài? |
|---|---|---|---|
| Công tắc tải (đèn, relay, động cơ) | Hai đầu mút | Đẩy đủ mạnh: dư dòng Base, hoặc đủ áp Gate | Đầy đủ, 4 mạch |
| Cổng logic | Hai đầu mút | Đầu ra cổng trước đẩy Gate cổng sau | Đầy đủ (cổng đảo, NAND) |
| Băm xung (PWM), nguồn xung, ampli lớp D | Hai đầu mút, bật tắt rất nhanh | Mạch kích Gate (gate driver) | PWM: một mục nhỏ. Còn lại: một câu |
| Khuếch đại áp | Lưng chừng | Mạch phân cực giữ điểm nghỉ + tụ ghép | Đầy đủ, 1 mạch |
| Khuếch đại dòng, đệm (emitter follower) | Lưng chừng | Tín hiệu vào Base, tải ở Emitter | Một đoạn, so với mạch trên |
| Nguồn dòng, gương dòng | Lưng chừng | Giữ áp Base cố định, điện trở ở Emitter | Một mạch nhỏ (đèn LED sáng đều) |
| Ổn áp tuyến tính | Lưng chừng, có hồi tiếp | Mạch so sánh đẩy Base/Gate | Một sơ đồ khối và phép tính nhiệt |
| Điện trở chỉnh bằng điện áp | Lưng chừng, vùng áp D–S nhỏ | Áp Gate một chiều | Một câu |
| Công tắc analog (cho tín hiệu đi qua) | Hai đầu mút | Cặp NMOS + PMOS, hai Gate ngược pha | Một đoạn |
| Dao động | Khuếch đại hoặc bật tắt + hồi tiếp | Đầu ra quay về đầu vào | Một mạch: hai đèn nháy |
| Trộn tần (radio) | Lợi dụng tính không thẳng, hoặc bật tắt theo nhịp | Hai tín hiệu cùng vào | Một câu trong bảng |
| Ô nhớ SRAM, DRAM, flash | Hai đầu mút + chỗ giữ điện tích | Đường chọn hàng đẩy Gate | Một bảng; chi tiết sang bài chip |
| Cảm biến ánh sáng, ion (pH) | Tín hiệu điều khiển không phải điện mà là ánh sáng, ion | Ánh sáng thay dòng Base | Phototransistor: một mạch. ISFET: một câu |

Lưu ý để không nói quá: "quy về hai chế độ" là cách sắp xếp cho dễ hiểu. Trộn tần dựa vào độ cong của đặc tuyến, flash dựa vào điện tích bị nhốt: ở đó còn có hiệu ứng khác ngoài "mở và khóa".

**Câu chốt cho bài:** *Một việc gốc (điều khiển dòng), hai kiểu dùng (đầu mút hoặc lưng chừng), rất nhiều công dụng.*

## A2. Có những loại nào?

Ba câu hỏi đủ để tự phân loại gần như mọi transistor:

1. **Đẩy bằng gì?** Dòng qua một tiếp giáp (BJT) hay điện trường (FET).
2. **Hạt nào chở dòng?** Electron (NPN, kênh N) hay lỗ trống (PNP, kênh P). Điều này quyết định *chiều* của mọi thứ.
3. **Không đẩy thì sao?** Khóa sẵn (BJT, MOSFET tăng cường) hay mở sẵn (JFET, MOSFET nghèo).

Các tên còn lại là biến thể: **ghép** (Darlington, IGBT), **đổi dáng** (MOSFET công suất dọc, FinFET, GAA, TFT), **đổi vật liệu** (SiC, GaN), **đổi thứ điều khiển** (phototransistor). Bảng ở phần B.

"Tất cả các loại" theo nghĩa đen là không thể: Wikipedia liệt kê hàng chục biến thể. Đề nghị bài nói thẳng: *trình bày đủ các họ và những loại người dùng thật sự gặp*, và có một dòng kể tên các loại hiếm (HBT, UJT, point-contact, MESFET, ISFET).

## A3. Các mạch ví dụ chạy thế nào?

Có đủ ở mục C9 đến C12, từng bước và có số: công tắc LED, relay, tải lớn, tải phía cao, khuếch đại micro, cầu H, cổng đảo, cổng NAND, và ba kiểu tải của ECU (relay, van/kim phun loại trở cao, kim phun peak-and-hold).

Điều L19 cũ thiếu nhất ở hình "1 van / 4 van / ECU" (slide 17): hình chỉ cho thấy *ghép được*, chưa nói *dòng chạy đâu lúc vừa ngắt*, *vì sao hai van cùng nhánh không được mở cùng lúc*, và *ECU đẩy kim phun khác đẩy relay chỗ nào*.

## A4. Pha chất gì vào silicon?

- **Loại N (dư electron): phốtpho, asen, antimon.** Mỗi nguyên tử có 5 electron ngoài cùng, silicon chỉ cần 4 để liên kết, dư 1 electron chạy được [DOP][EXT].
- **Loại P (thiếu electron, tức có lỗ trống): bo.** Có 3 electron ngoài cùng, thiếu 1. Nhôm, gali, indi cũng là nhóm 3 nhưng ít dùng: nhôm cho lớp P sâu, gali và indi chủ yếu cho cảm biến hồng ngoại [DOP].
- **Nồng độ:** từ khoảng 10¹³ đến 10¹⁸ nguyên tử/cm³, trong khi silicon có khoảng 5×10²² nguyên tử/cm³ [DOP]. Pha nhẹ là cỡ 1 trên 100 triệu, pha đậm là cỡ 1 trên 10 nghìn [DOP].
- **Hiệu quả:** chỉ 1 trên 100 triệu đã làm silicon dẫn điện tốt hơn khoảng **30.000 lần** [Tính, C3].
- **Cách pha:** nung trong khí chứa chất pha (khuếch tán, khoảng 1200 °C), hoặc bắn ion vào bề mặt rồi nung lại (cấy ion) [DOP][ION].

## A5. Transistor và chip

**Chip là một mẩu silicon trên đó rất nhiều transistor được chế tạo cùng lúc và nối dây sẵn với nhau** [IC]. Transistor rời trên bàn và transistor trong chip làm cùng một việc; khác ở cỡ, ở dòng chịu được, và ở chỗ không ai lắp từng con.

**Đề nghị: tách một bài riêng về chip.** Trong bài transistor chỉ giữ một chương 4–5 trang trả lời đúng một câu hỏi: *từ một cái van, làm sao ra được máy tính?* (cổng đảo → NAND → ô nhớ → chip, và "3 nm" nghĩa là gì). Quy trình chế tạo, FinFET/GAA kỹ, bộ nhớ, nhiệt của chip, đóng gói, thiết kế chip chuyển sang bài mới. Lý do: mỗi chủ đề ấy cần khái niệm riêng, và không cần chúng để hiểu transistor. Dàn ý ở phần E.

---

# B. Bảng phân loại

## B1. Cây phân loại (đề nghị vẽ thành một trang)

```text
Transistor
├─ BJT (đẩy bằng dòng Base, hai loại hạt cùng tham gia)
│   ├─ NPN ─┬─ Darlington (2 NPN ghép)
│   ├─ PNP  └─ Phototransistor (ánh sáng thay dòng Base)
├─ FET (đẩy bằng điện trường, một loại hạt chở dòng)
│   ├─ JFET: kênh N, kênh P  (mở sẵn)
│   ├─ MOSFET
│   │   ├─ tăng cường: kênh N, kênh P  (khóa sẵn) ← gặp nhiều nhất
│   │   ├─ nghèo: kênh N, kênh P  (mở sẵn)
│   │   ├─ theo dáng: phẳng ngang / công suất dọc / FinFET / GAA / TFT
│   │   └─ theo vật liệu: Si / SiC
│   └─ HEMT (GaN): kênh nằm ở mặt tiếp giáp hai vật liệu
└─ Lai: IGBT = Gate của MOSFET + thân của BJT
```

Phototransistor cũng có loại FET [PD]; hình ghi "thường là BJT".

## B2. Mức trình bày và so sánh nhanh

Mức: **Đủ** = đủ khuôn 8 ý (ký hiệu, mặt cắt, bên trong, bật tắt, đường dòng, mạch mẫu, mạnh yếu, dùng ở đâu). **Gọn** = một trang: hình mặt cắt + khác gì con gốc + mạch + dùng ở đâu. **Đoạn** = vài câu.

| Loại | Mức | Không đẩy thì | Muốn bật | Dòng chính | Mặt cắt khác ở đâu | Mã ví dụ đã xem datasheet | Dùng khi |
|---|---|---|---|---|---|---|---|
| NPN | Đủ | Khóa | Base cao hơn Emitter ~0,7 V **và** cấp dòng Base | C → E | N–P–N, Base mỏng | 2N3904, P2N2222A | Tải nhỏ, khuếch đại |
| PNP | Đủ (đi nhanh, soi gương NPN) | Khóa | Base thấp hơn Emitter ~0,7 V, rút dòng ra khỏi Base | E → C | P–N–P | 2N3906 | Tải nhỏ phía cao, cặp với NPN |
| Darlington | Gọn | Khóa | ~1,3 V trở lên, dòng Base rất nhỏ | C → E | Hai NPN chung Collector | TIP120, ULN2003A | Bo mạch yếu đẩy relay, động cơ bước |
| MOSFET N tăng cường | Đủ | Khóa | Gate cao hơn Source, đủ mức ghi R_DS(on) | D → S | Nền P, hai vùng N, Gate cách điện | BSS138, NDS7002A | Công tắc mặc định |
| MOSFET P tăng cường | Đủ (soi gương) | Khóa | Gate thấp hơn Source | S → D | Nền N, hai vùng P | FQP27P06, NTR4171P, BSS84 | Công tắc phía cao |
| MOSFET công suất dọc | Đủ, đi liền sau N | Khóa | Như trên | D (đáy) → S (mặt trên) | Drain ở đáy, rất nhiều ô song song, có đi-ốt thân | FQP30N06L | Dòng ampe trở lên, thường dưới 200 V |
| MOSFET nghèo | Đoạn | **Mở** | Muốn *khóa* thì Gate âm (kênh N) | D → S | Có sẵn kênh dưới Gate | Chưa có datasheet | Mạch khởi động, nguồn dòng |
| JFET N, P | Gọn | **Mở** | Muốn *khóa* thì phân cực ngược Gate | N: D → S; P: S → D | Gate là tiếp giáp p–n kẹp kênh | MMBFJ201, J111, 2N5457 | Đầu vào trở kháng cao, micro, đàn |
| IGBT | Đủ | Khóa | Gate ~15 V (loại đánh lửa: 4–5 V) | C (đáy) → E | Như MOSFET dọc, đáy đổi thành P⁺ | FGH40N60SMD, FGD3245G2-F085 | Hàng trăm vôn, dòng lớn, đánh lửa |
| SiC MOSFET | Gọn | Khóa | Gate ~+18 đến +20 V, tắt bằng áp âm | D → S | Như MOSFET dọc, vật liệu SiC | NTH4L040N120SC1 | 650–1700 V, nhanh |
| GaN HEMT | Gọn | Tùy loại | Theo từng loại, thường có mạch kích sẵn | D → S | Nằm ngang, kênh là lớp electron giữa GaN và AlGaN | LMG3410R070 | Sạc nhanh nhỏ gọn, tần số cao |
| Phototransistor | Gọn | Khóa khi tối | Chiếu sáng | C → E | NPN, vỏ trong, tiếp giáp B–C rộng đón sáng | QSD123 | Cảm biến, cách ly quang |
| FinFET, GAA | Đoạn + hình | Khóa | Như MOSFET | D → S | Gate ôm 3 mặt hoặc 4 mặt kênh | (trong chip) | Chip hiện đại |
| TFT | Đoạn | Thường khóa | Như MOSFET | D → S | Màng mỏng trên kính | (trong màn hình) | Màn hình LCD, OLED |
| Cổng nổi (flash) | Đoạn, để bài chip | Tùy điện tích đã nhốt | – | – | Thêm một Gate bị bọc kín | – | Bộ nhớ |

Về "dùng FET dưới 200 V": MOSFET công suất là công tắc điện áp thấp (dưới 200 V) được dùng nhiều nhất [PMOS].

## B3. Mạch điều khiển khác nhau thế nào (bảng trung tâm của câu 2)

| | Nguồn đẩy phải cấp | Linh kiện bắt buộc | Muốn tắt nhanh | Lỗi đặc trưng |
|---|---|---|---|---|
| BJT | **Dòng liên tục** suốt lúc bật | Điện trở Base | Kéo Base về đất | Quên điện trở; thiếu dòng Base nên mở hé |
| Darlington | Dòng rất nhỏ, áp ~1,3–2,5 V | Điện trở Base; điện trở B–E của con sau | Chậm | Tưởng sụt áp nhỏ: thật ra tới 2 V ở 3 A |
| MOSFET | **Xung dòng** lúc chuyển, sau đó gần bằng 0 | Điện trở Gate nhỏ, điện trở kéo về Source | Rút điện tích nhanh | Gate thả hở; áp Gate thiếu |
| JFET N | Áp âm so với Source | Điện trở Gate lớn xuống đất, điện trở Source | – | Tưởng để hở là tắt |
| IGBT | Như MOSFET nhưng ~15 V | Mạch kích, đi-ốt song song ngược | Có "đuôi" dòng | Dùng áp Gate 5 V cho loại 15 V |
| SiC | +20 V bật, −5 V tắt | Mạch kích riêng | Nhanh | Thay thẳng vào chỗ của MOSFET silicon |
| Phototransistor | Ánh sáng | Điện trở tải | Chậm (micro giây) | Bị đèn phòng làm nhiễu |

---

# C. Nội dung đề xuất theo mục

Thứ tự dưới đây là thứ tự phụ thuộc kiến thức: mục sau chỉ dùng điều mục trước đã giải thích. `document-expert` có thể sắp lại, nhưng **không nên đưa mạch lên trước mục C7** (ba vùng làm việc và nhiệt).

## C1. Transistor trong một trang

**Câu hỏi:** nó là gì, làm được mấy việc?

**Ý chính**
- Chuyện mở đầu: bo mạch hẹn giờ không kéo nổi máy bơm (giữ chuyện của Minh).
- Ba chân: điều khiển, vào, ra. Một việc gốc, hai kiểu dùng (A1).
- Nó không sinh ra điện. Năng lượng của tải lấy từ nguồn.
- Giới hạn của phép so sánh cái van, nói ngay: van nước phải *vặn bằng tay*, còn ở đây *điện điều khiển điện*, không có bộ phận chuyển động; và van này *chỉ có một chiều dùng bình thường*.

**Hình 1.** Trái: thanh trượt từ "khóa" đến "mở hết"; hai đầu mút tô vàng, nhãn CÔNG TẮC; đoạn giữa tô cam, nhãn ĐIỀU CHỈNH LIÊN TỤC. Từ mỗi vùng tỏa ra các công dụng ở bảng A1.

**Nguồn:** [TR], [SF].

## C2. Đủ điện để đọc tiếp

**Câu hỏi:** cần biết gì trước khi xem mạch?

- Điện áp (V), dòng điện (A), điện trở (Ω). U = I × R. Công suất P = U × I, tính bằng oát, chính là nhiệt nếu linh kiện không làm việc gì khác.
- **Điện áp luôn là hiệu giữa hai điểm.** "Gate 5 V" vô nghĩa nếu không nói so với đâu. Viết V_GS là Gate so với Source. Không nắm ý này thì không hiểu được PNP, kênh P và mạch phía cao.
- **Đất (GND)** là điểm gốc 0 V; hai mạch muốn ra lệnh cho nhau phải chung đất.
- Tải: đèn (điện trở), relay/động cơ/van (cuộn dây).
- Đọc một hình mạch: + ở trên, đất ở dưới, dòng chảy từ trên xuống.

**Hình 2.** Ba điểm 12 V, 5 V, 0 V trên một thang; hai mũi tên đo cho thấy cùng điểm 5 V là "+5 V so với đất" và "−7 V so với 12 V". Hình này dùng lại ở PNP và kênh P.

**Nguồn:** chưa tải trang riêng cho định luật Ohm; SparkFun có trang "Voltage, Current, Resistance, and Ohm's Law" (được [SF] dẫn), cần mở khi viết bài.

## C3. Silicon và chất pha

**Câu hỏi:** pha gì, bao nhiêu, vì sao pha chút xíu lại đổi hẳn khả năng dẫn điện?

**Chuỗi nguyên nhân**
1. Mỗi nguyên tử silicon có 4 electron ngoài cùng, nắm tay 4 nguyên tử bên cạnh. Electron nào cũng bận, nên silicon tinh khiết dẫn kém.
2. Nhiệt làm một số rất ít liên kết đứt: khoảng 10¹⁰ electron tự do mỗi cm³ [DOP], so với 5×10²² nguyên tử.
3. Thay một nguyên tử silicon bằng **phốtpho** (5 electron): bốn cái nắm tay, cái thứ năm gần như tự do. → loại N.
4. Thay bằng **bo** (3 electron): thiếu một tay nắm. Electron bên cạnh nhảy sang lấp, để lại chỗ trống mới. Chỗ trống dịch đi như một hạt dương → **lỗ trống** (hole), loại P.
5. Miếng silicon loại N hay P **vẫn trung hòa điện**: electron dư được cân bằng bởi hạt nhân phốtpho. (Chỗ rất hay hiểu lầm.)

**Phép tính [Tính]** độ dẫn σ = q × n × μ, dùng q = 1,6×10⁻¹⁹ C, độ linh động electron 1400 và lỗ trống 600 cm²/Vs [SIC]:
- Tinh khiết: 1,6×10⁻¹⁹ × 1,08×10¹⁰ × (1400 + 600) → điện trở suất ≈ 290.000 Ω·cm.
- Pha phốtpho 1 trên 100 triệu: n = 5×10²² / 10⁸ = 5×10¹⁴/cm³ → ≈ 9 Ω·cm.
- Tỉ lệ ≈ **32.000 lần**. Ước lượng: coi mọi nguyên tử phốtpho đều nhả electron và độ linh động không đổi. Hai nguồn cho độ linh động lỗ trống khác nhau (600 [SIC], 450 [MOB]); kết luận "khoảng ba chục nghìn lần" không đổi.

| Chất pha | Nhóm | Tạo loại | Vì sao chọn | 
|---|---|---|---|
| Bo (B) | 3 | P | Chất P chính của ngành; dễ kiểm soát độ sâu |
| Phốtpho (P) | 5 | N | Thấm nhanh, hợp pha cả khối hoặc tạo giếng |
| Asen (As) | 5 | N | Thấm chậm (khoảng một phần mười phốtpho, bo), hợp chỗ cần đứng yên |
| Antimon (Sb) | 5 | N | Thấm chậm như asen, dùng cho lớp chôn |
| Nhôm, gali, indi | 3 | P | Ít dùng: lớp P sâu; cảm biến hồng ngoại |

Cả bảng: [DOP]. Nhắc: "P" là ký hiệu phốtpho nhưng phốtpho tạo loại **N**. Đây là chỗ nhầm số một.

**Ký hiệu N⁺, N⁻:** dấu cộng là pha đậm, dấu trừ là pha nhẹ, không phải điện tích. Cần cho mọi mặt cắt phía sau.

**Cách pha:** khuếch tán (lò ~1200 °C) và cấy ion (bắn ion 10–500 keV rồi nung để sửa tinh thể và kích hoạt) [DOP][ION]. Che chỗ không muốn pha bằng khuôn in ánh sáng.

**Hình 3.** Ba ô lưới silicon 3×3: (a) tinh khiết; (b) giữa là P màu xanh, một electron rời ra; (c) giữa là B màu hồng, một vòng tròn trống, hai mũi tên ngược chiều: electron nhảy sang trái, lỗ trống dịch sang phải. Ghi "lưới thật là ba chiều".
**Hình 4.** Thang nồng độ: 1/100 triệu ("một hạt trong ... ") đến 1/10 nghìn. Có thể ví: dân số Việt Nam khoảng 100 triệu, pha nhẹ là *một người lạ trong cả nước* [Ví dụ; nếu dùng cần nguồn dân số].

## C4. Tiếp giáp p–n: cửa một chiều

**Câu hỏi:** đặt P cạnh N thì có gì mà cả ngành phải dựa vào?

1. Electron bên N và lỗ trống bên P tràn sang nhau ở sát ranh giới rồi triệt nhau. Vùng đó hết hạt chạy được: **vùng nghèo** (depletion region) [PN].
2. Còn lại các nguyên tử pha đứng yên mang điện, tạo rào điện, chặn không cho tràn thêm.
3. **Cộng vào P (thuận):** rào hạ, dòng chạy. Với silicon khoảng 0,6–0,7 V.
4. **Cộng vào N (ngược):** vùng nghèo rộng ra, hầu như không có dòng. Áp ngược quá lớn thì đánh thủng.
5. Đó chính là **đi-ốt**. Cũng là: đi-ốt thân của MOSFET, tiếp giáp B–E của BJT, Gate của JFET.

**Nối sang transistor:** *BJT hạ rào bằng tiếp giáp; JFET dùng vùng nghèo nở ra để bóp kênh; MOSFET dùng điện trường tạo ra kênh mới.* Ba họ, ba cách dùng cùng một hiện tượng. Đây là câu xương sống nên giữ.

**Hình 5.** Ba khung P|N: không điện, thuận (vùng nghèo hẹp, dòng P→N), ngược (vùng nghèo rộng, không dòng).

## C5. BJT

### C5a. NPN (đủ khuôn)

- **Ký hiệu:** mũi tên ở Emitter chỉ ra ngoài, cùng chiều dòng [SF].
- **Bên trong:** Emitter pha đậm (N⁺), Base **rất mỏng** pha vừa, Collector pha nhẹ, dày. Pha ba miền khác nhau nên C và E **không đổi chỗ được** [BJT].
- **Khóa:** Base = Emitter. Rào B–E còn nguyên. Tiếp giáp B–C bị phân cực ngược nên chặn điện áp nguồn. (Chính *tiếp giáp B–C* chặn, không phải "lớp giữa".)
- **Bật, từng bước:**
  1. Base cao hơn Emitter ~0,65 V, rào B–E hạ.
  2. Electron từ Emitter tràn vào Base. Đây là phần lớn dòng.
  3. Base mỏng, ít lỗ trống: đa số electron chưa kịp gặp lỗ trống đã đi hết bề dày.
  4. Tới sát B–C, điện trường ở đó cuốn chúng sang Collector.
  5. Số ít bị giữ lại ở Base phải được bù: đó là dòng Base. Khoảng 1 trên 100.
- **Vì sao dòng nhỏ kéo theo dòng lớn?** Vì tỉ lệ "bị giữ / đi lọt" gần như cố định theo cấu tạo. I_C ≈ β × I_B.
- **Dòng hay áp điều khiển?** Cả hai cách nhìn đều dùng được và liên hệ với nhau qua đường cong B–E; kỹ sư tính khuếch đại thường ưa cách nhìn điện áp, làm công tắc thì tính dòng [BJT].
- **Đường dòng quy ước:** C → E và B → E. Electron đi ngược lại, E → C.
- **β không cố định.** 2N3904: tối thiểu 40 ở 0,1 mA; 70 ở 1 mA; 100–300 ở 10 mA; 60 ở 50 mA; 30 ở 100 mA [2N3904].
- **Mạch mẫu:** C9a, C9b. **Mạnh:** rẻ, dễ. **Yếu:** tốn dòng Base, sụt áp V_CE(sat), chậm khi tắt từ bão hòa.
- **Giới hạn hay quên:** B–E chỉ chịu áp ngược 6 V (2N3904).

**Hình 6. Mặt cắt NPN** (chưa có trong L19 cũ): khối Collector N⁻ lớn, tiếp xúc ở đáy; giếng P nông phía trên là Base; bên trong giếng P là ô N⁺ nhỏ là Emitter. Tiếp xúc B và E ở mặt trên. Mũi tên electron đậm từ E xuống xuyên lớp P mỏng tới C; một nhánh mảnh dừng ở Base. Mũi tên dòng quy ước riêng, ngược chiều. Ghi: sơ đồ rút gọn, bề dày Base phóng to.
**Hình 7.** Đồ thị β tối thiểu theo dòng (5 điểm ở trên) để thấy nó rơi ở dòng lớn.

### C5b. PNP (soi gương)

Đổi N↔P, đổi mọi chiều, lỗ trống chở dòng. Điều duy nhất phải nhớ: **mọi điện áp tính từ Emitter, mà Emitter thường ở nguồn dương**. "Kéo Base xuống" nghĩa là thấp hơn Emitter 0,7 V, không phải về 0 V. Mã: 2N3906 (200 mA, 40 V, β tối thiểu 100 ở 10 mA) [2N3906].
**Hình 8.** NPN và PNP soi gương, có thang điện áp của Hình 2.

### C5c. Darlington (gọn)

Emitter con thứ nhất đẩy Base con thứ hai. β nhân nhau: 1000 trở lên [DAR]. Giá phải trả: cần khoảng 1,3 V ở Base, và sụt áp khi mở cao hơn con đơn khoảng 0,65 V vì con sau không bão hòa hẳn được [DAR].
Số thật TIP120: ở 3 A chỉ cần 12 mA Base, nhưng V_CE(sat) tối đa 2,0 V [TIP120] → 3 × 2 = **6 W**. FQP30N06L ở 3 A: 3² × 0,045 = **0,41 W** [Tính]. Đây là lý do MOSFET thay nó ở dòng ampe.
Gặp ở: ULN2003A, 7 cặp Darlington có sẵn điện trở và đi-ốt, vào thẳng từ bo 5 V, đẩy relay [ULN].

## C6. FET

### C6a. MOSFET kênh N tăng cường (đủ khuôn)

- **Ký hiệu:** Gate tách rời (cách điện); kênh vẽ **đứt** = khóa sẵn. Có **hai lối vẽ mũi tên**, và chúng *ngược nhau*:
  - mũi tên ở chân **thân (body)**: kênh N chỉ **vào** (luôn từ P sang N);
  - mũi tên ở chân **Source**: kênh N chỉ **ra** (theo chiều dòng, giống NPN) [MOS].
  Bài phải vẽ cả hai cạnh nhau. L19 cũ trộn hai lối này (xem G).
- **Bên trong:** nền P, hai ô N⁺, lớp cách điện, Gate. Thực ra có **bốn** cực; cực thân thường nối sẵn với Source trong linh kiện rời [MOS].
- **Khóa:** giữa hai ô N là P: hai tiếp giáp quay lưng vào nhau, một cái luôn ngược.
- **Bật, từng bước:**
  1. Gate dương: đẩy lỗ trống ra xa lớp oxit, để lại vùng nghèo.
  2. Dương hơn nữa: electron tụ sát mặt oxit. Trong linh kiện, **nguồn electron chủ yếu là hai ô N⁺ ngay cạnh**, không phải moi từ nền P (nền P có rất ít electron).
  3. Quá **ngưỡng** V_th: lớp electron nối liền hai ô N, gọi là lớp đảo hay kênh. *Mới bắt đầu dẫn.*
  4. Tăng nữa: kênh dày hơn, điện trở nhỏ hơn. R_DS(on) chỉ đúng ở V_GS ghi trong datasheet.
- **Đường dòng:** quy ước D → S; electron S → D.
- **Gate là một cái tụ.** Không tốn dòng khi đứng yên, nhưng phải nạp và xả. Hệ quả: **để hở Gate thì van giữ nguyên trạng thái cũ hoặc bật lung tung**, không tự tắt.
- Số thật FQP30N06L: V_th 1,0–2,5 V (đo ở 0,25 mA!); R_DS(on) tối đa 0,045 Ω ở 5 V, 0,035 Ω ở 10 V; điện tích Gate 15 nC; Gate tối đa ±20 V [FQP30].

**Hình 9 (sửa hình slide 12 cũ):** ba khung liên tiếp cho kênh N: V_GS = 0; dưới ngưỡng (vùng nghèo); trên ngưỡng (kênh). Vẽ vùng nghèo quanh hai ô N; mũi tên electron đi **từ ô N⁺ Source vào kênh**, không phải thẳng từ nền P lên; thêm cực thân nối Source; thêm mũi tên dòng D → S và mũi tên electron S → D.
**Hình 10.** Hai lối vẽ mũi tên, cho cả N và P.

### C6b. MOSFET kênh P

Soi gương: nền N, ô P⁺, lỗ trống chở dòng, V_GS âm, dòng S → D. Kém hơn kênh N cùng cỡ vì lỗ trống chậm hơn: H-bridge dùng toàn kênh N vì điện trở mở của kênh N thường chỉ bằng một phần ba kênh P [HB]. Số thật: hai con cùng 60 V, FQP27P06 0,07 Ω ở −10 V [FQP27], FQP30N06L 0,035 Ω ở 10 V. (Hai con khác nhau nhiều điểm, chỉ minh họa.)
Vậy vì sao vẫn dùng kênh P? Vì ở phía cao, điều khiển dễ hơn nhiều (C9d).

### C6c. MOSFET công suất: xoay dọc

- Muốn dòng lớn phải có kênh **rộng**; muốn chịu áp cao phải có lớp **dày, pha nhẹ**. Làm nằm ngang thì tốn diện tích. Nên Drain đưa xuống đáy, dòng chạy dọc, và mặt trên có rất nhiều ô nhỏ song song [PMOS].
- Áp chịu được do lớp N⁻ quyết định; dòng do tổng bề rộng kênh quyết định [PMOS].
- **Đi-ốt thân** sinh ra từ cấu tạo (thân P với Drain N), không tháo được. Hệ quả: nối ngược thì luôn dẫn; muốn chặn hai chiều phải ghép hai con quay lưng.
- Vì Drain ở đáy nên tấm kim loại của TO-220 thường là Drain.

**Hình 11. Mặt cắt dọc:** từ trên xuống: kim loại Source; Gate chôn trong oxit; hai thân P có ô N⁺ bên trong; lớp N⁻ dày; đế N⁺; kim loại Drain. Mũi tên dòng quy ước từ đáy lên, rẽ ngang qua kênh dưới Gate, vào Source. Vẽ mờ ký hiệu đi-ốt thân: anode ở Source, cathode ở Drain.

### C6d. MOSFET nghèo và JFET: loại mở sẵn

- **MOSFET nghèo:** có sẵn kênh. Loại N ngưỡng có thể khoảng −3 V: kéo Gate xuống −3 V mới tắt [DEP]. Ký hiệu: vạch kênh vẽ **liền**. Một đoạn.
- **JFET kênh N:** Gate là vùng P kẹp hai bên một thanh N. V_GS = 0: vùng nghèo hẹp, dẫn. Gate âm: vùng nghèo nở, bóp kênh, đến khi đứt hẳn [JFET]. **Không được để Gate dương quá ~0,6 V** vì tiếp giáp sẽ dẫn.
- JFET kênh P: đổi mọi dấu. Một câu.
- Điểm yếu lớn: thông số tản rộng. MMBFJ201: I_DSS từ 0,2 đến 1,0 mA; áp tắt −0,3 đến −1,5 V [J201]. Mạch phải chịu được khoảng đó.
- Mạch mẫu: tiền khuếch đại đàn/micro, C10d. Làm công tắc: J111 ≤ 30 Ω khi V_GS = 0, muốn tắt chắc cần quá −10 V [J111], nên bo 5 V không điều khiển thẳng được.

**Hình 12.** Ba khung bóp ống của L19 cũ (slide 13) tốt, giữ lại; thêm vùng P ở hai bên và ghi "vùng nghèo", bỏ cách vẽ cục cam như vật lạ.

## C7. Ba vùng làm việc, và vì sao "mở hé" thì nóng

**Câu hỏi:** khi nào nó là công tắc, khi nào là bộ khuếch đại, vì sao có con cháy, con mát?

| | BJT gọi là | MOSFET gọi là |
|---|---|---|
| Khóa | Cutoff (ngắt) | Cutoff |
| Lưng chừng: dòng do chân điều khiển quyết định | **Active** (tích cực) | **Saturation** (bão hòa) |
| Mở hết: dòng do tải quyết định | **Saturation** (bão hòa) | Ohmic / triode / tuyến tính |

"Bão hòa" của hai họ **ngược nghĩa nhau**. Đề nghị phần chính chỉ dùng *khóa, mở hé, mở hết*, và để bảng này làm bảng tra.

**Cách nghĩ khi mở hết:** đừng hỏi "transistor cho qua bao nhiêu", mà hỏi "tải đòi bao nhiêu". Đèn đòi 13 mA thì chỉ có 13 mA, dù con van chịu được 32 A.

**Phép tính nhiệt [Tính]**, tải 12 V 2 A (6 Ω), muốn còn nửa điện áp:
- Mở hé: dòng 1 A, van gánh 6 V → 6 W, bằng công suất tải nhận. Phải có tản nhiệt.
- Bật tắt nhanh (PWM) nửa thời gian: lúc mở 2² × 0,045 = 0,18 W, tính trung bình 0,09 W (chưa kể tổn hao lúc chuyển). Lưu ý hai cách không cho cùng công suất vào điện trở; với động cơ điện áp trung bình mới là thứ quyết định tốc độ.

**Từ oát ra độ:** nhiệt độ bên trong = nhiệt độ phòng + P × nhiệt trở. FQP30N06L không tản nhiệt 62,5 °C/W, tối đa 175 °C [FQP30]:
- 1 A: 0,045 W → nóng thêm ~3 °C.
- 5 A: 25 × 0,045 = 1,1 W → thêm 70 °C. Nhưng nóng lên thì R_DS(on) tăng: đồ thị Hình 8 của datasheet cho khoảng 1,6 lần ở 100 °C, khoảng 2 lần ở 150 °C. Tính lại với 2 lần: 2,25 W → 25 + 141 = **166 °C, sát giới hạn**. Vậy "32 A" trên bìa chỉ đúng khi vỏ giữ ở 25 °C.

**Vùng làm việc an toàn (SOA):** đồ thị cho biết cặp áp–dòng nào chịu được [SOA]. Một câu và một hình rút gọn.

**Hình 13.** Trục ngang mức đẩy, trục dọc nhiệt trên van: thấp ở hai đầu, phồng ở giữa. Với tải điện trở, đỉnh ở đúng nửa điện áp.
**Hình 14.** "Đường tải": tải và van chia nhau 12 V, ba cột chồng cho khóa (12/0), hé (6/6), mở hết (≈0/12).

## C8. So sánh và chọn loại

Bảng B2, B3 cộng cây quyết định:
1. Tải dưới ~100 mA, chỉ cần bật tắt → NPN nhỏ hoặc MOSFET nhỏ.
2. Từ trăm mA đến hàng chục A, dưới ~200 V → MOSFET N, đặt phía thấp.
3. Tải bắt buộc một đầu nối đất → phía cao, MOSFET P + NPN đổi mức, hoặc IC công tắc phía cao.
4. Hàng trăm vôn, dòng lớn, tần số vừa → IGBT. Cao áp mà cần nhanh → SiC. Vài trăm vôn, cần nhỏ gọn → GaN.
5. Tín hiệu yếu từ nguồn trở kháng cao → JFET hoặc IC khuếch đại.

Nêu thật: ngày nay việc khuếch đại tín hiệu nhỏ thường giao cho IC khuếch đại thuật toán; học mạch một con để *hiểu*. [Chưa có nguồn]

Đặt mục này **sau** các mạch (trước chương chip) thì người đọc có đủ vốn để dùng.

## C9. Mạch công tắc

Mỗi mạch trình bày bốn khung: *khóa → vừa bật → đang mở → vừa tắt*. Khung thứ tư là chỗ L19 cũ thiếu.

### C9a. Bật một đèn LED (NPN, phía thấp)

Nguồn 5 V; LED đỏ rơi 2,0 V [Ví dụ]; R_LED 220 Ω; 2N3904; R_Base 2,2 kΩ; tín hiệu 0/5 V.
- Tắt: Base 0 V. Không dòng nào. LED tắt, chân Collector gần 5 V.
- Bật: dòng Base = (5 − 0,85) / 2200 = 1,9 mA (0,85 V là V_BE(sat) lớn nhất ở 10 mA). Dòng LED = (5 − 2,0 − 0,2) / 220 = **12,7 mA**.
- Đủ đẩy không? 12,7 / 1,9 ≈ 6,7 lần. Datasheet bảo đảm V_CE(sat) ≤ 0,2 V ở 10 mA khi dòng Base bằng 1/10 dòng Collector [2N3904]; ở đây dòng Base còn dư hơn mức ấy → mở hết.
- Tín hiệu 3,3 V: 1,1 mA, tỉ lệ ~11 lần: vẫn được, vì β tối thiểu ở 10 mA là 100, chỉ là sát mức thử 10 lần.
- Sai thì sao: bỏ R_Base → dòng Base chỉ bị chân bo mạch chặn, hỏng một trong hai. Bỏ R_LED → LED cháy.
- Công suất van: 0,0127 × 0,2 ≈ 2,5 mW.

### C9b. Đóng relay 12 V bằng bo 5 V (NPN + đi-ốt)

Cuộn relay 400 Ω [Ví dụ] → 12 / 400 = 30 mA. 2N3904, R_Base 1 kΩ, đi-ốt 1N4001 song song cuộn dây, **vạch trắng (cathode) về phía +12 V**.
- Dòng Base = (5 − 0,95) / 1000 = 4,05 mA → tỉ lệ 7,4 lần; β tối thiểu ở 50 mA là 60 → dư nhiều.
- Vì sao bo 5 V tắt được tải 12 V? Vì Emitter ở đất, Base chỉ so với đất. (Đối chiếu PNP ở C9d.)
- **Vừa tắt:** dòng trong cuộn dây không dừng ngay được. Không có lối đi, nó đẩy điện áp Collector vọt lên. Phép đo trên Wikipedia: nguồn 24 V, vọt cỡ 300 V [FLY]; 2N3904 chỉ chịu 40 V. Có đi-ốt: dòng 30 mA chạy vòng cuộn dây → đi-ốt → cuộn dây rồi tắt dần, Collector chỉ lên ~12,7 V.
- Giá phải trả: đi-ốt làm relay nhả chậm hơn [FLY]. Dẫn sang kim phun.
- Lúc van mở, đi-ốt bị phân cực ngược, không dẫn. Lắp ngược đi-ốt = chập nguồn khi bật.

### C9c. Động cơ 12 V 2 A (MOSFET N, phía thấp)

FQP30N06L; điện trở Gate 220 Ω; điện trở kéo Gate–Source 100 kΩ; đi-ốt chịu được dòng động cơ (1N4001 chỉ 1 A trung bình [1N4001], nên với 2 A phải chọn đi-ốt lớn hơn, nhất là khi PWM).
- Bật: Gate 5 V so với Source → R_DS(on) ≤ 0,045 Ω → sụt 0,09 V, 0,18 W, nóng thêm ~11 °C.
- Thời gian nạp Gate cỡ 15 nC / ((5 − ~3) / 220 ≈ 9 mA) ≈ 1,7 µs [Tính thô; mức phẳng Gate lấy ~3 V ở dòng nhỏ, còn đồ thị datasheet ở 32 A là ~4 V; chân bo mạch cũng có điện trở riêng]. Đủ cho PWM vài kHz.
- 100 kΩ: khi bo đang khởi động, chân tín hiệu thả nổi, điện trở này giữ van khóa. Chia áp với 220 Ω không đáng kể.
- **Động cơ kẹt hoặc khởi động** đòi dòng gấp nhiều lần; phải chọn theo dòng đó.
- Bo 3,3 V: con này *không có* R_DS(on) bảo đảm ở 3,3 V. Phải chọn con có ghi R_DS(on) ở 2,5 V hoặc 3 V.

### C9d. Tải có một đầu nối đất (phía cao: MOSFET P + NPN)

Nguồn 12 V, tải 2 A nối Drain–đất. FQP27P06; R1 = 10 kΩ từ Gate lên Source; R2 = 1 kΩ từ Gate xuống Collector của 2N3904; R_Base 10 kΩ; 100 kΩ Base–đất.
- **Vì sao không nối thẳng bo 5 V vào Gate?** Muốn tắt, Gate phải lên 12 V. Bo chỉ lên 5 V → V_GS = −7 V → **van vẫn mở**. (Cái bẫy 12 V/5 V của SparkFun [SF].)
- Tín hiệu 0: NPN khóa, R1 kéo Gate lên 12 V, V_GS = 0 → tắt.
- Tín hiệu 5 V: dòng Base (5 − 0,85)/10.000 = 0,4 mA; NPN mở; dòng qua R1, R2 = 12/11.000 = 1,1 mA; V_GS = −12 × 10/11 = **−10,9 V** (bỏ qua sụt áp ~0,2 V của NPN; tính cả thì ~−10,7 V) → vượt mức −10 V mà datasheet ghi 0,07 Ω → sụt 0,14 V, 0,28 W, nóng thêm ~18 °C.
- Giới hạn Gate ±25 V [FQP27]: ở 12 V an toàn. Trên ô tô, đường nguồn có xung điện áp cao, phải thêm đi-ốt Zener Gate–Source. [Zener: thực hành, chưa có nguồn riêng]
- Tắt chậm: R1 phải xả ~43 nC → cỡ 100 µs [Tính thô]. TI nói thẳng kiểu mạch này không hợp với đóng ngắt nhanh [SLUA]. Dùng làm công tắc nguồn, không dùng PWM nhanh.
- Mạch này không đảo: tín hiệu cao thì tải chạy.

### C9e. Ba mạch nhỏ nên có (Đọc thêm)

- **Đổi mức 3,3 V ↔ 5 V bằng một BSS138** và hai điện trở kéo 10 kΩ: Gate nối 3,3 V, Source về phía 3,3 V, Drain về phía 5 V. Phía 3,3 V kéo xuống: V_GS = 3,3 V > ngưỡng tối đa 1,5 V → mở. Phía 5 V kéo xuống: đi-ốt thân kéo Source xuống trước, rồi kênh mở. Ví dụ đẹp cho thấy đi-ốt thân có ích [SFBI][BSS138].
- **Đèn LED sáng đều (nguồn dòng):** hai đi-ốt 1N4148 giữ Base ~1,3–1,4 V, Emitter ~0,65–0,7 V trên 47 Ω → khoảng 14–15 mA, gần như không đổi khi nguồn từ 5 lên 9 V. Thấy transistor làm việc khác "khuếch đại".
- **Hai đèn nháy luân phiên (dao động):** 2 NPN, C = 10 µF, R_Base = 47 kΩ → khoảng 1,5 Hz [SF]; kiểm: 1/(2 × 0,693 × 47.000 × 10⁻⁵) = 1,53 Hz. Điện trở LED 470 Ω, 5 V → 6 mA; dòng Base ~0,09 mA, cần β ≥ 65; bảng datasheet cho tối thiểu 70 ở 1 mA và 100 ở 10 mA → vừa đủ. **Phải dùng nguồn ≤ 6 V**: Base bị đẩy âm gần bằng điện áp nguồn mà B–E chỉ chịu ngược 6 V.

## C10. Mạch khuếch đại

**Câu hỏi:** tín hiệu 0,1 V làm sao thành gần 0,5 V, và vì sao phải nhiều điện trở thế?

### C10a. Vì sao cần điểm nghỉ
Tín hiệu âm thanh lên xuống quanh 0. Transistor NPN không hiểu nửa âm, và dưới 0,65 V thì khóa. Vậy phải **đặt sẵn van mở hé**, rồi cho tín hiệu nhấp nhô quanh đó. Giống giữ tay ga ở nửa hành trình để vừa tăng vừa giảm được.

### C10b. Mạch mẫu (common emitter)
Nguồn 9 V; R1 = 47 kΩ (9 V–Base); R2 = 10 kΩ (Base–đất); R_C = 4,7 kΩ; R_E = 1 kΩ; tụ vào và ra 10 µF; 2N3904.

Lúc yên [Tính, có kể dòng Base, V_BE = 0,65 V]:

| β | Base | Emitter | I_C | Collector |
|---|---|---|---|---|
| 70 | 1,48 V | 0,83 V | 0,82 mA | 5,14 V |
| 100 | 1,51 V | 0,86 V | 0,85 mA | 5,00 V |
| 300 | 1,55 V | 0,90 V | 0,90 mA | 4,76 V |

β đổi hơn **4 lần** mà điểm nghỉ chỉ xê dịch 0,4 V. Đó là lý do có R1, R2, R_E. Nếu chỉ dùng một điện trở vào Base, điểm nghỉ sẽ chạy theo β.

**Từng bước khi tín hiệu nhích +0,1 V:** Base +0,1 → Emitter theo, +0,1 → dòng qua R_E +0,1 mA → dòng ấy cũng qua R_C → sụt thêm 0,47 V → Collector **−0,47 V**. Vậy độ khuếch đại ≈ −R_C / R_E = −4,7 (tính kỹ: −4,6). Dấu trừ: **đảo pha**. Tỉ số hai điện trở quyết định, không phải transistor [CE].

**Phần mạnh thêm từ đâu?** Từ pin 9 V. Transistor chỉ uốn dòng của pin theo hình của tín hiệu.

**Méo:** Collector chỉ nằm trong khoảng từ ~1 V đến 9 V. Vào quá khoảng ±0,8 V thì đỉnh bị cắt bằng.

**Đọc thêm:** thêm tụ song song R_E → khuếch đại khoảng 150 lần nhưng méo và đổi theo nhiệt [Tính: I_C × R_C / 25 mV]. **Trở kháng vào** [Tính, hệ số khuếch đại dòng 100]: khi chưa có tụ song song R_E là ~7,6 kΩ, với tụ vào 10 µF thì tần số thấp nhất ~2 Hz; khi có tụ ấy chỉ còn ~2 kΩ, tần số thấp nhất tăng lên ~8 Hz. Tải nối sau phải lớn hơn nhiều so với 4,7 kΩ, nếu không độ khuếch đại tụt: **không nối thẳng loa 8 Ω**.

**Hình 15.** Ba dải sóng thẳng hàng theo thời gian: Base (nhấp nhô quanh 1,5 V), dòng (quanh 0,85 mA), Collector (quanh 5 V, lật ngược, cao 4,6 lần). Cạnh đó là sơ đồ mạch, đánh số 1–4.

### C10c. Emitter follower và đẩy–kéo
Lấy ra ở Emitter: điện áp gần như giữ nguyên (thấp hơn ~0,6 V), dòng mạnh hơn nhiều lần. Dùng làm tầng đệm trước tải nặng [SF][CC]. NPN + PNP ghép lại: con đẩy nửa trên, con kéo nửa dưới, kéo được loa. Một hình, không tính.

### C10d. JFET (Đọc thêm)
MMBFJ201, 9 V, R_D = 15 kΩ, R_S = 1 kΩ, R_G = 1 MΩ. Gate ở 0 V, Source tự nâng lên → V_GS tự âm. Tính với ba cặp thông số [Tính; công thức bình phương; ghép "nhỏ với nhỏ, lớn với lớn" là giả định]: I_D 0,09 / 0,24 / 0,47 mA; Drain 7,6 / 5,4 / 1,9 V; khuếch đại ~7 lần. Trường hợp lớn nhất chỉ còn vừa đủ điện áp để làm việc, cho thấy vì sao mạch JFET hay phải chỉnh R_D theo từng con.

### C10e. Ổn áp tuyến tính
Bộ so sánh nhìn điện áp ra, thấp thì mở van thêm. 12 V xuống 5 V ở 0,5 A: van gánh (12 − 5) × 0,5 = **3,5 W** thành nhiệt, hiệu suất 5/12 = 42% [Tính]. LM317 dùng tầng ra Darlington NPN và cần chênh tới 3 V [LM317]. Giải thích luôn vì sao cục ổn áp nóng.

## C11. Cầu H

**Câu hỏi:** bốn van làm sao đảo chiều động cơ, và nguy hiểm nằm ở đâu?

**Mạch rời để giải thích:** 12 V; trên trái Q1 và trên phải Q3 là FQP27P06; dưới trái Q2 và dưới phải Q4 là FQP30N06L; động cơ nối giữa hai điểm giữa. Mỗi con P có mạch đẩy như C9d. Đi-ốt thân của bốn con vẽ rõ, mỗi con một chiều: hai con trên (kênh P) có anode ở điểm giữa, cathode ở +12 V; hai con dưới (kênh N) có anode ở đất, cathode ở điểm giữa.

| Q1 trên trái | Q2 dưới trái | Q3 trên phải | Q4 dưới phải | Kết quả |
|---|---|---|---|---|
| mở | khóa | khóa | mở | Thuận: + → Q1 → động cơ (trái sang phải) → Q4 → đất |
| khóa | mở | mở | khóa | Nghịch |
| khóa | mở | khóa | mở | Hãm: hai đầu động cơ chập nhau qua đất |
| khóa | khóa | khóa | khóa | Thả trôi |
| **mở** | **mở** | – | – | **CẤM: nguồn chập đất** |

- Động cơ 2 A: sụt 2 × (0,07 + 0,045) = 0,23 V, nhiệt tổng 0,46 W; động cơ còn ~11,8 V.
- **Chập thẳng (shoot-through):** 12 V / (0,07 + 0,045) ≈ 104 A trên lý thuyết (van N mở bằng 5 V); thực tế nguồn và dây hạn chế bớt, nhưng đủ phá van trong chớp mắt.
- **Vì sao hay xảy ra dù lập trình đúng?** Van tắt chậm hơn bật. Nên phải chờ: **thời gian chết** (dead time). DRV8871 tự chèn 220 ns [DRV].
- **Trong thời gian chết dòng động cơ đi đâu?** Qua đi-ốt thân: từ đất → đi-ốt Q2 → động cơ → đi-ốt Q3 → nguồn. Dòng quay ngược về nguồn, nên nguồn phải có tụ lớn.
- **Đảo chiều đột ngột** khi đang quay: hãm trước rồi mới đảo.
- **Chỉnh tốc độ:** PWM, xen kẽ "chạy" và "hãm" [DRV].
- **Vì sao IC cầu H dùng cả bốn kênh N?** Điện trở nhỏ hơn. Nhưng Gate phía cao phải cao hơn cả nguồn, nên IC có bơm điện tích bên trong [DRV][HB].
- **Làm thật nên dùng IC:** DRV8871: 6,5–45 V, đỉnh 3,6 A, tổng điện trở 565 mΩ. Ở 1 A: 0,57 W.

| IN1 | IN2 | DRV8871 |
|---|---|---|
| 0 | 0 | Thả trôi |
| 1 | 0 | Thuận |
| 0 | 1 | Nghịch |
| 1 | 1 | Hãm |

**Hình 16.** Bốn khung: thuận, thời gian chết (dòng qua đi-ốt), hãm, và khung đỏ gạch chéo "chập thẳng". Cùng một bố cục, chỉ đổi đường xanh đậm.

## C12. Trong ECU ô tô

**Câu hỏi:** hộp điều khiển 5 V đẩy kim phun, relay, van điện thế nào?

**Khuôn chung:** ắc quy (~14 V khi máy chạy) → tải → van ở phía thấp, trong ECU → đất. Vi điều khiển chỉ ra lệnh. Vì sao phía thấp: Gate so với đất, 5 V là đủ. Hệ quả cho thợ: giắc tải **luôn có điện 12 V**, ECU chỉ "cho xuống đất"; dây tải chạm sườn xe thì tải tự chạy. [Hệ quả suy ra từ mạch]
Cần nói rõ: mạch thật mỗi hãng khác nhau; đây là mạch minh họa từ tài liệu của hãng chip. Bo Renault trong ảnh chỉ chứng minh có con NPN BCP56-16 (1 A, β 100–250 ở 150 mA [BCP56]) trên bo, **không** chứng minh nó đẩy kim phun.

### C12a. Relay
Cuộn 90 Ω [Ví dụ], 13,5 V → 150 mA. Dùng NCV8402, MOSFET tự bảo vệ dành cho ô tô: tự giới hạn dòng, tự tắt khi quá nóng, tự kẹp áp 42 V; 0,23 Ω tối đa ở 5 V [NCV] → 0,15² × 0,23 = 5 mW.
Lúc tắt: không có đi-ốt ngoài; điện áp Drain vọt đến ~42 V thì van tự mở hé để nuốt năng lượng.

### C12b. Kim phun trở cao và van điện: một mức dòng
Cuộn 12 Ω [Ví dụ], 14 V → 14 / 12,2 ≈ 1,15 A; nhiệt lúc dẫn 0,30 W ở 25 °C, 0,61 W khi nóng 150 °C (0,46 Ω). Dưới mức 2 A của NCV8402, nhưng phải kiểm thêm năng lượng kẹp mỗi lần tắt và cách tỏa nhiệt của bo.

### C12c. Kim phun trở thấp: kéo mạnh rồi giữ nhẹ (peak and hold)
Số của TI, tài liệu LM1949 [LM1949]: kim phun 1 Ω, 2 mH; ắc quy 14 V; điện trở đo dòng R_S = 0,1 Ω; Zener 33 V; van là Darlington NPN ngoài.
1. Có lệnh: van mở hết. Dòng tăng dần vì cuộn dây cản: tới ~3,85 A (0,385 V / 0,1 Ω) sau khoảng **0,75 ms** [Tính: sụt van lấy 1,5 V; 1,82 ms × ln(1/(1 − 3,85/11,4))].
2. Đạt đỉnh: kim đã nhấc. IC hạ dòng còn ~0,94 A, đủ giữ.
3. Hết lệnh: van khóa, dòng chạy qua Zener.
- **Vì sao hai mức?** Nhấc kim cần dòng gấp nhiều lần giữ kim. Giữ bằng dòng nhỏ thì đỡ nóng và tắt nhanh hơn.
- **Van làm cả hai kiểu trong một xung:** bước 1 là công tắc, bước 2 là *mở hé* để giữ dòng. Lúc giữ nó nóng: (14 − 0,94 × 1,1) × 0,94 ≈ **12 W** [Tính]. Ví dụ hay nhất trong bài cho câu hỏi số 1 của chủ repo.
- **Vì sao Zener 33 V mà không phải đi-ốt như relay?** Kim phải đóng nhanh. Từ 0,94 A xuống 0,3 A (mức kim đóng): đi-ốt ~0,82 ms, Zener ~0,065 ms, **nhanh hơn khoảng 13 lần** [Tính: qua đi-ốt, vòng xả có 0,9 V của đi-ốt và 1,1 Ω của cuộn dây cùng điện trở đo; qua Zener, cuộn dây xả với 33 − 14 = 19 V]. TI cũng nêu thời gian xả dài là một lý do không dùng đi-ốt.
- Chip này có từ 1995: dùng để *hiểu nguyên lý*, không nói ECU đời mới dùng đúng nó. Động cơ phun trực tiếp dùng điện áp cao hơn [Chưa có nguồn, đề nghị bỏ].

### C12d. Đánh lửa: IGBT
FGD3245G2-F085 làm riêng cho cuộn đánh lửa, đẩy được bằng Gate 4–5 V, tự kẹp cỡ 450 V [FGD]. Van mở: dòng nạp cuộn sơ cấp. Van khóa đột ngột: cú vọt áp mà ở relay ta phải tránh, ở đây lại **chính là thứ cần**, biến áp nâng lên thành tia lửa. Kết chuyện đẹp: cùng một hiện tượng, lúc là kẻ phá, lúc là công cụ.

**Hình 17.** Ba cột relay / kim phun / đánh lửa: cùng khuôn "ắc quy → cuộn dây → van → đất", khác ở cách xử lý lúc tắt (đi-ốt, Zener, cố ý cho vọt).
**Hình 18.** Đồ thị dòng kim phun theo thời gian: dốc lên 3,85 A, tụt xuống 0,94 A, giữ, về 0; dưới là điện áp Collector: thấp, kẹp 33 V, 13 V, kẹp 33 V, 14 V.

## C13. Các loại chuyên dụng

### C13a. IGBT (đủ khuôn)
- MOSFET dọc thay đế N⁺ bằng **P⁺** [IGBT]. Khi mở, lớp P⁺ bơm lỗ trống vào lớp N⁻ dày, làm lớp này dẫn tốt hơn nhiều. Nên chịu áp cao mà vẫn ít sụt áp.
- Giá: sụt áp có "sàn" như đi-ốt (~2 V); lỗ trống còn sót làm dòng tắt có đuôi, nên không băm quá nhanh [IGBT][SIC]. Không có đi-ốt thân: phải ghép đi-ốt ngoài [IGBT].
- FGH40N60SMD: 600 V, 40 A ở 100 °C, V_CE(sat) 1,9 V điển hình ở 40 A, Gate 15 V [FGH] → 76 W. Muốn so công bằng: điện trở 40 mΩ của SiC ở 40 A là 64 W điển hình; ở dòng nhỏ SiC lợi hơn hẳn vì không có sàn.
- Dùng: biến tần, xe điện, tàu, bếp từ, máy hàn.
- **Hình 19:** hai mặt cắt cạnh nhau, giống hệt trừ lớp đáy.

### C13b. SiC và GaN (gọn)
| | Si | SiC | GaN |
|---|---|---|---|
| Khe năng lượng (eV) | 1,12 | 3,26 | 3,50 |
| Điện trường đánh thủng (MV/cm) | 0,3 | 3,0 | 3,0 |
| Dẫn nhiệt (W/cm°C) | 1,5 | 4,9 | 1,3 |

Nguồn [SIC]. Chịu điện trường gấp 10 → lớp chặn áp mỏng hơn → điện trở nhỏ hơn ở cùng điện áp.
- **SiC:** dáng như MOSFET dọc. Cần Gate ~+20 V, tắt bằng −5 V [SIC]. NTH4L040N120SC1: 1200 V, 40 mΩ điển hình ở 20 V [NTH]. Dùng trong bộ biến tần của xe điện, ví dụ Tesla Model 3 (Wikipedia, Silicon carbide).
- **GaN HEMT:** nằm ngang. Ở mặt tiếp giáp AlGaN/GaN tự có lớp electron rất linh động (2DEG); không cần pha tạp để có kênh. Kiểu cơ bản **mở sẵn**, loại công suất phải chế để khóa sẵn hoặc có mạch kèm [HEMT]. Không có đi-ốt thân nhưng vẫn dẫn ngược được, sụt áp cao hơn [GAN]. LMG3410R070: 600 V, 70 mΩ, tích hợp mạch kích.
- **Hình 20:** mặt cắt GaN theo Hình 2 của [GAN]: đế silicon, lớp đệm, vạch 2DEG, AlGaN, Gate, S và D hai bên.

### C13c. Phototransistor (gọn, có mạch)
Ánh sáng tạo electron và lỗ trống ở tiếp giáp B–C, thay cho dòng Base, rồi được khuếch đại [PD][BJT].
Mạch: 5 V → 10 kΩ → Collector QSD123 → Emitter đất; lấy ra ở Collector. Tối: dòng rò ≤ 100 nA × 10 kΩ = 1 mV → ra 5 V. Có hồng ngoại 0,5 mW/cm²: con này cho được ít nhất 4 mA, trong khi 10 kΩ chỉ cho 0,46 mA → mở hết, ra ≤ 0,4 V [QSD]. Có kính lọc ánh sáng thường, nhạy nhất ở 880 nm. Vì vậy phải dùng LED hồng ngoại, đừng thử bằng đèn LED trắng.
Cách ly quang (opto): LED và phototransistor chung vỏ, tín hiệu qua bằng ánh sáng nên hai mạch không chung dây.

### C13d. Trong màn hình và trong chip (đoạn)
- **TFT:** màng bán dẫn mỏng trên kính, mỗi điểm ảnh có van riêng; silicon vô định hình, đa tinh thể, hoặc IGZO [TFT].
- **FinFET, GAA:** kênh quá ngắn thì Gate một mặt không khóa nổi, rò điện. Dựng kênh thành vây để Gate ôm ba mặt; rồi ôm cả bốn mặt [FIN][3NM]. Chi tiết sang bài chip.

## C14. Từ một cái van đến con chip

1. **Cổng đảo CMOS.** PMOS trên, NMOS dưới, chung Gate, chung đầu ra.
   - Vào 0: PMOS có V_GS = −V → mở; NMOS V_GS = 0 → khóa. Ra = nguồn = 1.
   - Vào 1: ngược lại. Ra = 0.
   - Lúc đứng yên luôn có một con khóa nên hầu như không tốn điện. Tốn lúc chuyển: nạp xả các tụ nhỏ, và một thoáng cả hai cùng hé [CMOS]. Với transistor rất nhỏ còn có dòng rò, nên "gần như" chứ không phải "bằng không".
   - Ghép với bài trước: đây là *nửa cầu H*, và "một thoáng cả hai cùng hé" chính là chập thẳng cỡ nhỏ.
2. **NAND:** hai NMOS nối tiếp ở dưới, hai PMOS song song ở trên. Chỉ khi cả hai vào đều 1 thì ra 0. Có NAND là ghép được mọi cổng khác. [Tính đủ của NAND: kiến thức chuẩn, cần thêm nguồn "NAND logic"]
3. **Nhớ:** hai cổng đảo cắn đuôi nhau giữ được 1 bit; SRAM thường 6 transistor [SRAM]. DRAM: 1 transistor + 1 tụ, tụ rò nên phải nạp lại đều đặn [DRAM]. Flash: nhốt điện tích trong cổng nổi, giữ hơn 10 năm [FG].
4. **Chip:** mọi transistor và dây được *in cùng lúc* trên một mẩu silicon. Apple M3 Ultra khoảng 184 tỉ, là hai mảnh ghép; một mảnh cỡ 92 tỉ [TR][TC].
5. **"3 nm" là tên thế hệ.** Không ứng với kích thước nào đo được trên transistor; ở nút 3 nm, bước cổng dự kiến khoảng 48 nm [3NM]. Kiểm bằng phép tính: tiến trình "5 nm" có 171,3 triệu transistor/mm² → khoảng cách trung bình ~76 nm [TC][Tính].
6. **Không phải chip nào cũng là máy tính:** LM317, DRV8871, NCV8402 trong bài đều là chip.

**Hình 21.** Thang phóng: 1 van → 2 van (đảo) → 4 van (NAND) → 6 van (1 bit) → hàng tỉ.
**Hình 22.** Cổng đảo, hai khung vào 0 và vào 1, đường dẫn tô đậm.

## C15. Đọc datasheet trong năm phút

Dùng FQP30N06L làm mẫu, sáu ô phải tìm: (1) thứ tự chân; (2) áp tối đa V_DSS 60 V, lấy dư; (3) dòng và **điều kiện** đi kèm; (4) R_DS(on) *ở V_GS nào*; (5) V_GS tối đa ±20 V; (6) nhiệt trở. Với BJT thay (4) bằng β và V_CE(sat) ở đúng dòng dùng.
Bẫy: ngưỡng không phải áp để mở hết; số "điển hình" không được bảo đảm, dùng cột tối đa/tối thiểu.
**Ví dụ thứ tự chân từ chính một hãng:** cùng vỏ TO-92, 2N3904 là 1-Emitter 2-Base 3-Collector [2N3904], P2N2222A là 1-Collector 2-Base 3-Emitter [2222]. Ngược hẳn nhau.

## C16. Hỏng, đo thử, an toàn

Giữ gần nguyên phần của L19 mới (viết tốt), sửa các điểm ở G. Thêm:
- **Gate thả hở** như một nguyên nhân "tự chạy".
- **Mở hé quá lâu** như nguyên nhân nóng hay gặp nhất với MOSFET và bo 3,3 V.
- Thử MOSFET bằng đồng hồ: chập G–S trước; đo đi-ốt thân; sau đó chạm que vào G–S để nạp, đo D–S thấy dẫn; chập G–S lại thì khóa. Không phải đồng hồ nào cũng đủ áp để mở. [Chưa có nguồn]

## C17. Bảng tra ký hiệu và cỡ vỏ

Một trang ký hiệu, 10 ô: NPN, PNP, Darlington, phototransistor, MOSFET N/P tăng cường (hai lối vẽ), MOSFET N nghèo, JFET N/P, IGBT. Ba quy tắc đọc: mũi tên luôn đi từ P sang N (trừ lối vẽ mũi tên ở Source, đó là chiều dòng); vạch kênh đứt = khóa sẵn, liền = mở sẵn; Gate không chạm kênh = cách điện.
Cỡ vỏ: giữ bảng của L19 mới.

---

# D. Điều tự thêm, và vì sao thiếu thì không hiểu

| Thêm | Vì sao |
|---|---|
| Điện áp là hiệu hai điểm, đất chung (C2) | Không có nó thì PNP, kênh P, phía cao, cầu H đều thành học thuộc |
| Tiếp giáp p–n và vùng nghèo (C4) | Gốc chung của BJT, JFET, đi-ốt thân, phototransistor |
| "Mở hé thì nóng" và phép tính nhiệt (C7) | Trả lời vì sao có hai kiểu dùng, vì sao cháy, vì sao dùng PWM |
| Điện dung Gate, để hở Gate | Lỗi thực tế hay gặp nhất với MOSFET |
| Khung "vừa tắt" ở mọi mạch có cuộn dây | Nối relay, kim phun, đánh lửa, cầu H thành một ý |
| Điểm nghỉ và phân cực (C10a) | Không có thì mạch khuếch đại chỉ là bốn điện trở khó hiểu |
| Phía thấp / phía cao | Quyết định chọn N hay P |
| Hai lối vẽ mũi tên MOSFET | Chính L19 cũ đã nhầm |
| PWM | Cầu chuyển giữa "chỉ bật tắt" và "chỉnh được tốc độ, độ sáng" |
| Cách đọc datasheet | Để tự kiểm mạch của mình |
| Cây chọn loại | Biến bảng phân loại thành thứ dùng được |

Về lịch sử: chỉ một câu (1947, Bell Labs, germani) trong Đọc thêm.

---

# E. Nên bỏ hoặc sang bài chip

**Bỏ khỏi phần chính:** danh sách biến thể lịch sử (alloy, mesa...); công thức mũ của BJT; mô hình tín hiệu nhỏ; UJT; ẩn dụ "bánh mì kẹp" cho BJT nếu đã có mặt cắt (nó gợi ba lớp dày như nhau và đổi đầu được); con số β = 100 giả định khi đã có số datasheet; định nghĩa 17 vai trò dài dòng (chỉ để một bảng).

**Chuyển sang Đọc thêm:** JFET có số, đổi mức BSS138, nguồn dòng, hai đèn nháy, tụ song song R_E, bảng tên vùng làm việc.

**Quy mô:** với phạm vi này, bài chính khó dưới 4.500 chữ như khuôn F03. Phương án đề nghị:
- **Một bài transistor, hai lớp** (phần chính C1–C12, C14 rút gọn, C15–C16; Đọc thêm C13b–d và các mạch phụ), kèm **một bài chip riêng**. Chủ repo xin "một tài liệu mở ra là đủ", nên không đề nghị cắt bài transistor thành hai.
- `expected.json` cần khuôn rộng hơn F03; điều phối quyết khi viết spec. Cỡ deck ước chừng 40–50 trang [ước lượng].

**Dàn ý bài chip (mã bài do phiên điều phối cấp):** *Chip: từ hạt cát đến hàng tỉ công tắc*
1. Chip là gì, khác bo mạch chỗ nào; các loại chip (logic, nhớ, analog, công suất).
2. Từ cổng đảo đến phép cộng: NAND, bộ cộng 1 bit, đồng hồ nhịp, vòng "đọc lệnh – làm – ghi".
3. Bộ nhớ: SRAM, DRAM, flash; vì sao máy cần cả ba.
4. Cát thành tấm silicon: tinh luyện, kéo đơn tinh thể (Czochralski), cắt wafer.
5. In transistor: phủ nhạy sáng, chiếu, ăn mòn, cấy ion, nung, phủ kim loại, lặp lại; phòng sạch; tỉ lệ chip tốt.
6. Thu nhỏ: vì sao nhỏ thì nhanh và rẻ, vì sao từ khoảng 2005–2007 không còn tự mát theo (Dennard) [DEN]; FinFET, GAA; "nm" là tên.
7. Nhiệt và điện: P ≈ C × V² × f mỗi lần chuyển đủ chu kỳ; vì sao phải hạ điện áp.
8. Cắt, đóng gói, thử; chiplet.
9. Ai làm gì: thiết kế, đúc, máy in khắc.
Đã có sẵn nguồn cho 1, 3–6: [IC], [CZ], [LITHO], [ION], [FAB], [DEN], [3NM], [TC]. Chưa có cho 2, 8, 9.

---

# F. Chỗ còn thiếu nguồn hoặc chưa kiểm

1. **MOSFET nghèo:** không mở được datasheet nào (Microchip, Infineon bị mạng chặn). Chỉ có [DEP]; vì vậy để mức Đoạn, không nêu mã.
2. **Nguồn electron của kênh là hai ô N⁺:** kiến thức chuẩn của giáo trình linh kiện, nhưng câu trong [MOS] viết là Gate "hút electron", không nói từ đâu. Cần một giáo trình mở nếu sửa hình theo hướng này.
3. **Kim phun trở cao 12 Ω, relay 400 Ω và 90 Ω, LED 2,0 V, động cơ 2 A:** ví dụ tự đặt. Nếu muốn số thật, cần datasheet của relay và kim phun.
4. **Dòng ngược qua đi-ốt và tụ nguồn trong cầu H:** suy ra từ mạch; [DRV] có nói sụt áp đi-ốt trong thời gian chết và cần tụ lớn.
5. **Trang Wikipedia không tải được:** Multigate device (lỗi 429). GAA hiện dựa vào [3NM] và [FIN].
6. **Zener Gate–Source, cách thử MOSFET bằng đồng hồ, "ngày nay dùng op-amp", tính đủ của NAND, định luật Ohm:** chưa có nguồn riêng.
7. **IGBT/SiC so ở cùng dòng:** dùng số điển hình ở điều kiện khác nhau (Gate 15 V và 20 V, 25 °C). Chỉ minh họa, không phải kết luận thay thế.
8. **2N3904:** trang datasheet onsemi hiện đóng dấu **Obsolete** (có mục View Replacements). Linh kiện cùng mã của hãng khác và bản dán MMBT3904 có thể vẫn bán; cần kiểm trước khi khuyên mua. FQP30N06L: bản datasheet là của Fairchild/ON cũ, chưa thấy trạng thái sản xuất. Mạch NPN có thể đổi sang mã khác nhưng phải tính lại.
9. Hình trong datasheet (R_DS(on) theo nhiệt, mức phẳng Gate) đọc bằng mắt từ đồ thị: sai số cỡ 5–10%.
10. Nhiều nguồn là Wikipedia. Con số M3 Ultra 184 tỉ bị Wikipedia gắn "citation needed" ở [TC]; [TR] cũng nêu 92 và 184 tỉ. Nên tìm nguồn của Apple.

---

# G. Lỗi và chỗ dễ hiểu lầm trong hai bản L19

## Bản cũ

**Sai kiến thức**
1. *"mũi tên trên đường Source của kênh N chỉ vào phía kênh"* (mục MOSFET kênh N, bảng ký hiệu). Trộn hai lối vẽ. Mũi tên chỉ **vào** là mũi tên ở chân **thân**. Nếu mũi tên nằm ở **Source** thì kênh N chỉ **ra** [MOS]. Ký hiệu vẽ trong deck là lối chân thân, nên hình đúng, chữ sai. Sửa: "mũi tên ở chân thân, chỉ vào kênh".
2. **Slide 12:** mũi tên cho thấy electron được kéo từ sâu trong nền P lên. Nền P rất ít electron; khi có Source và Drain, electron của kênh chủ yếu đến từ hai vùng N⁺. Hình cũng thiếu vùng nghèo, cực thân và đường dòng D–S. (Xem F2 về nguồn.)

**Có thể gây hỏng linh kiện**
3. **Slide 17:** cầu H không có đi-ốt, không cảnh báo hai van cùng nhánh, không thời gian chết. Khung "1 van: LED, relay, van điện" không vẽ đi-ốt cho relay và van điện.
4. "Bật khi V_GS > V_th" ở cheat sheet. Phần thân bài có giải thích đúng, nhưng người đọc bảng tóm tắt sẽ chọn sai linh kiện. Sửa: "đủ mở khi V_GS đạt mức ghi R_DS(on)".
5. Mục phía cao của kênh P không nói bo 5 V **không tắt được** con P ở nguồn 12 V, dù mục PNP có nói. Cùng một cái bẫy.

**Dễ hiểu lầm**
6. β = 100, 200 giả định dùng cho 100 mA; với 2N3904 thật chỉ bảo đảm 30 ở 100 mA. Câu tự kiểm tra số 2 củng cố hiểu lầm này.
7. Slide 17, khung ECU: đặt ảnh con BCP56 cạnh "Kim phun" khiến người đọc tưởng con ấy đẩy kim phun. Chưa có bằng chứng.
8. "Khuếch đại" gộp chung với công tắc ở khung "1 van" trong khi hình chỉ là mạch công tắc. Cả bài không có mạch khuếch đại nào.
9. Không có mặt cắt BJT, JFET, MOSFET công suất; không có mục pha tạp.

## Bản mới

**Sai hoặc thiếu chính xác**
1. *"Transistor làm hai việc"*: đúng một nửa, chính là điều chủ repo hỏi lại. Thay bằng "một việc gốc, hai kiểu dùng".
2. *"Bình thường, lớp giữa chặn dòng điện... lớp giữa chính là lá van"*: thứ chặn là **tiếp giáp** Base–Collector bị phân cực ngược.
3. *Bánh mì kẹp ba lớp*: gợi ba lớp ngang nhau, đổi đầu được. Emitter và Collector pha khác nhau hẳn.

**Dễ hiểu lầm**
4. *"Chỉ cần đặt điện áp lên là van mở"* mà không nói Gate giữ điện. Người đọc rút dây tín hiệu ra, bơm vẫn chạy, tưởng van hỏng. Điện trở kéo Gate chỉ nằm trong Đọc thêm; nên đưa lên phần chính.
5. *2N3904 hỏng vì "chỉ chịu 200 mA"*: với dòng Base ~4,3 mA và β tối thiểu 30, dòng chỉ được bảo đảm cỡ **130 mA**, tức có thể chưa tới 200 mA. Nguyên nhân cháy là **mở hé**: van gánh khoảng 6 − 15 × 0,13 = 4 V → 0,52 W → bên trong khoảng 130 °C ở phòng 25 °C; bơm kẹt thì van gánh gần 6 V, 0,77 W, vượt 0,625 W cho phép [Tính; bơm coi như 15 Ω]. Đọc thêm có nói "chỉ mở một phần"; nên thành bài học chính, vì nó dạy được cả C7.
6. *"Khoảng 100 lần"* trong phần chính cho mạch công tắc: nên dạy luôn "làm công tắc thì cấp dư, tính 10 lần".
7. *"Gần như không có dòng"* ở Gate: thêm "khi đứng yên".
8. Ký hiệu MOSFET kênh N "chỉ vào trong": đúng với lối vẽ chân thân, thiếu câu nói có lối vẽ kia.
9. *"Phốt pho... Bo..."* chỉ hai câu, không nói vì sao 5 và 3, không có asen, antimon.
10. *"Nhiều cái van ghép lại thì biết tính toán"*: nhảy thẳng từ một van sang chip, thiếu cổng đảo.
11. *"Germani dễ bị nóng dồn"*: BJT silicon cũng có thể nóng dồn; cần nói để không hiểu là silicon miễn nhiễm.
12. Đi-ốt cạnh bơm chỉ được "dặn", không có hình chiều lắp. Lắp ngược là chập nguồn.

---

# Phụ lục: nguồn và câu gốc

Tất cả đã tải và đọc ngày 2026-12-31, trừ khi ghi khác.

- **[TR]** https://en.wikipedia.org/wiki/Transistor · "A transistor is a semiconductor device used to amplify or switch electrical signals and power." · "may contain as many as 92 billion transistors on a die, and double that 184 billion when dual die"
- **[SF]** https://learn.sparkfun.com/tutorials/transistors · "in a way, a transistor is like a variable, adjustable resistor" · "it'd be impossible to turn the switch off because VB (connecting to the control pin) would always be less than VE" · "with the values for caps and resistors set to 10µF and 47kΩ respectively, our oscillator frequency is about 1.5 Hz" · "the voltage out will be 0.6V lower than the voltage in"
- **[SFBI]** https://learn.sparkfun.com/tutorials/bi-directional-logic-level-converter-hookup-guide · "The circuit uses a single N-channel MOSFET and a couple pull-up resistors to realize bi-directional level shifting." (Trị số 10 kΩ và các bước là tự kiểm với datasheet BSS138.)
- **[DOP]** https://en.wikipedia.org/wiki/Doping_%28semiconductor%29 · "one dopant atom is added per 100 million intrinsic atoms, the doping is said to be low or light" · "one per ten thousand atoms, the doping is referred to as high or heavy" · "Doping concentration for silicon semiconductors may range anywhere from 10^13 cm−3 to 10^18 cm−3" · "approximately 5×10^22 atoms/cm3" · "roughly 1.08×10^10 cm−3 at 300 kelvin" · "Boron, arsenic, phosphorus, and occasionally gallium are used to dope silicon" · "[Arsenic] diffusivity is about a tenth of phosphorus or boron" · "[Antimony] Used for buried layers"
- **[EXT]** https://en.wikipedia.org/wiki/Extrinsic_semiconductor · "Donor impurity atoms have more valence electrons than the atoms they replace" · "Group IV semiconductors use group V atoms as donors and group III atoms as acceptors."
- **[ION]** https://en.wikipedia.org/wiki/Ion_implantation · "Typical ion energies are in the range of 10 to 500 keV" · "Annealing is necessary after ion implantation to activate dopants"
- **[MOB]** https://en.wikipedia.org/wiki/Electron_mobility · "Hole mobilities are generally lower ... to 450 in silicon"
- **[PN]** https://en.wikipedia.org/wiki/P%E2%80%93n_junction · "The region near the p–n interface loses electrical neutrality and most of its mobile carriers, forming the depletion layer"
- **[BJT]** https://en.wikipedia.org/wiki/Bipolar_junction_transistor · "the emitter region is heavily doped compared to the other two layers, and the collector is doped more lightly (typically ten times lighter) than the base" · "the transistor's base region must be thin enough that carriers can diffuse across it in much less time than the semiconductor's minority-carrier lifetime" · "The collector–emitter current can be viewed as being controlled by the base–emitter current (current control), or by the base–emitter voltage (voltage control)." · "base storage limits turn-off time in switching applications"
- **[DAR]** https://en.wikipedia.org/wiki/Darlington_transistor · "a current gain of 1000 or more" · "the necessary base–emitter voltage of the pair is 1.3 V" · "one VBE (about 0.65 V in silicon) higher than a single transistor saturation voltage"
- **[MOS]** https://en.wikipedia.org/wiki/MOSFET · "This arrow always points from P to N, so an nMOS (N-channel in P-well or P-substrate) has the arrow pointing from the bulk to the channel." · "Alternatively, as is done with bipolar transistors, an arrow on the MOSFET's source may indicate the direction of conventional current: pointing out for nMOS, in for pMOS." · "Typically the bulk is internally connected to the source (as is generally the case with discrete devices)" · "channel lengths of tens of nanometers"
- **[PMOS]** https://en.wikipedia.org/wiki/Power_MOSFET · "the source electrode is placed over the drain, resulting in a current mainly vertical when the transistor is in the on-state" · "the voltage rating of the transistor is a function of the doping and thickness of the N epitaxial layer ..., while the current rating is a function of the channel width" · "the most widely used low-voltage (less than 200 V) switch"
- **[DEP]** https://en.wikipedia.org/wiki/Depletion_and_enhancement_modes · "In a depletion-mode MOSFET, the device is normally on at zero gate–source voltage." · "the threshold voltage might be about −3 V, so it could be turned off by pulling the gate 3 V negative"
- **[JFET]** https://en.wikipedia.org/wiki/JFET · "When the depletion layer spans the width of the conduction channel, pinch-off is achieved" · "The pinch-off voltage (Vp) ... varies considerably, even among devices of the same type."
- **[IGBT]** https://en.wikipedia.org/wiki/Insulated-gate_bipolar_transistor · "the n+ drain is replaced with a p+ collector layer, thus forming a vertical PNP bipolar junction transistor" · "the IGBT has a diode-like voltage drop (typically of the order of 2V)" · "unlike a MOSFET, IGBTs cannot conduct in the reverse direction"
- **[HEMT]** https://en.wikipedia.org/wiki/High-electron-mobility_transistor · "electric current flows between a drain and source element via the 2DEG, which is located at the interface between two layers of differing band gaps" · "a D-HEMT that is normally on" · "E-HEMT operating in enhancement-mode, which is normally off"
- **[PD]** https://en.wikipedia.org/wiki/Photodiode (mục Phototransistor) · "in essence a bipolar transistor encased in a transparent case so that light can reach the base–collector junction"
- Cách ly quang: https://en.wikipedia.org/wiki/Opto-isolator · "A common type of opto-isolator consists of an LED and a phototransistor in the same opaque package." · Ampli lớp D: https://en.wikipedia.org/wiki/Class-D_amplifier · "operate as electronic switches, and not as linear gain devices" · Nguồn xung tăng áp: https://en.wikipedia.org/wiki/Boost_converter
- SiC trong xe điện: https://en.wikipedia.org/wiki/Silicon_carbide · "Beginning with Tesla Model 3 the inverters in the drive unit use 24 pairs of silicon carbide (SiC) MOSFET chips rated for 650 volts each."
- **[TFT]** https://en.wikipedia.org/wiki/Thin-film_transistor · "TFTs are grown on a supporting (but non-conducting) substrate, such as glass."
- **[FIN]** https://en.wikipedia.org/wiki/Fin_field-effect_transistor · "the gate is placed on two, three, or four sides of the channel or wrapped around the channel (gate all around)"
- **[SOA]** https://en.wikipedia.org/wiki/Safe_operating_area · "the voltage and current conditions over which the device can be expected to operate without self-damage"
- **[FLY]** https://en.wikipedia.org/wiki/Flyback_diode · "bounces/spikes to around -300 V" · "the lower voltage drop across the diode will slow relay dropout"
- **[CE]** https://en.wikipedia.org/wiki/Common_emitter · "The voltage gain depends almost exclusively on the ratio of the resistors rather than the transistor's intrinsic and unpredictable characteristics."
- **[CC]** https://en.wikipedia.org/wiki/Common_collector · "typically used as a voltage buffer"
- **[LINREG]** https://en.wikipedia.org/wiki/Linear_regulator · "since the transistor is acting like a resistor, it will waste electrical energy by converting it to heat"
- **[HB]** https://en.wikipedia.org/wiki/H-bridge · "S1 and S2 should never be closed at the same time, as this would cause a short circuit on the input voltage source. This condition is known as shoot-through." · "N-channel MOSFETs ... typically have a third of the ON resistance of P-channel MOSFETs"
- **[CMOS]** https://en.wikipedia.org/wiki/CMOS · "Since one transistor of the MOSFET pair is always off, the series combination draws significant power only momentarily during switching" · "both the transistors will be on for a small period of time"
- Công tắc analog: https://en.wikipedia.org/wiki/Transmission_gate · "a p-channel MOSFET (PMOS) that passes a strong 1 but a poor 0, and a n-channel MOSFET (NMOS) that passes a strong 0 but a poor 1"
- ISFET: https://en.wikipedia.org/wiki/ISFET · "used for measuring ion concentrations in solution" · Trộn tần: https://en.wikipedia.org/wiki/Frequency_mixer · Gương dòng: https://en.wikipedia.org/wiki/Current_mirror · "designed to copy a current through one active device" · Mạch kích Gate: https://en.wikipedia.org/wiki/Gate_driver
- **[SRAM]** https://en.wikipedia.org/wiki/Static_random-access_memory · "A typical SRAM cell is made up of six MOSFETs"
- **[DRAM]** https://en.wikipedia.org/wiki/Dynamic_random-access_memory · "only one transistor and a capacitor are required per bit" · "The electric charge on the capacitors gradually leaks away"
- **[FG]** https://en.wikipedia.org/wiki/Floating-gate_MOSFET · "typically longer than 10 years in modern devices"
- **[IC]** https://en.wikipedia.org/wiki/Integrated_circuit · "a compact assembly of electronic circuits formed from various electronic components, such as transistors, resistors, and capacitors, and their interconnections"
- **[3NM]** https://en.wikipedia.org/wiki/3_nm_process · "The term "3 nanometer" has no direct relation to any actual physical feature" · "expected to have a contacted gate pitch of 48 nanometers"
- **[TC]** https://en.wikipedia.org/wiki/Transistor_count · "171.3 million transistors per square millimeter (note this corresponds to a transistor-transistor spacing of 76.4 nm ...)"
- **[DEN]** https://en.wikipedia.org/wiki/Dennard_scaling · "since around 2005–2007 Dennard scaling appears to have broken down"
- **[CZ]** https://en.wikipedia.org/wiki/Czochralski_method · **[LITHO]** https://en.wikipedia.org/wiki/Photolithography · **[FAB]** https://en.wikipedia.org/wiki/Semiconductor_device_fabrication

**Datasheet và app note**
- **[2N3904]** https://www.onsemi.com/pdf/datasheet/2n3903-d.pdf · hFE min 40/70/100/60/30 ở 0,1/1/10/50/100 mA; "IC = 10 mAdc, IB = 1.0 mAdc" VCE(sat) 0.2; VBE(sat) 0.65–0.85 (10 mA), max 0.95 (50 mA); VCEO 40; VEBO 6.0; 625 mW; RθJA 200 °C/W; Style 1: Emitter, Base, Collector
- **[2N3906]** https://www.onsemi.com/pdf/datasheet/2n3906-d.pdf · **[2222]** https://www.onsemi.com/pdf/datasheet/p2n2222a-d.pdf · Style 17: "PIN 1. COLLECTOR 2. BASE 3. EMITTER"; IC 600 mA
- **[TIP120]** https://www.onsemi.com/pdf/datasheet/tip120-d.pdf · "(IC = 3.0 Adc, IB = 12 mAdc) − 2.0"; hFE min 1000 ở 3 A
- **[ULN]** https://www.onsemi.com/pdf/datasheet/uln2003a-d.pdf · "seven NPN Darlington connected transistors ... well suited for driving lamps, relays, or printer hammers"
- **[BCP56]** https://www.onsemi.com/pdf/datasheet/bcp56t1-d.pdf · BCP56−16: hFE 100–250 (150 mA, 2 V); IC 1 A
- **[FQP30]** https://www.onsemi.com/pdf/datasheet/fqp30n06l-d.pdf · "VGS = 5 V, ID = 16 A -- 0.035 0.045"; VGS(th) 1.0–2.5 V ở 250 µA; Qg 15 nC (5 V); RθJA 62.5 °C/W; VGSS ±20 V
- **[FQP27]** https://www.onsemi.com/pdf/datasheet/fqp27p06-d.pdf · "VGS = −10 V, ID = −13.5 A − 0.055 0.07"; VGSS ±25 V; Qg max 43 nC
- NTR4171P (mức Gate thấp, RDS(on) ghi ở −2,5 V): https://www.onsemi.com/pdf/datasheet/ntr4171p-d.pdf · BSS84: https://www.onsemi.com/pdf/datasheet/bss84-d.pdf · NDS7002A: https://www.onsemi.com/pdf/datasheet/nds7002a-d.pdf
- **[BSS138]** https://www.onsemi.com/pdf/datasheet/bss138-d.pdf · VGS(th) 0.8–1.5 V
- **[J201]** https://www.onsemi.com/pdf/datasheet/mmbfj202-d.pdf · MMBFJ201: VGS(off) −0.3 đến −1.5 V, IDSS 0.2–1.0 mA · **[J111]** https://www.onsemi.com/pdf/datasheet/j111-d.pdf · rDS(on) 30 Ω max, VGS(off) −3 đến −10 V · 2N5457: https://www.onsemi.com/pdf/datasheet/2n5457-d.pdf
- **[1N4001]** https://www.onsemi.com/pdf/datasheet/1n4001-d.pdf · IO 1.0 A · 1N4148: https://www.onsemi.com/pdf/datasheet/1n914-d.pdf
- **[QSD]** https://www.onsemi.com/pdf/datasheet/qsd123-d.pdf · QSD123 4–16 mA ở 0.5 mW/cm²; tối 100 nA max; VCE(sat) 0.4 V max ở 0.5 mA; 880 nm; "Daylight Filter"
- **[NCV]** https://www.onsemi.com/pdf/datasheet/ncv8402-d.pdf · "three terminal protected Low−Side Smart Discrete device ... suitable for harsh automotive environments"; "Internally Clamped 42 V"; VGS 5 V: 190/230 mΩ ở 25 °C, 350/460 ở 150 °C
- **[FGH]** https://www.onsemi.com/pdf/datasheet/fgh40n60smd-d.pdf · **[FGD]** https://www.onsemi.com/pdf/datasheet/fgd3245g2-f085-d.pdf · "N-Channel Ignition IGBT"; "ICE = 6 A, VGE = 4 V ... 1.13 1.25 V"; BVCER 420–480 V
- **[NTH]** https://www.onsemi.com/pdf/datasheet/nth4l040n120sc1-d.pdf · **[SIC]** https://www.onsemi.com/pdf/datasheet/tnd6237-d.pdf · "they require a 20−V, VDD gate drive during the on−state"; "pulled below ground (typically −5 V)"; Table 1
- **[LM1949]** https://www.ti.com/lit/ds/symlink/lm1949.pdf · "The current required to open a solenoid is several times greater than the current necessary to merely hold it open" · "peak and hold currents through the solenoid of 3.85 amps and 0.94 amps" · "closes when the current then falls below 0.3 amps" · "There is one reason why a zener is preferred over a clamp diode back to the battery line, the other reason being long decay times."
- **[DRV]** https://www.ti.com/lit/ds/symlink/drv8871.pdf · "dead time is automatically inserted to prevent shoot-through"; tDEAD 220 ns; Table 1; "The integrated charge pump of the device boosts VM internally and fully enhances the high-side FETs"
- **[SLUA]** https://www.ti.com/lit/an/slua618a/slua618a.pdf · "Switching speed and dv/dt immunity are severely limited, which excludes this circuit from switching applications."
- **[LM317]** https://www.ti.com/lit/ds/symlink/lm317.pdf · "The device requires up to 3V headroom (VI – VO) to operate in regulation."
- **[GAN]** https://www.ti.com/lit/an/snoaa36/snoaa36.pdf · "Unlike a MOSFET, there is no p-n junction within the lateral structure of a GaN FET and no body-diode" · LMG3410R070: https://www.ti.com/lit/ds/symlink/lmg3410r070.pdf
