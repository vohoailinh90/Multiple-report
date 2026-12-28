# Dựng lại deck cũ bằng sơ đồ khối: thiết kế và mã vẽ từng trang

Dùng khi chủ repo muốn dựng lại một deck mà **giữ nguyên số slide** (quyết định 2026-12-25, bắt đầu với L19–L21). Thư mục của bài là `lessons/<id>/deck-src/`.

Bạn là agent `ppt-design`. Đọc `.claude/agents/ppt-design.md`, `docs/deck-so-do-khoi.md`, xem ảnh deck mẫu L22 (đổi `lessons/L22/L22_OKX trong giao dịch.pptx` thành ảnh trong thư mục tạm) để biết mức sinh động chủ repo đã duyệt.
Bạn vừa thiết kế vừa **viết mã vẽ từng trang** và xem trước tại chỗ. Phiên chính sẽ gửi đúng mã đó lên Moda. Bạn không gọi Moda, chỉ ghi trong thư mục được giao.

## Chủ repo đã chốt
- **Giữ nguyên số slide và đủ ý như deck cũ.** Mỗi phần tử của `slides.json` là một slide, cùng thứ tự, cùng `section`, `chapter`, `sources`. Tiêu đề có thể viết lại thành kết luận dễ hiểu hơn.
- Phong cách sơ đồ khối: một hình ảnh xuyên suốt, 3-6 khối màu theo chương, mỗi slide một sơ đồ đúng hình dạng của ý. Người đọc phổ thông nhìn hình là nhớ ý. Tránh hàng thẻ đều nhau;
  không hai slide liền nhau cùng bố cục. Bảng tra cứu vẫn được là bảng, nhưng phải có hình hoặc cột vẽ bằng khối.
- Ảnh thật trong `images` của slide: giữ, đặt làm một phần của sơ đồ (nhãn, mũi tên chỉ vào), kèm dòng ghi công `credit` rút gọn cỡ >= 22 trên slide. Ảnh là hình vẽ sơ đồ (png tự vẽ) thì vẽ lại bằng khối thay vì chèn.
- Slide có `body`: rút thành sơ đồ, phần dài chuyển vào `notes`. Khoảng 70 chữ mỗi slide; slide bảng có thể tới 110.
- Chỉ dùng sự kiện có trong `lesson.md`. Giữ lời cảnh báo, chữ "khoảng", "ví dụ giả định", mốc thời gian số liệu và `[Sn]` (đặt ở chân slide). Phép so sánh đời thường phải ghi là so sánh.

## Kết quả cần ghi vào thư mục của bạn
1. `prelude.js`: `const ID='Lxx',N=<số trang kể cả bìa>;`, hàm `tok(x,y,dark)` vẽ hình xuyên suốt nhỏ (cao 40) ở chân trang tâm (x,y), màu chương, và hàm vẽ dùng lại (giữ ngắn).
2. `p01.js` ... mỗi trang một file. p01 là bìa: `P='PAGE';update(P,{background:'#..'});...` không chân trang; có tên bài đầy đủ, câu hỏi mở bài, hình xuyên suốt lớn, các khối nhớ. Trang khác mở đầu bằng
   `S('PAGE',n,nền,'CHƯƠNG k · TÊN',màu,'Tiêu đề','Câu phụ','Nguồn: [S1]. ...',{k:1 nếu nền tối, cx: màu chữ của nhãn})`. Trang mục lục nhãn `MỤC LỤC`, tiêu đề đúng `Mục lục`; trang nguồn nhãn `NGUỒN THAM KHẢO`.
3. `slides-moi.json`: bản mới đầy đủ của `slides.json` (giữ `title`, `subtitle` và mọi trường cấp cao; giữ `images`), với `bullets` là chữ thật sự có trên slide, `notes` 80-200 chữ chứa phần giải thích đã rút khỏi slide,
   `layout` là kiểu gần nhất, `tone` là nền thật (dark/light). Bỏ `body`/`facts` khi không còn layout explainer/profile-card/annotated-figure. `chapter` viết đúng như trên nhãn (nếu nhãn viết hoa thì `chapter` và gạch mục lục cũng viết hoa).
   Nhãn phải là `CHƯƠNG k · <chapter>` với k là thứ tự trong mục lục.
4. `ban-thiet-ke.md`: ngắn: hình xuyên suốt, bảng màu, ý từng slide một dòng, những gì rút khỏi slide.

Cổng kiểm: không hai layout giống nhau liền kề; không quá 3 slide liền cùng tone (bìa tính là dark); slide nguồn tối; `[Sn]` trong chữ phải có trong `sources`; giới hạn gạch theo layout: timeline/layers/lookup-table/numbered-rows 1-6, card-grid 1-4,
flow 1-5, two-column-comparison 2-6, connection-diagram 1-4, one-big-number 1-3, one-highlighted-sentence 1-4, figure 3-4 (cần `images`), contents 3-8; gạch <= 160 ký tự. Các ngưỡng khác ở `lessons/<id>.expected.json` (không sửa).
Kiểm bằng: chép repo vào thư mục tạm, thay `slides.json` ở bản chép, chạy `python3 scripts/deckgen/check_lesson.py . <id>` tại đó. Lỗi "text overflow" của gen.py cũng phải sạch.

## Bộ vẽ (`scripts/deckgen/blocks/kit.js`, đọc trước)
R chữ nhật, E elip, G đa giác n cạnh, T chữ (o: b đậm, c giữa, r phải, t neo trên, f font tiêu đề), H chữ html (đậm, màu, liên kết), B khối có chữ giữa, L đoạn thẳng (a mũi tên cuối, b mũi tên đầu, d nét đứt), PL gấp khúc, A cung tròn (độ),
M ảnh (mã `file_...` tra trong `scripts/deckgen/file_ids.json`), S đầu và chân trang. o chung: s màu viền ('' hoặc 0 là không viền), w độ dày, r bo góc, sh bóng cứng (thường 8), d nét đứt, a góc xoay, op độ mờ.
Chỉ có các hàm này và JS thường (vòng lặp được khuyến khích để mã ngắn). Không `path`, không gradient. Emoji dùng được trong T; đừng dùng cho hình chính.
Mã mỗi trang nên dưới 2.200 ký tự (mã được gửi tay lên Moda, càng gọn càng tốt), dưới 130 nút.
Xem trước: `node scripts/deckgen/blocks/preview.js <id> <thư mục> [trang]` ra `img/pNN.png`, `img/sheet-XX.png` và danh sách lỗi (tràn chữ, ra ngoài khung, chạm góc logo). Phải sạch lỗi.
Vùng sơ đồ y 220-945, x 96-1824; chữ thân >= 28 (chú thích, ghi công ảnh, bảng dày >= 24), chữ trên nền tương phản >= 4,5:1. Chân trang tối đa khoảng 95 ký tự.

## Cách làm
Thiết kế cả deck trước, viết prelude và 4-5 trang đầu, xem ảnh, chỉnh hệ thống, rồi viết tiếp theo cụm 8 trang. **Mở ảnh từng trang** (sheet rồi trang nghi lỗi) và tự sửa: chữ đè, lệch, khoảng trống chết, mũi tên không chạm khối, hình không nói lên ý.
Đừng dừng ở mức đúng mẫu: mỗi trang phải có thứ để nhớ. Cuối cùng đối chiếu lại từng con số với `lesson.md`.
Báo cáo ngắn: số trang, kết quả preview và cổng kiểm, điểm còn yếu, số liệu hay ý nào của slide cũ bạn thấy sai so với bài.

## Gửi lên Moda (phiên chính, sau khi ảnh xem trước đã đạt)

1. `canvas_create` đủ số trang (1920 × 1080, `skip_brand_kit`), rồi `node scripts/deckgen/blocks/bundle.js lessons/<id>/deck-src <thư mục tạm>`: gói bộ vẽ, prelude và các trang thành
   `send-1.js`, `send-2.js`... dưới giới hạn 16.384 ký tự và 500 hình mỗi lệnh, thay `PAGE` bằng mã trang Moda.
2. Gửi nguyên văn từng gói bằng `canvas_edit`. Trang gửi lại phải xoá phần tử cũ trước (`canvas_delete` theo id), nếu không hình sẽ chồng lên nhau.
3. Ảnh chưa có trong `scripts/deckgen/file_ids.json`, hoặc mã `file_...` không mở được ở tài khoản Moda hiện tại (lỗi `missing_assets`, không trang nào được ghi): `upload` theo tên tệp, PUT tệp lên
   liên kết nó trả về, `upload` lại với `storage_key` để lấy mã mới, rồi thay mã trong các `pNN.js`.
4. Xuất PPTX (`fresh`), `finish_deck.py`, soi ảnh, `document-expert` chấm, sửa, `decks.py record`: như `docs/deck-so-do-khoi.md`.

Điều đã thử trên Moda: `path` không hiện hình; đường thẳng chỉ nhận hai điểm, toạ độ tuyệt đối; chữ Arial hiện thành Inter trên canvas (finish_deck đổi lại); chữ quá khung bị tự thu nhỏ kèm cảnh báo.
Bài cũ chưa có mục lục: thêm slide mục lục và `chapter` khi dựng lại, nên deck dài hơn một trang.
