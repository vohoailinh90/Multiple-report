S('PAGE',40,D,CH[3],c4,'"Hormone hạnh phúc" sai ở cả ba mảnh','Tháo cái nhãn ra từng mảnh, đối chiếu với bằng chứng ở các chương trước.','Nguồn: [S1]; một đối một [S2] [S3] [S15]; muốn và khoái cảm [S13]',{k:1});
R(96,232,1728,220,'#FFECD6',{s:W,r:24});
T(120,232,600,220,'HORMONE',88,c4,{f:1,c:1});T(740,222,300,240,'=',190,c4,{f:1,c:1});T(1050,232,760,220,'HẠNH PHÚC',88,c4,{f:1,c:1});
L(150,370,690,310,c2,14);L(835,420,945,264,c2,14);L(1090,370,1770,310,c2,14);
const k=[[96,'1','Sai tên','Dopamine và serotonin chủ yếu là chất dẫn truyền trong não, thuộc nhóm điều biến.'],[684,'2','Sai quan hệ','Mỗi chất đi cùng nhiều cảm xúc. Không có quan hệ một đối một.'],[1272,'3','Sai nội dung','Dopamine gắn với "muốn" nhiều hơn là với khoái cảm.']];
k.forEach(([x,n,a,b])=>{L(x+276,460,x+276,508,Y,12,{a:1,z:32});R(x,545,552,290,W);E(x+24,566,70,70,c4);T(x+24,566,70,70,n,40,W,{b:1,c:1});T(x+112,566,420,70,a,42,I,{b:1});T(x+24,650,504,176,b,33,I)});
T(96,858,1560,76,'Nhãn sai không có nghĩa là các chất này không liên quan đến cảm xúc.',36,Y,{b:1});
