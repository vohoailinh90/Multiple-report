Q(29,6,1,'Bảng màu: mỗi màu một chữ số','Ở vạch thêm số 0, con số ấy là số chữ số 0 phải thêm.','[S1], [S8], [S10]');
[['đen','#111',W],['nâu',NA,W],['đỏ',DO,W],['cam',CA,I],['vàng','#F7DC3C',I],['xanh lá',U,W],['xanh\ndương',BL,W],['tím','#7B3FA0',W],['xám','#8D979A',I],['trắng',W,I]].forEach(([t,f,k],i)=>{const x=96+i*173;R(x,226,171,244,f,{r:0,s:W,w:4});T(x,232,171,130,''+i,92,k,{f:1,c:1});D(x,356,171,100,t,34,k)});
[['Vạch cuối: sai số',0],['Loại năm vạch',590],['Loại dán: số cuối là số\nchữ số 0 phải thêm',1180]].forEach(([t,d])=>{R(96+d,500,548,432,W,{s:W,r:26});T(96+d,508,548,76,t,t.length>20?30:42,X[6],{f:1,c:1})});
[['vàng kim','5%',VK],['bạc','10%','#C3CACC'],['nâu','1%',NA],['đỏ','2%',DO]].forEach(([a,b,f],i)=>{const y=594+i*80;R(130,y,70,62,f,{r:8,w:4});Z(226,y,220,62,a,40);Z(460,y,160,62,b,46)});
DT(960,670,280,[CA,CA,'#111','#111',NA]);D(696,750,528,64,'330 Ω, lệch 1%',46,OT);D(696,816,528,100,'ba vạch đầu là ba chữ số',36);
[['331','330 Ω'],['103','10 kΩ'],['0','gần như\nkhông cản']].forEach(([a,b],i)=>{const y=594+i*100;for(const q of[1310,1456])R(q,y,34,80,GY,{r:4,w:3});R(1334,y,132,80,'#1B1B1B',{r:4,w:3});D(1334,y,132,80,a,46,W);Z(1516,y-4,300,88,b,i>1?34:44)});
