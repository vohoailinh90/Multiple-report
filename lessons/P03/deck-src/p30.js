Q(30,6,0,'Tự kiểm tra: che bên phải, tự trả lời','','');
R(1096,190,728,592,LX,{sh:8});R(1096,790,558,142,LX,{sh:8});
[['Vì sao cần cả con to\nlẫn con nhỏ?','Lâu và nhanh','to gánh lâu,\nnhỏ đưa nhanh'],['10 kΩ đi với 1 µF:\nthời hằng bao nhiêu?','10','phần nghìn giây'],['Vì sao tụ chặn được\nđiện một chiều?','Màng dừng','căng hết thì\nbên kia đứng yên'],['Bên có vạch dấu trừ\nnối vào đâu?','0 V','đó là đầu trừ'],['Đèn flash đã tháo pin,\nmở ra được chưa?','Chưa','có thể còn\nhơn 300 V']].forEach(([a,b,c],i)=>{const y=190+i*150,m=y+68;PN(96,y,968,136);SO(146,m,i+1,X[6]);Z(430,y+4,626,128,a,40);
const w=i%2?180:330;Z(1116,y+4,w,128,b,i%2?58:44,U);Z(1122+w,y+4,(i>3?526:700)-w,128,c,34);if(i&&i<4)L(1116,y-7,1804,y-7,'#A9D8BC',4)});
LN(270,262,.5,'','',1);HG(360,258,.8);RZ(260,408,110);CP(370,408,.75);ON([232,558,388,558],48);MG(310,558,52,26,11);
R(268,650,84,110,TO,{r:10});V(271,666,24,84,'#DDE5F5');for(const d of[676,700,724])V(275,d,16,7,I);R(250,830,130,76,DE,{r:10});E(286,838,58,58,NU,{w:5});R(330,810,40,24,Y,{r:4,w:4});
