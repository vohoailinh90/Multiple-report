S('PAGE',5,NEN,C1,X1,'Ba con tem cho biết một ý chắc đến đâu','Tem góc vuông nói mức chắc chắn. Nhãn bo tròn nói đo ở đâu, bằng cách nào.','Nguồn: [S1][S4][S5][S6]. Có trích dẫn vẫn có thể là giả thuyết');
R(96,232,1240,712,W,{sh:8});R(566,212,300,46,NG,{r:10});
[['Điều giáo trình trình bày\nnhư kiến thức nền.','Ví dụ: tiêu chí chẩn đoán PTSD [S4]'],['Có nguồn nhưng chưa chắc; bài nói rõ ai tranh luận.','Ví dụ: “trầm cảm do thiếu serotonin” [S5][S6]'],['Ý nối của người viết, không gắn nguồn.','Ví dụ: gộp ba rối loạn thành một mẫu chung']].forEach(([a,b],i)=>{const y=278+i*222;R(126,y,430,200,[AT1,'#D3DCE0','#FFF1A0'][i],{r:4});R(140,y+14,402,172,[AT1,'#D3DCE0','#FFF1A0'][i],{r:2,w:3});
T(152,y+96,378,84,['GIÁO KHOA','GIẢ THUYẾT, ĐANG TRANH LUẬN','SUY LUẬN CỦA\nNGƯỜI VIẾT'][i],29,I,{b:1,c:1});T(590,y+14,720,92,a,35,I,{b:1});T(590,y+112,720,60,b,30,I);if(i<2)L(590,y+211,1306,y+211,MAY,4)});
R(300,300,42,62,W,{r:3,w:4});R(342,300,42,62,W,{r:3,w:4});
L(296,540,382,540,I,9,{a:1,z:26});L(388,572,302,572,I,9,{a:1,z:26});
T(300,722,84,90,'?',68,I,{b:1,c:1});
R(1376,232,448,712,SAN);T(1400,250,400,90,'Nhãn cách đo\nđi kèm',34,W,{b:1});
[[3,'So trung bình các nhóm người'],[4,'Kết quả từ động vật'],[5,'Hình đời thường để dễ nhớ']].forEach(([k,t],i)=>{tem(1400,366+i*184,k);T(1400,422+i*184,400,90,t,31,W,{t:1})});
