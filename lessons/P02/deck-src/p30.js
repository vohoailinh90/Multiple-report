Q(30,6,0,'Có loại đổi mức cản, có loại khác ruột','','[S1], [S5], [S6], [S7], [S11], [S12], [S13]');
const P2=['Mức cản đổi được','Khác nhau ở ruột'];P2.forEach((t,i)=>{const x=96+i*880;R(x,190,848,i?742:742,W,{sh:8});R(x,190,848,86,i?OM:X[6]);T(x,190,848,86,t,48,i?I:W,{f:1,c:1})});
[['Biến trở','vặn núm là đổi,\nnhư nút âm lượng'],['Nhiệt điện trở NTC','nóng lên:\ncản ít đi'],['Quang trở','sáng lên:\ncản ít đi']].forEach(([a,b],i)=>{const y=290+i*212;if(i)L(120,y-2,920,y-2,GY,4);Z(390,y+8,540,64,a,44,X[6]);Z(390,y+74,540,116,b,40);const m=y+104;
if(i==0){A(240,m+10,84,140,400,GY,16);A(240,m+10,84,140,310,OM,16);O(240,m+10,56,DE);L(240,m+10,240+44*Math.cos(5.41),m+10+44*Math.sin(5.41),W,10)}
if(i==1){R(206,m-80,48,124,W,{r:24});V(221,m-40,18,90,DO);O(230,m+56,32,DO);D(305,m-98,50,50,'Ω',34,OT);L(330,m-40,330,m+60,I,12,{a:1})}
if(i==2){E(150,m-50,100,100,Y);for(let j=0;j<8;j++){const t=j*Math.PI/4;L(200+62*Math.cos(t),m+62*Math.sin(t),200+80*Math.cos(t),m+80*Math.sin(t),'#E5A100',8)}D(305,m-98,50,50,'Ω',34,OT);L(330,m-40,330,m+60,I,12,{a:1})}});
[['Màng than','mạch thường'],['Màng kim loại','cần chính xác'],['Dây quấn','chịu nóng nhiều'],['Dải kim loại','đo dòng']].forEach(([a,b],i)=>{const y=290+i*160,m=y+78;if(i)L(1000,y-2,1800,y-2,GY,4);Z(1310,y+8,500,70,a,44,OT);Z(1310,y+76,i>2?340:500,66,b,40);
L(1000,m,1280,m,XA,10);if(i<3){R(1040,m-38,200,76,'#F5EEE2',{r:8});for(let j=0;j<(i>1?11:6);j++){const q=1058+j*(i>1?16:31);L(q,m-32,q+(i>1?4:12),m+32,['#4A4A4A','#9AA6AB','#B5651D'][i],i>1?7:17)}}else R(1040,m-22,200,44,'#9AA6AB',{r:4})});
