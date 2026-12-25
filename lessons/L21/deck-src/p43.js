S('PAGE',43,I,H4,SL,'Trước khi mua: đừng chỉ nhìn tốc độ và dung lượng','Hiểu lầm 3: NVMe lúc nào cũng nhanh gấp bội. Hiểu lầm 4: ổ NAS nào cũng như nhau.','Nguồn: [S2][S9][S13]. Cảm nhận khi dùng: người viết suy luận',{k:1});
num(96,236,3);T(170,236,700,56,'Đọc tuần tự một tệp lớn: khác xa',36,W,{b:1});
R(170,310,45,58,OR,{r:4});T(230,310,500,58,'SATA: 600 MB/s',32,W,{b:1});R(170,384,1027,58,BL,{r:6,s:W});T(190,384,900,58,'NVMe PCIe 5.0: 13,7 GB/s',32,W,{b:1});
T(170,460,900,56,'Mở ứng dụng, lướt web: khác ít hơn nhiều',36,W,{b:1});
R(170,530,250,58,OR,{r:6,d:1});R(170,604,300,58,BL,{r:6,d:1,s:W});T(190,530,200,58,'SATA',28,I,{b:1});T(190,604,200,58,'NVMe',28,W,{b:1});T(500,530,700,132,'còn tùy độ trễ và phần mềm (hai thanh này chỉ minh họa, không phải số đo)',30,'#D9E8E6');
R(1260,236,564,426,W);T(1284,246,516,80,'Hỏi ổ là',36,I,{b:1,c:1});B(1300,340,484,100,BL,'NVMe hay SATA?',42,W);B(1300,470,484,100,OR,'CMR hay SMR?',42);T(1284,584,516,60,'rồi hãy nhìn dung lượng',32,I,{b:1,c:1});
R(96,700,1728,232,'#17393F',{s:0});num(116,716,4);T(190,716,700,56,'Hai ổ NAS nhìn y hệt nhau',36,W,{b:1});
[[190,'CMR',OR,'sửa đúng một track, không đụng track bên cạnh'],[1010,'SMR',LO,'có thể ghi ngẫu nhiên chậm: phải ghi lại cả chuỗi track']].forEach(q=>{R(q[0],786,190,130,GR);plat(q[0]+66,851,46);T(q[0]+112,786,76,130,q[1],27,I,{b:1,c:1});T(q[0]+210,786,560,130,q[3],33,q[2],{b:1})});
