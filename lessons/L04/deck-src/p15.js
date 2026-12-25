S('PAGE',15,CO,C1,X1,'Từ điều quan sát đến "khu trú" là một bước nhảy','Bên trái là điều sách ghi. Bên phải là điều Broca suy ra, và điều nghiên cứu sau này bổ sung.','Nguồn: [S2][S10]');
R(96,560,700,384,W,{sh:8,w:7,r:10});T(120,574,652,56,'SÁCH NÓI',36,I,{b:1});T(120,636,652,290,'Ở các bệnh nhân của Broca, tổn thương phần dưới thùy trán trái đi cùng việc hỏng lời nói [S2]',34,I,{t:1});
R(1124,560,700,156,TN,{d:1,w:7,r:10});T(1148,570,652,56,'BROCA SUY RA',36,I,{b:1});T(1148,630,652,70,'"Lời nói khu trú ở vùng này."',34,I,{t:1});
AA(960,700,430,212,339,I,10,{a:1,z:36});ball(960,270,84);ct(520,330,220,BR);
T(820,380,280,50,'bước nhảy',34,I,{b:1,c:1});
R(808,600,304,344,I,{s:0,r:10});T(820,616,280,50,'Khoảng hở',34,W,{b:1,c:1});T(820,680,280,110,'Mỗi tổn thương là riêng',30,W,{b:1,c:1});T(820,800,280,130,'Hiếm khi chỉ ở một vùng [S2]',30,W,{b:1,c:1});
nao(480,800,250,124);E(518,862,62,54,W,{w:4});R(1124,732,700,212,W,{w:7,r:10});T(1148,740,652,50,'NGHIÊN CỨU SAU NÀY',34,I,{b:1});T(1148,790,652,90,'Vùng Broca và Wernicke là một mạng phân tán, chủ yếu nghiêng trái [S10]',31,I,{t:1});
const n=[[1180,908],[1260,920],[1340,902],[1420,916]];n.reduce((a,b)=>{L(...a,...b,I,6);return b});n.forEach((p,i)=>E(p[0]-16,p[1]-16,32,32,i?W:BR));
