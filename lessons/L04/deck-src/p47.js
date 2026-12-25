S('PAGE',47,CO,C3,X3,'"Bạn thuộc não trái hay não phải?" Hỏi lại ba câu','Suy luận của người viết: ba cửa kiểm cho một mẩu tin hay bài trắc nghiệm.','Nguồn: [S10] cho ví dụ nghiên cứu 1.011 người; ba câu hỏi do người viết đặt');
R(96,400,300,320,W,{r:8,sh:8});T(112,414,268,130,'Trắc nghiệm: bạn là não nào?',30,I,{b:1,c:1});for(let i=0;i<4;i++)L(130,570+i*34,362,570+i*34,'#A9B3AC',8);
L(410,560,500,560,I,12,{a:1,z:34});L(916,560,956,560,I,12,{a:1,z:30});L(1372,560,1412,560,I,12,{a:1,z:30});
const k=(i,q,a,b)=>{const x=508+i*456;R(x,250,400,690,X3,{r:26,sh:8});E(x+145,270,110,110,W,{w:6});T(x+145,270,110,110,''+(i+1),60,I,{f:1,c:1});T(x+16,392,368,100,q,37,W,{b:1,c:1});R(x+24,510,352,180,W);ok(x+40,530,44,'#2E7D32');T(x+94,520,270,160,a,30,I,{b:1});R(x+24,716,352,200,'#E3E0EE');xx(x+42,738,38,IN,10);T(x+94,726,270,180,b,30,I)};
k(0,'Nó đo gì?','Kết nối của não','Chỉ hỏi sở thích');
k(1,'Nói về cái gì?','Một chức năng cụ thể','Gán bạn vào một "kiểu người"');
k(2,'Dựa trên ai?','Nghiên cứu trên nhiều người, như Nielsen','Không dẫn nghiên cứu nào');
