Z(11,1,KE,'Thụ thể quyết định nhanh hay chậm, hãm hay kích','Thụ thể: phân tử nhận chất dẫn truyền trên nơron sau. Ví dụ ở đây là của glutamate và GABA.','Nguồn: hai họ [S11]; ion [S3]');
const m=(x,w)=>R(x,450,w,54,'#C9BFA6',{r:0});
R(96,230,820,400,W,{sh:8});T(120,240,780,54,'Kênh ion (ionotropic): cửa tự mở',34,I,{b:1});m(98,310);m(604,310);R(400,400,70,150,I,{r:20});R(542,400,70,150,I,{r:20});E(414,350,44,44,CC[0]);L(506,370,506,570,I,12,{a:1,z:40});T(640,320,250,110,'NHANH',46,I,{b:1,c:1});T(120,556,340,60,'thụ thể là cửa',30,I);
R(960,230,864,400,W,{sh:8});T(984,240,830,54,'Kết cặp protein G (GPCR): gọi dây chuyền',34,I,{b:1});m(962,860);R(1040,410,90,134,I,{r:30});E(1063,356,44,44,CC[0]);
[1200,1340,1480].forEach((x,i)=>{E(x,520,70,70,GR);L(x-66,i?555:530,x-6,555,I,7,{a:1,z:22})});R(1620,410,60,134,I,{r:20});L(1554,555,1616,520,I,7,{a:1,z:22});T(1200,330,420,100,'CHẬM HƠN',46,I,{b:1,c:1});
T(96,660,1728,56,'Hãm hay kích? Xem ion nào chạy qua, không phải tên của chất',36,I,{b:1,c:1});
R(96,730,844,200,W,{sh:8});R(980,730,844,200,I,{sh:8});
T(330,744,590,170,'Na+ hoặc Ca2+ đi vào\nEPSP: gần ngưỡng phát xung',34,I,{b:1});T(1214,744,590,170,'Cl- đi vào hoặc K+ đi ra\nIPSP: xa ngưỡng phát xung',34,W,{b:1});
GG(150,776,130,108,I,{s:0});GG(1034,776,130,108,W,{a:180,s:0});
