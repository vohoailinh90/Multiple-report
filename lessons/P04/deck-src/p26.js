Q(26,5,1,'Dòng lớn quá, bánh xe bỗng nhẹ tênh','Tên kỹ thuật: lõi no từ.','[S4]');V3(1);
['Dòng vừa sức','Dòng quá lớn','Gần như dây thẳng'].forEach((t,i)=>{const x=96+i*584,y=450;R(x,222,560,560,W,{s:W});HS(x,222,560,t,[LX,KL,LD][i],[U,OT,DS][i]);ON([x+70,y,x+490,y],90);
if(i<2)WH(x+280,y,82,15,i?'#F0B48C':DG);else E(x+230,y-50,100,100,'#00000000',{s:DG,w:8,d:1});for(const d of[80,370])i?[-22,22].forEach(k=>AR(x+d,y+k,x+d+90,y+k,i>1?DO:BL,14)):AR(x+d,y,x+d+70,y,BL,14);
D(x+10,600,540,160,['bánh xe nặng,\ndòng êm','lõi quá sức,\nbánh xe nhẹ đi','không còn gì níu,\ndòng tăng vọt'][i],44,[U,OT,DS][i]);if(i<2)L(x+564,y,x+580,y,W,10,{a:1,z:22})});
R(96,816,1558,118,F3[1],{s:W});D(110,820,1530,110,'Mỗi cuộn có một mức ampe tối đa. Phải chọn dư.',50);
