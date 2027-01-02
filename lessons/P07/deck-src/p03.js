Q(3,1,0,'Cùng một việc: con bỏng tay, con hơi ấm','Hai hộp tưới cây, cùng 12 V vào, cùng 5 V ra. Chuyện do bài đặt ra.','');
['Hộp Minh tự ráp','Máy tưới của bà'].forEach((t,i)=>{const x=96+i*880;PN(x,222,848,560);HS(x,222,848,t,F2[i],I,50);VT(x+110,450,'12 V',46);if(i){AR(x+202,450,x+275,450);AR(x+550,450,x+635,450)}else{AR(x+202,450,x+322,450);AR(x+492,450,x+635,450)}VT(x+720,450,'5 V',46,U);
if(i){R(x+290,370,250,170,'#2C6FB5',{r:10});R(x+310,390,70,60,DE,{r:4});WH(x+430,450,40,15);E(x+480,390,46,46,GY);E(x+310,470,46,46,GY)}else{C3(x+410,448,.9);NV(x+515,405,70);NV(x+290,405,70)}
MI(x+150,775,.78,{g:i,m:!i,l:[-82,-80],r:i?[92,-120]:[95,-215]});D(x+250,620,570,140,i?'“Chỗ này\nchỉ hơi ấm.”':'“Sờ vào\nbỏng rát!”',56,i?U:DS)});
BR('“Con chip của cháu nướng mất còn nhiều hơn phần bo ăn.”',48,F2[0]);
