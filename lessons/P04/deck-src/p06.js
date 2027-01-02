Q(6,1,1,'Cuộn cảm như bánh xe nặng giữa ống nước','Điện là nước, dây là ống, nguồn là cái bơm, như ở bài P01. Đây là so sánh.','[S3]');
[['Mới đẩy','ì ra, nước qua rất ít'],['Đẩy mãi','quay nhanh,\nnước chảy mạnh'],['Thôi đẩy','còn đà,\nkéo nước đi tiếp']].forEach(([a,b],i)=>{const y=300+i*228;
Z(96,y-80,360,70,a,52,Y);T(96,y-10,370,110,b,38,W,{t:1});ON([520,y,1800,y],100);WH(1160,y,92,[0,20,10][i],DG,'#9DB0B5');PU(580,y,120,i<2);
if(i)A(1160,y,110,-120,-40,Y,10,{a:1,z:30});for(const x of[700,1390]){AR(x,y,x+[60,170,110][i],y,BL,18);if(i==1)AR(x+190,y,x+(x<1000?310:330),y,BL,18)}});
