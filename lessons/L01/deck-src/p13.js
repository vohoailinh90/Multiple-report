S('PAGE',13,KEM,C2,X2,'Sáu cặp từ chỉ hướng như biển báo hai đầu','Gặp tên dài trong sách, tách ra từng hướng rồi đọc.','Nguồn: [S9]. Ví dụ cuối trang: suy luận của người viết');
const r=[['anterior','trước','sau','posterior'],['superior','trên','dưới','inferior'],['rostral','về phía đầu','về phía đuôi','caudal'],['dorsal','lưng','bụng','ventral'],['medial','giữa','bên','lateral'],['ipsilateral','cùng bên','đối bên','contralateral']];
r.forEach(([a,b,c,d],i)=>{const y=222+i*100,f=i>4;GG(96,y,80,84,3,f?X2:I,{a:-90,s:0});R(170,y,1200,84,f?X2:I,{r:0,s:0});GG(1364,y,80,84,3,f?X2:I,{a:90,s:0});
T(196,y,270,84,a,32,'#F3D9E8');T(440,y,280,84,b,38,W,{b:1,r:1});L(746,y+42,794,y+42,'#FFD84D',8,{a:1,b:1});T(820,y,280,84,c,38,W,{b:1});T(1100,y,250,84,d,32,'#F3D9E8',{r:1})});
R(1484,222,340,584,W,{sh:8});E(1524,250,260,260,'#EBDDF3');L(1654,240,1654,660,I,7,{d:1});
E(1560,320,50,50,X2);L(1586,382,1586,668,X2,9,{a:1});L(1600,366,1722,668,'#3E565A',9,{a:1,d:1});
R(1530,682,110,60,X2,{s:0});T(1530,682,110,60,'cùng',28,W,{b:1,c:1});R(1668,682,110,60,'#3E565A',{s:0});T(1668,682,110,60,'đối',28,W,{b:1,c:1});T(1490,748,328,48,'nét đứt đứng: đường giữa',26,I,{c:1});
R(96,836,1728,104,'#F7DDEB',{s:X2});T(120,842,1680,92,'"Vỏ trước trán lưng bên" chỉ đơn giản là: phần phía trước, phía trên, phía ngoài của thùy trán.',34,I,{b:1});
