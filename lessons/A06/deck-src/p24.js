Q(24,6,0,0,'Tự kiểm tra: che bên phải','');
[['Chỗ hụt thật?\nChỗ Thảo thấy hụt?',HU,'Thật: cộng chậm. Thấy: “Cả chợ\ncoi mình là đứa dốt.”'],['Nhờ chị Sáu cộng lại\ncó là bù?',BU,'Phải. Đổi cách cũng vậy.'],['Sao có người bù mãi\nvẫn chưa đủ?',LO,'Vì sợ chẳng bao giờ bù nổi.'],['Học ngoại ngữ ngày\nba tiếng là lố?','#DDE2EA','Chưa biết. Hỏi xem\ncó dừng được không.'],['Đã chứng minh\n“bù quá mức” chưa?','#DDE2EA','Chưa. Chưa thấy ai đo thẳng.']].forEach(([a,c,b],i)=>{const y=184+i*152;QC(138,y+122,80,72,i+1,46,QS);R(196,y,1628,138,W,{r:26});R(196,y,610,138,c,{r:26});Z(224,y,574,138,a,40);Z(840,y,760,138,b,44)});
CM(1640,275,14);CM(1740,254,40);
sa(1710,470,.28,{m:2});MI(1710,560,44,-15,I,8);gi(1690,708,1.3);T(1730,650,60,110,'?',70,DO,{b:1,c:1});
[[1670,836],[1745,850],[1700,884]].forEach(([x,y],i)=>R(x-20,y-20,40,40,[HU,BU,LO][i],{r:8,a:i*14}));
