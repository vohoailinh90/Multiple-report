P='PAGE';update(P,{background:DK});
Z(96,44,800,44,'Kỹ thuật · Bài P07',32,Y);
T(96,80,1700,214,'IC nguồn: 12 vôn thành 5 vôn\nmà ít phí điện',84,W,{f:1});
Z(96,296,1700,64,'Cùng một việc, sao con này bỏng tay, con kia chỉ hơi ấm?',46,Y);
[0,1].forEach(i=>{const x=96+i*880,y=610;R(x,400,848,460,i?'#EFFAF3':'#FFF4EE',{s:W});R(x,400,848,84,F2[i],{s:W});T(x,400,848,84,i?'Đóng mở thật nhanh':'Mở hé',50,I,{f:1,c:1});
ON([x+70,y+40,x+780,y+40],72);VA(x+250,y+40,72,i?1:.3);VT(x+120,y+40,'12 V',40);VT(x+735,y+40,'5 V',40,U);if(i){WH(x+440,y+40,60,15);BH(x+540,y-10,110,100,.75)}else{NV(x+370,y-6,60);NV(x+470,y-6,60)}
MI(x+230,850,.46,{g:i,m:!i,l:[-82,-80],r:[92,-205]});DH(x+620,780,60,'5 V')});
D(96,886,1560,70,'Người canh vòi nước: mắt nhìn đồng hồ, tay giữ vòi',44,W);
