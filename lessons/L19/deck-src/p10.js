S('PAGE',10,I,'CHƯƠNG 3 · FET',F,'N-MOSFET canh ở phía thấp, sát đất (low-side)','Source nối đất. Tải nằm giữa nguồn dương và Drain. ID: dòng chính, từ Drain sang Source.','Nguồn: [S3][S10]. Hai điện trở và chọn logic-level: thực hành thông dụng',{k:1});
const m=(x,y,t)=>{E(x-22,y-22,44,44,Y,{w:4});T(x-22,y-22,44,44,t,26,I,{b:1,c:1})};
[0,1].forEach(j=>{const p=96+j*556,x=p+330,y=606,s=132,n=x-164;R(p,226,532,706,j?'#FFF6D6':W,{s:W});
L(n,y,n,y+165,I,5);R(n-18,y+50,36,84,W,{r:4});L(n,y+165,x+86,y+165,I,5);CK('mn',x,y,s,j);
B(p+22,246,200,72,j?Y:GY,j?'BẬT':'TẮT',38);
T(p+20,860,492,56,j?'VGS đủ cao, trên Vth: đèn sáng':'VGS thấp: chưa có kênh, đèn tối',29,I,{b:1,c:1});
if(j){L(x+34,424,x+34,506,D,18,{a:1,z:44});T(x-66,436,62,54,'ID',34,I,{b:1,r:1})}
m(x-218,y-58,'1');m(n-50,y+92,'2');m(p+34,y-40,'3')});
[['1','Điện trở nhỏ ở Gate: hạn chế dòng nạp cổng'],['2','Điện trở kéo xuống: chân điều khiển để hở thì vẫn tắt'],['3','Vi điều khiển 3,3 V hoặc 5 V: chọn loại logic-level (bật hẳn ở VGS thấp)']].forEach(([n,t],i)=>{const y=226+i*242;R(1224,y,600,222,W,{s:W});m(1276,y+111,n);T(1326,y+14,476,194,t,34,I,{b:1})});
