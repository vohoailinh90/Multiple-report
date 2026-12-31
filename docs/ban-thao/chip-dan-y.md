# Dàn ý: Chip, từ một van đến hàng tỉ van

Bản chờ duyệt, 2026-12-31. Agent `pcb-curriculum-expert` soạn. Chưa viết bài, chưa làm slide.
Bản này thay mục 6 "Bài riêng về chip" trong `L19-dan-y.md`. Mã `CHIP` là **mã tạm**.

**Quy mô đề nghị:** 7 chương và phần kết, 67 trang. Muốn nắm nhanh thì đọc 7 trang chốt (đánh dấu ★).

## 1. Đã nói ở đâu, bài này nói gì

Tôi đã đọc hết L20 và L21. Hai bài ấy nói về **những con chip đã làm xong**: ghép với nhau ra sao (L20), cất dữ liệu ở đâu (L21).
Chưa bài nào nói **một con chip biết tính, biết nhớ và được làm ra thế nào**. Đó là phần của bài chip.

| Chủ đề | L20 (chiplet) đã nói | L21 (ổ đĩa, bộ nhớ) đã nói | Bài transistor sẽ nói | Bài chip nói |
|---|---|---|---|---|
| Transistor | Là công tắc 1/0 | Ô SRAM cần 6 con, ô DRAM cần 1 con | Toàn bộ: bên trong, các loại, mạch | Không giảng lại |
| Cổng logic | Không | Không | Cổng đảo, cổng NAND | **Từ NAND đến phép cộng** |
| Nhớ một bit | Không | Có những loại nào, đặc tính ra sao | Không | **Mạch giữ được một bit thế nào** |
| CPU làm theo lệnh | Chỉ nhắc tới lõi | CPU đọc từ RAM và cache | Không | **Vòng lấy lệnh, hiểu, làm, ghi** |
| HDD, SSD, RAM, kim tự tháp bộ nhớ | Không | **Toàn bộ** | Không | Một trang nhắc, dẫn sang L21 |
| Wafer, die, "tỉ lệ chip tốt" | Giải thích từng từ, có ảnh thật | Không | Không | Nhắc nghĩa trong một câu |
| Cát → wafer → in mạch | Chỉ có giới hạn một lần phơi sáng | Không | Cách pha chất vào silicon | **Toàn bộ các bước** |
| "7 nm", "3 nm" | Là tên thế hệ | Không | Vì sao con số không phải kích thước | Nhắc một câu |
| FinFET, GAA | Không | Không | Một trang nhận mặt | **Vì sao phải đổi hình** |
| Nhiệt và điện của chip | Nhiệt khi ghép nhiều mảnh | Không | Nhiệt của một van | **Vì sao chip không chạy nhanh mãi được** |
| Đóng gói thường (chân, bi hàn) | Chỉ có một đoạn định nghĩa | Không | Vỏ của transistor rời | **Toàn bộ** |
| Đóng gói tiên tiến, chiplet, UCIe | **Toàn bộ** | Không | Không | Một trang, dẫn sang L20 |
| HBM | Cấu tạo, mặt cắt thật | Các thế hệ, số liệu | Không | Nằm trong trang dẫn trên |
| Ai thiết kế, ai đúc | Vài ví dụ sản phẩm | Không | Không | **Toàn bộ** |
| GPU, CUDA | GPU là ví dụ của chiplet | GPU cần HBM | Không | Một trang; phần còn lại ở chặng 3 của giáo án |

Chữ đậm là nơi làm chủ chủ đề. L20 và L21 có trùng nhau ở phần HBM. Bài chip không nhắc lại lần thứ ba.

## 2. Cách kể

- **Một con chip, một việc.** Bo mạch của Minh (trong bài transistor) biết đúng giờ thì mở bơm. Cả bài trả lời: *con chip đen trên bo làm việc đó thế nào?*
  Muốn vậy nó phải **đếm**, phải **nhớ**, phải **làm theo lệnh**. Rồi ta xem người ta chế tạo ra nó.
- **Hình xuyên suốt: thang ghép.** 1 van → cổng → mạch cộng → ô nhớ → bộ xử lý → con chip. Mỗi trang sáng một bậc.
- **Mỗi mạch được chạy thử bằng số thật,** không chỉ vẽ ra.
- **Mỗi bước nhà máy theo ba ô:** trước, làm gì, sau.
- Chương sau chỉ dùng điều chương trước đã giải thích. Mỗi chương tối đa 6 từ mới.

## 3. Học trước

- **Bắt buộc:** bài transistor. Cần nhất: chất pha (chương 2), MOSFET (3B), cổng đảo và NAND (chương 6).
- **Nên có, đọc trước hay sau đều được:** [L20](../../lessons/L20/lesson.md), [L21](../../lessons/L21/lesson.md). Từ nào mượn của hai bài ấy thì được nhắc nghĩa tại chỗ.

## 4. Dàn ý từng chương

Mở đầu: bìa và mục lục (2 trang).

### Chương 1. Con chip trên bo của Minh (6 trang)

*Trong miếng nhựa đen có gì?*

1. Miếng nhựa đen biết đếm giờ
2. Mở nắp ra: một mảnh silicon nhỏ, rất nhiều đường nối, rồi mới tới chân
3. Transistor, chip, bo mạch: ba bậc khác nhau
4. Bốn nhóm chip: tính toán, nhớ, xử lý tín hiệu (âm thanh, cảm biến), nguồn điện
5. Trong nhóm tính toán: CPU, vi điều khiển, GPU và SoC khác nhau ở việc
6. ★ Chốt chương

→ *Bên trong chỉ toàn là van. Van làm sao biết cộng?*

### Chương 2. Van biết tính (9 trang)

*Từ đóng và mở, làm sao ra được phép cộng?*

1. Quy ước: điện áp thấp là 0, điện áp cao là 1
2. Nhắc lại cổng đảo và cổng NAND của bài transistor
3. Chỉ từ NAND, ghép được ĐẢO, VÀ, HOẶC
4. Cổng "khác nhau thì 1" (XOR)
5. Đếm chỉ bằng 0 và 1: vì sao 5 viết là 101
6. Cộng hai số một bit: một mạch cho kết quả, một mạch cho số nhớ
7. Nối bốn mạch cộng thành hàng, chạy thử 3 + 5 = 8
8. Mạch chọn đường: chọn cộng, so sánh hay chép
9. ★ Chốt chương

→ *Tính xong, tắt tín hiệu vào là mất kết quả. Phải nhớ được.*

### Chương 3. Van biết nhớ và làm theo lệnh (10 trang)

*Con chip nhớ một số bằng cách nào? "Chạy chương trình" là gì?*

1. Hai cổng đảo giữ tay nhau: một bit đứng yên
2. Thêm cửa để ghi: chỉ nhận số mới khi được phép
3. Nhịp đồng hồ: cả con chip cùng bước
4. Tám ô nhớ đứng cạnh nhau: thanh ghi
5. Thanh ghi và mạch cộng: thành bộ đếm giờ
6. Ba cách giữ một bit: vòng khóa, xô điện, điện tích bị nhốt; các loại bộ nhớ → **L21**
7. Lệnh cũng chỉ là con số
8. Bốn việc lặp mãi: lấy lệnh, hiểu lệnh, làm, ghi kết quả
9. Chạy thử: đếm, so với giờ tưới, mở bơm
10. ★ Chốt chương

→ *Một con chip cần hàng triệu, hàng tỉ van. Ai đặt từng con vào chỗ?*

### Chương 4. Từ cát đến con chip (12 trang)

*Không ai lắp từng van. Vậy chúng xuất hiện thế nào?*

1. Cả hành trình trên một trang
2. Từ cát đến silicon rất tinh khiết
3. Kéo một thỏi tinh thể từ silicon nóng chảy
4. Cắt thành tấm tròn (wafer), đánh bóng như gương
5. Phủ chất nhạy sáng, rồi chiếu hình mạch qua khuôn
6. Rửa và ăn mòn: hình sáng tối thành rãnh thật
7. Bắn chất pha vào đúng chỗ, rồi nung: vùng N và vùng P ra đời
8. Làm Gate: lớp cách điện rất mỏng, rồi tới chân điều khiển
9. Dựng nhiều tầng dây kim loại phía trên
10. Lặp lại nhiều vòng, vòng sau phải khớp vòng trước
11. Phòng sạch: một hạt bụi hỏng một con chip (tỉ lệ chip tốt: xem L20)
12. ★ Chốt: chụp hình, ăn mòn, pha, phủ, rồi lặp lại

→ *In được rồi. Vì sao cứ phải in nhỏ hơn mãi?*

### Chương 5. Nhỏ lại, và cái nóng (9 trang)

*Nhỏ hơn thì được gì? Vì sao nhịp của chip không tăng mãi?*

1. Nhỏ hơn: nhiều van hơn trên cùng diện tích
2. Mỗi lần chuyển 0 ↔ 1 là nạp rồi xả một xô điện nhỏ
3. Công thức một dòng: xô to, điện áp cao, chuyển nhiều lần thì nóng
4. Hạ điện áp lợi nhất: giảm một nửa, phần nhiệt này còn một phần tư
5. Van quá nhỏ thì khóa không kín
6. Dựng lối đi lên cho Gate ôm quanh: FinFET, rồi GAA
7. Khoảng 2005–2007: nhỏ hơn không còn tự mát hơn
8. Lối thoát: nhiều lõi, và chip chuyên một việc như GPU → chặng chip AI
9. ★ Chốt chương

→ *Tấm wafer đã in xong. Làm sao ra được con chip có chân?*

### Chương 6. Cắt, đóng gói, thử (7 trang)

*Mảnh silicon mỏng manh thành linh kiện hàn được ra sao?*

1. Thử ngay trên wafer, đánh dấu con hỏng, rồi cắt rời
2. Nối ra ngoài cách một: những sợi dây rất mảnh
3. Nối ra ngoài cách hai: úp mặt xuống, nối bằng bi hàn
4. Nhận mặt các kiểu vỏ: hai hàng chân, bốn cạnh chân, không chân, bi ở bụng
5. Thử lần cuối và xếp hạng: chạy nhanh bán giá khác
6. Khi một mảnh không đủ: chiplet và HBM → **L20**
7. ★ Chốt chương

→ *Ai làm tất cả những việc này? Và mua một con về thì đọc gì?*

### Chương 7. Người làm chip và người dùng chip (6 trang)

*Hãng ghi tên trên chip có tự làm ra chip không?*

1. Thiết kế: từ mô tả bằng chữ đến bản vẽ từng lớp
2. Ai làm việc gì: hãng chỉ thiết kế, hãng chỉ đúc, hãng tự làm cả hai; thêm hãng đóng gói và thử, hãng làm máy
3. Chuyện dây chuyền: một con chip đi qua tay ai
4. Đọc datasheet một con chip: nguồn, chân, mức tín hiệu, dòng tối đa, vỏ
5. Chip hỏng vì gì: tĩnh điện, sai điện áp, nóng; cầm và cắm thế nào
6. ★ Chốt chương

### Kết (6 trang)

1. Điều cần nhớ, trên một trang
2. Tự kiểm tra, đáp án ngay trên trang
3. Từ điển nhỏ
4. Đi tiếp đâu: vi điều khiển, chiplet, bộ nhớ, GPU
5. Nguồn tham khảo (2 trang, trang 5 và 6)

**Tổng:** 2 + 6 + 9 + 10 + 12 + 9 + 7 + 6 + 6 = **67 trang**.
Nơi dẫn sang bài khác: L21 một trang (3.6), L20 một trang (6.6). Đúng luật "nhắc tối đa một trang".

## 5. Đọc thử một trang

Trang 7 của chương 2:

> **Chạy thử 3 + 5**
>
> Số 3 viết bằng bốn bit là 0011. Số 5 là 0101. Bốn mạch cộng đứng thành hàng, bắt đầu từ **bên phải**.
>
> | Mạch | Hai bit vào | Nhớ vào | Kết quả | Nhớ ra |
> |---|---|---|---|---|
> | 1 | 1 và 1 | 0 | 0 | 1 |
> | 2 | 1 và 0 | 1 | 0 | 1 |
> | 3 | 0 và 1 | 1 | 0 | 1 |
> | 4 | 0 và 0 | 1 | 1 | 0 |
>
> Đọc từ mạch 4 về mạch 1: **1000**, tức là 8. Không mạch nào "biết toán". Mỗi mạch chỉ mở và khóa theo hai bit của nó và số nhớ từ bạn bên cạnh.

## 6. Không nói trong bài này

| Chủ đề | Bài chịu trách nhiệm |
|---|---|
| Bên trong transistor, các loại transistor | Bài transistor |
| SSD, HDD, RAM, giá, cách chọn | L21 |
| 2.5D, 3D, TSV, UCIe, các chip ghép | L20 |
| Vi điều khiển: chân vào ra, định thời, nạp chương trình | `P09` (mã tạm, xem `giao-an-pcb.md`) |
| Hàn chip lên bo | `P10` |
| Bên trong GPU, CUDA | `G01`–`G05` |

## 7. Nguồn

Đã mở được ngày 2026-12-31 (Wikipedia tiếng Anh):

| Dùng cho | Nguồn |
|---|---|
| NAND ghép được mọi cổng | [NAND logic](https://en.wikipedia.org/wiki/NAND_logic) |
| Mạch cộng | [Adder (electronics)](https://en.wikipedia.org/wiki/Adder_%28electronics%29) |
| Giữ một bit; bộ đếm | [Flip-flop](https://en.wikipedia.org/wiki/Flip-flop_%28electronics%29) |
| Vòng lệnh | [Instruction cycle](https://en.wikipedia.org/wiki/Instruction_cycle) |
| Kéo tinh thể | [Czochralski method](https://en.wikipedia.org/wiki/Czochralski_method) |
| Chiếu hình mạch | [Photolithography](https://en.wikipedia.org/wiki/Photolithography), [EUV lithography](https://en.wikipedia.org/wiki/EUV_lithography) |
| Các bước nhà máy, phòng sạch, thử | [Semiconductor device fabrication](https://en.wikipedia.org/wiki/Semiconductor_device_fabrication) |
| Nhiệt tỉ lệ với C × V² × f | [Processor power dissipation](https://en.wikipedia.org/wiki/Processor_power_dissipation) |
| Mốc 2005–2007, chuyển sang nhiều lõi | [Dennard scaling](https://en.wikipedia.org/wiki/Dennard_scaling) |
| Hai cách nối, vỏ bi hàn | [Wire bonding](https://en.wikipedia.org/wiki/Wire_bonding), [Flip chip](https://en.wikipedia.org/wiki/Flip_chip), [Ball grid array](https://en.wikipedia.org/wiki/Ball_grid_array) |
| Xếp hạng chip | [Product binning](https://en.wikipedia.org/wiki/Product_binning) |
| Ai thiết kế, ai đúc | [Foundry model](https://en.wikipedia.org/wiki/Foundry_model) |

FinFET và tên "3 nm" dùng lại nguồn trong `L19-noi-dung-ky-thuat.md`.

**Còn cần nguồn:** chuyện dây chuyền có tên hãng thật (7.3); làm sạch silicon từ cát (4.2); ảnh từng bước nhà máy có giấy phép dùng lại; chip hỏng vì tĩnh điện (có thể dùng nguồn S10 của L19).
Bảng so sánh giá và thị phần các hãng thì không làm: đổi nhanh và khó kiểm.

## 8. Bạn cần quyết

1. **Độ dài:** giữ 67 trang, hay bỏ chương 7 trừ trang datasheet và trang chip hỏng (còn 63)? *Đề nghị: giữ 67.*
2. **Chương 2 và 3 (van biết tính, biết nhớ)** là phần khó nhất nhưng trả lời đúng câu "transistor liên hệ với chip thế nào". *Đề nghị: giữ, và cho đọc thử hai chương này trước.*
