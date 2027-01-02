Q(12,2,0,'Vì sao là 1.000 µF mà không phải 100?','Ví dụ tự tính: bo mạch ăn 0,05 A, nguồn hụt 5 phần nghìn giây.','[S7]');V4(0);
[['100 µF: nhỏ quá',LD,DS],['1.000 µF: vừa đủ',LX,U],['10.000 µF: to quá',KL,OT]].forEach(([t,f,c],i)=>{const x=96+i*584;PN(x,222,560,560);HS(x,222,560,t,f,c)});
const g=(x,d,s)=>{const y=340,w=420,h=250,q=v=>y+h-h*v/5.6;HE(x,y,w,h);V(x+120,y+4,150,h-8,'#FCE7E4');L(x,q(4.5),x+w,q(4.5),DO,6,{d:1});Z(x+8,q(4.5)+8,110,76,'cần\n4,5 V',28,DO);PL([x,q(5),x+120,q(5),x+270,q(5-d),x+290,q(5),x+w,q(5)],TT,13);ND(x+270,q(5-d),Y,15);D(x+110,y+h+8,170,46,'nguồn hụt',32);VT(d>1?x+385:x+345,d>1?q(2.5):q(3.3),s,44,VO)};
g(150,2.5,'2,5 V');g(734,.25,'4,75 V');
D(106,670,540,96,'Tụt 2,5 V: bo mạch tắt',42,DS);D(690,670,540,96,'Tụt 0,25 V: vẫn chạy',42,U);
LN(1410,490,1.3,'','',1);LN(1650,545,.75,'','',1);
D(1274,626,540,150,'Cũng chạy, nhưng chiếm chỗ.\nLúc cắm điện,\nhút dòng rất mạnh',36,OT);
BR('Tụ lớn gấp mười, vôn tụt ít đi mười lần.',52,Y);
