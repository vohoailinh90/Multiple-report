Q(8,2,0,'Ăn càng nhiều, chip càng nóng','Con 7805 để trần, 12 V xuống 5 V. Số ước tính, chưa kể phần chip tự ăn.','[S3]');V2(0);
[['0,01 A','0,07 W','vài °C','chẳng thấy gì',4,LX,U],['0,2 A','1,4 W','+76 °C','bỏng tay',76,KL,OT],['0,35 A','2,45 W','+132 °C','chip tự ngắt',132,LD,DS]].forEach(([a,b,c,d,v,f,k],i)=>{const x=96+i*584;PN(x,222,560,560);HS(x,222,560,'bo ăn '+a,f,k,48);
const h=v*2;R(x+70,340,70,330,W,{r:35});R(x+70,670-30-h,70,h+30,DO,{r:35,s:0});R(x+70,340,70,330,'#00000000',{r:35});E(x+45,630,120,120,DO);V(x+74,618,62,30,DO);Z(x+210,350,340,80,'nướng '+b,46);Z(x+210,440,340,110,c,80,k);Z(x+210,550,340,60,'hơn phòng',40);Z(x+210,640,340,80,d,46,k)});
BR('Phòng 30 °C thì lõi chip của Minh nóng hơn 100 °C.',50,F2[0]);
