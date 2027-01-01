<!-- team-onboarding:file v1 -->
# Team agent cho repo này

Repo `vohoailinh90/Multiple-report` đã được đăng ký với team agent dùng model miễn phí. Chi tiết cách cài và vận hành nằm ở repo
`vohoailinh90/claude-agent-routing-template`: `docs/vps-team.md` (team Claude) và `docs/vps-team-codex.md` (team Codex).
Hai team dùng chung worker miễn phí (tester, coder, reviewer); khác nhau ở người thiết kế và audit.

> **Tạm dừng (chủ repo đặt):** The free-model VPS team (team, team-codex, team-lesson) is paused for this repository by the owner. Do not run team new, team run, team push or team-lesson new here. Claude designs and writes in the main session and DeepSeek reviews each pull request until the owner turns the team back on.

| Mục | Giá trị |
|---|---|
| Nhánh gốc | `main` |
| Mức nhạy cảm | `private` |
| Stack phát hiện | python |
| Lệnh cài cho gates (có mạng) | không có (không cần cài gì) |
| Lệnh kiểm gợi ý | `python3 -m unittest discover -s tests` |

Các giá trị này nằm trong `repos.conf` trên VPS, không nằm trong repo này (worker ghi được vào repo, nên cấu hình chạy lệnh
có mạng không được đặt ở đây). Muốn đổi thì sửa ở VPS.

## Chạy một feature (tạm dừng: không chạy các lệnh dưới đây)

```bash
team new F12 --repo vohoailinh90/Multiple-report      # team-codex nếu để Codex thiết kế và audit
nano /srv/team/work/F12/request.md                 # viết yêu cầu, tiếng Việt cũng được
# lead viết spec.md/tasks.md/acceptance.md  ->  team run F12 --detach  ->  lead audit  ->  team push F12
```

Mẫu `acceptance.md` (mỗi dòng phải thoát 0; trước khi code, tester phải làm chúng FAIL):

```bash
python3 -m unittest discover -s tests
```

## Quy trình PR: Claude tự tạo PR, tự merge khi DeepSeek và CI đều xanh

1. Khi công việc trong repo này sẵn sàng ship, Claude tự mở PR, không chờ ai yêu cầu, trừ khi người dùng chỉ yêu cầu một thay đổi cục bộ hoặc quy tắc riêng của repo nói PR chỉ được mở khi có yêu cầu.
2. Ngay khi PR mở, lấy phản biện của DeepSeek cho head hiện tại: `python3 scripts/deepseek_review.py <số PR>` (cần `DEEPSEEK_API_KEY`; script đăng góp ý thành một bình luận trên PR). Không dùng Codex: chủ repo báo Codex hết token (2027-01-01), nên không viết `@codex review` hay `@codex security review`. Mỗi head commit một lượt. Thay đổi đụng xác thực, phân quyền, bí mật, thanh toán hay dữ liệu cá nhân thì chủ repo đọc thêm trước khi gộp.
3. Kiểm từng finding với code. Đúng: sửa, kèm test hồi quy khi lỗi có hành vi kiểm thử được (sửa chỉ là văn bản thì dùng các check thông thường của repo), push, rồi chạy lại script trên head mới. Sai: trả lời bằng bình luận trên PR kèm bằng chứng. Không giới hạn số vòng; P2/P3 đã bác bỏ có bằng chứng thì không chặn; P0/P1 không dàn xếp được thì báo chủ repo và không merge.
4. Tự merge, không chờ ai duyệt, khi mọi điều kiện sau cùng đúng trên head hiện tại: DeepSeek đã phản biện đúng commit đó và không còn góp ý nào chưa xử lý (mã 4 không tính), chủ repo đã đọc nếu thay đổi đụng xác thực, phân quyền, bí mật, thanh toán hay dữ liệu cá nhân, CI xanh, không có conflict, và branch protection (hoặc merge queue) của nhánh gốc yêu cầu "up to date" và áp dụng cả với admin, và danh tính đang merge không có đường bỏ qua nó (danh sách bypass của ruleset, role tùy chỉnh, quyền của app). Ngay trước khi merge, đọc lại head của PR và của nhánh gốc: PR đổi head thì review lại; nhánh gốc đổi thì merge nó vào và kiểm lại. Merge gắn với head SHA đã kiểm. Thiếu protection đó thì không merge: để PR mở, ghi rõ nó sạch và vì sao chưa merge, báo chủ repo.
5. Script trả mã 2 là chưa có phản biện (thiếu khoá, API lỗi, trả lời dở), không bao giờ tính là sạch. Thử lại đúng một lần cho mỗi head; vẫn lỗi thì PR là BLOCKED: để mở, báo chủ repo một lần, không merge khi chưa được phản biện và không quay lại dùng Codex. Mã 3 là head này đã có phản biện trên PR: đọc bản đó; nếu bản đó ghi hết hạn mức suy nghĩ và không có góp ý thì xử như mã 4. Mã 4 là phản biện dở mà chưa thấy lỗi: không tự merge, báo chủ repo quyết định. Bản có góp ý mà ghi hết hạn mức suy nghĩ cũng vậy, dù đã xử lý hết góp ý.

Mở PR và các bước trên là việc của Claude; `team push` chỉ đẩy nhánh `team/ID` (hoặc `team-codex/ID`).

Nếu chính repo này đã ghi quy tắc riêng cho một bước ở trên (ai merge, điều kiện merge, cách yêu cầu review, giới hạn số vòng), quy tắc đó quyết định bước ấy; phần repo không nói thì theo đây.

## Ghi chú riêng của repo này

- Python without a requirements file or pyproject.toml: the gates run on the image's Python only
- Exception in this repository (replaces the matching rule above): Current process (set by the owner, temporary): Claude designs and writes the code or the lesson in the main session, DeepSeek critiques every pull request (`python3 scripts/deepseek_review.py <PR number>` on each head, as the review step above says). Codex is not used: it has no tokens left (owner, 2027-01-01).
- Exception in this repository (replaces the matching rule above): Claude scores the requirement with scripts/route.py of the template repo and keeps to the agent budget of its tier; DeepSeek never designs or edits here, it only reviews, and a finding is checked against the code before it is fixed or answered.
- Exception in this repository (replaces the matching rule above): Claude writes lessons/<id>.expected.json itself when it designs a lesson (the tester that used to write it is not running), from its own outline and sources and before writing lesson.md; after that it is not edited to make the gate pass. Claude then runs the structure gate by hand: `python3 <template>/scripts/team/lesson/lesson_gates.py lessons/<id> --expect lessons/<id>.expected.json` (lesson_gates.py is in the template repo, scripts/team/lesson/).
- Exception in this repository (replaces the matching rule above): The deck (lessons/<id>/<id>_<title>.pptx) is built by Claude with Moda in the main session, never by a subagent; record it with `python3 scripts/decks.py record`.
- Exception in this repository (replaces the matching rule above): A new or changed lesson (lesson.md, slides.json, expected.json) goes through the pull-request process above like any other change. Only deck commits (`decks: <ids>`, the pptx and its deck.json) are pushed straight to the branch, as CLAUDE.md "Lam viec tu chu" allows; the pull-request process also covers scripts/, tests/, docs/ and the agent files.
