Q(8,1,0,'Vì sao Minh đo ra gần 0 Ω?','Đồng hồ đẩy đều một chiều. Chỉ một thoáng là bánh xe đã quay đều.','');
[['Lúc dòng đang đổi','khác hẳn dây thẳng',LD,DS],['Lúc dòng đã đều','y như dây thẳng',LX,U]].forEach(([a,b,f,c],i)=>{const x=96+i*880;PN(x,222,848,560,W);HS(x,222,848,a,f,I,50);ON([x+90,430,x+758,430],96);WH(x+424,430,88,i*20);
if(i){A(x+424,430,106,-120,-40,DN,10,{a:1,z:30});for(const d of[110,560])AR(x+d,430,x+d+170,430,BL,18)}else AR(x+120,430,x+180,430,BL,18);
L(x+100,620,x+250,620,I,10);i?L(x+250,620,x+590,620,I,10):CL(x+424,630,340,5,14);L(x+598,620,x+748,620,I,10);D(x+20,670,808,90,b,50,c)});
BR('Đồng hồ không cho thấy lúc đầu, nên Minh tưởng chỉ là dây.',50);
