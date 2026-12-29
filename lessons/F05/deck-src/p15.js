Q(15,3,1,'Cứ lỡ lời là có điều giấu? Đừng vội','[S3]');
R(96,200,520,560,W,{r:28});TU(220,240,240,370,{a:130});D(96,650,520,100,'Tay áo thò ra',48);
D(640,380,120,180,'?',130,CA);
[['Có điều giấu trong tủ',LO,0],['Mệt quá nên nói nhầm',W,1],['Đau lưng thật',W,2]].forEach(([t,f,k],i)=>{const y=200+i*192;R(790,y,1034,176,f,{r:28});Z(990,y,820,176,t,50);if(!k)TU(850,y+34,70,100,{a:34});else if(k==1)T(820,y+30,150,110,'z z z',50,X[5],{b:1,c:1});else{han(890,y+166,.42,{m:3,l:[-60,-130]})}});
R(96,784,1728,150,LO,{r:28});D(110,784,1700,150,'Freud thấy thỏa hiệp trong lỡ lời và triệu chứng [S3].\nNhưng tay áo chỉ là lý do để hỏi thêm, chưa phải bằng chứng.',44);
