Z(34,'#E2EEF9',4,'Thứ tự sinh không phải định mệnh','Hai nhóm chênh d = 0,10: hai ngọn đồi gần như trùng nhau (vẽ đúng tỷ lệ).','Nguồn: [S7]. 53/100: tự tính từ d = 0,10');
const f=(x,m)=>640-330*Math.exp(-(((x-m)/200)**2)/2),a=[],b=[];
for(let i=0;i<=22;i++){const x=289+i*60;a.push(x,f(x,940));b.push(x,f(x,960));const y=Math.max(f(x,940),f(x+60,940)),w=Math.min(74,630-y);if(w>8){R(x,y+6,61,628-y,'#C9D7F2',{s:0,r:0});const s=(f(x+60,940)-f(x,940))/6;L(x-10,f(x,940)-s+w/2,x+70,f(x+60,940)+s+w/2,'#C9D7F2',w)}}
PL(a,X[4],8);PL(b,'#D23C77',8);
L(200,642,1720,642,I,7);ng(950,312,.36,MUNG,'#E8B23A');
B(230,300,330,110,X[4],'Nhóm A',34,W);L(560,360,770,430,X[4],5);B(1350,300,330,110,'#D23C77','Nhóm B, cao\nhơn 0,10',34,W);L(1350,360,1140,430,'#D23C77',5);
T(770,520,360,90,'gần như chồng\nkhít lên nhau',32,I,{b:1,c:1});
const g=(y,n,t,c)=>{R(760,y,n*10,72,c,{r:4});R(760+n*10,y,1000-n*10,72,W,{r:4});T(776,y,400,72,n+' / 100',40,I,{f:1});T(96,y-6,650,84,t,30,I,{b:1})};
g(690,53,'d = 0,10: bốc mỗi nhóm một người,\nnhóm cao hơn thắng (tự tính)','#B7AAE8');g(790,60,'d = 0,36 theo số con, chênh lệch\nlớn nhất [S7]','#F2A9C4');
T(96,880,1540,60,'Biết ai là con cả gần như không giúp ta đoán tính cách người ấy.',36,X[4],{b:1});
