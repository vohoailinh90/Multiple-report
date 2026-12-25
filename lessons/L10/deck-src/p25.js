S('PAGE',25,b2,CH[1],c2,'Lá thư "oxytocin tăng lòng tin" lung lay dần','Lòng tin được đo bằng trò chơi: người chơi chuyển bao nhiêu tiền cho người lạ.','Nguồn: [S7] [S8] [S9]');
man(110,240,130,OX);man(560,240,130,GR);T(105,376,140,40,'nhà đầu tư',24,I,{c:1});
[270,340,410].forEach(x=>{E(x,290,54,54,Y,{w:4});T(x,290,54,54,'$',30,I,{b:1,c:1})});L(478,317,546,317,I,8,{a:1});T(570,376,110,40,'người lạ',24,I,{c:1});
L(96,630,1824,630,I,14);
const k=[[96,2005,'Kosfeld, trên Nature','Oxytocin xịt mũi làm tăng lòng tin. Không phải do dám mạo hiểm hơn nói chung, mà riêng với rủi ro xã hội.','✓',c1],[690,2015,'Nave: xem lại cả lĩnh vực','Phát hiện này không lặp lại tốt. Cách đo oxytocin huyết tương có lỗi.','?','#8A6A00'],[1284,2020,'Declerck, có Fehr của nhóm 2005','Lặp lại quy mô lớn, duyệt kế hoạch trước: không thấy tác động khi có tiếp xúc xã hội tối thiểu.','✗',c2]];
k.forEach(([x,n,a,t,m,f],i)=>{E(x+246,606,48,48,f);B(x+150,680,240,64,f,''+n,34,W);R(x,756,540,184,W,{sh:8});T(x+20,762,500,46,a,29,f,{b:1});T(x+20,806,506,130,t,i?28:27,I)});
[[230,Y,0],[824,'#EBDDB0',1],[1418,'#E3DED0',2]].forEach(([x,f,i])=>{env(x,426,270,f,i?'':'Tăng lòng tin',30,I,{d:i==2});E(x+200,400,100,100,W,{s:k[i][5],w:8});T(x+200,398,100,100,k[i][4],60,k[i][5],{b:1,c:1})});
R(1130,226,694,130,W,{sh:8});ev(1150,241,'T',100);T(1270,232,540,118,'Đang tranh luận, và bằng chứng mới nhất không ủng hộ',33,I,{b:1});
