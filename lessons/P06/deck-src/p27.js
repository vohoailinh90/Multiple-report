Q(27,6,0,'Máy im: ba bước, đừng vội thay','Cầu chì đứt thì phải tìm lý do trước.','');V4(1);
['Rút điện','Đo cầu chì','Tìm chỗ chập'].forEach((t,i)=>{const x=96+i*584;PN(x,222,560,560);HS(x,222,560,(i+1)+' · '+t,[KL,F4[1],F3[1]][i],I,48);});for(const x of[650,1234])AR(x,740,x+36,740,I,14);
R(200,400,150,110,DE,{r:14});for(const i of[0,1])V(350,425+i*40,50,16,XA);R(480,390,80,140,'#B9C4C9',{r:10});for(const i of[0,1])V(505,425+i*40,26,16,I);D(106,600,540,150,'chờ một phút\ncho tụ cạn',46);
const DM=(x,t,c)=>{R(x,330,170,210,Y,{r:16});R(x+16,346,138,70,'#DDF3E4',{r:6,w:4});D(x+16,346,138,70,t,36,c);E(x+55,440,60,60,DE)};
DM(710,'bíp',U);FU(1080,470,.95);PL([880,480,920,540,960,540,960,480],DO,8);D(690,560,540,200,'tháo ra rồi đo:\nkêu bíp là còn tốt,\nim là đứt',44);
DM(1300,'bíp…',DO);MA(1560,350,180);PL([1470,470,1510,530,1560,500],DO,8);D(1274,560,540,200,'đo đường dương với 0 V:\nbíp mãi không dứt\nlà còn chập',44);
BR('Thay con mới mà đứt ngay: dừng lại. Máy còn chập.',52,F4[1]);
