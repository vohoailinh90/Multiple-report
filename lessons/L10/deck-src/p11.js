S('PAGE',11,b1,CH[0],c1,'Bảng ghép 2: giận, chăm con, gắn đôi, đau buồn','Cùng cách đọc. "Giận" là cảm xúc; hành vi gây hấn ở người là chuyện khác (chương 2).','Nguồn: [S3]; chăm con [S2] [S3]; gắn đôi [S2] [S11]');
[['Cảm xúc',96],['Mạch chính',350],['Chất dẫn truyền',770],['Hormone',1080],['Con dấu',1420]].forEach(([t,x])=>T(x,212,400,40,t,28,c1,{b:1}));
const k=[['Giận','#F0704A',I,-1,'hạnh nhân giữa, vùng dưới đồi, chất xám quanh cống não','Chưa rõ',GR,'có thể là chất P','testosterone, vasopressin có thể tham gia',[['?','Chưa rõ']]],
['Chăm con',OX,I,1,'vùng trước thị phần lưng, nhân giường vân tận','Opioid',OP,'nội sinh','oxytocin, prolactin, estradiol',[['D','Chủ yếu chuột cống'],['N','Người: chủ yếu tương quan']]],
['Gắn đôi',c2,W,1,'hệ viền và hệ thưởng','Dopamine',c3,'','oxytocin, vasopressin',[['D','Chủ yếu chuột đồng'],['N','Người: chủ yếu tương quan']]],
['Đau buồn',SE,I,-1,'chất xám quanh cống não, đồi thị lưng giữa, vách bụng','Opioid',OP,'nội sinh','oxytocin, prolactin, testosterone: đều làm dịu',[['D','Chủ yếu động vật']]]];
k.forEach(([a,f,c,m,b,q,qf,n,h,e],i)=>{const y=258+i*172;R(96,y,1728,154,W,{sh:8});R(96,y,226,154,f);face(171,y+10,76,W,m);T(96,y+92,226,52,a,34,c,{b:1,c:1});
T(350,y+4,390,146,b,28);env(770,y+(n?8:22),n?166:176,qf,q,n?28:30,qf==c3?W:I);if(n)T(740,y+112,226,36,n,25,I,{c:1});T(1080,y+4,290,146,h,28);
e.forEach(([z,t],j)=>{const d=e.length>1,s=y+(d?6+j*72:37);ev(1420,s,z,d?70:80);T(1512,s,304,d?70:80,t,26,I,{b:1})})});
