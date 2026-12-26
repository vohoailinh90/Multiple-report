Z(34,3,1,'Chia thùy giống chia quận của một thành phố','Một phép so sánh, và là suy luận của người viết.','[S1] [S3]. Suy luận của người viết; bản đồ là hình so sánh');
[[96,250,440,350,TR,'Quận Trán'],[556,250,400,310,DI,'Quận Đỉnh'],[976,300,220,430,CM,'Quận\nChẩm'],[380,620,576,300,TD,'Quận Thái dương']].forEach(([x,y,w,h,c,t],i)=>{R(x,y,w,h,c);T(x+(i>2?190:16),y+10,w-32-(i>2?170:0),i==2?90:54,t,36,I,{b:1});
for(let k=0;k<(i==2?1:2);k++){const a=x+34+k*(w-60)/2,b=y+h-96-k%2*30;R(a,b,76,y+h-14-b,W,{r:4,w:4})}});
PL([1080,570,1080,415,700,415],RE,14,{d:1});PL([966,415,966,740,770,740],RE,14,{d:1});for(const [x,y] of [[1050,540],[670,385],[740,710]])E(x,y,60,60,RE,{s:W});
TL(1270,250,554,320,'Có ích để chỉ đường, chứ không phải bốn thành phố riêng',56);
R(1270,620,554,300,W);TB(1300,636,494,110,'Một chuyến đi chạy qua nhiều quận',40,I);T(1300,750,494,150,'Một việc của não cũng chạy qua nhiều thùy: nhìn dùng cả chẩm, thái dương và đỉnh [S3].',33,I,{c:1});
