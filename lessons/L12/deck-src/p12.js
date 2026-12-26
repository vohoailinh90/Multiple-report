S('PAGE',12,DEM,C2,X2,'Mạch khí sắc: một mạng nối, không phải một vùng','Vỏ trước trán giữa nối với năm nơi, theo tổng quan của Price và Drevets.','Nguồn: [S9]. Đường nối không cho biết chiều hay nguyên nhân',{k:1});
E(150,240,1180,690,SAN,{s:'#5C8A9C'});
const q=[[760,330,'Thể vân bụng','ventral striatum',ST],[1010,430,'Đồi thị','thalamus',X3],[960,590,'Vùng dưới đồi','hypothalamus',X3],[770,790,'Hạnh nhân','amygdala',HN],[1110,740,'Thân não','brainstem',X1]];
q.forEach(([x,y])=>L(380,560,x,y,NG,9));
q.forEach(([x,y,a,b,c])=>{R(x-130,y-46,276,92,c,{s:W,w:4});T(x-126,y-42,268,46,a,31,W,{b:1,c:1});T(x-126,y,268,40,b,26,W,{c:1})});
E(230,410,300,300,DEM,{s:NG,w:7});nv(2,380,650,190,{g:W});T(180,714,400,50,'Vỏ trước trán giữa',32,W,{b:1,c:1});
R(1370,236,454,420,W);tem(1394,256,3,'DỮ LIỆU Ở NGƯỜI');T(1394,318,410,330,'Chụp cấu trúc\nChụp chức năng\nTổn thương\nMô học',38,I,{b:1});
B(1370,690,454,252,NG,'Theo họ, hệ thống này “liên quan trung tâm” đến rối loạn khí sắc',34);
