Q(24,4,1,'Tụ gốm xếp chồng, tụ hóa cuộn tròn','Cả hai cố nhét thật nhiều kim loại vào chỗ hẹp.','[S8], [S9]');V3(2);
for(const i of[0,1]){const x=96+i*880;R(x,222,848,710-i*0,W,{s:W});HS(x,222,848,i?'Tụ hóa: cái lon':'Tụ gốm: đĩa nhỏ, hạt gạo',i?'#B9C8F5':'#E9BE92')}
R(150,360,420,270,'#D9A066',{r:10,w:7});for(let i=0;i<6;i++)V(i%2?226:182,388+i*40,310,14,'#3E484C');V(154,364,30,262,GY);V(536,364,30,262,GY);D(130,640,460,50,'mặt cắt: lớp kim loại và gốm',30);
for(const [k,q] of[[TO,0],['#8FA7B5',13]]){const p=[];for(let a=0;a<=1260;a+=20){const r=20+a*.082+q;p.push(1230+r*Math.cos(a/57.3),500+r*Math.sin(a/57.3))}PL(p,k,8)}E(1092,362,276,276,'#FFFFFF00',{w:9});D(1000,640,460,50,'mặt cắt: hai lá nhôm dài',30);
HG(750,440,1.6);D(600,500,300,80,'nhanh',46,U);LN(1640,440,.75);D(1480,580,320,60,'chậm hơn',46,OT);
[['chứa ít, thường dưới 10 µF','chứa nhiều, tới hàng nghìn µF'],['không có chiều','có đầu cộng, đầu trừ']].forEach((r,j)=>r.forEach((t,i)=>{const x=126+i*880;R(x,704+j*112,i&&j?668:788,96,j?F3[2]:F3[0],{r:16});D(x,704+j*112,i&&j?668:788,96,t,42)}));
