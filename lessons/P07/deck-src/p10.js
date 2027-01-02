Q(10,3,1,'Vòi chỉ nóng lúc mở hé','Vậy thì đừng bao giờ mở hé.','');V2(1);
[['Khóa chặt','không có nước qua,\nlấy gì cọ xát',0,LX,U],['Mở hé','chen qua khe hẹp,\ncọ xát mạnh',.3,LD,DS],['Mở toang','nước qua thoải mái,\ngần như không cọ',1,LX,U]].forEach(([t,s,o,f,c],i)=>{const x=96+i*584,y=505;R(x,222,560,560,i==1?'#FFF4EE':W,{s:W});HS(x,222,560,t,f,c,52,W);ON([x+80,y,x+480,y],100);if(!o){O(x+480,y,50,GY);V(x+285,y-50,195,100,GY)}VA(x+285,y,100,o);
if(i==1){NV(x+390,y-64,62);NV(x+480,y-64,62)}D(x+10,590,540,120,s,44);D(x+10,708,540,64,i==1?'NÓNG':'mát',48,c)});
R(96,816,1558,118,F2[1],{s:W});D(110,820,1530,110,'Cách hai: chỉ khóa chặt hoặc mở toang, đổi qua đổi lại.',50);
