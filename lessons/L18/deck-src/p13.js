P2(13,2,'Vùng A: đông đá thì phình ra và hệ không phun được','Dưới -5°C. Không có phản ứng hóa học đáng kể, chỉ đổi pha.','Nguồn: [S6] trạng thái, ~7%; [S13] hậu quả; [S7][S13][S15] mốc khác, xem trang sau');nac('A');
tank(150,390,360,400,1,WA);drop(330,560,150,WA,1,W);T(130,820,400,100,'Đến khoảng -11,5°C\nvẫn lỏng: nước và urea',30,I,{b:1,c:1});
L(560,590,730,590,I,12,{a:1,z:34});T(540,500,200,60,'lạnh hơn',30,I,{b:1,c:1});
R(790,390,360,400,W,{d:1});R(782,362,376,428,IC,{sh:8,r:10});[[830,430],[1040,410],[850,680],[1070,650],[960,740]].forEach(p=>mol('U',p[0]+20,p[1]+20,44));eye(970,560,170);PL([782,500,830,530,800,580,850,620],I,6);PL([1158,440,1110,480,1140,530],I,6);
T(770,820,400,100,'Đá và tinh thể urea,\nthể tích lớn hơn ~7%',30,I,{b:1,c:1});T(770,296,400,50,'có thể nứt vỡ phần cứng',30,AM,{b:1,c:1});
T(1270,250,550,50,'Hại cho DNOx vì:',38,I,{f:1});
['Không có AdBlue lỏng thì không có NH3, NOx không được xử lý','Đá nở có thể phá bình, đường ống, bộ lọc','Tan một phần thì nồng độ có thể bị lệch'].forEach((t,i)=>{const y=330+i*200;R(1270,y,554,166,W,{sh:8});E(1292,y+48,70,70,CH[2]);T(1292,y+48,70,70,i+1+'',36,W,{f:1,c:1});T(1384,y+10,420,146,t,30,I,{b:1})});
