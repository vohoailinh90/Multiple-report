S('PAGE',7,'#EFE8FB','CHƯƠNG 2 · BJT',Q,'1 phần ở Base kéo theo 100 phần ở Collector','Ví dụ giả định: hệ số khuếch đại dòng β = 100, đang ở vùng khuếch đại. Diện tích ô vẽ đúng tỷ lệ.','Nguồn: [S2][S5]. Số trong hình là giả định; β đổi theo linh kiện và điều kiện');
R(96,226,780,706,W,{sh:8});CK('bn',500,630,152,1,26);
T(702,262,172,120,'Tải: LED kèm\nđiện trở,\nhoặc relay',24,I,{b:1});T(126,650,230,86,'Điện trở Base RB:\nbắt buộc có',26,I,{b:1});
L(200,560,310,560,O,6,{a:1});T(180,506,150,44,'IB nhỏ',30,I,{b:1,c:1});
L(520,400,520,520,D,20,{a:1,z:46});T(430,424,70,60,'IC',36,I,{b:1,r:1});
T(126,866,300,46,'Emitter nối đất',28);
const x=1330,y=250;R(x,y,440,440,D,{r:0,sh:8});for(let i=1;i<10;i++){L(x+i*44,y,x+i*44,y+440,W,2);L(x,y+i*44,x+440,y+i*44,W,2)}
R(1010,448,44,44,O,{r:0,w:3});T(920,500,224,50,'IB = 1 mA',34,I,{b:1,c:1});L(1160,470,1290,470,I,9,{a:1,z:34});T(1150,400,140,56,'× β',42,I,{f:1,c:1});
B(1420,430,260,80,W,'IC = 100 mA',36);
B(916,722,908,96,U,'Cùng ra Emitter: IE = IC + IB = 101 mA',38,W,{sh:8});
B(916,842,908,90,W,'IC ≈ β × IB. Làm công tắc thì cấp dư IB',30);
