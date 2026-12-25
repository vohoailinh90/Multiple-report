S('PAGE',40,B4,H4,SL,'Việc càng nặng, chồng đồ càng cao','Bốn kiểu máy cá nhân. Mỗi khối là một thứ nên có.','Gợi ý là suy luận của người viết từ các đặc tính trong bài. PCIe, DDR5: [S8][S24]',{});
L(96,850,1824,850,I,10);
const s='SSD NVMe',a=[['PC văn phòng',[['SSD SATA hoặc NVMe','500 GB đến 1 TB',BL],['RAM 16 GB','là đủ',TE]]],['Laptop',[['SSD NVMe M.2','thanh nhỏ gọn',BL],['LPDDR gắn sẵn','hoặc DDR5 SO-DIMM',TE]]],['Gaming',[['SSD NVMe','PCIe 4.0 hoặc 5.0',BL],['RAM DDR5','',TE],['GPU có GDDR','bộ nhớ riêng',RD]]],['Workstation',[['HDD','kho dữ liệu cũ',OR],['SSD NVMe nhanh','dự án đang làm',BL],['RAM lớn','có thể thêm ECC',TE]]]];
a.forEach((q,i)=>{const x=96+i*442;q[1].forEach((b,j)=>{const y=720-j*136,c=b[2]==OR?I:W;R(x,y,402,126,b[2]);T(x+12,y+(b[1]?8:0),378,b[1]?62:126,b[0],34,c,{b:1,c:1});if(b[1])T(x+12,y+66,378,48,b[1],29,c,{c:1})});T(x,862,402,60,q[0],38,I,{f:1,c:1})});
T(96,250,844,130,'Không cần ổ nhanh nhất cho việc văn phòng.\nLaptop: ưu tiên tiết kiệm pin.',34,I,{b:1});
cpu(242,458,110);cpu(684,458,110);cpu(1126,322,110);cpu(1568,322,110);
