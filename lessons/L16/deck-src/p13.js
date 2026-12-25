Q(13,2,T2,'Gọi một Bot, gọi cả nhóm, hay hẹn lịch?','Ba kiểu giao việc, ba hình: bong bóng, vòng tròn, vòng lặp.','Nguồn: [S2]');
R(96,290,500,330,W,{sh:8,r:40});G(170,612,70,60,3,W,{a:180});R(140,594,140,26,W,{s:0,r:0});
R(130,322,330,76,C2,{r:38});T(150,322,290,76,'@Bot làm giúp',32,I,{b:1,c:1});bt(130,430,130);R(280,452,280,84,T2,{r:38});T(290,452,260,84,'Đang làm...',32,I,{c:1});
for(let i=0;i<6;i++){const a=(i*60-90)*Math.PI/180,x=960+165*Math.cos(a),y=465+165*Math.sin(a);L(960,465,x,y,I,5);bt(x-52,y-54,104,i<2?BO:W)}
dc(915,405,90,115,C2);
A(1574,465,150,-60,200,C2,16,{a:1,z:44});ca(1504,390,140,C4);R(1690,300,120,84,W,{r:8});PL([1690,300,1750,350,1810,300],I,5);
[['Chat','Gõ @ để nhắc Bot, gõ / để gọi kỹ năng đã lưu'],['Nhóm 2 đến 6 Bot','Chung một kết quả, chuyển việc cho nhau. @everyone gọi cả nhóm'],['Routine','Việc tự lặp theo lịch hoặc theo sự kiện, ví dụ khi có thư tới địa chỉ email riêng (alias)']].forEach(([a,b],i)=>{const x=96+i*614;
T(x,706,500,60,a,44,I,{b:1,c:1});T(x,776,500,150,b,31,I,{c:1,t:1})});
for(const x of [653,1267])L(x,260,x,920,C2,4,{d:1});
