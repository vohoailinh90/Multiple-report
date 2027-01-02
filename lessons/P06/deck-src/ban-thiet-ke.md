# P06: bản thiết kế deck

- **Hình xuyên suốt:** bốn người gác đứng thành hàng giữa cục nguồn và máy tưới: đầu nối, cầu chì, cửa một chiều (MOSFET), van xả (TVS). Dòng điện đi qua từng người theo đúng thứ tự trên bo.
- **Khung nhớ:** ba tai nạn, mỗi tai nạn một người đỡ: chập thì cầu chì đứt, cắm ngược thì cửa đóng, vọt áp thì van xả mở.
- **Màu có nghĩa** (`F4`): đầu nối vàng, cầu chì cam, cửa một chiều xanh ngọc, van xả tím. Đỏ là chỗ hỏng hoặc vôn quá cao, xanh lá là đúng hoặc còn tốt.
- **Mỗi trang** một file `pNN.js`, khớp một-một với `slides.json` (bìa là p01).
- **Trị số tự tính:** tải 2,1 A (bơm 2 A và bo 0,1 A), chập 12 V × 10 A = 120 W, MOSFET 0,07 Ω mất 0,14 V và 0,28 W.
- **Ảnh thật:** giắc tròn (trang 6), cầu chì loại chậm (trang 14). Các hình trong `images/*.png` vẽ bằng cùng bộ vẽ.
