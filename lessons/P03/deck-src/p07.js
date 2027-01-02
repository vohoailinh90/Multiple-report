Q(7,1,1,'Vậy dòng điện đi qua tụ thế nào?','Dòng chỉ chạy ở dây hai bên, lúc tụ chứa vào hoặc trả ra. Dấu cộng: thừa điện. Dấu trừ: thiếu điện.','[S1], [S2]');
[['Đang nạp','hai bên dây\nđều có dòng',Y,4],['Đã đầy','nguồn vẫn đẩy đều,\nnhưng dòng dừng','#FF8E85',7],['Đẩy rồi kéo mãi','dòng chạy tới,\nchạy lui mãi','#9FE3DC',4]].forEach(([t,b,c,n],i)=>{const x=96+i*584,a=x+280,m=470;PN(x,222,560,560,W);HS(x,222,560,(i+1)+' · '+t,c);
L(x+30,m,a-76,m,XA,16);L(a+76,m,x+530,m,XA,16);R(a-34,m-130,68,260,KL,{r:0,s:0});for(const s of[-1,1])R(a+s*55-21,m-130,42,260,GY,{r:0});
for(let j=0;j<n;j++){const y=m+(j-(n-1)/2)*(n>4?34:56);O(a-55,y,15,BL);D(a-71,y-20,32,36,'+',28,W);E(a+41,y-14,28,28,W,{s:BL,w:3});D(a+39,y-20,32,36,'−',28,BL)}
X2(a,m,20,10);
if(i!=1)for(const q of[x+52,a+110])i?L(q,m-60,q+110,m-60,BL,14,{a:1,b:1,z:36}):AR(q,m-60,q+118,m-60,BL,14);else for(const q of[x+46,a+104])D(q,m-92,140,60,'đứng yên',30,DS);
D(x+10,626,540,130,b,44,[I,DS,U][i])});
BR('“Đi qua tụ” chỉ là cách nói. Điện không chui qua lớp giữa.',48,TU);
