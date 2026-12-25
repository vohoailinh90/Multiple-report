S('PAGE',2,KEM,'MỤC LỤC',I,'Mục lục','Bốn chặng của chuyến tàu. Lên tàu ở dưới, đi dần lên trên.','');
const X=[X1,X2,X3,X4],a=['Tóm tắt và nền tảng','Đọc và nhìn bản đồ não','Thân não và tiểu não','Tầng trên và điều cần nhớ'],b=['Hệ thần kinh trung ương và ngoại biên','Hướng, mặt cắt và các cách chụp não sống','Ba ga thân não, các chất dẫn truyền, ga tiểu não','Các nhân sâu, vỏ não, vì sao không phải "mỗi vùng một việc"'];
tu([190,900,190,790,390,790,390,625,590,625,590,460,790,460,790,295,900,295],'#FFD84D',30);
X.forEach((c,i)=>{const x=190+i*200,y=790-i*165;R(x+74,y-66,880,132,W,{sh:8});R(x+74,y-66,22,132,c,{r:0,s:0});T(x+120,y-58,820,56,a[i],38,c,{b:1});T(x+120,y-4,820,64,b[i],28,I);
E(x-55,y-55,110,110,c,{s:W,w:8});T(x-55,y-55,110,110,''+(i+1),58,W,{b:1,c:1})});
tau(190,905,130,W);
T(270,880,500,56,'Xuất phát ở đây',30,I,{b:1});
map(1640,900,72,-1);T(1440,850,170,60,'Cả tuyến',28,I,{b:1,r:1});
