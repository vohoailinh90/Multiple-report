Q(19,3,0,'Vì sao con thứ ba cũng là 100 nF?','Ví dụ tự tính, đi với con 10 kΩ có sẵn. Đường hồng: vôn ở chân nghe, vẽ để dễ hình dung.');V4(2);
[['1 nF','đầy quá nhanh:\nkhông lọc được',LD,DS,t=>t<.3||t>.72?0:1-Math.exp(-14*(t-.3055))],['100 nF','đầy chậm hơn hẳn\nmột lần nảy',LX,U,t=>t<.3||t>.72?0:(t-.3055)*.23],['Con to quá','nhả tay rồi, máy\nvẫn tưởng đang bấm',KL,OT,t=>t<.3?0:(t-.3055)*.3]].forEach(([a,b,f,c,q],i)=>{const y=222+i*192,x=640,w=560,h=80;PN(96,y,1728,176,i==1?LX:W);
i<2?HG(200,y+88,i?1.2:.8):LN(200,y+92,.72,'','',1);Z(300,y+20,250,136,a,i>1?46:60,TT);
V(x+w*.3,y+42,w*(i>1?.68:.42),h,F4[2]);HE(x,y+42,w,h);D(x+w*.3-60,y+126,i>1?500:w*.42+120,44,i>1?'sau khi nhả tay':'một lần nảy hở',30);VT(x-46,y+46,'5 V',26);CU(x,y+42,w,h,q,TT,11,36);
R(1290,y+20,500,136,f);D(1290,y+20,500,136,b,40,c)});
BR('Có con 100 nF: một lần bấm chỉ tính là một lần.',50,F4[2]);
