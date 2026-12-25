S('PAGE',14,I,'CHƯƠNG 4 · SO SÁNH',Z,'BJT hay MOSFET? So năm điểm rồi chọn van','VCE(sat): sụt áp giữa Collector và Emitter khi BJT bão hoà (mở hết). RDS(on): điện trở Drain–Source khi bật.','Nguồn: [S2][S3][S5][S6][S10]. Con số cụ thể tuỳ từng linh kiện',{k:1});
B(96,226,690,72,Q,'BJT',42,W,{s:W});B(1134,226,690,72,F,'MOSFET',42,W,{s:W});
[['Điều khiển','DÒNG vào Base','ĐIỆN ÁP ở Gate'],['Trở kháng vào','Thấp hơn: phải cấp dòng Base','Rất cao ở DC; cổng có điện dung'],['Đóng ngắt','Chậm hơn: chờ xả điện tích đọng','Loại công suất: rất nhanh'],['Tổn hao','Sụt áp VCE(sat)','RDS(on): dòng² × điện trở'],['Hợp với','Khuếch đại nhỏ, công tắc tải nhỏ','Công tắc công suất,\nđộng cơ, CMOS']].forEach(([a,b,c],i)=>{const y=312+i*126;
R(96,y,690,112,W,{s:W});R(1134,y,690,112,W,{s:W});B(806,y,308,112,Z,a,34,W,{s:W,r:56});
T(256,y,516,112,b,31,I,{b:1});T(1294,y,516,112,c,31,I,{b:1});
const u=176,v=1214,m=y+56;
if(!i){L(u-56,m,u+34,m,O,10,{a:1,z:34});L(v-56,m,v-10,m,O,8);L(v-10,m-32,v-10,m+32,O,10);L(v+14,m-32,v+14,m+32,I,10)}
if(i==1){for(const [q,h] of[[u,42],[v,8]]){R(q-52,m-34,104,68,GY,{r:0,w:4});R(q-52,m-h/2,104,h,O,{r:0,s:0})}}
if(i==2){PL([u-56,m+28,u-26,m+28,u+30,m-28,u+56,m-28],D,9);PL([v-56,m+28,v-4,m+28,v+4,m-28,v+56,m-28],D,9)}
if(i==3){PL([u-56,m-28,u,m-28,u,m+28,u+56,m+28],D,9);L(v-60,m,v+60,m,D,8);R(v-36,m-20,72,40,W,{r:4})}
if(i==4){const p=[];for(let k=0;k<=16;k++)p.push(u-56+k*7,m-28*Math.sin(k*Math.PI/8));PL(p,D,9);E(v-40,m-40,80,80,Y);T(v-40,m-40,80,80,'M',38,I,{b:1,c:1})}});
