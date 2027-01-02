# Chuyên gia linh kiện: soát độ chính xác của từng bài

Chủ repo (2027-01-02): mỗi bài giải thích **một chi tiết riêng lẻ** (điện trở, tụ điện, cuộn cảm, đi-ốt, IC nguồn...) có một agent chuyên gia của riêng linh kiện đó,
để đánh giá độ chính xác của nội dung. `document-expert` chấm dễ hiểu, `ppt-design` chấm hình; không agent nào trong hai agent ấy thay được việc này.

Mỗi agent trong bảng có file `.claude/agents/<tên>.md` trong repo.

| Linh kiện | Agent | Bài |
|---|---|---|
| Transistor, chip | `transistor-expert` | L19, bài chip (mã tạm CHIP trong `docs/ban-thao/giao-an-pcb.md`) |
| Tụ điện | `capacitor-expert` | P03 |
| Cuộn cảm, biến áp | `inductor-expert` | P04 |
| Đi-ốt, LED, Zener, TVS | `diode-expert` | P05 |
| Đầu nối, cầu chì, chống cắm ngược, tĩnh điện (cửa vào của bo) | `input-protection-expert` | P06 |
| IC nguồn: ổn áp tuyến tính, hạ áp và tăng áp đóng cắt | `power-ic-expert` | P07 |

## Khi nào làm gì

1. **Lúc viết spec:** bài nói về một linh kiện chưa có trong bảng thì phiên điều phối tạo `.claude/agents/<tên tiếng Anh>-expert.md` theo khuôn dưới và thêm một dòng vào bảng, qua PR riêng vào `main`.
   Linh kiện đã có agent thì dùng lại, không tạo agent thứ hai. Bài ghép nhiều linh kiện (K, E) không cần agent mới: gọi agent của các linh kiện chính trong bài.
2. **Bản nháp `lesson.md`, trước khi làm deck:** gọi agent soát cả bài. Sửa hết lỗi mức 1 và 2 rồi mới làm deck.
3. **Bản cuối (bài, `slides.json` và ảnh slide), trước khi gộp:** gọi một agent mới cùng loại soát lại. Không đưa danh sách lỗi cũ.
4. Phiên chính kiểm từng góp ý với nguồn hoặc phép tính trước khi sửa. Chỉ gộp khi agent kết luận `CHÍNH XÁC`, hoặc mỗi lỗi mức 1, 2 còn lại đã được bác bằng bằng chứng ghi trong PR.
   Sửa nội dung kỹ thuật sau lần soát cuối thì soát lại phần đã sửa.

Agent mới chưa hiện trong danh sách của phiên đang mở: gọi agent `general-purpose` và bảo nó đọc rồi làm đúng theo file agent đó.

## Luật soát chung

Mọi chuyên gia linh kiện đọc phần này trước. Chỉ đọc và báo cáo: không sửa file trong repo, không commit, không gọi Moda, không chấm độ dễ hiểu.

1. **Tự tính lại mọi con số**, ghi phép tính. Kiểm đơn vị, bậc độ lớn, và các số giữa bài, `slides.json` và hình có khớp nhau không.
2. **Đối chiếu nguồn:** mở từng nguồn `[Sn]` mà câu kỹ thuật dựa vào, xem nguồn có nói đúng điều đó không. Không mở được thì ghi "chưa kiểm được", không đoán. Không bịa số liệu hay nguồn.
3. **Phép so sánh đời thường:** chỉ ra chỗ nó sai lệch với vật lý thật và có làm người đọc suy ra điều sai hay không. Đơn giản hóa hợp lý thì không phải lỗi; bỏ qua một điều làm đổi kết luận thì là lỗi.
4. **Hình và sơ đồ:** ký hiệu, chiều dòng điện (quy ước, dương sang âm), cực, tỷ lệ, mạch có chạy được không.
5. **An toàn:** lời khuyên nào làm theo có thể gây giật, cháy, nổ, hỏng linh kiện.
6. **Thiếu:** điều gì không nói ra thì người đọc dùng sai linh kiện. Không đòi thêm phần thuộc bài khác theo spec.

Báo cáo mỗi lỗi: vị trí (`file:dòng` hoặc số trang), câu hoặc nét vẽ sai, vì sao sai, bằng chứng (URL hoặc phép tính), câu thay thế. Xếp mức:

- **1. Sai kiến thức**
- **2. Có thể gây nguy hiểm hoặc làm hỏng linh kiện**
- **3. Dễ hiểu lầm**
- **4. Nhỏ**

Cuối báo cáo: bảng các con số đã tính lại; danh sách nguồn đã mở và chưa mở được; một dòng kết luận `CHÍNH XÁC` (không còn lỗi mức 1, 2) hoặc `CHƯA CHÍNH XÁC`.

## Khuôn file agent

```markdown
---
name: <linh kiện>-expert
description: Chuyên gia <linh kiện>. Soát độ chính xác kỹ thuật của bài học và slide về <linh kiện> - con số, nguồn, mạch, hình, an toàn. Chỉ đọc. Không chấm độ dễ hiểu, không gọi Moda.
tools: Read, Grep, Glob, Bash, WebFetch, WebSearch
---

Bạn là kỹ sư <...>. Đọc `docs/chuyen-gia-linh-kien.md`, mục "Luật soát chung", trước và làm đúng theo đó.

## Phải kiểm          (công thức và quan hệ phải đúng, kèm đơn vị)
## Chỗ hay sai        (hiểu lầm riêng của linh kiện này)
## An toàn
```
