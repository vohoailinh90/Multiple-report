# Multiple-report: bài học đa ngành

Kho lưu những gì chủ repo đã hỏi Claude (thần kinh, não bộ, triết học, sức khỏe, quản lý dự án, kỹ thuật...),
mỗi chủ đề thành một bài học tiếng Việt có nguồn và một file PowerPoint, để đọc lại thay vì hỏi lại.

Quy trình hiện tại (chủ repo đặt, tạm thời): Claude thiết kế và tự viết bài trong phiên chính, DeepSeek phản biện mỗi pull
request, Claude làm deck bằng Moda sau khi merge. **Không dùng Codex nữa** (chủ repo, 2027-01-01: Codex hết token): không viết `@codex review`;
thay bằng `python3 scripts/deepseek_review.py <số PR>`, cần biến môi trường `DEEPSEEK_API_KEY`. Quy trình `team-lesson` của
[claude-agent-routing-template](https://github.com/vohoailinh90/claude-agent-routing-template/blob/main/docs/vps-team-lesson.md)
(model miễn phí trên VPS viết) tạm dừng cho đến khi chủ repo bật lại.

## Làm việc tự chủ

Chủ repo đã cho phép trước mọi việc trong repo này: tạo, sửa bài học, làm deck bằng Moda, xuất PPTX, commit và
push. Làm đến hết việc được giao, không dừng để xin xác nhận từng bước. Chỉ hỏi khi một quyết định về nội dung
thật sự thuộc về chủ repo (bài nói về điều gì), hoặc khi một công cụ từ chối và không có cách khác.

- Không giao việc Moda cho subagent: mỗi lệnh của subagent lại chờ chủ repo duyệt. Mọi lệnh Moda chạy trong
  phiên chính.
- Ngoại lệ chủ repo đã cho phép (2026-12-25): mỗi deck gọi hai agent `ppt-design` và `document-expert` (thiết kế, soi ảnh, chấm; không gọi Moda).
- Gộp lệnh: dựng mỗi deck bằng ít lệnh nhất có thể; không chụp màn hình sau mỗi lần sửa (tối đa một lần cuối).
- Quyền tool đã có trong `.claude/settings.json`. Nếu vẫn bị hỏi duyệt, báo một lần tên tool cần thêm, rồi làm tiếp.

## Nhiều phiên cùng làm

Tối đa **3 phiên viết** chạy cùng lúc (chủ repo, 2026-10-24; trước đó 2). Mã bài: `L<nn>` (series chung), `F<nn>`, `A<nn>`, `J<nn>` (giáo trình Freud–Adler–Jung), `P<nn>`, `K<nn>`, `G<nn>`, `E<nn>` (giáo trình điện tử, `docs/ban-thao/giao-an-pcb.md`). Luật đầy đủ và bảng giữ bài: **`docs/dieu-phoi.md`**; đọc nó trước khi nhận hay giao bài.

- Chỉ phiên điều phối cấp số hiệu (`python3 scripts/claims.py next`) và tạo `lessons/<id>.spec.md` + `expected.json` trước khi giao bài.
- Phiên viết: nhánh `claude/lesson-<id>`, `python3 scripts/claims.py claim <id> --publish` trước khi viết (bị từ chối thì dừng và báo, không lách),
  `touch --publish` mỗi vài giờ, `scope <id>` rồi `finish <id> --publish` khi xong. Chỉ ghi trong `lessons/<id>/`.
- Phiên phản biện chỉ đọc (nhánh `claude/review-<id>-a|b`), không cần khoá. Moda: phiên điều phối dùng tuần tự; phiên viết được điều phối giao dựng lại deck thì tự dựng deck của bài mình giữ (chủ repo, 2026-12-25; luật 8).

## Viết cho người phổ thông

Chủ repo (2026-12-28): bài được `document-expert` chấm 9/10 mà người đọc phổ thông vẫn thấy khó. Trước khi viết spec, viết bài hoặc gọi agent chấm, đọc **`docs/viet-de-hieu.md`**. Bắt buộc:

- chuyện đời thường trước, tên gọi sau; giải thích xong mới phản biện; phần khó xuống `Đọc thêm`. Bài mẫu: F03;
- chấm hai lần, mỗi lần một `document-expert` **mới**: bản nháp trước khi làm deck, rồi bản cuối. Không gọi lại agent cũ, không cho nó biết điểm cũ hay danh sách đã sửa;
- chỉ gộp khi agent kết luận `ĐẠT` (kể lại đúng các ý chính, Dễ hiểu từ 4/5). Điểm cao không thay được ý kiến của chủ repo.

## Chuyên gia của từng linh kiện

Chủ repo (2027-01-02): mỗi bài giải thích một chi tiết riêng lẻ (tụ điện, cuộn cảm, đi-ốt...) có một agent chuyên gia của riêng linh kiện đó soát **độ chính xác**. Đọc **`docs/chuyen-gia-linh-kien.md`**
(bảng agent, luật soát, khuôn). Chưa có agent thì tạo lúc viết spec, qua PR riêng. Gọi hai lần: bản nháp trước khi làm deck, rồi bản cuối; chỉ gộp bài khi agent kết luận `CHÍNH XÁC`
hoặc mỗi lỗi nặng còn lại đã được bác bằng bằng chứng. Gọi các agent này là một bước của quy trình, không cần hỏi lại từng lần.

## Cấu trúc một bài

```text
lessons/<id>.expected.json   các kiểm tra của gate (Claude viết khi thiết kế bài, trước khi viết lesson.md; không sửa để gate qua)
lessons/<id>.claim.json      khoá của phiên đang viết bài (scripts/claims.py; chỉ trên nhánh của phiên đó, vào main khi đã `finish`)
lessons/<id>/lesson.md       bài học
lessons/<id>/slides.json     dàn ý slide đã duyệt
lessons/<id>/<id>_<tên bài>.pptx  deck Moda (chỉ PPTX; không PNG, không PDF)
lessons/<id>/deck.json       hash của slides.json mà deck được dựng từ đó (scripts/decks.py record)
lessons/README.md            mục lục, sinh bởi scripts/decks.py index
```

`lesson.md`:
- front matter `---` với `id`, `title`, `topic`, `date` (YYYY-MM-DD), rồi `# <title>`;
- `topic` là một trong `than-kinh`, `nao-bo`, `triet-hoc`, `suc-khoe`, `quan-ly-du-an`, `ky-thuat`, `khac`;
- các mục `## ` theo spec; bài sức khỏe (hoặc có nội dung y tế) có `## Lưu ý` (không phải lời khuyên y tế);
  mục cuối luôn là `## Nguồn tham khảo` với mỗi nguồn một dòng `- [S1] [tác giả, tên, năm](URL)`;
- **mọi nguồn tham khảo phải là hyperlink** (chủ repo, 2026-11-04) để người đọc mở lên xác nhận ngay: dòng nguồn trong `lesson.md` viết dạng
  liên kết Markdown `[tên nguồn](https://...)`, URL trỏ đúng trang chứa điều bài dựa vào (không phải trang chủ), đã mở thử được; dấu ngoặc trong
  URL viết `%28` `%29`; ảnh trỏ tới trang tệp của ảnh (ví dụ trang File: trên Wikimedia Commons). Nguồn trả phí hoặc cần đăng nhập vẫn phải có
  link (DOI hoặc trang nhà xuất bản) và ghi "trả phí" trong tên nguồn. Không có link mở được thì không dùng làm nguồn `[Sn]`. Slide nguồn của
  deck cũng phải bấm được từng nguồn (`gen.py` tự lấy URL từ `lesson.md`; sau khi xuất PPTX, kiểm các liên kết còn trong file). Cổng
  `check_lesson.py` bắt lỗi với bài có `date` từ 2026-11-04 trở đi; bài cũ hơn sửa dần khi có việc đụng tới;
- tiếng Việt có dấu; thuật ngữ kèm tiếng Anh trong ngoặc lần đầu; trích dẫn `[S1]` ngay sau ý;
- không bịa nguồn, số liệu, nghiên cứu, ngày tháng hay câu trích. Thiếu nguồn thì viết ý không kèm số liệu.

`slides.json`: `{"title", "subtitle", "slides": [{"title", "bullets", "notes", "section", "sources", "layout", "tone"}]}`,
thêm hai trường tuỳ chọn:
- `body`: đoạn giải thích hiện **trên slide**, 60–110 chữ (gate nhận 40–130), `[S1]` ngay sau ý, `**từ khoá**` được tô màu khái niệm.
  Chỉ dùng cho layout `explainer` (bắt buộc ở đó) và `annotated-figure` (40–70 chữ).
- `facts`: mảng 3–6 cặp `{"label", "text"}` (nhãn ≤ 40, chữ ≤ 160 ký tự) cho layout `profile-card` (thẻ hồ sơ của một bộ phận,
  chất dẫn truyền hay cảm xúc).

**Tên file nói nội dung (chủ repo, 2026-12-28):** file giao cho người đọc (PPTX, PDF) đặt tên `<id>_<tên bài>`, ví dụ
`A03_Cảm giác thua kém theo Adler.pptx`: tên bài là `title` trong `lesson.md`, lấy phần trước dấu `: `. Không gửi file chỉ có mã bài.
`finish_deck.py` tự đặt tên này cho cả PPTX lẫn PDF. Các file `lesson.md`, `slides.json`, `deck.json` giữ tên.

**Trang mục lục (chủ repo, 2026-11-08):** trang 2 của mọi deck, ngay sau bìa, là slide mục lục để người xem nắm khái quát các chương lớn của bài.
Trong `slides.json` đó là slide đầu tiên: `layout` `contents`, `title` đúng `Mục lục`, `section` là mục `##` đầu tiên của bài, `sources` rỗng,
`bullets` 3–8 gạch dạng `Tên chương: ý chính` (≤ 160 ký tự, không `[Sn]`), mỗi gạch là một chương lớn (một nhóm mục `##` liền nhau, theo đúng thứ tự
của bài; không cần liệt kê từng mục `##`, và không kể mục `Nguồn tham khảo`), `tone` `light`. Slide này tính vào `slides.min/max` của `expected.json`
nhưng không tính vào `section_min_slides`. Cổng `check_lesson.py` bắt buộc với bài có `date` từ 2026-11-08 trở đi; deck cũ hơn thêm mục lục khi có việc đụng
tới (xem `docs/deck-style.md`). Mục lục phải khớp bài: phản biện kiểm từng chương có thật và đúng thứ tự.
**Nhãn chương trên từng trang (chủ repo, 2026-11-08):** mỗi slide ghi trang này thuộc chương nào. Trong `slides.json` mỗi slide có thêm trường `chapter`:
đúng tên một chương ở slide mục lục (phần trước dấu `: ` của gạch), `Mục lục` cho chính slide mục lục, `Nguồn tham khảo` cho các slide nguồn. Một mục `##` chỉ nằm trong
một chương, các chương xuất hiện đúng thứ tự mục lục và chương nào cũng có slide. Deck vẽ nhãn `CHƯƠNG k · tên chương` ở đầu slide, trên tiêu đề, cùng màu với số k
trên mục lục. Cổng bắt buộc với bài có `date` từ 2026-11-08 trở đi (cùng ngưỡng với mục lục).
Slide giải thích dùng `body`; slide sơ đồ (`flow`, `card-grid`, `layers`...) vẫn dùng gạch ngắn (≤ 160 ký tự, ≤ 6 gạch; layout
`references` ≤ 18 nguồn). `notes` là lời giảng 80–200 chữ: ví dụ, chỗ dễ nhầm. Mỗi mục `## ` có ít nhất một slide; bài theo chuẩn
đào sâu (`docs/ban-giao-mo-rong-noi-dung.md`, mục 3) có ít nhất ba slide mỗi mục nội dung. `lessons/<id>.spec.md` là spec của bài
(điều phối viết, phiên viết đọc). Kiểm: `python3 scripts/deckgen/check_lesson.py . <id>`.

## Làm deck (PPTX) bằng Moda

**Deck mới và deck dựng lại theo phong cách sơ đồ khối** (chủ repo, 2026-12-25): đọc **`docs/deck-so-do-khoi.md`** trước và làm đủ sáu bước ở đó.
Tóm tắt: agent `ppt-design` viết bản thiết kế, phiên chính dựng trên Moda, `python3 scripts/finish_deck.py <id>` hoàn thiện PPTX và xuất ảnh,
`ppt-design` soi ảnh, `document-expert` chấm, phiên chính sửa rồi giao. Deck mẫu: L22.
Dựng lại deck cũ mà giữ nguyên số slide: theo **`docs/deck-ma-ve.md`** (mã vẽ từng trang trong `lessons/<id>/deck-src/`, xem trước tại chỗ, gửi lên Moda bằng `canvas_edit`).

Luật chung và phong cách cũ: **`docs/deck-style.md`** (font, màu, footer, cách vẽ 17 kiểu layout, màu của từng khái niệm),
lấy từ deck System Design của tool-marketing-studio. `scripts/deckgen/gen.py` chỉ sinh được markup của phong cách cũ.

1. `git pull`, rồi `python3 scripts/decks.py todo`: danh sách bài thiếu deck hoặc deck cũ. Làm tất cả.
2. Mỗi bài: đọc `slides.json` (không thêm ý mới). Một canvas, bìa tối rồi mỗi phần tử một slide theo đúng `layout` và
   `tone` của nó; nguồn `[S1]` ở chân slide. Logo Moda trên slide là chấp nhận được. Slide nguồn: mỗi thẻ là liên kết bấm được tới URL của nguồn.
3. Xuất **PPTX** (không PNG), tải về `lessons/<id>/<id>.pptx`, chạy `finish_deck.py` (script đổi tên file theo tên bài), xem ảnh mọi slide và sửa,
   rồi `python3 scripts/decks.py record <id> --canvas <URL>`.
4. Hết bài: `python3 scripts/decks.py todo` không in gì; `python3 scripts/decks.py index`; commit
   (`decks: <ids>`) và push; báo link canvas của từng bài.

## Kiểm tra

`python3 -m unittest discover -s tests` (CI chạy lệnh này). Gate cấu trúc trong repo: `scripts/deckgen/check_lesson.py`
(có test). Gate `lesson_gates.py` của pipeline `team-lesson` nằm ở repo template; bản `f80c4cc` (2026-10-20) chỉ nhận 7 trường
slide (không `images`, `body`, `facts`), 12 layout (không `figure` và 4 layout mới), không nhận khóa lạ trong `expected.json` và mặc định
tối đa 20 slide, nên các bài có hình hoặc theo chuẩn đào sâu chưa chạy được qua pipeline đó cho đến khi repo template được cập nhật.
Claude chạy gate đó bằng tay khi viết bài (`team-lesson` đang tạm dừng).

<!-- team-onboarding:start -->
## Team agent process

`vohoailinh90/Multiple-report` is registered with the free-model team: `team` (Claude leads) and `team-codex` (Codex leads), with free models writing the tests, the code and a pre-review. The details are in `docs/TEAM.md`; the settings that differ per repository live in `repos.conf` on the VPS, not here.

**Paused:** The free-model VPS team (team, team-codex, team-lesson) is paused for this repository by the owner. Do not run team new, team run, team push or team-lesson new here. Claude designs and writes in the main session and DeepSeek reviews each pull request until the owner turns the team back on.

- Base branch `main`; sensitivity `private`; gates setup none (nothing to install); suggested test commands `python3 -m unittest discover -s tests`.
- If you are a team worker (tester, coder or reviewer), follow the handoff files you are given and touch only the files the task names. Never edit CI (`.github/`), agent instructions (`CLAUDE.md`, `AGENTS.md`, `.claude/`, `.codex/`), lockfiles or `repos.conf` unless the task says so.

If you are Claude Code or Codex working on this repository directly (a spec, an audit or an ordinary change), this is the pull-request process:

- When your work here is ready to ship, open the pull request yourself; do not wait to be asked, unless the user asked for a local change only or this repository's own rules say a pull request is opened only on request.
- As soon as it is open, get a DeepSeek review of its head: `python3 scripts/deepseek_review.py <PR number>` (needs `DEEPSEEK_API_KEY`; it posts the findings as one comment on the PR). Do not use Codex: the owner has no Codex tokens left (2027-01-01), so never write `@codex review` or `@codex security review`. One review per head commit. A change that touches authentication, authorization, secrets, payments or personal data is also read by the owner before it is merged.
- Check each finding against the code. Confirmed: fix it, with a regression test where the defect has testable behavior (a prose-only fix keeps the repository's normal checks instead), push, and ask again on the new head. Wrong: answer in a comment on the PR with the evidence. There is no cap on rounds; a rejected P2/P3 stands and blocks nothing; a P0/P1 you cannot settle goes to the repository owner and the PR is not merged.
- Merge it yourself, without waiting for approval, once all of these hold on the current head: the DeepSeek review was run on that exact commit and has no finding left unanswered (exit code 4 does not count), the owner has read the change where it touches authentication, authorization, secrets, payments or personal data, CI is green, there is no merge conflict, and the base branch's protection (or a merge queue) requires branches to be up to date and applies to admins, and the identity that merges has no bypass of it (ruleset bypass list, custom role or app privilege). Immediately before merging, re-read the PR head and the base head: if the PR head moved, review it again; if the base moved, merge it in and re-validate. Merge scoped to the validated head SHA. If that protection is missing, do not merge: leave the PR open, say it is clean and why it was not merged, and tell the owner.
- Exit code 2 of the script means no review was obtained (no key, API error, incomplete reply); it is never a clean review. Retry once per head. If that fails too, the PR is BLOCKED: it stays open and is reported once to the owner. Never merge it unreviewed, and do not fall back to Codex. Exit code 3 means this head already has a review on the PR: read that one, and if it says the thinking budget ran out and lists no finding, treat it as exit code 4. Exit code 4 is a partial review without findings: do not merge it yourself, tell the owner and let the owner decide. The same holds when its findings are all settled but the comment says the thinking budget ran out.

Exceptions in this repository, which replace the matching rule above:

- Current process (set by the owner, temporary): Claude designs and writes the code or the lesson in the main session, DeepSeek critiques every pull request (`python3 scripts/deepseek_review.py <PR number>` on each head, as the review step above says). Codex is not used: it has no tokens left (owner, 2027-01-01).
- Claude scores the requirement with scripts/route.py of the template repo and keeps to the agent budget of its tier; DeepSeek never designs or edits here, it only reviews, and a finding is checked against the code before it is fixed or answered.
- Claude writes lessons/<id>.expected.json itself when it designs a lesson (the tester that used to write it is not running), from its own outline and sources and before writing lesson.md; after that it is not edited to make the gate pass. Claude then runs the structure gate by hand: `python3 <template>/scripts/team/lesson/lesson_gates.py lessons/<id> --expect lessons/<id>.expected.json` (lesson_gates.py is in the template repo, scripts/team/lesson/).
- The deck (lessons/<id>/<id>_<title>.pptx) is built by Claude with Moda in the main session, never by a subagent; record it with `python3 scripts/decks.py record`.
- A new or changed lesson (lesson.md, slides.json, expected.json) goes through the pull-request process above like any other change. Only deck commits (`decks: <ids>`, the pptx and its deck.json) are pushed straight to the branch, as CLAUDE.md "Lam viec tu chu" allows; the pull-request process also covers scripts/, tests/, docs/ and the agent files.

Where this repository documents its own rule for one of these steps elsewhere (who merges, what gates a merge, how the review is requested, a cap on rounds), that rule governs that step; this process covers whatever the repository leaves unsaid.
<!-- team-onboarding:end -->
