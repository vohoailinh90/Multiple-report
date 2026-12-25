Z(17,2,TI[1],'GABA: ít phanh, nhưng đặt đúng chỗ','GABA là chất ức chế chính của não. Đây là một nơron vỏ não.','Nguồn: [S11]. Sơ đồ minh họa, không đúng tỷ lệ. Ga và phanh: ví dụ của người viết');
const D=[[150,270],[330,236],[520,250],[120,470],[130,690],[320,900],[540,910]];
D.forEach(([x,y],k)=>{L(x,y,620,570,I,16);for(let i=0;i<9;i++){const t=i/11;E(x+(620-x)*t-13+(i%2?16:-16),y+(570-y)*t-13+(i%2?-12:12),26,26,CC[0],{w:3})}});
L(740,570,1130,570,I,26,{a:1,z:60});E(500,450,250,240,W,{w:8});T(520,480,200,170,'thân\ntế bào',34,I,{b:1,c:1});
[[600,430],[700,470],[734,540],[712,640],[610,672]].forEach(([x,y])=>R(x,y,38,38,CC[1],{r:6,w:4}));
T(790,600,300,50,'nơi phát xung',30,I,{b:1});
R(1180,230,644,200,CC[0],{sh:8});T(1210,240,590,90,'khoảng 10.000',58,W,{b:1});T(1210,330,590,90,'synapse kích thích, trên nhánh',32,W);
R(1180,460,644,200,CC[1],{sh:8});T(1210,470,590,90,'10–50',58,W,{b:1});T(1210,560,590,90,'synapse ức chế, trên thân',32,W);
Q(1180,690,644,240,'Vì sao ít mà vẫn hãm được?','Vì nằm gần nơi phát xung. Glutamate như chân ga, GABA như chân phanh. Ức chế không có nghĩa là buồn ngủ.',W,I,30);
