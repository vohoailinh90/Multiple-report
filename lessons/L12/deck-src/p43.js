S('PAGE',43,NEN,C4,X4,'Đi kèm chưa phải gây ra','Hai thứ cùng xuất hiện chưa cho biết thứ nào gây ra thứ nào.','Nguồn: [S12]. Chuyện chiếc ô là phép so sánh của người viết');
R(96,226,900,440,'#D7E8EF');tem(120,246,5);may(560,390,150,W);[430,500,570,640].forEach((x,i)=>L(x,416+i%2*16,x-10,446+i%2*16,'#5E9DB8',7));
R(96,590,900,76,'#8FA8AC',{r:0});[[420,606,200],[700,622,150],[180,620,140]].forEach(([x,y,w])=>E(x,y,w,30,'#C7DEE8',{s:0}));
[[250,ST],[806,X4]].forEach(([x,c])=>{nguoi(x,612,130,'#A9B2E0');L(x+62,590,x+62,400,I,7);GG(x-60,364,230,86,3,c)});
B(396,490,300,70,W,'ô mở, đường ướt',28);
R(1036,226,788,440,W,{sh:8});T(1062,240,736,250,'Ô mở và đường ướt\nhay đi cùng nhau.\nNhưng ô không làm ướt đường.',42,I,{b:1});T(1062,500,736,150,'Hai thứ cùng thay đổi\ntrên một phiếu đo cũng vậy.',36,'#3E565A');
R(96,706,1728,236,I);T(130,718,960,212,'Một phát hiện ở nhóm không cho biết vùng ấy là nguyên nhân, hậu quả hay chỉ đi kèm.',44,W,{b:1});
['nguyên nhân?','hậu quả?','chỉ đi kèm?'].forEach((t,i)=>B(1150+i*50,720+i*72,360,62,NG,t,31));
