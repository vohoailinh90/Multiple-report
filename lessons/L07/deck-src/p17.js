S('PAGE',17,D7[1],CH[0],c1,'Sau ca mổ: ngăn nào trống, ngăn nào còn?','Trí nhớ không nằm chung một ngăn. Tủ ngăn kéo là hình so sánh.','Nguồn: [S2]; so với bệnh nhân của Bechara: [S8]',{k:1});
const g=(x,t,f,q,d)=>{R(x,232,620,700,f,{r:14,w:8,s:W});T(x+20,244,580,64,t,40,W,{f:1,c:1});q.forEach((s,i)=>{const h=d?270:136,y=320+i*(d?300:150);R(x+34,y,552,h,d?'#3B2358':'#F1E9FB',{r:12,d:d,s:d?'#C9A9F0':I});T(x+54,y+8,512,h-50,s,32,d?W:I,{b:1,c:1});R(x+250,y+h-34,120,18,d?'#C9A9F0':I,{r:9,s:0})})};
g(96,'MẤT','#5B2E8C',['Trí nhớ tường thuật mới: từ mới, người mới gặp','Nhiều ký ức trong hai năm trước ca mổ'],1);
g(1204,'CÒN',M7[1],['Trí thông minh','Ngôn ngữ','Ký ức thời thơ ấu','Học kỹ năng vận động'],0);
R(752,232,416,520,W);T(764,244,392,90,'Bài tập của Milner:\nvẽ theo hình trong gương',28,I,{b:1,c:1});
const s=(x,m)=>{const p=[];for(let i=0;i<=10;i++){const r=i%2?34:80,t=(-70+i*36)*Math.PI/180;p.push(x+m*r*Math.cos(t),470+r*Math.sin(t))}PP(p,m>0?I:M7[1],8)};s(858,1);s(1062,-1);R(954,360,12,220,'#8FB8F5',{r:4,s:0});
T(764,600,392,140,'Qua nhiều ngày nhanh hơn mười lần. Lần nào cũng quên đã gặp bà.',29,I,{c:1});
R(752,780,416,152,'#E4D5F8');T(770,788,380,136,'Ký ức gần ca mổ mất, ký ức xa còn: phân bậc theo thời gian',28,I,{b:1,c:1});
