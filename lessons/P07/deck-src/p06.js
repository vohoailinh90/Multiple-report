Q(6,2,0,'Con chip của Minh: 7805','Ba chân, một miếng kim loại sau lưng.','[S1]');V2(0);
PN(96,222,860,560);C3(526,455,1.45);VT(200,600,'12 V',46);VT(850,600,'5 V',46,U);VT(526,735,'0 V',38,I);L(290,600,442,600,DO,10);L(610,600,772,600,U,10);
D(106,640,300,60,'điện vào',40,DO);D(700,640,250,60,'điện ra',40,U);
[['Miếng kim loại sau lưng','bắt tấm nhôm cho mát. Nó nối với 0 V',GY],['Hai số cuối là vôn ra','05: ra 5 V. 12: ra 12 V',Y],['Bên trong có người canh','nguồn mạnh thì khép bớt,\nnguồn yếu thì mở thêm',F2[0]]].forEach(([a,b,f],i)=>{const y=222+i*196;PN(1000,y,824,168,f);Z(1040,y+6,760,60,a,44);Z(1040,y+66,760,96,b,36)});
AR(1000,306,660,306,OT,10);AR(1000,490,660,460,OT,10);
BR('Nguồn mạnh lên hay yếu đi, phía sau vẫn 5 V.',52,F2[0]);
