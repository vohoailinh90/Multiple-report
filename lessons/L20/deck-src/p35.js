S('PAGE',35,BG[3],CH[3],CO[3],'NVIDIA Blackwell: tháp đôi 208 tỷ transistor','Hai die sát giới hạn reticle (vùng máy chiếu sáng được một lần) ghép thành một GPU.','Nguồn: [S8]. Số liệu của NVIDIA, bài chưa kiểm chứng độc lập');
L(96,262,1060,262,CO[3],8,{d:1});T(440,212,260,46,'trần reticle',30,CO[3],{b:1,c:1});
[110,690].forEach((x,i)=>{R(x,276,340,574,F('g'),{r:6,sh:8});for(let j=0;j<12;j++)R(x+40+(j%3)*92,306+(j/3|0)*66,72,44,'#CDBBF5',{s:0,r:4});T(x,650,340,120,'Die '+(i+1),64,W,{f:1,c:1})});
R(450,590,240,110,Y,{r:0});T(450,590,240,110,'10 TB/s',48,I,{f:1,c:1});T(440,708,260,60,'cầu nối',32,I,{b:1,c:1});
R(96,850,950,50,'#3F7F63',{r:4});T(96,900,950,46,'chung một gói chip',30,I,{b:1,c:1});
T(1130,228,694,244,'208 tỷ',190,CO[3],{f:1});T(1130,470,694,60,'công tắc transistor trong một GPU',36,I,{b:1});
R(1130,570,694,150,W,{sh:8});T(1160,580,640,130,'Gộp thành một die thì vượt trần một lần chiếu, nên NVIDIA chọn ghép hai die.',32,I,{b:1});
R(1130,756,694,150,W,{sh:8});T(1160,766,640,130,'Công bố 18/3/2024.\nQuy trình TSMC 4NP tùy chỉnh.',34);
