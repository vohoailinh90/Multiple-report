P2(36,4,'Đốt thêm ~140°C, kẻ ở lại là ammelide và ammeline','Mỗi ô là 2% phần cặn còn lại sau khi thử. Nguồn chỉ nêu 64% và 30%.','Nguồn: [S4], phân tích HPLC một thí nghiệm của báo cáo FVV',1);nac('H',1);
R(96,560,330,60,ST,{r:8});for(let i=0;i<9;i++)mol(i%4==3?'A':'C',136+i%5*62,524-Math.floor(i/5)*84,52,0,W);T(80,640,370,90,'Cặn trên tấm (minh họa),\nđã ngừng phun',28,W,{b:1,c:1});
L(450,480,690,480,'#F5873B',22,{a:1,z:50});T(430,340,284,110,'khí xả mạnh, tấm\nnóng thêm ~140°C',32,'#FFC83D',{b:1,c:1});T(440,520,260,90,'cặn phân hủy nhanh',30,W,{c:1});
for(let i=0;i<50;i++){const r=i%5,c=Math.floor(i/5);R(730+c*60,336+r*60,52,52,i<32?AM:i<47?'#FFB59A':DK,{r:8,s:W,w:3,d:i>46?1:0})}
T(730,236,380,92,'64%',72,'#FF8A7A',{f:1});T(1000,236,330,92,'30%',72,'#FFB59A',{f:1,r:1});T(730,640,380,50,'ammelide',36,W,{b:1});T(1000,640,330,50,'ammeline',36,W,{b:1,r:1});
R(1390,240,434,460,W,{s:W});mol('A',1607,350,140,1);T(1414,440,386,250,'Rủi ro tích lũy: loại cặn này không tái sinh được, tức không đốt sạch được bằng nhiệt.',34,I,{b:1,c:1});
R(96,760,1540,150,'#1D454B',{s:'#FFC83D'});T(124,770,1484,130,'Có tài liệu cho rằng chạy nóng thì ít nguy hiểm. Báo cáo FVV nói ngược lại:\nloại cặn này cứ tích dần. Vì vậy phòng cặn tốt hơn chữa cặn.',34,W,{b:1});
