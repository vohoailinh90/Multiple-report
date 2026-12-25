Q(3,1,T1,'Thuê một Bot: được gì, mất gì?','Grok Bot có đáng tiền không, rủi ro ở đâu, và việc gì nên giao cho nó?','Trả lời ngắn [S5][S9][S11]: suy luận của người viết từ các nguồn');
bt(130,330,400);
[[640,230,'Việc gì nên giao?','Việc lặp lại theo lịch',C4,4],[760,430,'Rủi ro ở đâu?','Các Bot của bạn dùng chung một máy',C3,3],[640,630,'Có đáng tiền không?','Tùy việc bạn giao. Giá và gói còn đổi nhanh',C2,2]].forEach(([x,y,a,b,c,k],i)=>{
L(530,510,x,y+80,I,6,{d:1});R(x,y,1040,164,W,{sh:8,r:40,s:c,w:7});ic(k,x+46,y+34,100);
T(x+190,y+20,820,60,a,40,I,{b:1});T(x+190,y+84,820,56,b,32,I)});
T(96,850,300,70,'Bài dựa trên bốn loại căn cứ:',28,I,{b:1});
['Nguồn chính thức','Nguồn thứ ba','Mâu thuẫn','Suy luận của người viết'].forEach((t,i)=>B([410,722,980,1200][i],850,[290,236,198,400][i],66,[C1,W,Y,GR][i],t,28,i?I:W,{r:33,w:4}));
