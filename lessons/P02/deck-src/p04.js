Q(4,1,1,'Một thanh nhỏ, bốn việc','');V4(9);
['không cho điện\nchảy quá nhiều','lấy ra một phần\nnhỏ hơn','máy không tự chạy\nkhi chẳng ai bấm','biết máy bơm chạy\nkhỏe hay bị kẹt'].forEach((t,i)=>{const r=i%2,x=96+r*880,y=190+(i>1)*380,tx=r?x+330:x+30;R(x,y,848,360,W,{s:W,r:26});R(x,y,848,86,F4[i],{s:W,r:26});
T(i==3?x+260:x,y,i>1?588:848,86,(i+1)+' · '+N4[i],50,I,{f:1,c:1});Z(tx,y+(i>1?190:110),510,130,t,42)});
LE(740,372,.8,1);
for(const i of[0,1,2])R(1150,284+i*52,70,52,i>1?F4[1]:VO,{r:0});AR(1232,414,1270,414,I,9);
NB(740,800,170);BM(1160,800,82);
E(700,446,520,230,DK,{s:W,w:6});DT(960,540,230);D(760,590,400,60,'điện trở',42,OM);
