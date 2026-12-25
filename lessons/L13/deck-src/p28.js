Q=I;S('PAGE',28,'#ECE6FA','CHƯƠNG 3 · Cần sa và opioid','#A23E94','Hãm cái hãm: opioid làm dopamine tăng','Vùng mái bụng (VTA): nơi có nơron dopamine của mạch thưởng. Nhân accumbens: nơi nhận.','Nguồn: [S1][S16]. Số hạt chỉ minh hoạ');
[0,1].forEach(j=>{const y=222+j*290;R(96,y,1728,270,W,{sh:8,s:j?q[3]:I});T(120,y+14,240,60,['Bình thường','Có opioid'][j],34,j?q[3]:I,{b:1});
if(j)key(150,y+140,84,3,1);else T(120,y+90,220,120,'GABA kìm dopamine',30,I);
cell(500,y+135,150,j?'#DDEBF7':BL,'nơron GABA',30);if(j)L(290,y+140,385,y+140,I,8,{a:1});
L(620,y+135,790,y+135,j?'#8A9799':I,j?6:14,{d:j});L(798,y+90,798,y+180,j?'#8A9799':I,j?6:14);T(610,y+(j?24:28),190,80,j?'ít GABA hơn':'nhiều GABA',28,I,{b:1,c:1});
cell(930,y+135,150,YL,'nơron\ndopamine',27);L(1050,y+135,1318,y+135,I,j?16:7,{a:1,z:j?46:26});
R(1330,y+20,470,230,'#FFF3C9');T(1346,y+26,440,46,'nhân accumbens',30,I,{b:1,c:1});for(let i=0;i<(j?12:3);i++)ball(1385+(i%6)*72,y+(j?115:145)+(i>5?70:0),50,YL)});
[['1','Opioid gắn thụ thể mu của nơron GABA'],['2','Nơron này thả ít GABA hơn'],['3','Nơron dopamine bớt bị hãm'],['4','Dopamine tăng ở nhân accumbens']].forEach((a,i)=>{const x=96+i*438;R(x,802,414,76,q[3],{r:14});T(x+10,802,394,76,a[0]+'. '+a[1],26,W,{b:1,c:1});if(i<3)L(x+416,840,x+428,840,I,6)});
T(96,888,1570,56,'Bằng chứng: lát cắt não chuột, ngoài cơ thể [S16]. Ở cơ thể sống là dự đoán của tác giả.',29,I,{b:1});
