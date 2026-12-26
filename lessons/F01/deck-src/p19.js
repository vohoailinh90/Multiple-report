S('PAGE',19,'#F1E9F7',CG(3),X[3],'Đuổi khỏi phòng chưa phải là hết chuyện','Freud ví tâm trí với chính giảng đường của ông, có một người gây rối.','Nguồn: [S3]. Hình ảnh giúp hiểu mô hình, không chứng minh mô hình');
const P1=X[3],Q=GT,n=(x,f,m)=>ng(x,640,1,f,{m});
const gh=(x,y)=>{R(x,y-100,14,100,GO,{r:2,w:4});R(x,y-54,70,16,GO,{r:2,w:4});R(x+56,y-40,14,40,GO,{r:2,w:4})};
[['DỒN NÉN','Vài người khỏe đưa anh ta ra ngoài'],['CHỐNG CỰ','(resistance) Kê ghế chặn cửa để anh ta không vào lại'],['TRIỆU CHỨNG','Anh ta la hét, đập cửa, còn phiền hơn trước'],['TRỊ LIỆU','Chủ tọa thương lượng cho vào, nếu cư xử đàng hoàng']].forEach(([a,b],i)=>{const x=96+i*438;
R(x,232,414,414,W,{r:0});R(x+262,232,152,414,'#CDBBDD',{r:0});R(x+250,232,24,120,I,{r:0,s:0});
if(i==1||i==2)R(x+244,352,34,290,GO,{r:2});
if(i==0){n(x+70,P1);n(x+182,P1);n(x+338,Q,1);L(x+120,430,x+300,430,TH,13,{a:1,z:36})}
if(i==1){n(x+70,P1);gh(x+150,640);gh(x+166,560);n(x+344,Q)}
if(i==2){n(x+64,CH);n(x+176,CH);n(x+344,Q,1);T(x+280,376,130,80,'RẦM!',38,'#A32A22',{b:1,c:1});for(const d of [-1,0,1])L(x+236,500+d*34,x+206,500+d*52,TH,8)}
if(i==3){n(x+80,FR);n(x+330,Q);L(x+290,430,x+140,430,TH,13,{a:1,z:36})}
SO(x+46,276,i+1,W,30);
T(x,664,414,60,a,38,X[3],{f:1});T(x,728,404,120,b,30,I,{t:1});if(i<3)L(x+396,694,x+414,694,TH,9,{a:1,z:26})});
B(96,868,1540,66,X[3],'Trong mô hình: thứ bị đẩy đi vẫn ở ngoài cửa, và triệu chứng là tiếng đập cửa.',32,W,{r:14});
