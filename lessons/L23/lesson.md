---
id: L23
title: Orca: chạy nhiều agent coding song song, mỗi agent một worktree
topic: ky-thuat
date: 2026-12-29
---
# Orca: chạy nhiều agent coding song song, mỗi agent một worktree

## Tóm tắt

Lan đang làm trang web cho quán chè của dì. Lan không rành viết mã. Lan nhờ trợ lý AI trên máy tính viết giúp.

Tối nay dì dặn: "Thêm bảng giá nhé". Lan nảy ra một ý: nhờ hai trợ lý cùng làm, rồi chọn bản đẹp hơn. Nhưng hai trợ lý cùng sửa một trang. Người này vừa viết xong, người kia xóa mất. (Lan và quán chè là do bài đặt ra.)

Làm sao cho cả hai cùng làm mà không giẫm chân nhau?

Bài này trả lời bằng bốn việc, và bạn sẽ tự tay làm cả bốn:

- **Chia:** mỗi trợ lý một chỗ làm riêng.
- **Giao:** cùng một đề cho cả hai.
- **Nếm:** xem từng bản, chọn một.
- **Gộp:** đưa bản được chọn vào trang chính.

Orca là ứng dụng giúp làm bốn việc ấy trong một cửa sổ. Muốn làm theo, bạn cần một máy tính có mạng và một gói Claude trả phí. Người đăng ký phải từ 18 tuổi [S17], nên bạn nhỏ hơn thì cần người lớn làm cùng. Chỉ đọc cho biết cũng được.

## Hai người nêm một nồi chè

Hãy hình dung hai đầu bếp đứng chung một nồi chè. Người thứ nhất cho thêm đường. Người thứ hai không biết, cũng cho thêm đường. Nồi chè hỏng, mà chẳng ai làm sai.

Trang web của Lan cũng vậy. Cả trang nằm trong một tệp tên `index.html`. Tệp ấy là nồi chè. Hai trợ lý cùng sửa một tệp thì rất dễ đè lên nhau.

Trợ lý mà Lan nhờ gọi là **agent**. Đó là chương trình AI biết tự đọc tệp, sửa tệp và chạy lệnh trên máy của bạn. Claude Code và Codex là hai agent viết mã quen tên.

Cách gỡ rất đời thường: cho mỗi đầu bếp một nồi riêng. Nấu xong, ta nếm cả hai rồi mới bưng một nồi ra quán.

## Mỗi agent một bếp riêng

Chỗ làm riêng ấy có tên là **worktree**. Đó là một thư mục khác trên máy, chứa một bản của dự án [S9]. Agent ở bếp này sửa tệp của bếp này. Tệp ở bếp kia vẫn nguyên.

Worktree là tính năng của Git. Git là phần mềm miễn phí, ghi nhớ các lần sửa của một dự án. Bạn cần biết thêm hai từ của Git:

- **Commit:** một lần bấm lưu có ghi chú, như chụp ảnh nồi chè lúc này.
- **Nhánh** (branch): tên của bản đang làm trong một bếp. Lúc gộp, bạn gọi đúng tên này.

Bản chính của trang nằm ở nhánh chính, thường tên là `main`.

**Có một điều phải nhớ:** bếp mới chỉ nhận những gì đã commit. Bạn sửa mà chưa commit thì bếp mới không có phần đó.

## Orca là người trông bếp

Không có Orca, bạn vẫn chia bếp được bằng cách gõ lệnh Git. Nhưng bạn phải mở nhiều cửa sổ và tự nhớ ai đang làm gì.

Orca gom tất cả vào một cửa sổ. Mỗi việc có worktree riêng và agent riêng [S2]. Cột bên trái liệt kê các bếp. Cạnh mỗi bếp có một dấu nhỏ [S3]:

| Dấu | Nghĩa | Bạn làm gì |
|---|---|---|
| Vòng xoay | Đang nấu | Chờ |
| Dấu hỏi vàng | Agent đang hỏi | Bấm vào, trả lời |
| Chấm xanh | Xong | Vào nếm |
| Chấm đỏ | Bị kẹt | Vào xem báo lỗi |

Orca miễn phí và có mã nguồn mở, chạy trên macOS, Windows và Linux [S8]. Orca **không kèm sẵn AI**. Bạn dùng agent và tài khoản của chính mình [S1].

## Chuẩn bị đồ nghề

Từ đây bạn làm thật. Hãy mở bài này **trên máy tính** để chép được các dòng lệnh. Tên nút trong bài lấy từ tài liệu và mã nguồn Orca ngày 29/12/2026, người viết chưa bấm thử. Nút trên máy bạn khác tên thì tìm nút có nghĩa gần nhất.

Chỉ đọc cho biết thì nhảy tới "Bước 1".

**1. Có tài khoản Claude.** Claude Code cần gói trả phí [S11]. Gói rẻ nhất có Claude Code là đủ để tập: [claude.com/pricing](https://claude.com/pricing). **Bạn chưa đủ 18 tuổi** thì nhờ người lớn đứng máy bằng tài khoản của họ [S17]. Bạn ngồi cạnh, cùng ra đề và cùng nếm. Hai agent cùng chạy thì hao lượt dùng hơn một agent [S12].

**2. Mở terminal.** Terminal là cửa sổ để gõ lệnh cho máy. Trên Windows, bấm nút Start, gõ `PowerShell`, bấm Enter. Trên Mac, bấm `Cmd` + phím cách, gõ `Terminal`, bấm Enter. *Thấy con trỏ nhấp nháy là được.*

**3. Cài Git.** Trên Windows, tải bộ cài (Setup) ở đầu trang [git-scm.com](https://git-scm.com/install/windows). Mở ra, giữ nguyên mọi lựa chọn, bấm nút đi tiếp cho đến hết [S16]. Cài xong, đóng terminal, mở lại rồi gõ:

```bash
git --version
```

*Hiện một số phiên bản là được.* Trên Mac, nếu chưa có Git, máy sẽ hỏi có cài không [S10]. Đồng ý, chờ cài xong, rồi gõ lại lệnh trên.

Cho Git biết tên bạn. Gõ từng dòng, thay chữ trong dấu nháy:

```bash
git config --global user.name "Lan"
```

```bash
git config --global user.email "lan@example.com"
```

*Không hiện gì cả là đúng.*

**4. Cài Claude Code.** Trên Windows, dán dòng này vào PowerShell rồi bấm Enter [S16]:

```powershell
irm https://claude.ai/install.ps1 | iex
```

Trên Mac hoặc Linux, dán dòng này [S16]:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

Máy im lặng một lúc, cứ chờ. *Hiện "Claude Code successfully installed!" là xong.* Mở terminal mới, gõ `claude`. Máy có thể hỏi vài câu, như màu giao diện hay có tin thư mục này không; cứ giữ lựa chọn có sẵn, bấm Enter. Rồi trình duyệt mở ra để bạn đăng nhập. Xong thì quay lại terminal, máy bảo bấm Enter thì bấm. *Thấy ô để gõ câu hỏi là được.* Gõ `/exit` để thoát. Máy báo không nhận ra lệnh `claude` thì xem cách sửa ở phần "Khi bị kẹt".

**5. Cài Orca.** Vào [orca.dev/download](https://orca.dev/download), chọn bản cho máy của bạn, mở tệp vừa tải và cài [S5]. Máy Mac có hai bản: bấm hình quả táo ở góc màn hình, chọn `About This Mac`. Thấy chữ Apple thì lấy bản `Apple Silicon`, thấy Intel thì lấy bản `Intel`. Lần đầu mở, Orca hỏi bạn dùng agent nào. Chọn Claude Code, kiểu `Chat`. Thấy `Yolo mode` (cho agent làm mà không hỏi) thì tắt đi. *Thấy nút `Add project` là xong.*

## Dựng trang gốc

**Trước hết, bắt agent phải hỏi bạn.** Lúc mới cài, Orca cho agent chạy lệnh mà không cần hỏi [S4]. Bếp riêng chỉ tách các bản sửa. Agent vẫn với tới được tệp khác trên máy [S4].

Mở `Settings` ở cột trái, chọn `Agents`, tìm mục `Permissions`. Chọn `Ask for approval`, nghĩa là "hỏi tôi trước". Bản cũ hơn ghi là `Manual`. *Mục ấy hiện đúng chữ bạn vừa chọn là được.*

**Giờ dựng trang.** Bạn chưa có trang như Lan, nên ta làm một trang mới. Cửa sổ Orca có ba phần, vẽ phác như sau:

```text
 CỘT TRÁI     |  Ở GIỮA        |  CỘT PHẢI
 các bếp      |  thanh thẻ  +  |  các tệp
 quan-che     |  chỗ nói       |  Source
 (bếp chính)  |  chuyện với    |  Control
              |  agent         |
```

1. Bấm `Add project` ở đầu cột trái, rồi chọn `Create new project`.
2. Ở ô `Name`, gõ `quan-che`. Giữ nguyên `Git repository`. Bấm `Create project`. *Cột trái hiện quan-che.* Bên dưới có một dòng mang hình ngôi nhà, hoặc chữ `primary`. Ta gọi nó là **bếp chính**.
3. Bấm vào bếp chính. Bấm dấu `+` trên thanh thẻ, chọn Claude Code.
4. Dán đề này vào ô chat, bấm Enter:

```text
Tạo một tệp index.html: trang giới thiệu quán chè Cô Ba. Có tên quán, địa chỉ và giờ mở cửa, bịa cũng được. Chỉ dùng một tệp, chữ tiếng Việt có dấu.
```

5. Agent dừng lại hỏi:
   - Nó xin tạo hay sửa `index.html`: bấm `Allow` (cho phép).
   - Nó xin xóa, đụng tệp khác, hay chạy lệnh bạn không hiểu: bấm `Deny` (từ chối), hỏi nó vì sao. Nghe ổn thì bảo nó làm lại.
   - Đừng bấm `Allow for this session`, vì từ đó nó thôi hỏi.

   *Làm xong, cột phải có tệp index.html.*
6. Bấm chuột phải vào tệp ấy, chọn `Open in Orca Browser`. *Trang của quán hiện ra.*
7. Commit để các bếp mới có trang này. Mở `Source Control` (nơi quản lý các lần sửa) ở cột phải. Bấm `Stage All` để chọn mọi tệp vừa sửa. Gõ ghi chú "Trang đầu tiên", bấm `Commit` [S7]. *Danh sách thay đổi trống trở lại.* Muốn thấy lại các tệp, bấm biểu tượng `Explorer` ở cột phải.

## Bước 1: Chia bếp

1. Bấm dấu `+` cạnh tên `quan-che`.
2. Ở ô tên, gõ `bang-gia-1`.
3. Chọn agent là Claude Code. Bấm `Create`.
4. Làm lại y như vậy, lần này gõ `bang-gia-2`.

*Cột trái giờ có thêm hai dòng: bang-gia-1 và bang-gia-2.* Mỗi dòng là một bếp, có thư mục riêng và nhánh riêng. Cả hai đều bắt đầu từ trang gốc bạn vừa commit [S1].

Bấm vào từng dòng để sang bếp ấy, rồi bấm `Explorer` ở cột phải. *Có `index.html` là đúng.*

## Bước 2: Giao cùng một đề

Bấm vào `bang-gia-1`, dán đề dưới đây, bấm Enter. Rồi bấm vào `bang-gia-2`, dán **đúng đề ấy**. Không thấy ô để gõ thì bấm `+` trên thanh thẻ, chọn Claude Code.

```text
Thêm bảng giá 5 món chè vào index.html, giá bịa cũng được. Chữ to, dễ đọc trên điện thoại. Không sửa các phần khác. Đừng commit, để tôi xem trước.
```

Đề giống nhau thì mới so được. Một đề tốt nói rõ ba điều: làm gì, làm ở tệp nào, và không được đụng vào đâu.

Giờ nhìn cột trái. Vòng xoay là đang làm. Thấy dấu hỏi vàng thì bấm vào, trả lời như lúc dựng trang gốc: sửa `index.html` thì `Allow`. Khi cả hai cùng có chấm xanh, bạn sang bước 3.

## Bước 3: Nếm rồi chọn

Agent nói "xong" chưa có nghĩa là làm đúng. Bạn phải nếm.

**Nếm bằng mắt.** Vào từng bếp, mở `Explorer`, bấm chuột phải vào `index.html`, chọn `Open in Orca Browser`. Kéo khung xem cho hẹp lại, để thử cỡ màn hình điện thoại.

**Nếm chỗ đã sửa.** Mở `Source Control`, bấm `View all` (xem tất cả). Orca cho thấy dòng nào được thêm, dòng nào bị bỏ. Bạn không cần hiểu từng dòng. Hãy hỏi ba câu:

1. Có đủ 5 món và giá không?
2. Có phần nào bị sửa ngoài ý muốn không, như địa chỉ quán?
3. Có tệp lạ nào mới xuất hiện không?

**Chưa vừa miệng thì nhờ sửa.** Vẫn ở bếp ấy, bấm lại thẻ Claude Code ở giữa, gõ "chữ to hơn nữa". Chờ chấm xanh, rồi nếm lại.

Giả sử Lan thích bản ở `bang-gia-2`.

## Bước 4: Gộp rồi dọn

**Gộp** (merge) là đưa bản được chọn vào trang chính. Dưới đây Lan chọn `bang-gia-2`. Bạn chọn bản kia thì đổi số 2 thành số 1.

1. Vào bếp `bang-gia-2`. Mở `Source Control`, bấm `Stage All`, gõ ghi chú "Thêm bảng giá", bấm `Commit`. *Danh sách thay đổi trống trở lại.*
2. Bấm về bếp chính, dòng có hình ngôi nhà. Bấm dấu `+` trên thanh thẻ, chọn `New Terminal`.
3. Xem tên các nhánh:

```bash
git branch
```

Máy hiện ra danh sách kiểu như sau:

```text
+ lan/bang-gia-1
+ lan/bang-gia-2
* main
```

Tìm tên có chữ `bang-gia-2`. Chép nguyên tên, ví dụ `lan/bang-gia-2`. Dấu `+` không thuộc về tên. Dấu `*` chỉ nơi bạn đang đứng. *Nó phải nằm cạnh `main` hoặc `master`.*

4. Gõ lệnh gộp. Thay chữ `TEN-NHANH` bằng cái tên vừa thấy:

```bash
git merge TEN-NHANH
```

Với danh sách ở trên, Lan gõ `git merge lan/bang-gia-2`. *Máy hiện chữ `Fast-forward` và `index.html` là đã gộp.*

5. Mở `Explorer`, xem lại `index.html` ở bếp chính. *Bảng giá đã nằm trong trang của quán.* Xong việc!

**Dọn bếp.** Bấm chuột phải vào `bang-gia-1`, chọn mục xóa (`Delete`). Bếp này chưa commit, nên Orca báo phần chưa commit sẽ mất (`will be lost`). Chắc chắn bỏ thì đồng ý xóa. Xóa tiếp `bang-gia-2`. Lần này có thể không có lời báo. *Cột trái chỉ còn bếp chính.* Phần đã gộp vẫn nằm yên trong đó.

Trang này mới ở trên máy bạn. Đưa lên mạng cho khách xem là một việc khác.

## Khi bị kẹt

| Bạn thấy | Thử làm |
|---|---|
| Gõ `git`, máy báo không nhận ra lệnh | Đóng terminal, mở cái mới, gõ lại. Vẫn lỗi thì cài lại Git |
| Gõ `claude`, máy báo không nhận ra lệnh | Mở terminal mới, gõ lại. Vẫn lỗi thì dán lệnh sửa ở ngay dưới bảng |
| Orca không hiện Claude Code | Vào `Settings` → `Agents`, bấm `Refresh` [S1] |
| Tạo dự án báo thiếu tên tác giả (`Git author identity`) | Làm lại hai lệnh `git config` ở phần chuẩn bị |
| Bếp mới không có `index.html` | Bấm `Explorer` ở cột phải. Vẫn không có thì về bếp chính commit, rồi tạo bếp mới |
| Dấu `*` không nằm cạnh `main` hay `master` | Bấm lại vào dòng có hình ngôi nhà, mở `New Terminal` mới |
| Lệnh gộp báo `not something we can merge` | Sai tên nhánh. Gõ `git branch`, chép lại cho đúng |
| Lệnh gộp báo `Already up to date` | Bếp được chọn chưa commit. Vào đó commit rồi gộp lại |
| Agent báo hết lượt dùng | Chờ đến giờ nó báo, rồi làm tiếp |

**Sửa lỗi không nhận ra lệnh `claude`.** Máy đã cài, nhưng chưa biết tìm ở đâu. Lệnh dưới đây chỉ chỗ cho nó [S16]. Trên Windows, dán cả hai dòng vào PowerShell, bấm Enter:

```powershell
$currentPath = [Environment]::GetEnvironmentVariable('PATH', 'User')
[Environment]::SetEnvironmentVariable('PATH', ("$currentPath;$env:USERPROFILE\.local\bin" -replace ';+', ';').TrimStart(';'), 'User')
```

Trên Mac, dán dòng này, bấm Enter:

```bash
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc
```

Máy không hiện gì cả là bình thường. Đóng terminal, mở cái mới, gõ `claude`. *Thấy ô để gõ câu hỏi là được.*

**Vẫn kẹt?** Hãy chép nguyên câu báo lỗi, dán cho agent và hỏi: "Lỗi này nghĩa là gì?". Agent chưa chạy được thì hỏi ở [claude.ai](https://claude.ai).

## Khi nào nên dùng

**Nên dùng** khi bạn muốn có vài bản để chọn, như bảng giá của Lan. Cũng nên dùng khi có nhiều việc tách rời nhau: một agent làm trang thực đơn, một agent làm trang bản đồ.

**Đừng dùng** khi việc quá nhỏ, như sửa một chữ sai. Cũng đừng dùng khi việc sau phải chờ việc trước.

**Mấy agent là vừa?** Bắt đầu với hai. Thêm agent thì hao thêm lượt dùng, và bạn cũng phải nếm nhiều hơn. Ba agent nấu cùng lúc, nhưng người nếm vẫn chỉ có một mình bạn.

## Điều cần nhớ

- **Chia:** mỗi agent một worktree. Nhớ commit trang gốc trước.
- **Giao:** cùng một đề, nói rõ chỗ không được đụng.
- **Nếm:** agent nói xong chưa chắc đã đúng. Tự mình xem.
- **Gộp:** commit bản được chọn, gộp vào nhánh chính, rồi dọn.

Và luôn để agent **hỏi trước khi làm**. Bếp riêng không phải là két sắt.

## Tự kiểm tra

**1. Vì sao không cho hai agent làm chung một thư mục?**

Vì chúng sửa cùng một tệp và dễ đè lên nhau, như hai người nêm một nồi chè.

**2. Lan sửa trang gốc nhưng quên commit, rồi tạo bếp mới. Bếp mới có phần vừa sửa không?**

Không. Bếp mới chỉ nhận những gì đã commit.

**3. Có worktree rồi thì để agent tự do chạy lệnh được chưa?**

Chưa. Worktree chỉ tách các bản sửa. Agent vẫn với tới được tệp khác trên máy [S4].

**4. Thử thách:** làm lại bốn bước với đề "Thêm nút gọi điện cho quán". Lần này đừng nhìn bài.

## Đọc thêm

Phần này dành cho ai muốn đi sâu. Bỏ qua cũng không sao.

**Chia bếp bằng Git, không cần Orca.** Trong thư mục dự án, lệnh dưới đây tạo thư mục `bang-gia-3` nằm cạnh dự án, kèm một nhánh cùng tên [S9]:

```bash
git worktree add ../bang-gia-3
```

Muốn xóa thì dùng `git worktree remove ../bang-gia-3`. Claude Code cũng tự tạo được worktree bằng lệnh `claude --worktree bang-gia-3` [S13].

**Diff là gì?** Đó là bảng so sánh trước và sau khi sửa. Màn hình `View all` ở bước 3 chính là một diff.

**Đưa lên GitHub.** GitHub là nơi cất dự án trên mạng. Người làm theo nhóm thường không tự gộp trên máy. Họ đẩy nhánh lên đó và mở một yêu cầu gộp (pull request) để người khác xem trước. Orca làm được việc này ngay trong bảng `Source Control` [S7].

**Tệp bí mật không tự sang bếp mới.** Dự án thật hay có tệp chứa mật khẩu, thường tên là `.env`, và được dặn Git bỏ qua. Bếp mới sẽ thiếu tệp ấy. Orca cho phép liệt kê các tệp cần chép sang trong một tệp tên `.worktreeinclude` [S2].

**Xem từ điện thoại.** Orca có ứng dụng cho iPhone và Android. Nó báo khi agent cần bạn, và cho bạn trả lời từ xa [S8].

**Góp ý từng dòng.** Trong màn hình `View all`, rê chuột vào một dòng sẽ hiện dấu `+` để viết ghi chú. Viết hết rồi gửi cho agent một lượt [S6].

**Khi lệnh gộp báo CONFLICT.** Nghĩa là hai bản sửa cùng một chỗ, máy không biết chọn bản nào. Gõ `git merge --abort` để quay lại như trước khi gộp.

**Trả tiền theo lượng dùng.** Ngoài gói tháng, Claude Code còn nhận tài khoản nạp tiền trước [S11].

**Orca còn làm được gì?** Một agent có thể chia việc cho các agent khác. Agent cũng chạy được trên một máy ở xa [S8].

**Vì sao chỗ các bản khác nhau đáng xem kỹ?** Tài liệu Orca có một mẹo hay. Chỗ nào các agent làm khác nhau thì nên kiểm kỹ [S14]. Đây là kinh nghiệm của nhóm làm Orca, chưa phải kết quả nghiên cứu.

**Dữ liệu sử dụng.** Orca có thu thập thông tin về cách bạn dùng ứng dụng. Nhóm làm Orca nói là không lấy nội dung tệp hay câu bạn gõ. Bạn tắt được trong `Settings` → `Privacy & security` [S15].

## Nguồn tham khảo

- [S1] [Orca, Your first 3-agent session, tài liệu chính thức, 2026](https://orca.dev/docs/first-session)
- [S2] [Orca, Worktrees, tài liệu chính thức, 2026](https://orca.dev/docs/model/worktrees)
- [S3] [Orca, Agents & sessions, tài liệu chính thức, 2026](https://orca.dev/docs/model/agents-sessions)
- [S4] [Orca, Supported agents (mục Permission safety), tài liệu chính thức, 2026](https://orca.dev/docs/agents/supported)
- [S5] [Orca, Install, tài liệu chính thức, 2026](https://orca.dev/docs/install)
- [S6] [Orca, Annotate AI Diff, tài liệu chính thức, 2026](https://orca.dev/docs/review/annotate-ai-diff)
- [S7] [Orca, Commit & push from Orca, tài liệu chính thức, 2026](https://orca.dev/docs/review/commit-push)
- [S8] [stablyai, Orca, trang giới thiệu và mã nguồn trên GitHub, 2026](https://github.com/stablyai/orca)
- [S9] [Git, git-worktree, tài liệu chính thức](https://git-scm.com/docs/git-worktree)
- [S10] [Scott Chacon và Ben Straub, Pro Git, mục Installing Git](https://git-scm.com/book/en/v2/Getting-Started-Installing-Git)
- [S11] [Anthropic, Claude Code Quickstart, 2026](https://code.claude.com/docs/en/quickstart)
- [S12] [Anthropic, Claude Code: Manage costs, 2026](https://code.claude.com/docs/en/costs)
- [S13] [Anthropic, Claude Code: Run parallel sessions with worktrees, 2026](https://code.claude.com/docs/en/worktrees)
- [S14] [Orca, Race three agents on the same task, tài liệu chính thức, 2026](https://orca.dev/docs/recipes/parallel-agents)
- [S15] [Orca, Privacy & Telemetry, tài liệu chính thức, 2026](https://orca.dev/docs/telemetry)
- [S16] [Anthropic, Terminal guide for new users, 2026](https://code.claude.com/docs/en/terminal-guide)
- [S17] [Anthropic, Consumer Terms of Service, mục Minimum age](https://www.anthropic.com/legal/consumer-terms)
