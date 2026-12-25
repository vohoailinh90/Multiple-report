S('PAGE',27,D7[4],CH[1],c2,'Khi thể vân cạn dopamine','Bệnh Parkinson nhìn ở mức cơ chế. Dopamine là một chất dẫn truyền giữa các nơron.','Nguồn: [S1][S13][S18]. Bình chứa là hình so sánh; mực trong bình không theo số đo',{k:1});
const b=(x,y,h,f)=>{R(x,y,170,230,W,{r:20,s:W});R(x+8,y+222-h,154,h,f,{r:14,s:0});R(x,y,170,230,'transparent',{r:20,s:W,w:8})};
[[250,'Bình thường',180,'Thể vân có đủ dopamine','#BFE8CC'],[520,'Parkinson',44,'Tế bào phần đặc liềm đen chết đi, thể vân thiếu dopamine','#F9CDD0']].forEach(([y,a,h,t,f],i)=>{
B(96,y+40,330,150,i?'#D5DEDC':W,'Liềm đen,\nphần đặc',34,I,{d:i,r:40});L(440,y+115,600,y+115,M7[4],i?10:26,{a:1,z:56,d:i});T(430,y+20,180,50,'dopamine',28,'#FFD9AE',{b:1,c:1});b(640,y,h,M7[4]);T(646,y+52,158,44,'thể vân',30,I,{b:1,c:1});
R(870,y+20,430,190,f);T(890,y+26,390,46,a,34,I,{b:1});T(890,y+76,390,130,t,30,I,{t:1})});
L(1306,635,1350,635,W,12,{a:1,z:32});R(1366,250,458,490,W);T(1390,262,410,50,'Dấu hiệu (NINDS)',34,I,{b:1});
[['〰️','run'],['🧱','cứng cơ'],['🚶','dáng đi cứng, lê bước']].forEach(([e,t],i)=>{T(1386,330+i*96,90,86,e,48,I,{c:1});T(1484,330+i*96,330,86,t,32,I,{b:1})});T(1390,630,410,100,'Nơron chính của thể vân dùng GABA, tức ức chế.',28);
T(96,790,1728,76,'Rối loạn mạch này còn thấy ở bệnh Huntington, tâm thần phân liệt, Tourette, ám ảnh cưỡng chế và nghiện.',30,W);
nham(96,872,1100,'Đây là mức cơ chế, không phải hướng dẫn chẩn đoán.',72,'!');
