Z('PAGE',15,4,'Che cột phải: nhìn hình, bạn kể lại được năm ý?','Tự trả lời câu hỏi ở giữa rồi mới xem đáp án.','Nguồn: [S1], đọc từ hình, sai số khoảng ±2%');
const q=[['Urea nóng chảy ở mấy độ?','~133°C, rồi tách thành NH3 và HNCO',U],['Trạm trung gian\nlên đỉnh khi nào?','Biuret ~28% ở 190°C, hết ở ~250°C',BI],['Ai là cặn chính, ai bền hơn?','Cyanuric acid ~22–24% ở 225–275°C; ammelide ít nhưng bền đến ~350°C',CA],['Phần vơi đi của cốc ở đâu?','Thành khí: trong cốc từ 100% còn ~1%',GS],['Vùng nào dễ đóng cặn?','190–325°C; từ ~400°C gần như sạch','#A3260B']];
q.forEach((r,i)=>{const y=226+i*145;R(96,y,250,130,W,{r:16});T(376,y,560,130,r[0],36,I,{b:1});L(900,y+65,966,y+65,I,8,{a:1});R(1000,y,824,130,r[2],{r:16});T(1024,y+6,776,118,r[1],34,W,{b:1})});
mol('U',170,291,84);lua(280,336,80);
mol('B',221,436,92);
mol('C',165,581,84);mol('A',277,588,76);
cup(136,694,60,78,[100]);L(212,726,238,726,I,7,{a:1,z:18});cup(262,694,60,78,[1]);
R(112,868,218,24,ST,{r:4,w:4});[0,1,2].forEach(i=>mol(i%2?'A':'C',157+i*64,845,44));R(112,902,218,22,FL,{r:4,w:4});
