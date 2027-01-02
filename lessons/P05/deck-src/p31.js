Q(31,6,0,'Tra cứu: tên kỹ thuật và ba người bà con','','[S1], [S7], [S8], [S17], [S18]');
PN(96,190,860,592);HS(96,190,860,'Tên kỹ thuật',BG[6],X[6],46);
[['A-nốt, ca-tốt','đầu vào, đầu ra (có vạch)'],['Sụt áp, VF','phần vôn hụt ở cửa'],['VRRM','vôn ngược lớn nhất chịu được'],['Dòng rò','chút điện lọt qua cửa đóng'],['Cầu nắn','bốn đi-ốt ghép lại']].forEach(([a,b],i)=>{const y=276+i*100;if(i)L(120,y,930,y,GY,4);Z(124,y+4,290,92,a,40,X[6]);Z(414,y+4,536,92,b,36)});
[['TVS','như Zener, nhưng nuốt được\ncú vọt mạnh trong chớp mắt'],['Đi-ốt thu sáng','ánh sáng vào thì sinh ra điện:\nmắt nhận điều khiển tivi'],['Pin mặt trời','một đi-ốt thu sáng\nrất rộng']].forEach(([a,b],i)=>{const y=190+i*204;R(988,y,836,184,[F5[4],F5[3],Y][i],{sh:8});Z(1200,y+8,610,70,a,46);Z(1200,y+76,610,100,b,38)});
NV(1095,360,150);DI(1110,500,64);AR(1020,420,1068,458,OT,9);AR(1060,400,1104,440,OT,9);R(1020,620,150,140,'#2F4FB5',{r:8});for(const i of[1,2]){L(1020+i*50,620,1020+i*50,760,W,5);L(1020,620+i*47,1170,620+i*47,W,5)}
BR('0,7 V không phải con số cứng: dòng lớn thì hụt nhiều hơn.',46);
