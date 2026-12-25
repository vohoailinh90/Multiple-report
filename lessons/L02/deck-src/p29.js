S('PAGE',29,b3,CC[3],c3,'Xung thì trọn vẹn, tín hiệu synapse có to có nhỏ','PSP là điện thế sau synapse; E là kích thích, I là ức chế. Cột vẽ đúng tỷ lệ.','Nguồn: [S1]');
const b=900,k=6;L(96,b,1824,b,I,8);
R(140,b-100*k,230,100*k,Y);tia(255,470,180);T(140,580,230,130,'khoảng\n100 mV',42,I,{b:1,c:1});T(400,300,300,200,'Điện thế hoạt động: có hoặc không',34,I,{b:1});
[.1,5,12,20,30,40].forEach((v,i)=>{R(740+i*82,b-v*k,64,Math.max(4,v*k),EX,{r:4,w:4});R(1290+i*82,b-v*k,64,Math.max(4,v*k),IN,{r:4,w:4})});
R(400,560,290,150,W);T(414,566,262,138,'EPSP, IPSP: chỉ từ 0,1 đến 40 mV',31,c3,{b:1,c:1});L(698,690,846,816,I,7,{a:1});
R(740,236,520,300,'#FBDDD9',{sh:8});T(764,246,380,56,'EPSP: kích thích',36,EX,{b:1});T(764,306,360,220,'Khử cực: đẩy điện thế về phía dương, gần ngưỡng hơn',30,I,{t:1});L(1190,510,1190,266,EX,28,{a:1,z:62});
R(1304,236,520,300,'#DCE5FA',{sh:8});T(1328,246,380,56,'IPSP: ức chế',36,IN,{b:1});T(1328,306,360,220,'Tăng phân cực: đẩy điện thế về phía âm, xa ngưỡng hơn',30,I,{t:1});L(1754,266,1754,510,IN,28,{a:1,z:62});
T(760,560,780,70,'Phân bậc: mạnh yếu khác nhau',32,I,{b:1});
T(96,908,1700,40,'Mỗi lúc một nơron có thể nhận hàng trăm tín hiệu đầu vào. Cột xanh cho thấy độ lớn, không chỉ hướng.',28,I);
