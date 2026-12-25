S('PAGE',3,KEM,C1,X1,'Phần nào của não quyết định bạn làm gì?','Không phải một ga nào riêng lẻ. Là cả mạng lưới.','Nguồn: [S1][S2]');
const c=[[960,290,6],[1290,360,5],[1400,600,4],[1220,850,2],[700,850,1],[520,600,0],[630,360,3]];
c.forEach(([x,y],i)=>c.forEach(([u,v],j)=>{if(j>i)L(x,y,u,v,'#9DB5B8',7)}));
c.forEach(([x,y,i])=>ga(x,y,120,i));
R(700,470,520,220,I,{sh:0});T(720,480,480,200,'Cả mạng lưới\ncùng quyết định',56,W,{f:1,c:1});
R(96,230,360,250,W,{sh:8});T(118,240,316,110,'86 tỷ',88,X1,{f:1});T(118,350,316,120,'nơron, trung bình khoảng; đếm trên não nam giới trưởng thành',28,I,{t:1});
R(96,700,400,240,W,{sh:8});T(118,712,356,44,'Nơron (neuron)',32,X1,{b:1});T(118,760,356,170,'Tế bào thần kinh. Mỗi nơron có thể nối với hàng nghìn nơron khác',30,I,{t:1});
R(1470,690,354,250,'#D5EBEA',{sh:8});T(1490,700,314,230,'Chia não thành bộ phận là cách để học, không phải cách não làm việc',30,I,{b:1});
