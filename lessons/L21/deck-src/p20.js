S('PAGE',20,B2,H2,BL,'Mỗi đời PCIe nhanh gấp đôi đời trước','PCIe là đường nối nhanh trên bo mạch. Cột PCIe: băng thông tối đa mỗi chiều với bốn làn (x4).','Nguồn: [S9][S11][S12][S13]. Cột PCIe: người viết tự tính, chưa trừ chi phí giao thức',{});
L(96,860,1330,860,I,8);
[['SATA 3.0',.6,'0,6'],['PCIe 3.0',4,'4'],['PCIe 4.0',8,'8'],['PCIe 5.0',16,'16'],['PCIe 6.0',32,'32']].forEach((q,i)=>{const x=120+i*242,h=q[1]*18;R(x,860-h,180,h,i?LB:OR,{r:i?8:0});T(x-20,866,220,56,q[0],32,I,{b:1,c:1});T(x-20,800-h,220,60,q[2]+' GB/s',i?38:34,I,{f:1,c:1})});
R(870,860-246.6,132,246.6,BL,{r:0});R(1112,860-504,132,504,BL,{r:0});
T(870,630,132,190,'ổ thật\n13,7\nGB/s',32,W,{b:1,c:1});T(1112,500,132,190,'ổ thật\n28\nGB/s',32,W,{b:1,c:1});
R(1390,240,434,190,W,{sh:8});T(1410,250,394,170,'Micron 9650\n(PCIe 6.0): đọc tuần tự\nđến 28 GB/s',30,I,{b:1});
R(1390,460,434,190,W,{sh:8});T(1410,470,394,170,'Micron 6600 ION\n(PCIe 5.0): đọc tuần tự\n13,7 GB/s',30,I,{b:1});
T(1390,664,434,44,'Cả hai là ổ doanh nghiệp.',28,I);
R(1390,724,434,206,I);T(1410,734,394,186,'PCIe 7.0: nhanh gấp đôi\n6.0, gấp bốn 5.0\n(128 GT/s mỗi làn)',32,Y,{b:1});
