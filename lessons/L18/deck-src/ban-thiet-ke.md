# L18: bản thiết kế deck sơ đồ khối (59 trang kể cả bìa)

**Hình xuyên suốt:** một giọt AdBlue leo chín bậc thang nhiệt, mỗi bậc biến thành một nhân vật có mắt. Giọt nhỏ chạy trên vạch tiến độ ở chân trang, mang màu chương; trang 13–39 có thang chín bậc ở góc phải trên cho biết đang ở vùng nào.

**Nhân vật (hình = cấu trúc):** khối băng `#BDE8F8`; giọt nước `#1F6FE0`; urea tròn hồng `#D016B2`; biuret hai tròn dính xanh lá `#177A17`; cyanuric acid lục giác tím `#7B1FA2`; ammelide lục giác đỏ có một nhánh `#E60000` (ammeline hai nhánh, melamine ba nhánh); khí NH3, HNCO, CO2 xám `#6B727B`.

**Màu chương:** 1 BẢN ĐỒ `#24407A`, 2 TRONG BÌNH `#0B6E77`, 3 BIẾN CHẤT `#FFC83D`, 4 CẶN BỀN `#F5873B`, 5 GIỌT PHUN `#7C4E24`, 6 GHI NHỚ `#4A5B5E`. Vùng A–I có dải màu lạnh đến nóng (`ZC` trong `prelude.js`). Nền tối `#0C2B30`.

## Ý từng trang

- 1. Bìa: chín bậc thang với các nhân vật
- 2. Mục lục (contents, mục Tóm tắt điều hành)
- 3. Từ lạnh đến nóng: bốn ý đầu tiên (numbered-rows, mục Tóm tắt điều hành)
- 4. Cặn sinh ra ở thành ống, không ở giữa dòng khí (card-grid, mục Tóm tắt điều hành)
- 5. Bản đồ chín bậc: mỗi bậc một gương mặt (figure, mục Bản đồ nhiệt độ từ -5°C đến 450°C)
- 6. Chín vùng gom lại sáu hàng (lookup-table, mục Bản đồ nhiệt độ từ -5°C đến 450°C)
- 7. Sáu cột mốc trên đường nóng lên (timeline, mục Bản đồ nhiệt độ từ -5°C đến 450°C)
- 8. Urea không tự khử NOx, nó chỉ là kho chứa NH3 (connection-diagram, mục Nền tảng: AdBlue và các chất)
- 9. Hóa học của cả bài nằm trong cụm này (annotated-figure, mục Nền tảng: AdBlue và các chất)
- 10. Đếm vòng và nhánh để nhận mặt bốn chất (figure, mục Nền tảng: AdBlue và các chất)
- 11. Đo “chiều cao” chịu nhiệt của bốn nhân vật (card-grid, mục Nền tảng: AdBlue và các chất)
- 12. Ngã ba của HNCO: gặp nước thì tốt, dính nhau thì thành cặn (figure, mục Nền tảng: AdBlue và các chất)
- 13. Vùng A: đông đá thì phình ra và hệ không phun được (two-column-comparison, mục Vùng A: dưới -5°C, đóng băng và rã đông)
- 14. Mỗi nguồn ghi một mốc đông hơi khác nhau (figure, mục Vùng A: dưới -5°C, đóng băng và rã đông)
- 15. Rã đông: phần nổi đã có nguồn, phần chìm chưa có số (two-column-comparison, mục Vùng A: dưới -5°C, đóng băng và rã đông)
- 16. Vùng B: giữ giọt trong bóng râm, từ -5 đến 25°C (connection-diagram, mục Vùng B: -5°C đến 30°C, bảo quản)
- 17. Mỗi ô là một tháng: bình càng nóng, ô càng ít (figure, mục Vùng B: -5°C đến 30°C, bảo quản)
- 18. Phiếu kiểm: urea nằm trong khe rất hẹp, tạp chất có trần (lookup-table, mục Vùng B: -5°C đến 30°C, bảo quản)
- 19. Vùng C: thùng kín thì căng, thùng thoáng thì cô đặc (two-column-comparison, mục Vùng C: 30°C đến 70°C, nóng nhẹ)
- 20. Bốn bước từ bình nóng đến thùng căng phồng (flow, mục Vùng C: 30°C đến 70°C, nóng nhẹ)
- 21. Trên xe, ba chỗ dễ rơi vào vùng C (card-grid, mục Vùng C: 30°C đến 70°C, nóng nhẹ)
- 22. Vùng D: nước bỏ đi, urea ở lại thành tinh thể (flow, mục Vùng D: 70°C đến 130°C, nước bay hơi và urea nóng chảy)
- 23. Bốn việc chồng lên nhau quanh vùng D (numbered-rows, mục Vùng D: 70°C đến 130°C, nước bay hơi và urea nóng chảy)
- 24. Khí chỉ ~150°C: cặn gần như toàn urea (one-big-number, mục Vùng D: 70°C đến 130°C, nước bay hơi và urea nóng chảy)
- 25. Vùng E: urea chảy ra rồi chia làm hai ngả (connection-diagram, mục Vùng E: 130°C đến 190°C, urea bắt đầu phân hủy)
- 26. Hồng xuống, xanh lên rồi mất, tím ở lại, đỏ lì nhất (figure, mục Vùng E: 130°C đến 190°C, urea bắt đầu phân hủy)
- 27. Vùng E không có vạch ranh giới sắc nét (timeline, mục Vùng E: 130°C đến 190°C, urea bắt đầu phân hủy)
- 28. Vùng F: bột nhào biuret đông thành vữa (flow, mục Vùng F: 190°C đến 250°C, chuyển hóa mạnh)
- 29. Biuret “chảy ở 193°C”? Thật ra là chảy chung với urea (two-column-comparison, mục Vùng F: 190°C đến 250°C, chuyển hóa mạnh)
- 30. Cặn thật đổi màu dần: hồng, rồi xanh, rồi tím (figure, mục Vùng F: 190°C đến 250°C, chuyển hóa mạnh)
- 31. Vùng G: ít cặn hơn, nhưng là loại lì nhất (layers, mục Vùng G: 250°C đến 350°C, cặn bền)
- 32. Từ 275 đến 350°C: tím bay đi, đỏ đứng yên (lookup-table, mục Vùng G: 250°C đến 350°C, cặn bền)
- 33. Nhiệt độ cặn “bay đi” không phải hằng số (one-highlighted-sentence, mục Vùng G: 250°C đến 350°C, cặn bền)
- 34. “Trên 400°C là sạch”? Vẫn còn kẻ sống sót (timeline, mục Vùng H: 350°C đến 450°C, cặn phân hủy chậm)
- 35. Còn lại bao nhiêu ở 400°C? Bốn phép đo, bốn đáp án (lookup-table, mục Vùng H: 350°C đến 450°C, cặn phân hủy chậm)
- 36. Đốt thêm ~140°C, kẻ ở lại là ammelide và ammeline (one-big-number, mục Vùng H: 350°C đến 450°C, cặn phân hủy chậm)
- 37. Vùng I: “gần như hết cặn” không phải “không còn gì” (connection-diagram, mục Vùng I: trên 450°C)
- 38. Lạnh quá thì muối đọng, nóng quá thì NH3 cháy hụt (card-grid, mục Vùng I: trên 450°C)
- 39. Trên 450°C: đi được ba bậc sáng, phía sau là sương mù (two-column-comparison, mục Vùng I: trên 450°C)
- 40. Cặn không sinh ra giữa dòng khí, mà ở chỗ giọt chạm thành (flow, mục Giọt phun, bám tường và Leidenfrost)
- 41. Chảo ấm thì dính, chảo rất nóng thì nảy (figure, mục Giọt phun, bám tường và Leidenfrost)
- 42. Tấm ~360°C: 120 giây có màng, 190 giây có cặn (numbered-rows, mục Giọt phun, bám tường và Leidenfrost)
- 43. Đặt mọi mốc lên một trục: chúng chồng lên nhau (figure, mục So sánh các nguồn)
- 44. Mỗi con số đi kèm người đo và cách đo (lookup-table, mục So sánh các nguồn)
- 45. Bốn núm vặn làm cùng một mốc chạy đi chỗ khác (card-grid, mục So sánh các nguồn)
- 46. Đi dọc hệ DNOx: mỗi bộ phận sống ở một vùng nhiệt (figure, mục Ứng dụng vào thiết kế và vận hành DNOx)
- 47. Khởi động lạnh: sưởi trước, chờ nóng, rồi mới phun (flow, mục Ứng dụng vào thiết kế và vận hành DNOx)
- 48. Phun cho đúng: qua bốn lớp lọc (layers, mục Ứng dụng vào thiết kế và vận hành DNOx)
- 49. Sách chung ai cũng đọc được, két của hãng thì khóa (two-column-comparison, mục Ứng dụng vào thiết kế và vận hành DNOx)
- 50. Bốn chướng ngại trên đường từ bình đến đuôi xe (card-grid, mục Ứng dụng vào thiết kế và vận hành DNOx)
- 51. Tám mảnh còn thiếu trong bức tranh này (numbered-rows, mục Điểm chưa chắc chắn và hạn chế của dữ liệu)
- 52. Tám nguồn bài mới chỉ đọc một phần (lookup-table, mục Điểm chưa chắc chắn và hạn chế của dữ liệu)
- 53. Thà để ô trống có nhãn còn hơn điền một số đoán (one-highlighted-sentence, mục Điểm chưa chắc chắn và hạn chế của dữ liệu)
- 54. Nhìn sáu hình, bạn nhớ lại được sáu ý? (numbered-rows, mục Điều cần nhớ)
- 55. Dùng bài này để hiểu, đừng dùng để sửa xe (one-highlighted-sentence, mục Lưu ý)
- 56. Sáu chất, ba thứ tiếng (lookup-table, mục Thuật ngữ Việt-Anh-Nhật)
- 57. Bốn cách một chất đổi hình (card-grid, mục Thuật ngữ Việt-Anh-Nhật)
- 58. Sáu từ của hệ thống, gặp theo đường đi của giọt (lookup-table, mục Thuật ngữ Việt-Anh-Nhật)
- 59. Nguồn tham khảo (references, mục Nguồn tham khảo)

## Đã rút khỏi slide, còn trong ghi chú

- Đoạn `body` và `facts` của bản cũ; trang 9 giữ một `body` ngắn vì dùng layout annotated-figure.
- Trang 8: nhiệt động học của bước nhiệt phân. Trang 13–14: hệ số 1,05 (hiện trên slide 51). Trang 16: nhiệt dung riêng, mùi. Trang 17: các yếu tố ảnh hưởng hạn dùng.
- Trang 22: phép tính hơi urea (hiện trên slide 23). Trang 37: mốc 625°C của Eichelbaum. Trang 42: thời gian mô phỏng 216 giây.

## Sửa so với slides.json cũ

- Trang 44: thêm [S7] cho mốc -11 đến -15°C của OCI (bản cũ ghi nhầm vào [S6]). Trang 10: thêm [S4] cho "ammelide bền hơn".
- Trang 48: "ba lớp" thành "bốn lớp". Trang 20 và 36: bỏ khỏi ghi chú hai chi tiết không có trong `lesson.md` (cháy thùng, lưu lượng khí xả theo kg/giờ).
- Trang 33 dùng thanh nhạt 300–350°C và trang 23, 34 dùng thanh nét đứt ở chỗ nguồn không nêu điểm đầu.
