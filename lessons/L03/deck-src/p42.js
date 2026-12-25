Z(42,5,DA,'Bốn động từ để đọc mọi cơ chế thuốc','Ba cách tác động lên cánh cửa (thụ thể), một cách giữ chất ở lại khe synapse.','Nguồn: chủ vận [S7]; đối kháng [S1]; điều biến [S11]; ức chế thu hồi, enzyme [S2]');
const d=(x,o)=>{R(x,300,300,300,'#24505C',{s:W,r:8});o?R(x+20,320,90,260,W,{r:4}):R(x+20,320,260,260,W,{r:4});if(o)L(x+140,450,x+280,450,'#FFE08A',14,{a:1,z:40})};
const X4=i=>130+i*442;[1,0,1,1].forEach((o,i)=>d(X4(i),o));
E(X4(0)-30,410,80,80,CC[1],{s:W});
R(X4(1)+60,390,180,120,GR);T(X4(1)+60,390,180,120,'chiếm\nchỗ',34,I,{b:1,c:1});E(X4(1)-50,410,70,70,GR,{s:W});
E(X4(2)-30,380,80,80,CC[1],{s:W});B(X4(2)-34,476,90,76,W,'+',44);
for(let i=0;i<6;i++)E(X4(3)-46+i%2*42,340+(i/2|0)*70,46,46,CC[3],{s:W});L(X4(3)-8,325,X4(3)-8,254,W,9,{a:1,z:28});X(X4(3)-32,258,48,'#FFE08A',12);T(X4(3)+36,236,200,54,'dọn đi',32,W,{b:1});
[['Mở cửa','chất chủ vận (agonist)','gắn vào và hoạt hóa thụ thể'],['Chặn cửa','chất đối kháng (antagonist)','gắn mà không hoạt hóa,\nví dụ: caffeine'],['Trợ lực','chất điều biến','không tự mở kênh, ví dụ: benzodiazepine với GABA-A'],['Giữ lại','chất ức chế thu hồi,\nchất ức chế enzyme','chất tự nhiên ở lại khe\nlâu hơn']].forEach(([a,b,c],i)=>{const x=96+i*442;T(x,654,402,70,a,46,'#FFE08A',{b:1,c:1});T(x,724,402,80,b,30,W,{b:1,c:1});T(x,810,402,120,c,30,'#DCEAEA',{c:1,t:1})});
