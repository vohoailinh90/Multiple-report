# Viết bài cho người phổ thông

Lý do có tài liệu này: chủ repo đọc F01, F02, A01, J01 và thấy "vẫn còn hơi khó hiểu với người phổ thông" (2026-12-28). `document-expert` đã đọc hết bốn bài và 151 trang slide
để tìm nguyên nhân. Người đọc cần nghĩ tới khi viết: học hết lớp 9, chưa học chủ đề này, đọc trên điện thoại sau giờ làm.

Áp dụng cho bài mới từ F03, và cho bài cũ khi sửa. Spec của bài ghi khác thì theo spec.

## Vì sao bốn bài kia khó

Câu văn không dài (trung bình 13–16 tiếng). Cái khó nằm ở chỗ khác:

1. **Phản biện khi người đọc chưa hiểu ý.** Bài vừa giải thích, vừa cảnh báo. Người đọc nhớ "không phải A" mà không biết nó là gì.
2. **Quá nhiều danh sách.** Bộ ba, bộ bốn, bộ năm chồng lên nhau, không rõ cái nào là khung của bài.
3. **Lời canh nguồn chen vào lời kể.** "Theo X do Y dẫn lại", "suy luận của người viết", quy ước đọc `[Sn]` đặt ở đầu bài.
4. **Tên người, năm và thuật ngữ chỉ dùng một lần.** Người đọc không biết cái nào bỏ qua được.
5. **Định nghĩa trừu tượng**, dùng từ khó để giải thích từ khó.
6. **Ví dụ đời thường đến muộn**, lại viết như phiếu bài tập.
7. **So sánh chồng so sánh**, và hình của bài khác hình của deck.
8. **Slide quá nhiều chữ** (trung bình 86–113 tiếng), chữ nhỏ.

## Vì sao F02 được chấm 9/10 mà vẫn khó

Chủ repo hỏi câu này ngày 2026-12-28. Trả lời theo nhật ký phiên viết, PR #88 và lịch sử file:

| Lượt chấm F02 | Giao việc thế nào | Kết quả |
|---|---|---|
| Bản nháp, 2026-12-26 | Chấm bài, có đối chiếu nguồn | 8/10 (Dễ hiểu 4/5) |
| Sau khi sửa, 2026-12-26 | Gọi lại đúng agent ấy: "bài đã sửa theo nhận xét của bạn", xin 12 nhận xét từng câu | 9/10 |
| Đọc lại từ đầu, 2026-12-28 | Đóng vai người học hết lớp 9, tìm chỗ khựng và chỗ bỏ cuộc | **Dễ hiểu 2/5** |

Bài gần như không đổi giữa hai lần chấm sau. Cái đổi là câu hỏi. Các lỗi của quy trình:

1. **Agent soát lỗi thay vì đọc thử.** Hai góp ý nặng nhất ở lượt đầu là khớp nguồn (trạm kiểm duyệt thứ hai, con số 95%). Không lượt nào bắt agent kể lại bài.
2. **Agent đã biết quá nhiều khi chấm.** Nó đọc nguồn của Freud trước hoặc cùng lúc với bài, nên không còn là người mới.
3. **Sửa từng câu, không ai hỏi về cả bài.** Câu của F02 không dài (trung bình 13,3 tiếng). Cái khó là bốn bộ ba trong khoảng 800 chữ đầu và 38% số câu có "không", "chưa", "chẳng", "đừng". Góp ý từng câu không thấy được điều đó.
4. **Mỗi góp ý làm bài dày thêm.** Sau lượt sửa, bài tăng từ 5.573 lên 5.766 chữ: thêm định nghĩa, thêm lời rào, thêm chi tiết thí nghiệm.
5. **Agent chấm lại việc sửa của chính mình.** Điểm tăng vì 12 góp ý đã được làm, không phải vì bài dễ hơn.
6. **Khuôn đề đã khó sẵn.** `F02.expected.json` đòi ít nhất 3.500 chữ, 30 slide, 20 trích dẫn và 14 mục. Phiên viết không thể viết ngắn dù muốn.
7. **Điểm không có nghĩa rõ ràng.** Không có thang mô tả và không có ngưỡng đạt, nên "9/10" được hiểu là "đã dễ". Phiên điều phối chép điểm vào PR và gộp.

**Cách làm từ nay** (quy trình chấm nằm trong `.claude/agents/document-expert.md`):

- **Khuôn đề:** điều phối viết spec và `expected.json` cho bài phổ thông theo cỡ của F03 (2.300–4.500 chữ, 22–30 slide, `section_min_slides` 2), không chép khuôn F01/F02. Bài cũ viết lại cũng phải chốt khuôn mới trước.
- **Chấm hai lần, mỗi lần một agent mới:** một lần trên bản nháp trước khi làm deck, một lần trên bản cuối gồm bài và ảnh slide. Không gọi tiếp agent cũ bằng `SendMessage` để chấm lại.
- **Lời giao việc chỉ có:** id bài, đường dẫn ảnh slide, "làm đúng thứ tự trong file agent của bạn". Không đưa nguồn, điểm lần trước, danh sách đã sửa, hay số nhận xét muốn nhận.
- **Kiểm nguồn là việc khác**, giao riêng hoặc phiên chính tự làm.
- **Ngưỡng:** `ĐẠT` mới gộp, tức kể lại đúng các ý chính và Dễ hiểu từ 4/5. `CHƯA ĐẠT` vì cấu trúc thì dựng lại dàn ý, không vá câu.
- **Sau mỗi lượt sửa, chạy lại `readability.py`.** Phần chính dài hơn trước thì cắt bù.
- **Báo cho chủ repo** đoạn kể lại, chỗ còn khó và điểm. Điểm của agent chỉ là ước lượng; chủ repo thấy khó thì bài khó, dù điểm cao.

## Mười quy tắc

Đo bằng `python3 scripts/readability.py <id>`. "Tiếng" là một cụm chữ cách nhau bởi dấu cách. Con số là mục tiêu; lệch thì phải có lý do.

1. **Chuyện trước, tên sau.** Khoảng 150 tiếng đầu kể một việc đời thường, không có thuật ngữ, năm hay tên học giả. Mỗi khái niệm đi theo thứ tự: việc xảy ra → điều diễn ra trong đầu → tên gọi.
2. **Một nhân vật, một câu chuyện** từ câu đầu tới "Điều cần nhớ". Nói một lần rằng đó là nhân vật giả định.
3. **Câu ngắn:** trung bình ≤ 14 tiếng, không câu nào quá 25. Không ngoặc lồng ngoặc.
4. **Mỗi mục một ý mới**, ≤ 350 tiếng trong phần chính, mở bằng câu trả lời.
5. **Một khung duy nhất cho cả bài**, thêm tối đa hai danh sách khác, mỗi danh sách ≤ 4 mục.
6. **Tối đa 6 thuật ngữ** trong phần chính. Mỗi từ có câu nghĩa đời thường ≤ 15 tiếng và được dùng lại. Từ chỉ dùng một lần thì bỏ.
7. **Tối đa 3 tên người thật** trong phần chính. Tác giả nghiên cứu viết là "một nhóm nghiên cứu [S5]".
8. **Hiểu trước, nghi ngờ sau.** Phần đầu báo trước một câu ("đây là cách Freud hình dung; cuối bài sẽ nói phần nào còn tranh cãi"). Giới hạn và khoa học hôm nay gom vào một mục.
9. **Lời rào nói một lần.** `[Sn]` đặt ngay sau ý; các ý liền nhau cùng nguồn thì đặt một lần ở câu cuối.
10. **Slide:** một ý, một hình; trung bình ≤ 50 tiếng (tiêu đề và gạch trong `slides.json`), không trang nào quá 80. Đáp án nằm trên trang, không giấu trong ghi chú. Bài và deck dùng chung một hình ảnh xuyên suốt.

## Đơn giản mà không sơ sài: hai lớp

Chủ repo từng chê slide "sơ sài", nên không chỉ cắt ngắn. Bài chia hai lớp:

- **Phần chính** cho mọi người: câu chuyện, khái niệm, chỗ còn tranh cãi, điều cần nhớ.
- **`Đọc thêm`** cho người muốn đi sâu: lịch sử, năm tháng, tên tác giả, chi tiết nghiên cứu. Quy tắc 4–8 không áp dụng ở đây; quy tắc 3 vẫn áp dụng.

Đơn giản hóa không được làm sai: giữ đúng mức độ của nguồn ("có thể", "ngắn hạn", số người tham gia). Câu nào gọn hơn mà mạnh hơn nguồn thì viết lại.

## Thử trước khi giao

Gọi `document-expert` (agent mới) trên bản nháp, trước khi làm deck; rồi một agent mới khác trên bản cuối. Cách giao việc và ngưỡng đạt: mục "Cách làm từ nay" ở trên. Kể sai chỗ nào thì viết lại chỗ đó.
