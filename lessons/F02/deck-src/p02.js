S('PAGE',2,'#F1EEE6','MỤC LỤC',I,'Mục lục','Sáu tấm ảnh trên một dây phơi: xem từ trái sang phải.','');
chi([0,236,250,268,600,292,960,300,1320,292,1670,268,1920,236],{c:GO,w:9,m:2});
const n=['Một từ,\nnhiều nghĩa','Ba miền,\nhai lý do','Trạm kiểm tra\nvà hai bản đồ','Thử áp dụng','Khoa học\nhôm nay','Nhìn lại'],d=['Ba câu nói, rồi ba nghĩa của Freud','Gọi thì tới,\nhay bị ngăn lại?','Mô hình kiểm duyệt; đừng trộn hai bản đồ','Ba tình huống và một ca, đều giả định','Vô thức nhận thức và cách đo','Hiểu lầm, ghi nhớ, tự kiểm tra, lưu ý'];
n.forEach((t,i)=>{const x=96+i*292,y=[306,330,342,342,330,306][i];R(x,y,268,300,GI,{r:6,sh:8});R(x+16,y+16,236,210,X[i+1],{r:4,w:4});T(x+16,y+16,236,210,''+(i+1),130,W,{f:1,c:1});for(let j=0;j<6;j++)E(x+45+j*32,y+250,20,20,j==i?X[i+1]:'#DCD8CC',{s:0});kep(x+134,y-30);
T(x-6,672,280,100,t,34,X[i+1],{b:1,c:1});T(x,782,268,150,d[i],28,I,{t:1,c:1})});
