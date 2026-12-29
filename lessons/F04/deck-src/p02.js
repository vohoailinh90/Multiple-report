S('PAGE',2,NE,'MỤC LỤC',I,'Mục lục','','');
RD([360,340,1560,340,1560,560,360,560,360,780,1560,780],44);
['muốn là phải có ngay','vẫn muốn, đổi lối đi','chỗ để mơ','nhận ngay hay chờ?','khớp với nghiên cứu?','nhớ, tự hỏi'].forEach((b,i)=>{const x=96+i%3*600,y=212+Math.floor(i/3)*376,r=i>2;R(x,y,528,330,W,{r:28,sh:8});E(x+28,y+26,100,100,[TH,VO,VU,CA,'#C9D2DE','#D9C6F2'][i]);D(x+28,y+26,100,100,''+(i+1),58);Z(x+28,y+146,490,80,TC[i+1],50,X[i+1]);Z(x+28,y+226,490,70,b,40)});
