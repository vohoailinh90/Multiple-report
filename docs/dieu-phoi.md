# Điều phối nhiều phiên: ai giữ bài nào

Nhiều phiên Claude cùng làm trong repo này, mỗi phiên trong một container riêng và trên một nhánh riêng. Chúng chỉ nhìn thấy nhau qua remote git.
Tài liệu này là luật và bảng giữ bài; công cụ là `scripts/claims.py`. Nghiên cứu nguồn gốc (cách tool-marketing-studio làm) nằm ở
`docs/dieu-phoi-nhieu-phien.md`.

**Quyết định của chủ repo: tối đa 3 phiên viết chạy cùng lúc** (2026-10-24; trước đó là 2, quyết định 2026-10-21). Phiên phản biện (chỉ đọc) không tính. Deck do phiên điều phối dựng, trừ khi điều phối giao phiên viết dựng lại deck của bài nó giữ (luật 8).

**Mã bài** (2026-10-24): `L<nn>` là series chung; `F<nn>` (Freud), `A<nn>` (Adler), `J<nn>` (Jung) là giáo trình Freud–Adler–Jung. Từ 2026-12-31 thêm `P`, `K`, `G`, `E` cho giáo trình điện tử (`docs/ban-thao/giao-an-pcb.md`). Cùng một luật và cùng một công cụ cho mọi tiền tố. `claims.py next` và `claim --new` chỉ cấp số `L`; các mã khác do điều phối chọn theo giáo trình, tạo `lessons/<id>.spec.md` và `expected.json` trước khi giao.

## Luật

1. **Chỉ điều phối cấp số hiệu.** Số bài mới lấy bằng `python3 scripts/claims.py next`; điều phối tạo `lessons/<id>.spec.md` và
   `lessons/<id>.expected.json`, đưa lên `main` bằng PR, **rồi** mới giao cho phiên viết. Phiên viết không tự chọn số. (Lần `L01` bị hai phiên
   dùng cho hai bài khác nhau, 2026-10-20, là lỗi mà luật này chặn.) Khuôn cho người phổ thông theo cỡ của F03, không chép khuôn F01/F02: `docs/viet-de-hieu.md`.
2. **Claim trước khi viết.** Phiên viết tạo nhánh `claude/lesson-<id>` từ `main` mới nhất, chạy `claims.py claim <id> --publish`. Bị từ chối (thoát 1) thì
   **dừng và báo điều phối**, không đổi sang cách khác để lách. Thoát 2 là không đọc được remote: sửa mạng, không đoán.
3. **Một bài một nhánh một chủ.** Tên nhánh là chủ khoá. Nhánh: `claude/lesson-<id>` (viết, sửa), `claude/review-<id>-a` và `-b` (phản biện, chỉ đọc),
   `claude/decks-<ids>` (điều phối dựng deck). Đừng đổi tên nhánh đang giữ khoá (khoá mồ côi): `release` trước.
4. **Phiên viết chỉ ghi trong `lessons/<id>/`** (và file khoá `lessons/<id>.claim.json`). Không sửa `expected.json`, `lessons/README.md`, `docs/`, `scripts/`,
   `CLAUDE.md`. Trước khi báo xong: `claims.py scope <id>` phải thoát 0.
5. **Giữ nhịp tim.** Mỗi vài giờ và trước mỗi lần push: `claims.py touch --publish`. Khoá im quá **24 giờ** là "stale": ai cũng nhận lại được bằng
   `claim <id> --take-stale`, và phiên cũ nếu tỉnh dậy thì thua (`verify` báo). Khoá của chính mình đã quá hạn thì `touch` không gia hạn được: `claim <id> --publish` lại, và chỉ được khi còn chỗ trong 3 phiên. Hạn 24 giờ do chủ repo chốt (2026-10-21); đổi `LEASE_HOURS` trong script nếu cần.
6. **Xong thì `finish`.** `claims.py finish <id> --publish` (cần `lessons/<id>/lesson.md`), commit file khoá cùng bài. PR mang khoá `doing` sẽ bị
   `claims.py check --merge-ready` chặn (CI chạy lệnh này).
7. **Bài đã viết xong muốn viết lại hoặc sửa** cần cờ `--rewrite` (điều phối bảo thì mới dùng). Bài đang có việc dở trên nhánh khác bị từ chối trừ khi
   điều phối bảo dùng `--ignore-drafts`.
8. **Moda: mỗi deck một phiên, mỗi phiên một deck một lúc.** Mặc định phiên điều phối dựng, tuần tự. Phiên viết được điều phối giao "dựng lại deck" thì tự
   dựng trên Moda, nhưng chỉ bài mình đang giữ khoá, chỉ canvas do chính mình tạo, và chỉ trong phiên chính, không qua subagent (chủ repo, 2026-12-25).
   Không sửa, xoá hay chia sẻ canvas khác. Trước khi dựng, `canvas_search` theo id bài. Dựng lại theo phong cách sơ đồ khối thì tạo canvas mới tên
   `Multiple-report · <id> · <tên> (sơ đồ khối)` và để nguyên canvas cũ, kể cả khi canvas cũ báo `canvas_not_found`. Ngoài đợt dựng lại đó, thấy
   `canvas_not_found` (canvas của tài khoản Moda khác) thì hỏi chủ repo, không dựng canvas thứ hai.
9. **Gộp xong thì xoá nhánh.** Điều phối xoá nhánh đã gộp để danh sách nhánh chỉ còn việc đang chạy.

## Bảng giữ bài

Chỉ phiên điều phối sửa. Không ghi số đếm (số liệu lấy từ `claims.py status` và `decks.py todo`). `claims.py check` đọc bảng này: cột đúng tên, giá trị
trong tập cho phép, và không quá 3 nhánh cùng ở `viết`/`sửa` với trạng thái `giao` hoặc `đang làm`.

Việc: `viết`, `phản biện a`, `phản biện b`, `sửa`, `deck`. Trạng thái: `giao`, `đang làm`, `chờ phản biện`, `chờ PR`, `xong`.

| Bài | Việc | Nhánh | Phiên | Trạng thái | Cập nhật |
|---|---|---|---|---|---|
| L11 | sửa | `claude/lesson-L11` | session_01G8FY… | xong | 2026-10-22 |
| L12 | sửa | `claude/lesson-L12` | session_01CcCX9q4K… | xong | 2026-12-26 |
| L12 | sửa | `claude/lesson-L12` | session_01APRS… | xong | 2026-10-22 |
| L13 | sửa | `claude/lesson-L13` | session_013hwz… | xong | 2026-10-22 |
| L14 | sửa | `claude/lesson-L14` | session_012AtG… | xong | 2026-10-22 |
| L18 | sửa | `claude/lesson-L18` | session_01CcCX9rDr… | xong | 2026-12-25 |
| L14 | sửa | `claude/lesson-L14` | session_01CcCX9qwz… | xong | 2026-12-25 |
| L16 | sửa | `claude/lesson-L16` | session_01CcCX9rDr… | xong | 2026-12-25 |
| L13 | sửa | `claude/lesson-L13` | session_01CcCX9qwz… | xong | 2026-12-25 |
| L15 | sửa | `claude/lesson-L15` | session_01CcCX9rDr… | xong | 2026-12-25 |
| L10 | sửa | `claude/lesson-L10` | session_01CcCX9qwz… | xong | 2026-12-25 |
| L01 | sửa | `claude/lesson-L01` | session_01CcCX9q4K… | xong | 2026-12-25 |
| L03 | sửa | `claude/lesson-L03` | session_01CcCX9qf9… | xong | 2026-12-25 |
| L02 | sửa | `claude/lesson-L02` | session_01CcCX9q4K… | xong | 2026-12-25 |
| L04 | sửa | `claude/lesson-L04` | session_01CcCX9q4K… | xong | 2026-12-26 |
| L05 | sửa | `claude/lesson-L05` | session_01CcCX9qf9… | xong | 2026-12-25 |
| L06 | sửa | `claude/lesson-L06` | session_01CcCX9qf9… | xong | 2026-12-26 |
| L09 | sửa | `claude/lesson-L09` | session_01CcCX9qf9… | xong | 2026-12-26 |
| L08 | sửa | `claude/lesson-L08-so-do` | session_01CcCX9qf9… | xong | 2026-12-26 |
| L11 | sửa | `claude/lesson-L11` | session_01CcCX9q4K… | xong | 2026-12-26 |
| L12 | sửa | `claude/lesson-L12` | session_01CcCX9q4K… | xong | 2026-12-26 |
| L00 | sửa | `claude/amazing-bell-xqp5tf` | session_01CcCX9okU… (điều phối) | xong | 2026-12-25 |
| L17 | sửa | `claude/amazing-bell-xqp5tf` | session_01CcCX9okU… (điều phối) | xong | 2026-12-25 |
| L07 | sửa | `claude/amazing-bell-xqp5tf` | session_01CcCX9okU… (điều phối) | xong | 2026-12-25 |
| F01 | viết | `claude/lesson-F01` | session_01CcCX9pmC… | xong | 2026-12-26 |
| F02 | viết | `claude/lesson-F02` | session_01CcCX9pmC… | xong | 2026-12-26 |
| A01 | viết | `claude/lesson-A01` | session_01CcCX9rkQ… | xong | 2026-12-26 |
| J01 | viết | `claude/lesson-J01` | session_01CcCX9rkQ… | xong | 2026-12-26 |
| F03 | viết | `claude/inspiring-pasteur-dbcrcc` | session_01CcCX9rbu… (điều phối) | xong | 2026-12-28 |
| J02 | viết | `claude/inspiring-pasteur-dbcrcc` | session_01CcCX9rbu… (điều phối) | xong | 2026-12-28 |
| A02 | viết | `claude/inspiring-pasteur-dbcrcc` | session_01CcCX9rbu… (điều phối) | xong | 2026-12-28 |
| A03 | viết | `claude/inspiring-pasteur-dbcrcc` | session_01CcCX9rbu… (điều phối) | xong | 2026-12-28 |
| J03 | viết | `claude/inspiring-pasteur-dbcrcc` | session_01CcCX9rbu… (điều phối) | xong | 2026-12-28 |
| A04 | viết | `claude/inspiring-pasteur-dbcrcc` | session_01CcCX9rbu… (điều phối) | xong | 2026-12-28 |
| A05 | viết | `claude/inspiring-pasteur-dbcrcc` | session_01CcCX9rbu… (điều phối) | xong | 2026-12-28 |
| A06 | viết | `claude/eager-volta-t1di75` | session_01CcCX9nUx… | xong | 2026-12-29 |
| F04 | viết | `claude/adoring-einstein-gcvk8v` | session_01CcCX9nEw… | xong | 2026-12-29 |
| L23 | viết | `claude/cool-lovelace-ibj24x` | session_01CcCX9o6v… | xong | 2026-12-29 |
| F05 | viết | `claude/adoring-einstein-gcvk8v` | session_01CcCX9nEw… | xong | 2026-12-29 |
| F06 | viết | `claude/adoring-einstein-gcvk8v` | session_01CcCX9nEw… | xong | 2026-12-30 |
| F07 | viết | `claude/adoring-einstein-gcvk8v` | session_01CcCX9nEw… | xong | 2026-12-30 |
| F08 | viết | `claude/adoring-einstein-gcvk8v` | session_01CcCX9nEw… | xong | 2026-12-30 |
| F09 | viết | `claude/adoring-einstein-gcvk8v` | session_01CcCX9nEw… | xong | 2026-12-30 |
| F10 | viết | `claude/adoring-einstein-gcvk8v` | session_01CcCX9nEw… | xong | 2026-12-30 |
| F11 | viết | `claude/adoring-einstein-gcvk8v` | session_01CcCX9nEw… | xong | 2026-12-30 |
| F12 | viết | `claude/funny-brahmagupta-akadb1` | session_01CcCX9rwb… | xong | 2026-12-30 |
| F13 | viết | `claude/sleepy-clarke-ma7tbz` | session_01CcCX9pr… | xong | 2026-12-31 |
| F14 | viết | `claude/loving-goodall-luolbg` | session_01CcCX9oA… | xong | 2026-12-31 |
| F15 | viết | `claude/loving-goodall-luolbg` | session_01CcCX9oA… | xong | 2026-12-31 |
| F16 | viết | `claude/loving-goodall-luolbg` | session_01CcCX9oA… | xong | 2026-12-31 |
| F17 | viết | `claude/loving-goodall-luolbg` | session_01CcCX9oA… | xong | 2026-12-31 |
| F18 | viết | `claude/loving-goodall-luolbg` | session_01CcCX9oA… | xong | 2026-12-31 |

Ghi chú: L11–L14 do phiên điều phối giao viết và phản biện (hai phiên phản biện chỉ đọc mỗi bài, không cần khoá); chưa có file khoá vì chúng viết trước khi có công cụ này.
Mỗi bài đi qua một PR riêng, lần lượt L11 → L14; sau khi gộp mới dựng deck.

Đợt dựng lại deck bằng sơ đồ khối (2026-12-25): một phiên làm L18 → L16 → L15, một phiên làm L14 → L13 → L10, phiên điều phối làm L19, L20, L21. Bảng chỉ ghi
bài đang làm; bài sau thêm vào khi tới lượt. Phiên viết đẩy nhánh `claude/lesson-<id>`, phiên điều phối mở PR và gộp lần lượt.

Đợt hai (giao 2026-12-25): một phiên làm L01 → L02 → L04, một phiên làm L03 → L05 → L06, phiên điều phối làm L00 → L17 → L07. Đã gộp cả chín bài.

Đợt ba (giao 2026-12-26): một phiên làm L11 → L12, một phiên làm L09 → L08. L08 dùng nhánh `claude/lesson-L08-so-do`, vì `claude/lesson-L08` còn giữ bản nháp tháng 10.

Đợt làm lại giáo trình Freud–Adler–Jung (giao 2026-12-26): một phiên làm F01 → F02, một phiên làm A01 → J01, mỗi bài gồm bài viết mới trong `lessons/<id>/` và deck sơ đồ khối.
Bản cũ trong `psychology-knowledge/` giữ nguyên. Phiên viết tự dựng deck của bài mình giữ (luật 8); phiên điều phối mở PR, xin phản biện và gộp.

F03 (giao 2026-12-28): phiên điều phối tự viết và dựng deck, theo `docs/viet-de-hieu.md`; bài ngắn hơn vì chủ repo thấy bốn bài trước còn khó hiểu với người phổ thông.

J02 và A02 (giao 2026-12-28): phiên điều phối tự viết và dựng deck cả hai theo khuôn F03, gộp chung một PR. A03 và J03 cũng vậy; A04 và A05 (giao 2026-12-28) mỗi bài một PR riêng.

### Nhánh tồn đọng (chủ repo để xoá sau, 2026-10-21: chưa xoá nhánh nào)

- 23 nhánh đã gộp vào `main` (`git branch -r --merged origin/main`): xoá được không mất việc.
- `claude/awesome-curie-uuh5vu` (10 commit): bài Freud, Jung và Adler đánh số `L01`; trên `main` bài này là `L15`, `L01` là bản đồ não. Nhánh này không gộp được
  mà không đè `L01`.
- `claude/lesson-L08` (3 commit): dựng deck L08 lần thứ hai; `main` đã có `L08.pptx` từ PR #10.
- `claude/review-L01-a/b`, `review-L03-a/b`, `review-L07-a/b`: phản biện đã đẩy, chưa gộp; chưa kiểm xem còn khớp bản bài hiện tại không.

## Lệnh

Phiên viết:

```bash
git fetch origin && git checkout -b claude/lesson-L17 origin/main
python3 scripts/claims.py status                  # ai đang viết gì (tối đa 3), số kế tiếp
python3 scripts/claims.py claim L17 --publish     # thoát 0 mới được viết
# ... viết lessons/L17/ ...
python3 scripts/claims.py touch --publish         # mỗi vài giờ và trước mỗi push
python3 scripts/claims.py verify                  # thoát 0 = khoá còn của mình và đã đẩy
python3 scripts/claims.py scope L17               # chỉ đụng lessons/L17/ và khoá của nó
python3 scripts/claims.py finish L17 --publish    # xong; commit khoá cùng bài
python3 scripts/claims.py release L17 --publish   # bỏ không viết nữa
```

Điều phối:

```bash
python3 scripts/claims.py next                    # số mới; tạo spec + expected.json rồi PR vào main
python3 scripts/claims.py status                  # ai giữ gì, bài dở trên nhánh nào
python3 scripts/claims.py check --merge-ready     # trước khi gộp một nhánh viết
python3 scripts/claims.py claim L17 --take-stale --publish   # nhận lại bài của phiên đã chết
```

## Cái công cụ chặn, và cái nó không chặn

Chặn: hai phiên viết cùng một bài; phiên thứ tư khi đã có ba phiên viết; cấp trùng số hiệu; viết đè bài đã có hoặc bài đang dở trên nhánh khác; khoá của
phiên chết giữ bài mãi; phiên viết sửa file ngoài bài của nó; khoá `doing` lọt vào `main`.

Không chặn: git không có compare-and-swap, nên hai phiên claim cùng lúc vẫn có thể cùng đẩy. Khi đó khoá có `claimed_at` sớm hơn thắng (hoà thì tên nhánh
nhỏ hơn) và phiên thua thấy `verify` thoát 1: bỏ bài đó, `release`, không đẩy bản nháp. Việc thua chỉ mất việc của phiên thua, không bao giờ có hai bài
trùng trên `main`. Công cụ cũng không giữ chỗ cho phản biện và deck (đã tách theo nhánh và theo luật 8); giới hạn 3 đếm theo nhánh có khoá `doing`, không
đếm theo phiên.
