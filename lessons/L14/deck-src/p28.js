S('PAGE',28,D,C2,OR,'Mô hình hệ kép: hai hệ lệch nhịp nhau','Phía thứ nhất của tranh luận. Nói về xu hướng nhóm, không về một thiếu niên.','Nguồn: [S8] [S9]. Đường cong: minh hoạ, không theo tỷ lệ',{k:1});tag('ĐANG TRANH LUẬN',3);
R(96,230,1728,470,W,{});R(760,246,420,390,YL,{s:0,r:0});
L(140,636,1780,636,I,7,{a:1});L(140,636,140,250,I,7,{a:1});
const f=x=>600-280/(1+Math.exp(-(x-660)/60)),g=x=>610-300/(1+Math.exp(-(x-1240)/130));
[790,850,910,970,1030,1090,1150].forEach(x=>L(x,f(x)+14,x,g(x)-14,'#F4A071',6,{d:1}));
cv(f,150,1740,OR,15);cv(g,150,1740,TL,15);
T(190,366,430,120,'Hệ xã hội–cảm xúc:\ntìm phần thưởng',34,OR,{b:1});T(1330,440,450,120,'Hệ kiểm soát:\nkìm xung động',34,TL,{b:1});
T(766,250,408,52,'LỆCH NHỊP',36,I,{b:1,c:1});
T(200,644,300,48,'thơ ấu',29,I,{b:1,c:1});T(760,644,420,48,'giữa tuổi vị thành niên',29,I,{b:1,c:1});T(1400,644,300,48,'trưởng thành',29,I,{b:1,c:1});
[['Dậy thì: đáp ứng với phần thưởng tăng, nhất là khi có bạn bè',ol,96],['Giữa tuổi này: dễ liều lĩnh hơn, ở mức nhóm',Y,688],['Sau đó: tự điều chỉnh tốt dần, mạo hiểm giảm',tl,1280]].forEach(([t,c,x],i)=>{B(x,744,544,180,c,t,34);if(i<2)L(x+548,834,x+582,834,W,10,{a:1})});

T(590,644,160,48,'dậy thì',29,OR,{b:1,c:1});