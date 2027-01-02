Q(19,4,0,'Vôn vào đổi, người canh đổi thời gian mở','Ba lúc khác nhau, vôn ra vẫn 5 V. Số nhịp mỗi giây gần như không đổi.','');V2(1);
[['10 V','mở một nửa',.5],['12 V','mở 5 phần trong 12',5/12],['20 V','mở một phần tư',.25]].forEach(([v,t,d],i)=>{const y=222+i*194,h=+v.slice(0,2)*6.2;PN(96,y,1728,176);VT(210,y+88,v,54);const x=360,w=300;L(x,y+156,x+900,y+156,I,6);for(let k=0;k<3;k++)R(x+k*w,y+156-h,w*d,h,Y,{r:0,w:4});L(x,y+125,x+900,y+125,VO,7,{d:1});Z(1300,y+8,510,90,t,46);Z(1300,y+92,510,70,'trung bình: 5 V',42,VO)});
BR('Vào càng cao, mở càng ngắn.',56,F2[1]);
