Q(18,5,0,'Chỗ khựng có nghĩa gì không? Có thể có','[S5]');
R(96,190,1728,90,XA,{r:28});D(96,190,1728,90,'Nghe một câu, nói điều đầu tiên nghĩ tới',46);
[['Câu bình thường',304,TR,'trả lời nhanh',700],['Câu về chuyện khó',540,O2,'trả lời chậm hơn',840]].forEach(([t,y,f,s,q],i)=>{R(96,y,1728,220,W,{r:28});R(96,y,430,220,f,{r:28});D(96,y,430,220,t,44);
ai(610,y+210,.5,{m:1});AR(680,y+62,q+60,y+62,GO,16);bb(q+90,y+22,110,76,NE,'...',40,{p:[q+110,y+118]});Z(690,y+120,460,80,s,44);
L(1180,y+30,1180,y+190,'#CFC8DA',6);Z(1220,y,580,220,i?'sau đó quên câu trả lời\nnhiều hơn':'sau đó quên câu trả lời\nít hơn',42)});
TB('Chỉ thử trên hơn hai mươi người [S5].\nVà người ta có thể khựng vì mệt, vì đang tìm chữ.',XA);
