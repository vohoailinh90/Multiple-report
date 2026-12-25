S('PAGE',17,KEM,C2,X2,'Hai ca tổn thương, hai việc hỏng khác nhau','Trước khi có máy chụp, bằng chứng đến từ bệnh nhân. Cặp ca này gọi là phân ly kép.','Nguồn: [S11]. Tranh cãi về Gage: xem L04');
nao(110,240,480,CG[6]);
const b=(x,y,t)=>{E(x-40,y-40,80,80,'#FFD84D',{w:7});T(x-40,y-40,80,80,t,44,I,{b:1,c:1})};b(212,420,'A');b(350,455,'B');
const r=(y,t,n,v,p,q)=>{L(610,y+80,1824,y+80,I,8);R(640,y,470,160,I);T(660,y+8,430,144,t+' bị hỏng\n'+n,31,W,{b:1});
[[1150,'Nói',p],[1500,'Hiểu lời',q]].forEach(([x,w,k])=>{R(x,y,324,160,k?'#CDEBD6':'#F6C6C2',{sh:8});T(x+14,y+12,296,136,(k?'✓ ':'✕ ')+w+'\n'+(k?'vẫn còn':'bị hỏng'),38,k?'#14552F':'#8E1B1A',{b:1,c:1})})};
r(236,'A','Broca: vỏ trán dưới bên trái','',0,1);r(444,'B','Wernicke: thùy thái dương trên bên trái','',1,0);
R(96,668,840,272,W,{sh:8});T(120,680,792,48,'Phineas Gage',36,X2,{b:1});T(120,734,792,196,'Mất một phần thùy trán trái vì thanh sắt xuyên qua đầu. Theo giáo trình: vẫn nói, đi, nhớ bình thường, nhưng tính cách thay đổi.',32,I,{t:1});
R(976,668,848,272,'#F7DDEB',{s:X2,d:1});T(1000,680,800,48,'Giới hạn',36,X2,{b:1});T(1000,734,800,196,'Tổn thương mỗi người một khác và hiếm khi gọn trong một vùng. Không thể gây tổn thương có kiểm soát trên người, nên các nhà nghiên cứu dùng động vật.',32,I,{t:1});
