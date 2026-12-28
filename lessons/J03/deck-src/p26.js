Q(26,5,0,'Đọc thêm: thấy chắc chưa phải là biết đúng','Nguồn: [S6]. Phép đo này không phải là phép đo cái tôi');
D(560,190,600,70,'Đúng',50,XL);D(1200,190,600,70,'Sai',50,DO);
[['Lúc thấy\nchắc'],['Lúc thấy\nngờ']].forEach(([t],i)=>Z(96,290+i*250,400,210,t,54,X[5]));
[[0,0,'#D9F0E3','Chắc, và đúng'],[1,0,'#F7B8B8','Chắc, mà sai'],[0,1,'#EEF0F6','Ngờ, mà đúng'],[1,1,'#D9F0E3','Ngờ, và sai']].forEach(([a,b,c,t])=>{const x=520+a*660,y=280+b*250;R(x,y,640,230,c,{r:20});D(x,y+10,640,210,t,54);});
R(96,790,1540,146,X[5],{r:26});D(116,796,1500,134,'Biết mình giỏi là khi chắc thì hay đúng, ngờ thì hay sai.\nNgười rất tự tin vẫn có thể kém ở chuyện này [S6].',42,W);
