S('PAGE',2,NE,'MỤC LỤC',I,'Mục lục','','');
L(200,470,1720,470,GO,16);L(1720,470,1720,840,GO,16);L(200,840,1720,840,GO,16);
['Freud nghĩ gì về trẻ nhỏ?','năm trạm trên đường','một nhóm dừng lại','gặp khó thì quay về','nghiên cứu nói gì?','nhớ, tự hỏi'].forEach((b,i)=>{const r=i>2,x=96+(r?5-i:i)*592,y=212+(r?376:0);R(x,y,544,330,W,{r:28,sh:8});leu(x+440,y+180,110,[C1,DI,O2,LU,XA,TI][i]);E(x+36,y+36,100,100,[C1,DI,O2,LU,XA,TI][i]);D(x+36,y+36,100,100,''+(i+1),58);Z(x+36,y+156,480,74,TC[i+1],46,X[i+1]);Z(x+36,y+230,490,70,b,36)});
