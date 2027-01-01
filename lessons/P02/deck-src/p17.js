Q(17,2,0,'Chọn điện trở: chỉ hỏi hai câu','','[S1]');V2(9);
[['BAO NHIÊU ÔM?','cản bao nhiêu','330 Ω',OM],['BAO NHIÊU OÁT?','chịu nóng bao nhiêu','0,25 W',NH]].forEach(([a,b,c,f],i)=>{const x=96+i*880;R(x,190,848,592,W,{sh:8});R(x,190,848,120,f);T(x,190,848,120,a,70,I,{f:1,c:1});D(x,318,848,76,b,50);
D(x+20,640,808,120,'con của Minh: '+c,54,OT)});
ON([170,520,870,520],110);HP(520,520,250,0,110);for(const x of[190,450,730])AR(x,520,x+100,520,BL,14);
DT(1400,550,330);NV(1400,474,90);
R(96,816,1558,118,Y,{sh:8});D(110,820,1530,110,'Luôn chọn số oát cao hơn hẳn số vừa tính.',50);
