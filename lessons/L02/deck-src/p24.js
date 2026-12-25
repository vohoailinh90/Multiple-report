S('PAGE',24,D,CC[3],c3,'Đi đò hay đi cầu: hai kiểu synapse','Hai cách để tín hiệu sang tế bào kế tiếp. Đò và cầu là phép so sánh.','Nguồn: [S1][S3]',{k:1});
const s=(x,a)=>{R(x,440,220,300,DA,{r:0});R(x+620,440,220,300,DA,{r:0});R(x+220,540,400,200,ND,{r:0});T(x,232,840,60,a,42,W,{f:1,c:1})};
s(96,'Synapse hóa học: đi đò');s(984,'Synapse điện: đi cầu');
tia(210,356,140);dz(516,620,210);L(330,694,702,694,W,9,{a:1,z:28});for(const y of [470,560,650]){R(690,y,80,66,W,{r:8});E(708,y+12,42,42,HC,{w:4})}T(340,480,360,54,'đổi sang hóa chất',30,W,{b:1,c:1});
R(1164,410,480,40,Y,{r:0});for(const x of [1210,1300,1390,1480,1570])L(x,450,x,540,Y,12);tia(1404,352,112);L(1474,356,1630,356,Y,12,{a:1,z:32});T(1210,590,390,100,'cầu nối (gap junction)',32,W,{b:1,c:1});
R(96,764,840,176,HC);T(120,772,792,160,'Kiểu phổ biến nhất [S3]. Trọng tâm của bài: nơi chất dẫn truyền làm việc.',34,I,{b:1});
R(984,764,840,176,Y);T(1008,772,792,160,'Nối trực tiếp hai tế bào: thay đổi điện thế bên này truyền thẳng sang bên kia [S3].',33,I,{b:1});
