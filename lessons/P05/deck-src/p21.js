Q(21,4,0,'Zener: cánh cửa có chốt','Đi-ốt thường bị đẩy ngược quá mạnh thì hỏng. Zener có điện trở ghìm dòng thì chốt chỉ bật ra.','[S10]');V5(4);
[['Dưới mức chốt','cửa đóng',0],['Quá mức chốt','chốt bật, xả bớt',1],['Nhờ thế','vôn đứng lại\nquanh mức ấy',2]].forEach(([t,s,k],i)=>{const x=96+i*584,m=470;PN(x,222,560,560);HS(x,222,560,t,[KL,F5[4],LX][i],I,50);
if(k<2){ON([x+80,m,x+480,m],140);DR(x+(k?330:300),m,138,k?58:0,-1,F5[4]);R(x+(k?330:300)-(k?10:60),m+46,k?64:52,26,k?XA:DO,{r:6,w:4,a:k?-50:0});AR(x+480,m-10,x+(k?380:400),m-10,W,k?24:12);if(k)AR(x+190,m-10,x+90,m-10,W,20)}
else{HE(x+80,350,400,250);CV(x+80,360,390,240,t=>Math.min(1.1,t*1.9)*.9,GY,10,30);CV(x+80,360,390,240,t=>Math.min(.52,t*1.71),VO,15,30);L(x+80,475,x+480,475,VO,5,{d:1});Z(x+300,490,200,60,'mức chốt',38,VO);D(x+220,312,300,50,'không có Zener',30,'#55606B')}D(x+10,640,540,130,s,48,[I,VO,U][i])});
BR('Dùng theo chiều ngược: nó là cái cửa xả giữ vôn không lên quá.',46,F5[4]);
