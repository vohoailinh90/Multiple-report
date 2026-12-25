S('PAGE',25,TI[2],C2,X2,'Tưới quá tay hay bỏ khô đều dễ làm cây lệch','Chậu cây là so sánh của bài. Adler gọi đó là nuông chiều và bỏ mặc.','Nguồn: [S4][S8][S23][S28][S36]. Nghiên cứu 2015: khoảng 20.000 người ở Mỹ, Anh, Đức');
const c=(x,f)=>{R(x,640,160,34,'#A9714B',{r:6});R(x+18,674,124,86,'#A9714B',{r:10})};
R(96,232,800,560,W);
c(200);PL([280,640,290,560,340,500,410,480,450,520],'#8E9A3E',14);E(410,540,92,46,'#C3B94A',{a:70});E(334,540,86,42,'#C3B94A',{a:65});E(150,752,260,34,'#8FB4EE',{w:4});for(const x of [196,352])R(x,640,16,120,'#8FB4EE',{r:8,w:3});
for(let i=0;i<9;i++)E(185+i%5*42,(i>4?300:250)+i%2*22,20,32,'#8FB4EE',{w:3});R(180,626,200,18,'#8FB4EE',{r:8,w:4});
c(640);PL([720,640,720,560,660,510,640,560],'#8B6B4E',12);E(600,540,70,36,'#C9B48F',{a:60});E(735,270,110,110,'#F2EEE4');for(let i=0;i<8;i++){const t=i*Math.PI/4;L(790+66*Math.cos(t),325+66*Math.sin(t),790+88*Math.cos(t),325+88*Math.sin(t),I,6)}
L(496,250,496,774,'#C9D3D1',5,{d:1});
R(96,792,392,152,D);T(110,798,364,48,'Nuông chiều',34,I,{b:1,c:1});T(110,846,364,92,'Học rằng người khác phải phục vụ mình',30,I,{c:1,t:1});
R(504,792,392,152,D);T(518,798,364,48,'Bỏ mặc',34,I,{b:1,c:1});T(518,846,364,92,'Học rằng thế giới lạnh lẽo',30,I,{c:1,t:1});
// thứ tự sinh
R(940,232,884,346,W);T(966,242,830,50,'Thứ tự sinh: gợi ý, không phải quy luật',34,I,{b:1});
[['Con đầu','bị "truất ngôi"',120],['Con thứ','hay chạy đua',100],['Con út','dễ được chiều',76],['Con một','giữa sự chú ý',110]].forEach(([a,b,h],i)=>{const x=952+i*216;R(x+70,450-h*.62,72,h*.62,D,{r:20});E(x+76,450-h*.62-56,60,60,'#F6D3B3');T(x,450,212,44,a,30,I,{b:1,c:1});T(x,490,212,40,b,28,I,{c:1})});
T(966,534,830,40,'Nghiên cứu 2015 không thấy ảnh hưởng đáng kể lên tính cách',27,I,{b:1});
R(940,602,884,342,I);T(966,612,830,50,'Chăm lại cây: khích lệ là trung tâm',34,D,{b:1});
[['💪','Khích lệ: lấy lại can đảm để thử, chấp nhận có thể sai'],['📷','Ký ức sớm: điều ta chọn nhớ phản ánh điều ta tin'],['🎬','"Như thể": thử làm như đã có điều mình sợ không có']].forEach(([e,t],i)=>{T(966,668+i*88,70,80,e,48,I,{c:1});T(1054,668+i*88,750,80,t,30,W)});
