Q(20,4,0,'Mở hé chỉ làm nước yếu đi, nên phải dư','Phần dư ít nhất mà con chip cần gọi là khoảng chênh tối thiểu.','[S3]');V2(0);
[['Vào 12 V: dư 7 V',12,LX,U,'giữ vững\n5 V'],['Vào 6 V: dư 1 V',6,LD,DS,'mở hết cỡ\nvẫn thiếu']].forEach(([t,v,f,c,s],i)=>{const x=96+i*880,b=720,k=29;PN(x,222,848,560);HS(x,222,848,t,f,c,50);const A1=()=>{BH(x+36,b-12.5*k,190,12.5*k,v/12.5);D(x+36,b-60,190,56,v+' V',46)};
ON([x+244,b-40,x+392,b-40],44);VA(x+318,b-40,44,i?1:.35);A1();const o=i?4:5;BH(x+410,b-12.5*k,190,12.5*k,o/12.5);D(x+410,b-60,190,56,i?'dưới 5 V':'5 V',i?38:46,i?DS:U);L(x+396,b-5*k,x+616,b-5*k,U,8,{d:1});D(x+618,420,222,150,s,40,c)});
BR('Muốn ra 5 V, con 7805 nên vào từ 7,5 V trở lên.',48,F2[0]);
