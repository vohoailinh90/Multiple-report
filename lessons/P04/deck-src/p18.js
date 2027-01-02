Q(18,3,0,'Đẩy đều thì qua, giật nhanh thì bị giữ lại','Bánh xe nặng chưa kịp quay sang bên này đã bị kéo về bên kia.','');V4(1);
[['Điện đi đều',LX,U],['Điện rung nhanh',LD,DS]].forEach(([t,f,c],i)=>{const y=222+i*294,m=y+170;PN(96,y,1728,270,f);Z(130,y+14,600,76,t,50,c);ON([190,m,1730,m],100);WH(960,m,88,i?0:20);
if(i){for(const x of[240,540])L(x,m,x+220,m,DO,18,{a:1,b:1,z:44});D(1120,m-44,560,88,'gần như đứng yên',46)}else{A(960,m,106,-120,-40,DN,10,{a:1,z:30});for(const x of[260,560,1120,1420])AR(x,m,x+180,m,BL,20)}});
BR('Tụ điện thì ngược lại: chặn điện đều, cho điện rung qua.',50,F4[1]);
