Z(10,1,1,'Brodmann (1909): đánh số 52 mảnh vỏ não','Ông xem cấu trúc dưới kính hiển vi rồi chia vùng; số ấy nay vẫn dùng.','[S1] [S2] [S3]. Sơ đồ minh hoạ vị trí');
const q=NA(96,240,1000);
[['4',330,20,W],['1, 2, 3',430,20,W],['41, 42',500,350,W],['18',775,290,W],['17',925,290,W]].forEach(([t,x,y,c],i)=>{const w=[90,190,210,90,90][i];R(76+x+(i==4?-20:20),260+y,w,i<2?250:100,c,{r:20});TB(76+x+(i==4?-20:20),260+y,w,i<2?250:100,t,44,I)});
[[TR,'4','vỏ vận động chính (ra lệnh cử động)'],[DI,'1, 2, 3','vỏ thể cảm chính: cảm giác da và cơ thể'],[TD,'41, 42','vỏ thính giác, phần trên thùy thái dương'],[CM,'17','vỏ thị giác chính (primary visual cortex, V1)'],[CM,'18','cùng vùng 17 lo\ntri giác thị giác']].forEach(([c,n,t],i)=>{const y=240+i*122;MA(1180,y,180,108,c,n,38);TL(1384,y,440,108,t,32)});
T(96,866,1728,70,'“Định vị chức năng”: nhiều vùng khớp với một chức năng riêng, nhưng không phải chỉ làm một việc.',32,W,{b:1});
