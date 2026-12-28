Q(26,5,'#E9F5EA','Ba bước để hỏi thăm, không để chẩn đoán','','Bài này để học, không phải lời khuyên y tế, không thay chăm sóc chuyên môn');
R(0,880,1920,90,'#BFDDBB',{s:0,r:0});L(0,880,1920,880,I,6);
R(1000,300,44,600,GO,{r:6});
[[210,BL,'Đau bụng, đau đầu,\nmất ngủ kéo dài?','Đi khám'],[430,'#FFE2C4','Sợ gặp người tới mức\nkhó đi học, đi làm?','Gặp bác sĩ hoặc\nchuyên gia tâm lý'],[650,'#FFD3CC','Có ý nghĩ tự\nlàm hại mình?','Gọi cấp cứu hoặc nhờ\nngười thân giúp ngay']].forEach(([y,c,a,b])=>{R(600,y,1224,190,c,{r:16,sh:8});T(630,y+10,560,170,a,44,I,{b:1});AR(1196,y+95,1236,y+95,I,14);T(1300,y+10,510,170,b,44,y>600?'#A1243B':I,{b:1})});
du(300,890,1.2,{m:0,l:[-90,-200],r:[90,-200]});R(130,604,340,160,W,{r:8,sh:6});T(140,610,320,148,'“Tôi biết thừa\nanh nghĩ gì”',38,I,{b:1,c:1});[132,468].forEach(x=>E(x-21,664,42,42,DA,{w:6}));X2(470,604,30,DO,14);
T(96,240,470,150,'Đừng đọc vị\nngười khác',50,I,{b:1,t:1});
